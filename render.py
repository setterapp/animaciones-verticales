# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright>=1.49", "imageio-ffmpeg>=0.5"]
# ///
"""Busca, copia, revisa y saca en video las animaciones, las de la galería y las que escribas tú.

  uv run render.py --buscar "reloj espera"                 animaciones que muestran eso
  uv run render.py x-reco-cano --textos                    qué textos trae
  uv run render.py x-reco-cano --props '{"tit": "Hola"}'   el video, con tus textos y colores
  uv run render.py x-reco-cano --sobre toma.mp4 --en 3.5   puesta encima de tu video desde el segundo 3,5
  uv run render.py --copiar x-reco-cano mi-cano            copia el código a mias/mi-cano.js, para cambiar lo que quieras
  uv run render.py mias/mi-cano.js                         el video de un archivo tuyo (puede estar en cualquier carpeta)

Para revisar antes de sacar el video:
  --hoja 12          12 fotogramas repartidos en una sola imagen (con --desde y --hasta, solo un tramo)
  --foto 2.5         un fotograma entero
  --ver              abre la vista previa en el navegador
  --borrador         video rápido, a media resolución

Los .js van con estudio({ … }, V9 => { … }): ver GUIA.md. Lo transparente sale en .mov (ProRes 4444); lo demás, en .mp4.
"""
import argparse, base64, difflib, json, os, re, shutil, subprocess, sys, tempfile, time, unicodedata, urllib.parse, urllib.request, webbrowser
from fractions import Fraction
from pathlib import Path

AQUI = Path(__file__).resolve().parent
COLECCION = {"x": "explica", "t": "textos", "r": "redes"}
OPCIONES = ["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none", "--hide-scrollbars", "--allow-file-access-from-files"]
if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")


def lista(col): return json.loads(re.search(r"\{.*\}", (AQUI / col / "lista.js").read_text("utf-8")).group())
def llano(s): return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))
def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def busca(q, transparentes):
    pal, R = [w for w in re.findall(r"\w+", llano(q)) if len(w) > 2 or w.isdigit()], []
    for col in COLECCION.values():
        L = lista(col)
        for n, x in L["piezas"].items():
            if transparentes and not x.get("sobre"): continue
            que, resto = llano(x["que"]), llano(" ".join([n, *L["familias"][x["fam"]], x["textos"]]))
            v = sum(3 * bool(re.search(r"\b" + p[:6], que)) + bool(re.search(r"\b" + p[:6], resto)) for p in pal)
            if v: R.append((v, n, x))
    if not pal:
        for col in COLECCION.values(): print(f"\n{col}/"); [print(f"  {t}: {q}") for t, q in lista(col)["familias"].values()]
        return
    R.sort(key=lambda r: (-r[0], r[1])); print(f"{len(R)} con eso" + (", las 25 más cercanas:" if len(R) > 25 else ":"))
    if len(R) < 5: print("La galería va de mensajes, ventas y equipos. Para otro tema busca el gesto (abre, crece, cae, se llena) y cámbiale el dibujo, o hazla desde cero.")
    for _, n, x in R[:25]: print(f"  {n}  ({x['hold']:g} s{', transparente' if x.get('sobre') else ''}) {x['que']}")


def declara(c):
    """Los nombres que crea un `const a = …, b = …`, sin mirar adentro de paréntesis ni de textos."""
    if not re.match(r"  const \w", c): return []
    c = re.sub(r"'(?:\\.|[^'\\\n])*'|\"(?:\\.|[^\"\\\n])*\"|`(?:\\.|[^`\\])*`", "0", c); R, hondo, i = [], 0, 7
    if m := re.match(r"\s*(\w+) =", c[i:]): R.append(m[1])
    for i, x in enumerate(c):
        hondo += (x in "([{") - (x in ")]}")
        if x == "," and not hondo and (m := re.match(r"\s*(\w+) =(?![=>])", c[i + 1:])): R.append(m[1])
    return R


