# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "requests"]
# ///
"""Check a rendered video against its cut plan by listening to it again.

The edit is planned from a transcript of the raw mic; nothing proves the render says
the same thing. This re-transcribes the export (Scribe, cached) and compares:

  1. specs     ffprobe: H.264, 1080x1920, bt709, 48 kHz, bitrate, duration vs plan
  2. loudness  ebur128: integrated -14 +-1 LUFS, true peak <= -0.9 dBTP
  3. words     the planned words (source transcript inside mic_in..mic_out) against the
               words heard in the export: missing words, extra words, leftover retakes
  4. edges     first/last 30 ms of audio: a word clipped at the cut leaves level there
  5. subs      the burned-in SRT against what is said: subtitle words nobody says and
               cues that start too far from their word

Verdicts: FAIL (fix before publishing), WARN (look at it), OK. Exit code 1 on any FAIL.
Scribe hears the same audio twice slightly differently, so a lone changed word is a WARN;
a run of missing words or a wrong first/last word is a FAIL.

Usage:
    uv run edicion/herramientas/verify_cut.py <export.mp4> --source-transcript t.json --cuts cortes.json --srt subs.srt
    uv run edicion/herramientas/verify_cut.py <export.mp4> --source-transcript t.json --range 171.0,233.9 [--srt subs.srt]

--cuts is the file cut_points.py --json wrote: the words of every kept piece, in order.
The export's transcript is cached in <edit>/verify/transcripts/.
Cost: ~$0.004 per minute of video (Scribe + keyterms); --force pays again.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pack_transcripts import normalize_word  # noqa: E402
from transcribe import (  # noqa: E402
    DEFAULT_MODEL,
    find_keyterms,
    load_api_key,
    transcribe_one,
)

# Delivery spec for a vertical video (edicion/exportar.md). --size changes the frame.
SPEC = {"codec": "h264", "width": 1080, "height": 1920, "transfer": "bt709",
        "sample_rate": 48000, "max_mbps": 25.0}
LUFS_TARGET, LUFS_TOL, TP_MAX = -14.0, 1.0, -0.9
DURATION_TOL = 0.5      # s between planned and rendered length
EDGE_MS = 30            # window checked at each end of the audio
EDGE_DB = -25.0       # louder than this at the very first/last frame = cut on a word
SUB_DRIFT = 0.30        # s between a cue's start and its first word
FAIL_RUN = 2            # missing words in a row that make a FAIL
RETAKE_NGRAM, RETAKE_WINDOW = 4, 20.0


class Report:
    def __init__(self) -> None:
        self.rows: list[tuple[str, str, str]] = []

    def add(self, level: str, check: str, msg: str) -> None:
        self.rows.append((level, check, msg))

    @property
    def failed(self) -> bool:
        return any(r[0] == "FAIL" for r in self.rows)

    def print(self) -> None:
        for level, check, msg in self.rows:
            print(f"{level:<4}  {check:<9} {msg}")
        n = {k: sum(r[0] == k for r in self.rows) for k in ("FAIL", "WARN", "OK")}
        print(f"\n{n['FAIL']} FAIL · {n['WARN']} WARN · {n['OK']} OK")


def fmt(t: float) -> str:
    return f"{int(t // 60)}:{t % 60:05.2f}"


def run(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True)


# ---------------------------------------------------------------- inputs

def spoken_words(transcript: dict) -> list[dict]:
    return [w for w in transcript.get("words", []) if w.get("type") == "word" and normalize_word(w["text"])]


def parse_srt(path: Path) -> list[tuple[float, str]]:
    def secs(ts: str) -> float:
        h, m, rest = ts.strip().replace(",", ".").split(":")
        return int(h) * 3600 + int(m) * 60 + float(rest)

    cues = []
    for block in re.split(r"\n\s*\n", path.read_text(encoding="utf-8-sig").strip()):
        lines = [ln for ln in block.splitlines() if ln.strip()]
        for i, ln in enumerate(lines):
            if "-->" in ln:
                cues.append((secs(ln.split("-->")[0]), " ".join(lines[i + 1:])))
                break
    return cues


# ---------------------------------------------------------------- checks

def check_specs(rep: Report, video: Path, planned: float | None) -> float:
    r = run(["ffprobe", "-v", "error", "-show_entries",
             "stream=codec_type,codec_name,width,height,color_transfer,sample_rate,bit_rate:format=duration,bit_rate",
             "-of", "json", str(video)])
    if r.returncode != 0:
        rep.add("FAIL", "specs", f"ffprobe cannot read the file (render unfinished?): {r.stderr.strip()[:120]}")
        return 0.0
    info = json.loads(r.stdout)
    v = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    a = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
    dur = float(info["format"].get("duration", 0))
    if v is None:
        rep.add("WARN", "specs", "no video stream (audio-only file)")
    else:
        bad = []
        if v.get("codec_name") != SPEC["codec"]:
            bad.append(f"codec {v.get('codec_name')} (want {SPEC['codec']})")
        if (v.get("width"), v.get("height")) != (SPEC["width"], SPEC["height"]):
            bad.append(f"{v.get('width')}x{v.get('height')} (want {SPEC['width']}x{SPEC['height']})")
        if v.get("color_transfer") != SPEC["transfer"]:
            bad.append(f"color_transfer {v.get('color_transfer')} (want bt709)")
        mbps = float(v.get("bit_rate") or info["format"].get("bit_rate") or 0) / 1e6
        if mbps > SPEC["max_mbps"]:
            bad.append(f"{mbps:.1f} Mbps (max {SPEC['max_mbps']:.0f})")
        rep.add("FAIL" if bad else "OK", "specs",
                "; ".join(bad) if bad else f"h264 {SPEC['width']}x{SPEC['height']} bt709 {mbps:.1f} Mbps")
    if a is None:
        rep.add("FAIL", "specs", "no audio stream")
    elif int(a.get("sample_rate", 0)) != SPEC["sample_rate"]:
        rep.add("FAIL", "specs", f"audio {a.get('sample_rate')} Hz (want 48000)")
    else:
        rep.add("OK", "specs", "audio 48000 Hz")
    if planned is not None:
        diff = dur - planned
        level = "OK" if abs(diff) <= DURATION_TOL else "WARN"
        rep.add(level, "specs", f"duration {dur:.2f}s vs planned {planned:.2f}s ({diff:+.2f}s)")
    return dur


def check_loudness(rep: Report, video: Path) -> None:
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video), "-map", "0:a:0",
             "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = r.stderr[r.stderr.rfind("Summary:"):]
    i = re.search(r"I:\s*(-?[\d.]+) LUFS", tail)
    p = re.search(r"Peak:\s*(-?[\d.]+|-inf) dBFS", tail)
    if not i or not p:
        rep.add("WARN", "loudness", "could not measure (no audio?)")
        return
    lufs, peak = float(i.group(1)), float(p.group(1))
    bad = []
    if abs(lufs - LUFS_TARGET) > LUFS_TOL:
        bad.append(f"I {lufs:.1f} LUFS (want {LUFS_TARGET:.0f} +-{LUFS_TOL:.0f})")
    if peak > TP_MAX:
        bad.append(f"true peak {peak:.1f} dBTP (max {TP_MAX})")
    rep.add("FAIL" if bad else "OK", "loudness", "; ".join(bad) if bad else f"I {lufs:.1f} LUFS, peak {peak:.1f} dBTP")


def check_edges(rep: Report, video: Path, words: list[dict], dur: float) -> None:
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-map", "0:a:0", "-ac", "1",
                        "-ar", "48000", "-f", "s16le", "-"], capture_output=True)
    pcm = np.frombuffer(r.stdout, dtype=np.int16).astype(np.float32) / 32768.0
    n = int(48000 * EDGE_MS / 1000)
    if len(pcm) < 4 * n:
        rep.add("WARN", "edges", "audio too short to check")
        return

    def db(x: np.ndarray) -> float:
        return 20 * np.log10(max(float(np.sqrt(np.mean(x ** 2))), 1e-9))

    for name, seg, word, gap in (
        ("start", pcm[:n], words[0] if words else None, words[0]["start"] if words else None),
        ("end", pcm[-n:], words[-1] if words else None, dur - words[-1]["end"] if words else None),
    ):
        level = db(seg)
        note = f"{name}: {level:.0f} dBFS in the {'first' if name == 'start' else 'last'} {EDGE_MS} ms"
        if word is not None:
            note += f", {'first' if name == 'start' else 'last'} word '{word['text']}' " \
                    f"{gap:.2f}s from the {'start' if name == 'start' else 'end'}"
        if level > EDGE_DB:
            rep.add("FAIL", "edges", note + " -> the cut lands on sound (clipped word or click)")
        elif gap is not None and gap < 0.03:
            rep.add("WARN", "edges", note + " -> no air around the word")
        else:
            rep.add("OK", "edges", note)


def check_words(rep: Report, planned: list[dict], heard: list[dict]) -> None:
    a = [normalize_word(w["text"]) for w in planned]
    b = [normalize_word(w["text"]) for w in heard]
    if not b:
        rep.add("FAIL", "words", "nothing was heard in the export")
        return
    if a[0] != b[0]:
        rep.add("FAIL", "words", f"first word: planned '{planned[0]['text']}', heard '{heard[0]['text']}' at {fmt(heard[0]['start'])}")
    if a[-1] != b[-1]:
        rep.add("FAIL", "words", f"last word: planned '{planned[-1]['text']}', heard '{heard[-1]['text']}' at {fmt(heard[-1]['end'])}")

    sm = SequenceMatcher(a=a, b=b, autojunk=False)
    problems = 0
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            continue
        problems += 1
        lost = " ".join(w["text"] for w in planned[i1:i2])
        got = " ".join(w["text"] for w in heard[j1:j2])
        where = f"export {fmt(heard[min(j1, len(heard) - 1)]['start'])}"
        if op == "delete":
            level = "FAIL" if i2 - i1 >= FAIL_RUN else "WARN"
            rep.add(level, "words", f"missing '{lost}' ({where}; source {fmt(planned[i1]['start'])})")
        elif op == "insert":
            level = "FAIL" if j2 - j1 >= FAIL_RUN + 1 else "WARN"
            rep.add(level, "words", f"extra '{got}' ({where}) - not in the plan")
        else:
            level = "FAIL" if (i2 - i1) - (j2 - j1) >= FAIL_RUN else "WARN"
            rep.add(level, "words", f"planned '{lost}', heard '{got}' ({where})")
    ratio = sm.ratio()
    rep.add("OK" if problems == 0 else ("WARN" if ratio >= 0.95 else "FAIL"), "words",
            f"{len(b)} words heard vs {len(a)} planned, {ratio:.1%} match")

    # Leftover retake: the same 4 words said twice within 20 s.
    # Consecutive matching n-grams are one repeated passage: report it once, whole.
    seen: dict[tuple, int] = {}
    runs: list[list[int]] = []  # [first_start, second_start, second_end] word indexes
    for k in range(len(b) - RETAKE_NGRAM + 1):
        gram = tuple(b[k:k + RETAKE_NGRAM])
        j = seen.get(gram)
        if j is not None and heard[k]["start"] - heard[j]["start"] <= RETAKE_WINDOW:
            if runs and runs[-1][2] == k - 1 + RETAKE_NGRAM - 1 and k - runs[-1][1] == j - runs[-1][0]:
                runs[-1][2] = k + RETAKE_NGRAM - 1
            else:
                runs.append([j, k, k + RETAKE_NGRAM - 1])
        seen.setdefault(gram, k)
    for j, k, end in runs:
        text = " ".join(w["text"] for w in heard[k:end + 1])
        rep.add("WARN", "retake", f"'{text[:80]}' said at {fmt(heard[j]['start'])} and again at {fmt(heard[k]['start'])}")


def check_subs(rep: Report, srt: Path, heard: list[dict]) -> None:
    cues = parse_srt(srt)
    if not cues:
        rep.add("WARN", "subs", f"no cues in {srt.name}")
        return
    sub_words: list[tuple[str, str, int]] = []  # (normalized, original, cue index)
    for ci, (_, text) in enumerate(cues):
        for tok in text.split():
            if normalize_word(tok):
                sub_words.append((normalize_word(tok), tok, ci))
    a = [s[0] for s in sub_words]
    b = [normalize_word(w["text"]) for w in heard]
    sm = SequenceMatcher(a=a, b=b, autojunk=False)

    matched: dict[int, int] = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            matched[blk.a + k] = blk.b + k
    unspoken = [k for k in range(len(a)) if k not in matched]
    for k in unspoken:
        ci = sub_words[k][2]
        rep.add("WARN", "subs", f"'{sub_words[k][1]}' (cue {ci + 1} at {fmt(cues[ci][0])}) is not said - typo or wrong word?")

    drifted = 0
    first_word_of_cue: dict[int, int] = {}
    for k, (_, _, ci) in enumerate(sub_words):
        first_word_of_cue.setdefault(ci, k)
    for ci, k in first_word_of_cue.items():
        if k in matched:
            d = cues[ci][0] - heard[matched[k]]["start"]
            if abs(d) > SUB_DRIFT:
                drifted += 1
                if drifted <= 5:
                    rep.add("WARN", "subs", f"cue {ci + 1} '{cues[ci][1][:30]}' starts {d:+.2f}s from its word")
    if cues[0][0] > 0.04:
        rep.add("WARN", "subs", f"first cue starts at {cues[0][0]:.2f}s (procedure forces 0.00)")
    ok_cues = len(first_word_of_cue) - drifted
    rep.add("OK" if not unspoken and not drifted else "WARN", "subs",
            f"{len(cues)} cues, {len(unspoken)} words not said, {drifted} cues off by > {SUB_DRIFT}s ({ok_cues} in sync)")


# ---------------------------------------------------------------- main

def main() -> None:
    ap = argparse.ArgumentParser(description="Verify a rendered video against its cut plan")
    ap.add_argument("export", type=Path, help="Rendered file")
    ap.add_argument("--cuts", type=Path, help="JSON written by cut_points.py --json (with --source-transcript)")
    ap.add_argument("--size", default="1080x1920", help="Expected frame size (default 1080x1920)")
    ap.add_argument("--source-transcript", type=Path, help="Scribe JSON of the source the cut was planned on")
    ap.add_argument("--range", help="mic_in,mic_out in source seconds (with --source-transcript)")
    ap.add_argument("--srt", type=Path, help="Subtitle file burned into the export ")
    ap.add_argument("--edit-dir", type=Path, help="Where verify/transcripts/ goes (default: edit/ next to the export)")
    ap.add_argument("--json", type=Path, help="Also write the report as JSON")
    ap.add_argument("--force", action="store_true", help="Re-transcribe the export (pays again)")
    ap.add_argument("--no-keyterms", action="store_true")
    args = ap.parse_args()

    video = args.export.resolve()
    if not video.exists():
        sys.exit(f"not found: {video}")

    src, mic_in, mic_out, srt, edit = None, None, None, None, None
    SPEC["width"], SPEC["height"] = (int(x) for x in args.size.lower().split("x"))
    if args.source_transcript:
        src = args.source_transcript.resolve()
    if args.range:
        mic_in, mic_out = (float(x) for x in args.range.split(","))
    if args.srt:
        srt = args.srt.resolve()
    edit = (args.edit_dir or edit or video.parent / "edit").resolve()

    rep = Report()
    planned_words: list[dict] = []
    if src is not None:
        words = spoken_words(json.loads(src.read_text(encoding="utf-8")))
        lo = mic_in if mic_in is not None else float("-inf")
        hi = mic_out if mic_out is not None else float("inf")
        planned_words = [w for w in words if w["start"] >= lo - 0.05 and w["end"] <= hi + 0.05]
        if not planned_words:
            sys.exit(f"no planned words in {src.name} between {lo} and {hi}")
    planned_dur = (mic_out - mic_in) if mic_in is not None and mic_out is not None else None
    if args.cuts:
        if src is None:
            sys.exit("--cuts needs --source-transcript")
        cuts = json.loads(args.cuts.read_text(encoding="utf-8"))
        every = json.loads(src.read_text(encoding="utf-8"))["words"]
        planned_words = [w for c in cuts for w in every[c["words"][0]:c["words"][1] + 1]
                         if w.get("type") == "word" and normalize_word(w["text"])]
        planned_dur = sum(c["out"] - c["in"] for c in cuts)

    dur = check_specs(rep, video, planned_dur)
    check_loudness(rep, video)

    verify_dir = edit / "verify"
    out = verify_dir / "transcripts" / f"{video.stem}.json"
    if not out.exists() or args.force:
        keyterms = [] if args.no_keyterms else find_keyterms(edit, None)[0]
        transcribe_one(video, verify_dir, load_api_key(), verbose=True, model=DEFAULT_MODEL,
                       keyterms=keyterms, force=args.force)
    heard = spoken_words(json.loads(out.read_text(encoding="utf-8")))

    check_edges(rep, video, heard, dur)
    if planned_words:
        check_words(rep, planned_words, heard)
    else:
        rep.add("WARN", "words", "no plan given (--source-transcript): words not compared")
    if srt is not None:
        check_subs(rep, srt, heard)

    print(f"\n{video.name}  (heard: {out})\n")
    rep.print()
    if args.json:
        args.json.write_text(json.dumps([dict(zip(("level", "check", "msg"), r)) for r in rep.rows],
                                        ensure_ascii=False, indent=1), encoding="utf-8")
    sys.exit(1 if rep.failed else 0)


if __name__ == "__main__":
    main()
