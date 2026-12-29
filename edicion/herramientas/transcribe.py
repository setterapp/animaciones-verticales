# /// script
# requires-python = ">=3.10"
# dependencies = ["requests"]
# ///
"""Transcribe a video or audio file with ElevenLabs Scribe.

Extracts one audio track as mono 16 kHz FLAC via ffmpeg, uploads it to Scribe
(verbatim + diarize + audio events + word-level timestamps) and writes the full
response to <edit_dir>/transcripts/<stem>.json, plus a `_meta` block (model,
keyterms, source file, recording start) that pack_transcripts.py reads.

Cached: if the output file already exists, nothing is uploaded (pass --force to
pay for a new transcript on purpose).

Usage:
    uv run edicion/herramientas/transcribe.py <video_or_audio>
    uv run edicion/herramientas/transcribe.py <video_or_audio> --edit-dir /custom/edit
    uv run edicion/herramientas/transcribe.py <video_or_audio> --language es
    uv run edicion/herramientas/transcribe.py <video_or_audio> --audio-track 1
    uv run edicion/herramientas/transcribe.py <video_or_audio> --model scribe_v2 --no-keyterms
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path

import requests


SCRIBE_URL = "https://api.elevenlabs.io/v1/speech-to-text"
# scribe_v3 uses the same endpoint, parameters and response shape as v1/v2
# (docs/overview/models#scribe-v3). Old transcripts stay valid; nothing is re-uploaded.
DEFAULT_MODEL = "scribe_v3"
REPO_ROOT = Path(__file__).resolve().parents[2]

# Transient failures worth a retry: the upload is the expensive part, and without this
# one dropped connection loses a file of a batch.
RETRY_STATUS = {408, 425, 429, 500, 502, 503, 504}
RETRY_WAITS = (3, 10, 30)

# Limits from the Speech to Text API reference for `keyterms`.
KEYTERM_MAX = 1000
KEYTERM_MAX_CHARS = 50
KEYTERM_MAX_WORDS = 5
KEYTERM_BAD_CHARS = set("<>{}[]\\")


def load_api_key() -> str:
    for candidate in [REPO_ROOT / ".env", Path(".env")]:
        if candidate.exists():
            for line in candidate.read_text().splitlines():
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                if k.strip() == "ELEVENLABS_API_KEY":
                    return v.strip().strip('"').strip("'")
    v = os.environ.get("ELEVENLABS_API_KEY", "")
    if not v:
        sys.exit("ELEVENLABS_API_KEY not found in .env or environment")
    return v


def load_keyterms(path: Path) -> list[str]:
    """Read one keyterm per line (# comments allowed). Invalid terms abort: a term the
    API rejects fails the whole request after the upload."""
    terms: list[str] = []
    for n, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        term = raw.split("#", 1)[0].strip()
        if not term or term in terms:
            continue
        if len(term) > KEYTERM_MAX_CHARS:
            sys.exit(f"{path}:{n}: keyterm longer than {KEYTERM_MAX_CHARS} characters: {term!r}")
        if len(term.split()) > KEYTERM_MAX_WORDS:
            sys.exit(f"{path}:{n}: keyterm has more than {KEYTERM_MAX_WORDS} words: {term!r}")
        if KEYTERM_BAD_CHARS & set(term):
            sys.exit(f"{path}:{n}: keyterm has an unsupported character (<>{{}}[]\\): {term!r}")
        terms.append(term)
    if len(terms) > KEYTERM_MAX:
        sys.exit(f"{path}: {len(terms)} keyterms, the API accepts at most {KEYTERM_MAX}")
    return terms


def find_keyterms(edit_dir: Path, explicit: Path | None) -> tuple[list[str], Path | None]:
    """--keyterms-file wins; else <edit_dir>/keyterms.txt; else the repo's keyterms.txt."""
    if explicit is not None:
        if not explicit.exists():
            sys.exit(f"keyterms file not found: {explicit}")
        return load_keyterms(explicit), explicit
    for candidate in [edit_dir / "keyterms.txt", REPO_ROOT / "keyterms.txt"]:
        if candidate.exists():
            return load_keyterms(candidate), candidate
    return [], None


def count_audio_tracks(video_path: Path) -> int:
    """How many audio streams the container holds."""
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "a",
         "-show_entries", "stream=index", "-of", "csv=p=0", str(video_path)],
        capture_output=True, text=True,
    )
    return len([ln for ln in out.stdout.splitlines() if ln.strip()])


def recording_start(video_path: Path) -> str | None:
    """The container's creation_time (ISO 8601, UTC) if it has one.

    Cameras and voice-memo apps write the moment recording started; pack_transcripts.py
    turns it into wall-clock times for each take.
    """
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format_tags=creation_time",
         "-of", "default=nw=1:nk=1", str(video_path)],
        capture_output=True, text=True,
    )
    value = out.stdout.strip().splitlines()
    return value[0].strip() if value and value[0].strip() else None


