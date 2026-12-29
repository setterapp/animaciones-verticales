# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""Pack all Scribe transcripts in <edit>/transcripts/ into one readable markdown.

Groups word-level entries into phrase-level lines, breaking on any silence
>= 0.5s OR speaker change. Each phrase gets a [start-end] prefix. This is
the PRIMARY artifact the editor sub-agent reads to pick cuts — it fits one
hour of takes in a tenth the tokens of raw Scribe JSON and gives
word-boundary precision from text alone.

Above the phrases of each file it also prints a take map: where the speaker
went back and restarted a sentence already said, how far each attempt got and
which one is the last complete one. It is a heuristic over repeated openings,
so the phrases below stay the source of truth. When the recording start is
known (transcribe.py stores it, voice-memo names carry it) every take gets its
wall-clock time.

Output: <edit>/takes_packed.md

Usage:
    uv run edicion/herramientas/pack_transcripts.py --edit-dir <edit_dir>
    uv run edicion/herramientas/pack_transcripts.py --edit-dir <edit_dir> --silence-threshold 0.5
    uv run edicion/herramientas/pack_transcripts.py --edit-dir <edit_dir> --no-takes
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from datetime import datetime, timedelta
from pathlib import Path


# A sentence can only "start" after one of these: a pause, the end of a sentence,
# an aborted word ("tus--") or a non-speech sound.
TAKE_START_GAP = 0.4
SENTENCE_END = (".", "?", "!", "…", "--", "-")
ANCHOR_WORDS = 3
# A take is flagged short when it has less than this share of the words of the
# longest attempt at the same opening.
SHORT_RATIO = 0.6


def format_time(seconds: float) -> str:
    """Format a time in seconds as "NNN.NN" with fixed 6-char width for alignment."""
    return f"{seconds:06.2f}"


