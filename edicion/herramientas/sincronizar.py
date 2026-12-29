# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy"]
# ///
"""Calza el micro aparte con la cámara comparando el sonido de los dos.

  uv run edicion/herramientas/sincronizar.py camara.mp4 micro.m4a

Imprime el desfase: segundo de la cámara = segundo del micro + desfase. Es lo que pide montar.py en --desfase.
"""
import argparse, subprocess, sys
import numpy as np


def sonido(f, ritmo=8000):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-map", "0:a:0", "-ac", "1", "-ar", str(ritmo), "-f", "f32le", "-"], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f"No pude leer el sonido de {f}: {r.stderr.decode(errors='replace').strip()[-200:]}")
    return np.frombuffer(r.stdout, np.float32)


def volumen(x, paso):
    """La silueta del volumen: se parece en los dos micros aunque suenen distinto."""
    n = len(x) // paso; e = np.log(np.sqrt((x[:n * paso].reshape(n, paso) ** 2).mean(1)) + 1e-4)
    return (e - e.mean()) / (e.std() + 1e-9)


def desfase(cam, mic, ritmo=8000):
    a, b = volumen(cam, 40), volumen(mic, 40)  # cada 5 ms
    n = 1 << int(np.ceil(np.log2(len(a) + len(b)))); c = np.fft.irfft(np.fft.rfft(a, n) * np.conj(np.fft.rfft(b, n)), n)
    k = np.concatenate([np.arange(len(a)), np.arange(-len(b) + 1, 0)]); c = np.concatenate([c[:len(a)], c[-(len(b) - 1):]])
    junto = np.minimum(len(a), len(b) + k) - np.maximum(0, k); v = np.where(junto > min(len(a), len(b)) * 0.3, c / np.maximum(junto, 1), -1)
    i = int(np.argmax(v)); d = int(k[i])
    # parecido con el segundo mejor calce, lejos del primero: si empatan, no hay que fiarse
    lejos = np.abs(k - d) > 100; return d * 0.005, float(v[i]), float(v[lejos].max()) if lejos.any() else 0.0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("camara"); ap.add_argument("micro"); o = ap.parse_args()
    d, p, q = desfase(sonido(o.camara), sonido(o.micro))
    print(f"desfase {d:+.3f} s   parecido {p:.2f} (el segundo mejor calce da {q:.2f})")
    if p < 0.4 or p - q < 0.1: print("No es seguro: puede que no sean la misma toma. Compruébalo mirando los labios en un tramo."); sys.exit(1)
