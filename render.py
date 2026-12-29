# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright>=1.49", "imageio-ffmpeg>=0.5"]
# ///
"""Saca el video de una animación (1080×1920, 60 fps).

  uv run render.py x-reco-cano                                 video en videos/x-reco-cano.mp4
  uv run render.py x-reco-cano --props '{"tit": "tu texto"}'   con tus textos y colores (los que se editan en la galería)
  uv run render.py x-reco-cano --props textos.json             lo mismo, leído de un archivo (lo más seguro en Windows)
  uv run render.py x-reco-cano --textos                        muestra qué textos se pueden cambiar
  uv run render.py x-reco-cano --foto 2.5                      solo un fotograma, para revisar antes

Las animaciones transparentes salen en .mov (ProRes 4444) para ponerlas encima de un video; las demás, en .mp4.
Opciones: --salida archivo · --fps 30 · --escala 2 (4K, mucho más lento) · --fondo "#00ff00" (una transparente sobre un color, en .mp4)
"""
import argparse, json, os, re, subprocess, sys, time, urllib.parse
from pathlib import Path
from fractions import Fraction
import imageio_ffmpeg
from playwright.sync_api import sync_playwright, Error

AQUI = Path(__file__).resolve().parent
COLECCION = {"x": "explica", "t": "textos", "r": "redes"}
if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("pieza"); ap.add_argument("--props", default="{}"); ap.add_argument("--textos", action="store_true")
ap.add_argument("--foto", type=float); ap.add_argument("--salida"); ap.add_argument("--fps", default="60")
ap.add_argument("--escala", type=float, default=1); ap.add_argument("--fondo", default="")
a = ap.parse_args()

carpeta = COLECCION.get(a.pieza.split("-")[0])
nombres = json.loads(re.search(r"\{.*\}", (AQUI / carpeta / "lista.js").read_text("utf-8")).group())["de"] if carpeta else {}
if a.pieza not in nombres: sys.exit(f"No existe «{a.pieza}». Los nombres están en la galería (index.html) y en cada lista.js.")
props = json.loads(a.props if a.props.lstrip().startswith("{") else Path(a.props).read_text("utf-8"))
url = (AQUI / carpeta / "pieza.html").as_uri() + "?" + urllib.parse.urlencode({"p": a.pieza, "render": "1", "props": json.dumps(props, ensure_ascii=False)})
OPCIONES = ["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none", "--hide-scrollbars"]


def abre(p):
    try: return p.chromium.launch(channel="chrome", args=OPCIONES)
    except Error: pass
    try: return p.chromium.launch(args=OPCIONES)
    except Error:
        print("No encontré Chrome: bajo el navegador de Playwright (solo la primera vez)…", flush=True)
        subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=True)
        return p.chromium.launch(args=OPCIONES)


with sync_playwright() as p:
    nav = abre(p)
    pg = nav.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=a.escala)
    errores = []
    pg.on("pageerror", lambda e: errores.append(str(e)))
    pg.goto(url)
    try: pg.wait_for_function("window.READY === true", timeout=60000)
    except Error: sys.exit("La animación no cargó. " + " · ".join(errores))
    textos = dict(pg.evaluate("n => V9.textos(n)", a.pieza))
    if a.textos:
        print(json.dumps(textos, ensure_ascii=False, indent=2)); sys.exit()
    raros = [k for k in props if k not in textos and k not in ("pal", "acento", "hold")]
    if raros: sys.exit(f"«{a.pieza}» no tiene {', '.join(raros)}. Se puede cambiar: {', '.join([*textos, 'pal'])}")
    if "pal" in props and not pg.evaluate("c => c in V9.PAL", props["pal"]): sys.exit("Ese color no existe. Hay: " + ", ".join(pg.evaluate("Object.keys(V9.PAL)")))
    transparente = pg.evaluate("n => !!V9.TODAS[n].def.sobre", a.pieza)
    if a.fondo: pg.evaluate("c => { document.body.style.background = c }", a.fondo)
    capa = transparente and not a.fondo
    foto = lambda: pg.screenshot(type="png", animations="disabled", caret="hide", omit_background=capa)
    dur = pg.evaluate("window.DUR")
    salida = Path(a.salida) if a.salida else AQUI / "videos" / (a.pieza + (".png" if a.foto is not None else ".mov" if capa else ".mp4"))
    salida.parent.mkdir(parents=True, exist_ok=True)
    if a.foto is not None:
        pg.evaluate("t => window.seek(t)", a.foto); salida.write_bytes(foto()); print("Listo:", salida); sys.exit()
    if capa and salida.suffix.lower() != ".mov": sys.exit("Esta animación es transparente: la salida tiene que ser .mov, o usa --fondo con un color.")
    fps = Fraction(a.fps); n = round(dur * fps); ritmo = f"{fps.numerator}/{fps.denominator}"
    if capa: codec = ["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le", "-c:v", "prores_ks", "-profile:v", "4444", "-vendor", "apl0"]
    else: codec = ["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-movflags", "+faststart"]
    ff = subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-f", "image2pipe", "-framerate", ritmo, "-c:v", "png", "-i", "-", *codec,
                           "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", str(salida)], stdin=subprocess.PIPE)
    t0 = time.time()
    for i in range(n):
        pg.evaluate("t => window.seek(t)", float(i / fps)); ff.stdin.write(foto())
        if i % 60 == 0: print(f"{i * 100 // n}%", flush=True)
    ff.stdin.close()
    if ff.wait() or errores: sys.exit("Falló al guardar el video. " + " · ".join(errores))
    print(f"Listo: {salida} ({float(dur):.1f} s de video, {time.time() - t0:.0f} s de espera)")