def recorta(txt, pieza):
    """Deja la pieza elegida y las ayudas que usa: saca las demás piezas y lo que ya nadie nombra. El código viene en tramos con dos espacios de sangría."""
    corta = pieza.split("-", 2)[-1]; L = txt.rstrip().split("\n"); T, t = [], []
    for l in L[1:]:
        if re.match(r"  [^\s)}\]]", l) and t and not all(x.startswith("  //") for x in t): T.append(t); t = []
        t.append(l)
    T.append(t); tramo = lambda t: "\n".join(t); codigo = lambda t: "\n".join(x for x in t if not x.lstrip().startswith("//"))
    mia = lambda s: re.search(rf"['\"`]({re.escape(pieza)}|{re.escape(corta)})['\"`]", s)
    fin = T.pop(); k = max(i for i, l in enumerate(fin) if l.startswith("  ")) + 1; T.append(fin[:k]); fin = fin[k:]  # el cierre del archivo se queda; la última pieza se mira como las demás
    while True:
        def usado(t):
            c = codigo(t).lstrip("\n"); resto = "\n".join(codigo(x) for x in [[L[0]], *T, fin] if x is not t)
            if mia(c): return True
            if m := re.match(r"  \w+\(['\"`]([^'\"`]+)", c): return bool(re.search(rf"['\"`]{re.escape(m[1])}['\"`]", resto))
            if c.startswith("  {"): return False
            nombres = declara(c); return not nombres or any(re.search(rf"(?<![\w$]){re.escape(n)}(?![\w$])", resto) for n in nombres)
        q = [t for t in T if usado(t)]
        if len(q) == len(T): break
        T = q
    return "\n".join([L[0], *map(tramo, T), tramo(fin)])


class Pagina:
    """La pieza abierta en un Chrome sin ventana."""
    def __init__(s, nav, pieza, props, escala=1, mb=0, otra="", base="", anota=False):
        s.tmp, s.info, s.avisos, s.errores = None, {}, [], []
        s.pg = nav.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=escala)
        s.pg.on("pageerror", lambda e: s.errores.append(str(e)))
        s.pg.on("console", lambda m: m.type in ("warning", "error") and m.text not in s.avisos and "Failed to load" not in m.text and "willReadFrequently" not in m.text and s.avisos.append(m.text))
        s.pg.expose_function("__video", s.cuadros)
        q = {"p": pieza, "render": "1", "props": json.dumps(props, ensure_ascii=False), "mb": mb or "", "n": otra or "", "base": base, **({"anota": 1} if anota else {})}
        s.pg.goto((AQUI / "estudio.html").as_uri() + "?" + urllib.parse.urlencode(q))
        s.pg.wait_for_function("window.READY || window.ROTO", timeout=120000)
        roto = s.pg.evaluate("window.ROTO")
        if roto: raise SystemExit("No se pudo abrir: " + " · ".join(dict.fromkeys([roto, *s.errores])))
        s.w, s.h, s.dur, s.sobre, s.audio = s.pg.evaluate("[ESTUDIO.W, ESTUDIO.H, ESTUDIO.D, ESTUDIO.sobre, ESTUDIO.audio || null]")
        s.pg.set_viewport_size({"width": s.w, "height": s.h})

    def ve(s, t):
        try: s.pg.evaluate("t => window.seek(t)", t)
        except Exception as e: raise SystemExit(f"Se rompió en el segundo {t:.2f}: " + str(e).split("\n")[0].replace("Page.evaluate: ", ""))

    def foto(s, capa): return s.pg.screenshot(type="png", animations="disabled", caret="hide", omit_background=capa)

    def cuadros(s, url, trozo):
        """Cuadros exactos de un video, de a 60. trozo -1 = sus datos."""
        f = Path(urllib.request.url2pathname(urllib.parse.urlparse(url).path)); s.tmp = s.tmp or Path(tempfile.mkdtemp(prefix="animaciones-"))
        if not f.exists(): raise FileNotFoundError(f"no encuentro el video {f}")
        v = s.info.setdefault(url, datos(f))
        if trozo < 0: return v
        d = s.tmp / f"{list(s.info).index(url)}-{trozo}"; d.mkdir(exist_ok=True)
        for viejo in sorted(s.tmp.glob(f"{list(s.info).index(url)}-*"), key=lambda p: p.stat().st_mtime)[:-4]: shutil.rmtree(viejo)
        fps = Fraction(v["ritmo"]); ini = max(0, float((trozo * 60 - 0.5) / fps))
        subprocess.run([ffmpeg(), "-y", "-v", "error", "-ss", f"{ini:.6f}", "-i", str(f), "-vf", f"{a_sdr(v)}scale=in_color_matrix={v['matriz']}:out_color_matrix=bt601:out_range=pc:flags=accurate_rnd+full_chroma_int,format=yuvj444p", "-fps_mode", "passthrough", "-frames:v", "60", "-q:v", "2", str(d / "%03d.jpg")], check=True)
        return [p.as_uri() for p in sorted(d.glob("*.jpg"))]

    def cierra(s):
        s.pg.close()
        if s.tmp: shutil.rmtree(s.tmp, ignore_errors=True)


