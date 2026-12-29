# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""Move cut points from Scribe word timestamps to the real silence around them.

Scribe timestamps are good to pick WHICH words stay, not WHERE to cut: some word
starts come 50-100 ms early, and a cut at a word's `end` often lands on the tail
of its last syllable. This helper reads the audio envelope (10 ms RMS every 5 ms)
and, for each range, walks from the first/last word to the nearest silence:

  in   walk back from the word start until the level drops under the silence
       threshold, then keep up to 60 ms of that silence as lead-in.
  out  walk forward from the word end until silence, then keep a short tail of
       it (longer after a full stop than after a comma). Staying while the level
       is within 5 dB of the threshold is the hysteresis that stops a cut from
       clipping a decaying syllable.

When there is no silence in reach the cut goes to the lowest point available:
`dip` if that point is still quiet (within 10 dB of the threshold), `breath` if
the word runs into a breath, and `coart` if the words are glued together
(coarticulated speech, an "eh" stuck to the next word). A `coart` cut clicks:
move the boundary or leave the filler in.

Ranges are given in seconds (`--range 104.9,124.2`: the words inside it) or as
indices into the transcript's `words` list (`--words 64,73`).

Usage:
    uv run edicion/herramientas/cut_points.py <audio_or_video> --range 104.9,124.2
    uv run edicion/herramientas/cut_points.py <audio_or_video> --transcript t.json --words 64,73 --words 74,77
    uv run edicion/herramientas/cut_points.py <audio_or_video> --range 39.2,54.1 --json cuts.json
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

import numpy as np


HOP = 0.005          # envelope step, seconds
WINDOW = 0.010       # RMS window, seconds
HYSTERESIS_DB = 5.0  # stay in "silence" while the level is within this of the threshold
BREATH_DB = 10.0     # threshold + this: quiet enough to be a breath, not a word
MAX_LEAD_IN = 0.06   # silence kept before the first word
MAX_REACH = 0.40     # how far past a word end to look for silence
# Silence kept after the last word, by how the word ends.
TAIL_SENTENCE, TAIL_CLAUSE, TAIL_WORD = 0.12, 0.07, 0.04


class Envelope:
    """Level of the audio in dBFS, one value every HOP seconds."""

    def __init__(self, source: Path, audio_track: int = 0, sample_rate: int = 48000) -> None:
        raw = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(source), "-map", f"0:a:{audio_track}",
             "-vn", "-ac", "1", "-ar", str(sample_rate), "-f", "f32le", "-"],
            capture_output=True,
        )
        if raw.returncode != 0 or not raw.stdout:
            sys.exit(f"could not read audio track {audio_track} of {source}: "
                     f"{raw.stderr.decode(errors='replace').strip()[-300:]}")
        x = np.frombuffer(raw.stdout, dtype=np.float32)
        hop = int(sample_rate * HOP)
        win = int(sample_rate * WINDOW)
        n = (len(x) - win) // hop
        if n <= 0:
            sys.exit(f"{source}: audio shorter than {WINDOW * 1000:.0f} ms")
        # Sum of squares over each 10 ms window from a cumulative sum: no per-frame loop.
        csum = np.concatenate(([0.0], np.cumsum(x.astype(np.float64) ** 2)))
        starts = np.arange(n) * hop
        mean_sq = (csum[starts + win] - csum[starts]) / win
        self.db = 20 * np.log10(np.sqrt(mean_sq) + 1e-9)
        self.n = n

    def at(self, t: float) -> float:
        return float(self.db[max(0, min(self.n - 1, int(round(t / HOP))))])

    def noise_floor(self) -> float:
        """Level of the quietest stretches of the recording."""
        return float(np.percentile(self.db, 5))

    def lowest(self, lo: float, hi: float, latest: bool) -> tuple[float, float]:
        """Lowest point in [lo, hi); among near-ties, the latest or the earliest."""
        ts = np.arange(lo, max(hi, lo + HOP), HOP)
        levels = np.array([self.at(t) for t in ts])
        floor = levels.min()
        near = np.flatnonzero(levels <= floor + 1.0)
        return float(ts[near[-1] if latest else near[0]]), float(floor)


def cut_in(env: Envelope, words: list[dict], a: int, silence_db: float) -> tuple[float, float, str]:
    """Where to start the clip so that word `a` is whole. Returns (time, level_db, kind)."""
    word_start = words[a]["start"]
    prev_end = 0.0
    for j in range(a - 1, -1, -1):
        if words[j].get("type") == "word":
            prev_end = words[j]["end"]
            break
    # Never look further back than MAX_REACH: after a long noisy pause the quietest
    # instant can be seconds away, and the clip would open on dead air.
    limit = max(prev_end, word_start - MAX_REACH)
    t = word_start + 0.03
    while t > limit and env.at(t) > silence_db:
        t -= HOP
    if t <= limit:
        t, level = env.lowest(limit, word_start + 0.03, latest=True)
        return t, level, "dip" if level <= silence_db + BREATH_DB else "coart"
    onset = t
    while t > max(prev_end + 0.02, onset - MAX_LEAD_IN) and env.at(t - HOP) <= silence_db + HYSTERESIS_DB:
        t -= HOP
    return t, env.at(onset), "sil"


