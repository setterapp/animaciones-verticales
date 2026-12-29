# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""Baja respiraciones, saliva y ruidos en los huecos entre palabras. No toca la voz ni cambia la duración.

  uv run edicion/herramientas/respiraciones.py micro.m4a --transcript edit/transcripts/micro.json --salida micro-limpio.wav
"""
import argparse, json, subprocess, sys
from pathlib import Path
import numpy as np

SR, RAMPA = 48000, 0.03  # la bajada y la subida duran 30 ms, para que no se noten


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("audio"); ap.add_argument("--transcript", required=True); ap.add_argument("--salida", required=True)
    ap.add_argument("--baja", type=float, default=18, help="cuántos dB (por defecto 18)"); ap.add_argument("--hueco", type=float, default=0.22, help="solo huecos de al menos estos segundos"); o = ap.parse_args()
    if Path(o.salida).resolve() == Path(o.audio).resolve(): sys.exit("La salida no puede ser el mismo archivo.")
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", o.audio, "-map", "0:a:0", "-ac", "1", "-ar", str(SR), "-af", "highpass=f=80", "-f", "f32le", "-"], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(r.stderr.decode(errors="replace"))
    x = np.frombuffer(r.stdout, np.float32); dur = len(x) / SR
    P = [w for w in json.loads(Path(o.transcript).read_text("utf-8"))["words"] if w.get("type", "word") == "word" and w.get("start") is not None]
    if not P: sys.exit("La transcripción no tiene palabras.")
    # se deja aire a cada lado: los tiempos de la transcripción cortan antes la «s» final y empiezan tarde la inicial
    H = [(0, P[0]["start"] - 0.12)] + [(a["end"] + 0.12, b["start"] - 0.12) for a, b in zip(P, P[1:]) if b["start"] - a["end"] >= o.hueco] + [(P[-1]["end"] + 0.25, dur)]
    g, k, baja, n = np.ones(len(x), np.float32), int(RAMPA * SR), 10 ** (-o.baja / 20), 0
    for a, b in H:
        i, j = max(0, int(a * SR)), min(len(x), int(b * SR))
        if j - i < 2 * k + 1: continue
        g[i:j] = baja; g[i:i + k] = np.linspace(1, baja, k); g[j - k:j] = np.linspace(baja, 1, k); n += 1
    Path(o.salida).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", o.salida], input=(x * g).astype(np.float32).tobytes(), check=True)
    print(f"{n} huecos bajados {o.baja:g} dB → {o.salida} ({dur:.2f} s, igual que el original)")


main()