def datos(f):
    """Tamaño, cuadros por segundo y duración de un video, leídos de lo que dice ffmpeg."""
    e = subprocess.run([ffmpeg(), "-hide_banner", "-i", str(f)], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    v = re.search(r"Stream #.*Video:.*", e)
    if not v: raise SystemExit(f"{f} no es un video que pueda leer.")
    w, h = map(int, re.search(r"(\d{2,5})x(\d{2,5})", v[0]).groups()); fps = float(re.search(r"([\d.]+) fps", v[0])[1]); giro = re.search(r"rotation of (-?[\d.]+)", e)
    if giro and abs(round(float(giro[1]))) % 180 == 90: w, h = h, w
    ritmo = next((r for r in (Fraction(24000, 1001), Fraction(30000, 1001), Fraction(60000, 1001), Fraction(120000, 1001)) if abs(float(r) - fps) < 0.006), Fraction(fps).limit_denominator(100))
    hh, mm, ss = re.search(r"Duration: (\d+):(\d+):([\d.]+)", e).groups(); dur = int(hh) * 3600 + int(mm) * 60 + float(ss)
    return {"w": w, "h": h, "fps": float(ritmo), "ritmo": str(ritmo), "dur": dur, "n": max(1, round(dur * float(ritmo))), "matriz": "bt709" if "bt709" in v[0] or min(w, h) >= 720 else "bt601", "audio": "Audio:" in e, "hdr": "arib-std-b67" in v[0] or "smpte2084" in v[0]}


ETIQUETA = ",setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709"  # sin esto el archivo sale sin decir su color y cada reproductor lo interpreta a su manera


def a_sdr(d):
    """El paso que lleva un video HDR (iPhone, por ejemplo) a color normal; nada si ya lo es."""
    return "zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:param=0.8:desat=0,zscale=t=bt709:m=bt709:r=tv," if d["hdr"] else ""


def abre(p):
    from playwright.sync_api import Error
    for canal in ({"channel": "chrome"}, {}):
        try: return p.chromium.launch(args=OPCIONES, **canal)
        except Error: pass
    print("No encontré Chrome: bajo el navegador de Playwright (solo la primera vez)…", flush=True)
    subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=True)
    return p.chromium.launch(args=OPCIONES)


def parecido(a, b):
    """Iguales salvo el borde de las letras, que cambia un poco de una pasada a otra."""
    for x, y in zip(a, b):
        x, y = base64.b64decode(x), base64.b64decode(y)
        if sum(abs(i - j) > 40 for i, j in zip(x, y)) > len(x) * 0.002: return False
    return True