def extract_audio(video_path: Path, dest: Path, audio_track: int = 0) -> float:
    """Write one audio track as mono 16 kHz FLAC. Returns its peak level in dBFS.

    FLAC is lossless and about 2.6x smaller than the same PCM, so the upload (the slow
    part) shrinks for free. The peak comes from the same ffmpeg pass (volumedetect), so
    the silent-track guard costs no extra read.
    """
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-nostats", "-i", str(video_path),
        "-map", f"0:a:{audio_track}",
        "-vn", "-ac", "1", "-ar", "16000",
        "-af", "volumedetect",
        "-c:a", "flac",
        str(dest),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        tail = "\n".join(r.stderr.strip().splitlines()[-3:])
        raise RuntimeError(f"ffmpeg could not extract audio track {audio_track} of {video_path.name}:\n{tail}")
    m = re.search(r"max_volume:\s*(-?inf|-?[\d.]+)\s*dB", r.stderr)
    if not m or "inf" in m.group(1):
        return float("-inf")
    return float(m.group(1))


def call_scribe(
    audio_path: Path,
    api_key: str,
    language: str | None = None,
    num_speakers: int | None = None,
    model: str = DEFAULT_MODEL,
    keyterms: list[str] | None = None,
    verbose: bool = False,
) -> dict:
    # A list of tuples so `keyterms` can repeat: that is how multipart sends a list.
    data: list[tuple[str, str]] = [
        ("model_id", model),
        ("diarize", "true"),
        ("tag_audio_events", "true"),
        ("timestamps_granularity", "word"),
    ]
    if language:
        data.append(("language_code", language))
    if num_speakers:
        data.append(("num_speakers", str(num_speakers)))
    for term in keyterms or []:
        data.append(("keyterms", term))

    last_error = ""
    for attempt in range(len(RETRY_WAITS) + 1):
        try:
            with open(audio_path, "rb") as f:
                resp = requests.post(
                    SCRIBE_URL,
                    headers={"xi-api-key": api_key},
                    files={"file": (audio_path.name, f, "audio/flac")},
                    data=data,
                    timeout=1800,
                )
        except (requests.ConnectionError, requests.Timeout) as e:
            last_error = f"{type(e).__name__}: {e}"
        else:
            if resp.status_code == 200:
                return resp.json()
            last_error = f"Scribe returned {resp.status_code}: {resp.text[:500]}"
            if resp.status_code not in RETRY_STATUS:
                raise RuntimeError(last_error)
        if attempt < len(RETRY_WAITS):
            wait = RETRY_WAITS[attempt]
            if verbose:
                print(f"  retry {attempt + 1}/{len(RETRY_WAITS)} in {wait}s ({last_error[:120]})", flush=True)
            time.sleep(wait)
    raise RuntimeError(f"gave up after {len(RETRY_WAITS) + 1} attempts: {last_error}")


def transcript_path(edit_dir: Path, video: Path, audio_track: int = 0) -> Path:
    """Where a video's transcript lands.

    The track belongs in the name, or a rerun with --audio-track hands back the transcript of
    the track it is meant to replace. Track 0 keeps the plain name, so transcripts made before
    the flag existed stay valid. Batch mode tests its cache with this too — one function, so
    the two cannot drift apart.
    """
    suffix = "" if audio_track == 0 else f".track{audio_track}"
    return edit_dir / "transcripts" / f"{video.stem}{suffix}.json"