def format_duration(seconds: float) -> str:
    """Format a duration as "Ms" or "Mm SSs"."""
    if seconds < 60:
        return f"{seconds:.1f}s"
    m = int(seconds // 60)
    s = seconds - m * 60
    return f"{m}m {s:04.1f}s"


def group_into_phrases(
    words: list[dict],
    silence_threshold: float = 0.5,
) -> list[dict]:
    """Walk a Scribe word list, break into phrases on silence >= threshold
    OR speaker change. Returns list of {start, end, text, speaker_id}.

    Scribe `words` entries have types 'word', 'spacing', or 'audio_event'.
    We keep 'word' and 'audio_event' content in phrase text. 'spacing'
    entries carry the silence information via their start/end times.
    """
    phrases: list[dict] = []
    current_words: list[dict] = []
    current_start: float | None = None
    current_speaker: str | None = None

    def flush() -> None:
        nonlocal current_words, current_start, current_speaker
        if not current_words:
            return
        text_parts: list[str] = []
        for w in current_words:
            t = w.get("type", "word")
            raw = (w.get("text") or "").strip()
            if not raw:
                continue
            if t == "audio_event":
                if not raw.startswith("("):
                    raw = f"({raw})"
            text_parts.append(raw)
        if not text_parts:
            current_words = []
            current_start = None
            current_speaker = None
            return
        text = " ".join(text_parts)
        text = text.replace(" ,", ",").replace(" .", ".").replace(" ?", "?").replace(" !", "!")
        end_time = current_words[-1].get("end", current_words[-1].get("start", current_start or 0.0))
        phrases.append({
            "start": current_start,
            "end": end_time,
            "text": text,
            "speaker_id": current_speaker,
        })
        current_words = []
        current_start = None
        current_speaker = None

    prev_end: float | None = None

    for w in words:
        t = w.get("type", "word")
        if t == "spacing":
            # spacing entries mark the gaps between words; if the gap is long,
            # flush the current phrase.
            start = w.get("start")
            end = w.get("end")
            if start is not None and end is not None:
                gap = end - start
                if gap >= silence_threshold:
                    flush()
            continue

        # 'word' or 'audio_event'
        start = w.get("start")
        if start is None:
            continue
        speaker = w.get("speaker_id")

        # Flush on speaker change
        if current_speaker is not None and speaker is not None and speaker != current_speaker:
            flush()

        # Flush on a long gap from the previous kept token
        if prev_end is not None and start - prev_end >= silence_threshold:
            flush()

        if current_start is None:
            current_start = start
            current_speaker = speaker
        current_words.append(w)
        prev_end = w.get("end", start)

    flush()
    return phrases


def normalize_word(text: str) -> str:
    """Lowercase, no accents, no punctuation: 'Vendés,' and 'vendes' compare equal."""
    decomposed = unicodedata.normalize("NFD", text.lower())
    return "".join(c for c in decomposed if c.isalnum())


def find_takes(words: list[dict]) -> list[dict]:
    """Find the points where the speaker goes back to a sentence already said.

    An opening is the first ANCHOR_WORDS words of a sentence start. Openings said at
    two or more sentence starts are anchors, ranked by first appearance (script
    order). Walking the anchors in time, a rank that does not increase means the
    speaker jumped back: a new take begins there. A rank that increases is the
    script moving forward, so a full replay of sentences A B C is one take, not three.

    Returns takes as {key, opening, start, end, n_words, max_gap, tail, aborted,
    short, last}, in time order. `last` marks the final attempt at an opening said
    more than once: the usual keeper, unless it is aborted or short.
    """
    stream: list[dict] = []  # spoken words only, each knowing if a sentence can start there
    at_start = True
    prev_end: float | None = None
    for w in words:
        kind = w.get("type", "word")
        if kind == "audio_event":
            at_start = True
            continue
        if kind != "word" or w.get("start") is None:
            continue
        text = (w.get("text") or "").strip()
        norm = normalize_word(text)
        if not norm:
            continue
        start = w["start"]
        end = w.get("end", start)
        if prev_end is not None and start - prev_end >= TAKE_START_GAP:
            at_start = True
        gap = 0.0 if prev_end is None else max(0.0, start - prev_end)
        stream.append({"norm": norm, "text": text, "start": start, "end": end,
                       "is_start": at_start, "gap": gap})
        at_start = text.endswith(SENTENCE_END)
        prev_end = end

    def key_at(i: int) -> tuple[str, ...] | None:
        chunk = stream[i:i + ANCHOR_WORDS]
        return tuple(x["norm"] for x in chunk) if len(chunk) == ANCHOR_WORDS else None

    starts = [(i, key_at(i)) for i, x in enumerate(stream) if x["is_start"] and key_at(i)]
    counts: dict[tuple[str, ...], int] = {}
    for _, key in starts:
        counts[key] = counts.get(key, 0) + 1
    rank: dict[tuple[str, ...], int] = {}
    for _, key in starts:
        if counts[key] >= 2 and key not in rank:
            rank[key] = len(rank)
    if not rank:
        return []

    boundaries: list[tuple[int, tuple[str, ...]]] = []
    prev_rank: int | None = None
    for i, key in starts:
        if key not in rank:
            continue
        if prev_rank is None or rank[key] <= prev_rank:
            boundaries.append((i, key))
        prev_rank = rank[key]

    takes: list[dict] = []
    for n, (i, key) in enumerate(boundaries):
        j = boundaries[n + 1][0] if n + 1 < len(boundaries) else len(stream)
        chunk = stream[i:j]
        last = chunk[-1]
        takes.append({
            "key": key,
            "opening": " ".join(x["text"] for x in chunk[:5]),
            "start": chunk[0]["start"],
            "end": last["end"],
            "n_words": len(chunk),
            "max_gap": max((x["gap"] for x in chunk[1:]), default=0.0),
            "tail": " ".join(x["text"] for x in chunk[-7:]),
            "aborted": last["text"].endswith(("--", "-", "...", "…")),
            "short": False,
            "last": False,
        })

    by_key: dict[tuple[str, ...], list[dict]] = {}
    for t in takes:
        by_key.setdefault(t["key"], []).append(t)
    for group in by_key.values():
        longest = max(t["n_words"] for t in group)
        for t in group:
            t["short"] = t["n_words"] < SHORT_RATIO * longest
        if len(group) > 1:
            group[-1]["last"] = True
    return takes


def recording_start(name: str, data: dict) -> datetime | None:
    """Local wall-clock time at second 0 of the recording, if it can be known.

    transcribe.py stores the container's creation_time in `_meta`; older transcripts
    of voice memos still carry it in the file name ("20261015 204654").
    """
    stamp = (data.get("_meta") or {}).get("source_creation_time")
    if stamp:
        try:
            return datetime.fromisoformat(stamp.replace("Z", "+00:00")).astimezone().replace(tzinfo=None)
        except ValueError:
            pass
    m = re.search(r"(?<!\d)(\d{8})[ _-](\d{6})(?!\d)", name)
    if m:
        try:
            return datetime.strptime(m.group(1) + m.group(2), "%Y%m%d%H%M%S")
        except ValueError:
            pass
    return None


def pack_one_file(json_path: Path, silence_threshold: float, with_takes: bool = True) -> dict:
    """Everything render_markdown needs for one transcript file."""
    data = json.loads(json_path.read_text(encoding="utf-8"))
    words = data.get("words", [])
    phrases = group_into_phrases(words, silence_threshold)
    if phrases:
        duration = phrases[-1]["end"] - phrases[0]["start"]
    else:
        duration = 0.0
    return {
        "name": json_path.stem,
        "duration": duration,
        "phrases": phrases,
        "takes": find_takes(words) if with_takes else [],
        "recorded_at": recording_start(json_path.stem, data),
    }


def render_takes(takes: list[dict], recorded_at: datetime | None) -> list[str]:
    """The take map: a legend of openings (A, B, ...) and one line per take, in time order."""
    keys: list[tuple[str, ...]] = []
    for t in takes:
        if t["key"] not in keys:
            keys.append(t["key"])

    def letter(key: tuple[str, ...]) -> str:
        i = keys.index(key)
        return chr(ord("A") + i) if i < 26 else f"Z{i - 25}"

    lines = ["  Takes (heuristic: each line starts where the speaker went back to a sentence "
             "already said; confirm against the phrases):"]
    for key in keys:
        group = [t for t in takes if t["key"] == key]
        lines.append(f"    {letter(key)} = \u00ab{group[0]['opening']}\u2026\u00bb x{len(group)}")
    for n, t in enumerate(takes, 1):
        clock = ""
        if recorded_at is not None:
            clock = (recorded_at + timedelta(seconds=t["start"])).strftime("%H:%M:%S") + " "
        flags = []
        if t["last"]:
            flags.append(f"last {letter(t['key'])}")
        if t["aborted"]:
            flags.append("aborted")
        elif t["short"]:
            flags.append("short")
        if t["max_gap"] >= 1.5:
            flags.append(f"pause {t['max_gap']:.1f}s inside")
        flag_str = f" <{', '.join(flags)}>" if flags else ""
        lines.append(
            f"    #{n:<2} {letter(t['key'])} {clock}[{format_time(t['start'])}-{format_time(t['end'])}] "
            f"{t['end'] - t['start']:5.1f}s {t['n_words']:3d}w{flag_str}  \u2026{t['tail']}"
        )
    return lines


def render_markdown(entries: list[dict], silence_threshold: float) -> str:
    lines: list[str] = []
    lines.append("# Packed transcripts")
    lines.append("")
    lines.append(f"Phrase-level, grouped on silences ≥ {silence_threshold:.1f}s or speaker change.")
    lines.append("Use `[start-end]` ranges to address cuts in the EDL.")
    lines.append("")
    for entry in entries:
        name, duration, phrases = entry["name"], entry["duration"], entry["phrases"]
        recorded = ""
        if entry["recorded_at"] is not None:
            recorded = f", recorded {entry['recorded_at'].strftime('%Y-%m-%d %H:%M:%S')}"
        lines.append(f"## {name}  (duration: {format_duration(duration)}, {len(phrases)} phrases{recorded})")
        if not phrases:
            lines.append("  _no speech detected_")
            lines.append("")
            continue
        if entry["takes"]:
            lines.extend(render_takes(entry["takes"], entry["recorded_at"]))
            lines.append("  Phrases:")
        for p in phrases:
            spk = p.get("speaker_id")
            if spk is not None:
                # Scribe returns IDs like "speaker_0" — strip the prefix for readability
                spk_str = str(spk)
                if spk_str.startswith("speaker_"):
                    spk_str = spk_str[len("speaker_"):]
                spk_tag = f" S{spk_str}"
            else:
                spk_tag = ""
            lines.append(f"  [{format_time(p['start'])}-{format_time(p['end'])}]{spk_tag} {p['text']}")
        lines.append("")
    return "\n".join(lines)


def main() -> None:
    ap = argparse.ArgumentParser(description="Pack Scribe transcripts into takes_packed.md")
    ap.add_argument("--edit-dir", type=Path, required=True, help="Edit directory containing transcripts/")
    ap.add_argument(
        "--silence-threshold",
        type=float,
        default=0.5,
        help="Break phrases on silences >= this (seconds). Default 0.5.",
    )
    ap.add_argument(
        "-o", "--output",
        type=Path,
        default=None,
        help="Output path (default: <edit-dir>/takes_packed.md)",
    )
    ap.add_argument("--no-takes", action="store_true", help="Leave out the take map.")
    args = ap.parse_args()

    edit_dir = args.edit_dir.resolve()
    transcripts_dir = edit_dir / "transcripts"
    if not transcripts_dir.is_dir():
        sys.exit(f"no transcripts directory at {transcripts_dir}")

    json_files = sorted(transcripts_dir.glob("*.json"))
    if not json_files:
        sys.exit(f"no .json files in {transcripts_dir}")

    entries = [pack_one_file(p, args.silence_threshold, not args.no_takes) for p in json_files]
    markdown = render_markdown(entries, args.silence_threshold)

    out_path = args.output or (edit_dir / "takes_packed.md")
    out_path.write_text(markdown, encoding="utf-8")

    total_phrases = sum(len(e["phrases"]) for e in entries)
    total_duration = sum(e["duration"] for e in entries)
    kb = out_path.stat().st_size / 1024
    print(f"packed {len(entries)} transcripts → {out_path}")
    print(f"  {total_phrases} phrases, {format_duration(total_duration)} total runtime")
    total_takes = sum(len(e["takes"]) for e in entries)
    if total_takes:
        print(f"  {total_takes} takes mapped")
    print(f"  {kb:.1f} KB")


if __name__ == "__main__":
    main()