def copia(nav, de, como):
    if not re.fullmatch(r"[\w-]+", como) or re.match(r"[xtr]-", como): raise SystemExit("El nombre nuevo va con letras, números y guiones, sin empezar por x-, t- ni r-.")
    destino = AQUI / "mias" / f"{como}.js"
    if destino.exists(): raise SystemExit(f"Ya existe {destino}. Elige otro nombre.")
    destino.parent.mkdir(exist_ok=True); col = COLECCION[de[0]]; archivo = f"{col}/piezas/{lista(col)['de'][de]}"; txt = (AQUI / archivo).read_text("utf-8")
    cab = f"// Copia de «{de}» ({archivo}). Es tuya: cambia textos, tiempos, dibujos o colores. Ayudas disponibles: {col}/ESTILO.md y GUIA.md\n// Para acelerarla o frenarla entera, agrega velocidad: 1.3 al lado de hold. Aquí también puedes registrar otras piezas tuyas\n// La función de la pieza recibe g (el lienzo), t (segundos), p (los textos de arriba) y D (la duración, que es hold).\nestudio({{ kit: '{col}', formato: '9:16' }}, V9 => {{\nV9.solo('{de}', '{como}')\n"
    huella = "ESTUDIO.huella([.08, .3, .55, .8, .97])"; o = Pagina(nav, de, {}); bien = o.pg.evaluate(huella); o.cierra()
    for codigo in (recorta(txt, de), txt.rstrip()):  # la versión corta solo se queda si pinta exactamente lo mismo
        destino.write_text(cab + codigo + "\n})\n", "utf-8")
        try: c = Pagina(nav, destino.as_uri(), {}); igual = parecido(c.pg.evaluate(huella), bien); c.cierra()
        except (SystemExit, Exception): igual = False  # le faltó algo: sigue con el archivo entero
        if igual: print(f"Listo: {destino} ({len(codigo.splitlines())} líneas, se ve igual que la original)\nPara sacarla: uv run render.py mias/{como}.js"); return
    destino.unlink(); raise SystemExit("No pude hacer una copia que se vea igual.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pieza", nargs="?", help="nombre de una animación, o la ruta de un .js tuyo"); ap.add_argument("--props", default="{}", help="JSON o ruta de un .json con textos, pal, hold, letras…")
    ap.add_argument("--buscar", metavar="PALABRAS", help='con "" muestra los temas'); ap.add_argument("--transparentes", action="store_true", help="con --buscar, solo las transparentes")
    ap.add_argument("--copiar", nargs=2, metavar=("PIEZA", "NOMBRE")); ap.add_argument("--textos", action="store_true"); ap.add_argument("--colores", action="store_true", help="qué colores usa, para cambiarlos con colores")
    ap.add_argument("--foto", type=float, metavar="SEG"); ap.add_argument("--hoja", type=int, metavar="N"); ap.add_argument("--desde", type=float, default=0); ap.add_argument("--hasta", type=float); ap.add_argument("--ver", action="store_true")
    ap.add_argument("--otra", metavar="NOMBRE", help="si tu .js tiene varias piezas, cuál (por defecto, la última)")
    ap.add_argument("--salida"); ap.add_argument("--fps"); ap.add_argument("--escala", type=float, help="2 = 4K, mucho más lento"); ap.add_argument("--borrador", action="store_true")
    ap.add_argument("--fondo", default="", help="color detrás de una transparente"); ap.add_argument("--sobre", metavar="VIDEO", help="poner la animación encima de este video"); ap.add_argument("--en", type=float, default=0, metavar="SEG"); ap.add_argument("--audio", help="sonido para el video")
    a = ap.parse_args()
    if a.buscar is not None: return busca(a.buscar, a.transparentes)
    if not a.pieza and not a.copiar: return ap.print_help()

    # qué se abre: un archivo propio o una pieza de la galería
    pieza = a.pieza or a.copiar[0]; propio = next((f.resolve() for f in (Path(pieza), AQUI / pieza, AQUI / "mias" / pieza, AQUI / "mias" / f"{pieza}.js") if f.suffix == ".js" and f.is_file()), None)
    if not propio:
        nombres = [n for c in COLECCION.values() for n in lista(c)["de"]]
        if pieza not in nombres: raise SystemExit(f"No existe «{pieza}». " + (f"¿Será {' o '.join(cerca)}? " if (cerca := difflib.get_close_matches(pieza, nombres, 3)) else "") + 'Busca con: uv run render.py --buscar "…"')
    props = json.loads(a.props if a.props.lstrip().startswith("{") else Path(a.props).read_text("utf-8")); base = (propio.parent if propio else Path.cwd()).as_uri() + "/"; nombre = propio.stem if propio else pieza
    if a.sobre and not Path(a.sobre).is_file(): raise SystemExit(f"No encuentro el video {a.sobre}")
    if a.ver:
        q = urllib.parse.urlencode({"p": propio.as_uri() if propio else pieza, "props": json.dumps(props, ensure_ascii=False), "base": base, "n": a.otra or ""}); f = AQUI / "videos" / f"ver-{nombre}.html"; f.parent.mkdir(exist_ok=True)
        f.write_text(f'<!doctype html><meta charset="utf-8"><title>{nombre}</title><script>location.replace({json.dumps((AQUI / "estudio.html").as_uri() + "?" + q)})</script>', "utf-8"); webbrowser.open(f.as_uri()); print("Vista previa:", f, "(al cambiar el archivo, recarga la página)"); return

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        nav = abre(p)
        if a.copiar: return copia(nav, *a.copiar)
        base_v = datos(Path(a.sobre)) if a.sobre else None; escala = a.escala or (0.5 if a.borrador else 1); fps = Fraction(a.fps) if a.fps else Fraction(base_v["ritmo"]) if base_v else Fraction(30 if a.borrador else 60)
        g = Pagina(nav, propio.as_uri() if propio else pieza, props, escala, 2 if a.borrador else 0, a.otra, base)
        if base_v and not a.escala: g.cierra(); g = Pagina(nav, propio.as_uri() if propio else pieza, props, min(base_v["w"] / g.w, base_v["h"] / g.h) * (0.5 if a.borrador else 1), 2 if a.borrador else 0, a.otra, base)
        textos = dict(g.pg.evaluate("ESTUDIO.I.textos(ESTUDIO.n)"))
        if a.textos: return print(json.dumps(textos, ensure_ascii=False, indent=2))
        if a.colores:
            g.cierra(); g = Pagina(nav, propio.as_uri() if propio else pieza, props, 1, 0, a.otra, base, True); print('Del más usado al menos. Se cambian con --props \'{"colores": {"#viejo": "#nuevo"}}\'')
            for c, n, papel in g.pg.evaluate("ESTUDIO.usados()")[:16]: print(f"  {c}  {'pal: ' + ', '.join(papel) if papel else ''}")
            return
        # lo que no reconozco se avisa, no se prohíbe: un archivo propio puede leer lo que quiera
        raros = [k for k in props if k not in textos and k not in ("pal", "acento", "hold", "letras", "colores", "velocidad", "sobre", "deriva", "sale", "muestras") and k not in g.pg.evaluate("Object.keys(ESTUDIO.I.TODAS[ESTUDIO.n].def)")]
        if raros: print(f"Aviso: «{nombre}» no usa {', '.join(raros)}. Trae: {', '.join([*textos, 'pal', 'colores', 'velocidad', 'letras'])}", flush=True)
        if isinstance(props.get("pal"), str) and not g.pg.evaluate("c => c in ESTUDIO.I.PAL", props["pal"]): raise SystemExit('Ese color no existe. Usa los tuyos, {"pal": {"bg": "#101010", "tx": "#ffffff", "ac": "#ff4a3d"}}, o uno de estos: ' + ", ".join(g.pg.evaluate("Object.keys(ESTUDIO.I.PAL)")))
        carpeta = AQUI / "videos" if not propio or AQUI in propio.parents else propio.parent; capa = g.sobre and not a.fondo
        def sale(ext):
            s = Path(a.salida) if a.salida else carpeta / (nombre + ext); s.parent.mkdir(parents=True, exist_ok=True); return s
        def avisa(): [print("Aviso:", x[:300], flush=True) for x in [*g.avisos, *g.errores][:8]]
        if a.fondo: g.pg.evaluate("c => { document.body.style.background = c }", a.fondo)
        toma = {"ruta": Path(a.sobre).resolve().as_uri(), "w": base_v["w"], "h": base_v["h"], "en": a.en, "desde": a.desde} if a.sobre else None
        if a.hoja:
            s = sale("-hoja.png"); s.write_bytes(base64.b64decode(g.pg.evaluate("([n, a, b, toma]) => ESTUDIO.hoja(n, a, b ?? undefined, toma)", [a.hoja, a.desde, a.hasta, toma]))); avisa(); return print("Listo:", s)
        if a.foto is not None:
            s = sale(f"-{a.foto:g}s.png")
            if toma: s.write_bytes(base64.b64decode(g.pg.evaluate("([t, toma]) => ESTUDIO.foto(t, toma)", [a.foto, toma])))
            else: g.ve(a.foto); s.write_bytes(g.foto(capa))
            avisa(); return print("Listo:", s)

        # ── el video
        s = sale(".mov" if capa and not a.sobre else ".mp4")
        if capa and not a.sobre and s.suffix.lower() != ".mov": raise SystemExit("Es transparente: la salida tiene que ser .mov, o usa --fondo con un color o --sobre con un video.")
        if a.sobre and Path(a.sobre).resolve() == s.resolve(): raise SystemExit("La salida no puede ser el mismo archivo que --sobre.")
        ini, fin = a.desde, min(g.dur, a.hasta or g.dur); n = max(1, round((fin - ini) * fps)); ritmo = f"{fps.numerator}/{fps.denominator}"; local = lambda f: str(Path(urllib.request.url2pathname(urllib.parse.urlparse(urllib.parse.urljoin(base, f)).path))) if not os.path.isabs(f) else f
        ent = ["-f", "image2pipe", "-framerate", ritmo, "-c:v", "png", "-i", "-"]; filtros, sonidos = [], []; total = float(n / fps)
        if a.sobre:
            ent += ["-i", a.sobre]; total = base_v["dur"]; bw, bh = (base_v["w"] // 4 * 2, base_v["h"] // 4 * 2) if a.borrador else (base_v["w"], base_v["h"]); chica = f",scale={bw}:{bh}" if a.borrador else ""; x, y = round((bw - g.w * g.pg.evaluate("devicePixelRatio")) / 2), round((bh - g.h * g.pg.evaluate("devicePixelRatio")) / 2)
            filtros.append(f"[0:v]format=gbrap,scale=out_color_matrix={base_v['matriz']}:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuva444p,setpts=PTS+{a.en}/TB[c];[1:v]{a_sdr(base_v)}setpts=PTS-STARTPTS{chica}[f];[f][c]overlay={x}:{y}:eof_action=pass:format=auto,format=yuv420p{ETIQUETA}[v]")
            if base_v["audio"]: sonidos.append({"i": 1})
        else: filtros.append("[0:v]scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=" + ("yuva444p10le" if capa else "yuv420p") + ETIQUETA + "[v]")
        for x in ([] if g.audio is None else g.audio if isinstance(g.audio, list) else [g.audio]) + ([str(Path(a.audio).resolve())] if a.audio else []):
            x = {"src": x} if isinstance(x, str) else x; f = local(x["src"])
            if not os.path.exists(f): raise SystemExit(f"No encuentro el sonido {f}")
            sonidos.append({**x, "i": sum(e == "-i" for e in ent)}); ent += ["-i", f]
        for j, x in enumerate(sonidos):
            d, h = x.get("desde", 0), x.get("hasta"); en = x.get("en", 0) + (a.en if a.sobre and "src" in x else 0) - (0 if a.sobre else ini)
            if en < 0: d -= en; en = 0
            filtros.append(f"[{x['i']}:a]atrim={d}" + (f":{h}" if h else "") + f",asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,volume={x.get('volumen', 1)},adelay={round(en * 1000)}:all=1[a{j}]")
        if sonidos: filtros.append("".join(f"[a{j}]" for j in range(len(sonidos))) + f"amix={len(sonidos)}:normalize=0:duration=longest,apad[a]")
        codec = ["-c:v", "prores_ks", "-profile:v", "4444", "-vendor", "apl0"] if capa and not a.sobre else ["-c:v", "libx264", "-preset", "veryfast" if a.borrador else "medium", "-crf", "23" if a.borrador else "16", "-movflags", "+faststart"]
        ff = subprocess.Popen([ffmpeg(), "-y", "-v", "error", *ent, "-filter_complex", ";".join(filtros), "-map", "[v]", *(["-map", "[a]", "-c:a", "aac", "-b:a", "256k"] if sonidos else []), *codec, "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-t", f"{total:.4f}", str(s)], stdin=subprocess.PIPE)
        t0 = time.time()
        try:
            for i in range(n):
                g.ve(ini + float(i / fps)); ff.stdin.write(g.foto(capa))
                if i % 60 == 0: print(f"{i * 100 // n}%", flush=True)
            ff.stdin.close()
        except (BrokenPipeError, OSError): pass
        except SystemExit: ff.kill(); s.unlink(missing_ok=True); raise
        if ff.wait(): raise SystemExit("ffmpeg no pudo guardar el video (el motivo está arriba).")
        avisa(); g.cierra(); print(f"Listo: {s} ({total:.1f} s de video, {time.time() - t0:.0f} s de espera)")


if __name__ == "__main__": main()