def transcribe_one(
    video: Path,
    edit_dir: Path,
    api_key: str,
    language: str | None = None,
    num_speakers: int | None = None,
    verbose: bool = True,
    audio_track: int = 0,
    model: str = DEFAULT_MODEL,
    keyterms: list[str] | None = None,
    force: bool = False,
) -> Path:
    """Transcribe a single video. Returns path to transcript JSON.

    Cached: returns existing path immediately if the transcript already exists.
    """
    transcripts_dir = edit_dir / "transcripts"
    transcripts_dir.mkdir(parents=True, exist_ok=True)
    out_path = transcript_path(edit_dir, video, audio_track)

    if out_path.exists() and not force:
        if verbose:
            print(f"cached: {out_path.name}")
        return out_path

    if verbose:
        print(f"  extracting audio from {video.name}", flush=True)

    n_tracks = count_audio_tracks(video)
    if n_tracks > 1 and verbose:
        print(f"  note: {video.name} has {n_tracks} audio tracks, using track "
              f"{audio_track + 1} (--audio-track to change)", flush=True)

    t0 = time.time()
    with tempfile.TemporaryDirectory() as tmp:
        audio = Path(tmp) / f"{video.stem}.flac"
        peak = extract_audio(video, audio, audio_track)

        # Uploading silence costs the same as uploading speech and returns
        # nothing, so catch the wrong-track case before paying for it.
        if peak < -60.0:
            raise RuntimeError(
                f"track {audio_track + 1} of {video.name} is silent "
                f"(peak {peak:.1f} dBFS) - not uploading. "
                + (f"The file has {n_tracks} audio tracks; try --audio-track "
                   + " or ".join(str(i) for i in range(n_tracks) if i != audio_track) + "."
                   if n_tracks > 1 else "Check the source audio.")
            )

        size_mb = audio.stat().st_size / (1024 * 1024)
        if verbose:
            extra = f", {len(keyterms)} keyterms" if keyterms else ""
            print(f"  uploading {audio.name} ({size_mb:.1f} MB) to {model}{extra}", flush=True)
        payload = call_scribe(audio, api_key, language, num_speakers, model, keyterms, verbose)

    if isinstance(payload, dict):
        payload["_meta"] = {
            "model_id": model,
            "keyterms": list(keyterms or []),
            "language_requested": language,
            "audio_track": audio_track,
            "source": str(video),
            "source_creation_time": recording_start(video),
            "transcribed_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        }

    # Write-then-rename: a killed run must not leave half a JSON that the cache
    # would treat as a finished transcript forever.
    tmp_path = out_path.with_suffix(out_path.suffix + ".tmp")
    tmp_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp_path, out_path)
    dt = time.time() - t0

    if verbose:
        kb = out_path.stat().st_size / 1024
        print(f"  saved: {out_path.name} ({kb:.1f} KB) in {dt:.1f}s")
        if isinstance(payload, dict) and "words" in payload:
            print(f"    words: {len(payload['words'])}")

    return out_path


def add_scribe_args(ap: argparse.ArgumentParser) -> None:
    """Options shared by transcribe.py and transcribe_batch.py."""
    ap.add_argument(
        "--language",
        type=str,
        default=None,
        help="Optional ISO language code (e.g., 'es'). Omit to auto-detect.",
    )
    ap.add_argument(
        "--num-speakers",
        type=int,
        default=None,
        help="Optional number of speakers when known. Improves diarization accuracy.",
    )
    ap.add_argument(
        "--audio-track",
        type=int,
        default=0,
        help="Zero-based audio track to transcribe. OBS writes the game on track 0 "
             "and the mic on track 1; without this ffmpeg applies its default audio "
             "stream selection, which picks the track with the most channels.",
    )
    ap.add_argument(
        "--model",
        type=str,
        default=DEFAULT_MODEL,
        help=f"Scribe model id (default: {DEFAULT_MODEL}).",
    )
    ap.add_argument(
        "--keyterms-file",
        type=Path,
        default=None,
        help="File with one keyterm per line (names the model should spell right). "
             "Default: <edit-dir>/keyterms.txt, else the repo's keyterms.txt. "
             "Keyterms add a 20%% surcharge to the transcription cost.",
    )
    ap.add_argument("--no-keyterms", action="store_true", help="Send no keyterms.")
    ap.add_argument(
        "--force",
        action="store_true",
        help="Transcribe again even if a transcript exists (pays for the audio again).",
    )


def resolve_keyterms(args: argparse.Namespace, edit_dir: Path, verbose: bool = True) -> list[str]:
    if args.no_keyterms:
        return []
    # Keyterm prompting needs scribe_v2 or later; v1 rejects the parameter.
    if args.model == "scribe_v1":
        return []
    terms, source = find_keyterms(edit_dir, args.keyterms_file)
    if terms and verbose:
        print(f"keyterms: {len(terms)} from {source}")
    return terms


def main() -> None:
    ap = argparse.ArgumentParser(description="Transcribe a video with ElevenLabs Scribe")
    ap.add_argument("video", type=Path, help="Path to video or audio file")
    ap.add_argument(
        "--edit-dir",
        type=Path,
        default=None,
        help="Edit output directory (default: <video_parent>/edit)",
    )
    add_scribe_args(ap)
    args = ap.parse_args()

    video = args.video.resolve()
    if not video.exists():
        sys.exit(f"video not found: {video}")

    edit_dir = (args.edit_dir or (video.parent / "edit")).resolve()

    # Resolve the cache before touching the key or the keyterms: a cached run needs neither.
    if transcript_path(edit_dir, video, args.audio_track).exists() and not args.force:
        print(f"cached: {transcript_path(edit_dir, video, args.audio_track).name}")
        return

    api_key = load_api_key()
    keyterms = resolve_keyterms(args, edit_dir)

    try:
        transcribe_one(
            video=video,
            edit_dir=edit_dir,
            api_key=api_key,
            language=args.language,
            num_speakers=args.num_speakers,
            audio_track=args.audio_track,
            model=args.model,
            keyterms=keyterms,
            force=args.force,
        )
    except RuntimeError as e:
        sys.exit(f"error: {e}")


if __name__ == "__main__":
    main()