def cut_out(env: Envelope, words: list[dict], b: int, silence_db: float) -> tuple[float, float, str]:
    """Where to end the clip so that word `b` is whole. Returns (time, level_db, kind)."""
    word_end = words[b]["end"]
    next_start = word_end + 2.0
    for j in range(b + 1, len(words)):
        if words[j].get("type") == "word":
            next_start = words[j]["start"]
            break
    limit = min(next_start, word_end + MAX_REACH)
    t = word_end - 0.03
    while t < limit and env.at(t) > silence_db:
        t += HOP
    if t >= limit:
        # No silence in reach. A quieter threshold tells a breath from more speech.
        t = word_end - 0.03
        while t < limit and env.at(t) > silence_db + BREATH_DB:
            t += HOP
        if t >= limit:
            t, level = env.lowest(word_end - 0.03, next_start, latest=False)
            return t, level, "coart"
        return t, env.at(t), "breath"
    text = (words[b].get("text") or "").strip()
    last = text[-1] if text else ""
    tail = TAIL_SENTENCE if last in ".?!" else (TAIL_CLAUSE if last in ",:;" else TAIL_WORD)
    end = t
    while t < min(next_start - 0.02, end + tail) and env.at(t + HOP) <= silence_db + HYSTERESIS_DB:
        t += HOP
    return t, env.at(end), "sil"


def words_for_range(words: list[dict], a: float, b: float) -> tuple[int, int]:
    """Indices of the first and last spoken word inside [a, b] (50 ms of slack)."""
    inside = [i for i, w in enumerate(words)
              if w.get("type") == "word" and w.get("start") is not None
              and w["start"] >= a - 0.05 and w["end"] <= b + 0.05]
    if not inside:
        sys.exit(f"no words between {a} and {b}")
    return inside[0], inside[-1]


def find_transcript(source: Path) -> Path | None:
    for base in (source.parent, source.parent.parent):
        candidate = base / "edit" / "transcripts" / f"{source.stem}.json"
        if candidate.exists():
            return candidate
    return None


def parse_pair(value: str, cast) -> tuple:
    try:
        a, b = value.split(",")
        return cast(a), cast(b)
    except ValueError:
        raise argparse.ArgumentTypeError(f"expected A,B but got {value!r}")


def main() -> None:
    ap = argparse.ArgumentParser(description="Snap cut points to the silence around the words")
    ap.add_argument("source", type=Path, help="Audio or video file the transcript was made from")
    ap.add_argument("--transcript", type=Path, default=None,
                    help="Scribe JSON (default: edit/transcripts/<stem>.json next to the source or one level up)")
    ap.add_argument("--range", dest="ranges", action="append", default=[],
                    type=lambda v: parse_pair(v, float), metavar="START,END",
                    help="Seconds; keeps the words inside. Repeatable.")
    ap.add_argument("--words", dest="word_ranges", action="append", default=[],
                    type=lambda v: parse_pair(v, int), metavar="A,B",
                    help="First and last index in the transcript's words list. Repeatable.")
    ap.add_argument("--silence-db", type=float, default=None,
                    help="Level that counts as silence, in dBFS (default: noise floor + 5)")
    ap.add_argument("--audio-track", type=int, default=0, help="Zero-based audio track (default 0)")
    ap.add_argument("--json", type=Path, default=None, help="Also write the cuts to this file")
    args = ap.parse_args()

    source = args.source.resolve()
    if not source.exists():
        sys.exit(f"not found: {source}")
    if not args.ranges and not args.word_ranges:
        ap.error("give at least one --range or --words")
    transcript = args.transcript or find_transcript(source)
    if transcript is None or not transcript.exists():
        sys.exit("transcript not found; pass --transcript")
    data = json.loads(transcript.read_text(encoding="utf-8"))
    words = data["words"] if isinstance(data, dict) else data

    env = Envelope(source, args.audio_track)
    floor = env.noise_floor()
    silence_db = args.silence_db if args.silence_db is not None else floor + 5.0
    print(f"noise floor {floor:.1f} dBFS, silence threshold {silence_db:.1f} dBFS")

    spans = [words_for_range(words, a, b) for a, b in args.ranges] + list(args.word_ranges)
    cuts = []
    for a, b in spans:
        while words[a].get("type") != "word":
            a += 1
        while words[b].get("type") != "word":
            b -= 1
        t_in, db_in, kind_in = cut_in(env, words, a, silence_db)
        t_out, db_out, kind_out = cut_out(env, words, b, silence_db)
        spoken = [w["text"] for w in words[a:b + 1] if w.get("type") == "word"]
        cut = {
            "in": round(t_in, 4), "out": round(t_out, 4),
            "in_kind": kind_in, "out_kind": kind_out,
            "in_db": round(db_in, 1), "out_db": round(db_out, 1),
            "scribe_in": words[a]["start"], "scribe_out": words[b]["end"],
            "words": [a, b],
            "first_words": " ".join(spoken[:6]), "last_words": " ".join(spoken[-5:]),
        }
        cuts.append(cut)
        print(f"[{a}-{b}] in {cut['in']:9.3f} ({cut['in'] - cut['scribe_in']:+.3f} vs Scribe, {kind_in}, {db_in:.0f} dB)"
              f" | out {cut['out']:9.3f} ({cut['out'] - cut['scribe_out']:+.3f}, {kind_out}, {db_out:.0f} dB)"
              f" | {cut['first_words']} … {cut['last_words']}")

    risky = sum(1 for c in cuts if "coart" in (c["in_kind"], c["out_kind"]))
    if risky:
        print(f"{risky} cut(s) without a silence to land on (coart): listen to them or move the boundary")
    if args.json:
        args.json.write_text(json.dumps(cuts, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"wrote {args.json}")


if __name__ == "__main__":
    main()
