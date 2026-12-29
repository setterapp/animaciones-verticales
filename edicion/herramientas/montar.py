# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "imageio-ffmpeg>=0.5"]
# ///
"""Une los pedazos que dejó cut_points.py --json en un video corrido: imagen al cuadro, sonido con fundidos y volumen parejo.

  uv run edicion/herramientas/montar.py cortes.json --video toma.mp4 --salida corte.mp4
  uv run edicion/herramientas/montar.py cortes.json --video camara.mp4 --audio micro.wav --desfase 6.735 --salida corte.mp4

Los tiempos de cortes.json son los del sonido que se transcribió. --desfase es el que imprime sincronizar.py.
El video HDR (el que graba un iPhone si no se le cambia el ajuste) se pasa a color normal.
"""
import argparse, json, math, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from fractions import Fraction
from pathlib import Path
import imageio_ffmpeg, numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from render import ETIQUETA, a_sdr, datos  # noqa: E402

FF, SR = imageio_ffmpeg.get_ffmpeg_exe(), 48000


def corre(*c, **k):
    r = subprocess.run([FF, "-hide_banner", "-nostats", "-y", *map(str, c)], capture_output=True, **k)
    if r.returncode: sys.exit("ffmpeg falló:\n" + r.stderr.decode(errors="replace")[-800:])
    return r


def mide(f, filtro=""):
    e = corre("-i", f, "-map", "0:a:0", "-af", filtro + "ebur128=peak=true", "-f", "null", "-").stderr.decode(errors="replace").split("Summary:")[-1]
    return float(re.search(r"I:\s*(-?[\d.]+)", e)[1]), float((re.search(r"Peak:\s*(-?[\d.]+)", e) or [0, "-99"])[1])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("cortes"); ap.add_argument("--video", required=True); ap.add_argument("--audio", help="el micro aparte; sin esto, el sonido del video"); ap.add_argument("--desfase", type=float, default=0)
    ap.add_argument("--salida", required=True); ap.add_argument("--formato", default="1080x1920", help="ancho x alto (por defecto 1080x1920)"); ap.add_argument("--centro", type=float, default=0.5, help="dónde está la cara a lo ancho, de 0 a 1, si hay que recortar los lados"); ap.add_argument("--fps", help="por defecto, los del video")
    ap.add_argument("--lufs", type=float, default=-14); ap.add_argument("--fundido", type=float, default=30, help="ms en cada corte"); o = ap.parse_args()
    C = json.loads(Path(o.cortes).read_text("utf-8")); d = datos(o.video); fps = Fraction(o.fps or d["ritmo"]); W, H = map(int, o.formato.lower().split("x")); salida = Path(o.salida)
    if salida.resolve() in (Path(o.video).resolve(), Path(o.audio or o.video).resolve()): sys.exit("La salida no puede ser uno de los originales.")
    salida.parent.mkdir(parents=True, exist_ok=True)
    for c in C:
        a, b = c["in"] + o.desfase, c["out"] + o.desfase
        if a < 0 or b > d["dur"] + 0.05: sys.exit(f"El pedazo {c['in']}–{c['out']} cae fuera del video ({d['dur']:.2f} s). Revisa el desfase.")

    # el sonido manda: se une con precisión de muestra y la imagen lo sigue, a menos de medio cuadro
    x = np.frombuffer(corre("-i", o.audio or o.video, "-map", "0:a:0", "-ac", 1, "-ar", SR, "-f", "f32le", "-").stdout, np.float32); k = int(o.fundido / 1000 * SR); S, finales, total = [], [0], 0
    for c in C:
        s = x[round(c["in"] * SR):round(c["out"] * SR)].copy(); m = min(k, len(s) // 2); r = np.sin(np.linspace(0, math.pi / 2, m)); s[:m] *= r; s[len(s) - m:] *= r[::-1]; S.append(s); total += len(s); finales.append(round(total / SR * fps))

    e = max(W / d["w"], H / d["h"]); w, h = math.ceil(d["w"] * e / 2) * 2, math.ceil(d["h"] * e / 2) * 2; izq = min(max(0, round(w * o.centro - W / 2)), w - W)
    imagen = f"{a_sdr(d)}fps={fps},scale={w}:{h}:flags=lanczos,crop={W}:{H}:{izq}:{(h - H) // 2},setsar=1,format=yuv420p{ETIQUETA}"
    with tempfile.TemporaryDirectory() as t:
        t = Path(t)
        def pedazo(i):
            n = finales[i + 1] - finales[i]
            if n < 1: return None
            corre("-ss", f"{C[i]['in'] + o.desfase:.4f}", "-i", o.video, "-an", "-vf", imagen, "-frames:v", n, "-c:v", "libx264", "-preset", "medium", "-crf", 16, "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-video_track_timescale", 90000, t / f"{i:04}.mp4")
            print(f"{i + 1}/{len(C)}", flush=True); return f"file '{i:04}.mp4'"
        with ThreadPoolExecutor(3) as ex: L = [p for p in ex.map(pedazo, range(len(C))) if p]
        (t / "lista.txt").write_text("\n".join(L)); (t / "voz.f32").write_bytes(np.concatenate(S).tobytes())
        corre("-f", "f32le", "-ar", SR, "-ac", 1, "-i", t / "voz.f32", "-c:a", "pcm_f32le", t / "voz.wav")
        lim = "alimiter=limit=0.8:level=false:latency=1,"; sube = o.lufs - mide(t / "voz.wav")[0]  # una sola ganancia para todo: no bombea
        for _ in range(2): sube += o.lufs - mide(t / "voz.wav", f"volume={sube}dB,{lim}")[0]
        corre("-f", "concat", "-safe", 0, "-i", t / "lista.txt", "-i", t / "voz.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", f"volume={sube}dB,{lim}aformat=channel_layouts=stereo", "-ar", SR, "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", salida)
    f, (I, P) = datos(salida), mide(salida)
    print(f"Listo: {salida} · {len(C)} pedazos · {f['dur']:.2f} s (previsto {total / SR:.2f}) · {I:.1f} LUFS, pico {P:.1f} dBTP")
    if sube > 25: print(f"Aviso: hubo que subir la voz {sube:.0f} dB; el ruido de la sala sube igual. Escúchalo.")


main()
