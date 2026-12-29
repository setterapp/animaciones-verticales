# /// script
# requires-python = ">=3.10"
# ///
"""Subtítulos cortos (1 a 3 palabras) con los tiempos del video ya cortado: un .srt y una animación transparente de este motor.

  uv run edicion/herramientas/subtitulos.py --transcript edit/transcripts/toma.json --cortes cortes.json --salida mias/subs
  uv run render.py mias/subs.js --sobre corte.mp4

Sin --cortes, los tiempos son los de la grabación entera. Lee el .srt completo y corrige las palabras mal oídas en --cambios:
un .json con {"como lo escribió": "como va"}.
"""
import argparse, json, re
from pathlib import Path

MULETILLAS = {"eh", "ehm", "em", "mmm", "mm", "hmm"}
# palabras que no conviene dejar al final de un subtítulo
FLOJAS = set("de la el que y a en un una los las del con por para mi tu su lo le se o es si te me no más al".split())
signos = ".,;:…\"«»"

PIEZA = """// Subtítulos hechos con edicion/herramientas/subtitulos.py. Cambia aquí el tamaño, la altura, los colores o la entrada.
estudio({ formato: %(formato)s }, V9 => {
  const SUBS = %(subs)s
  V9.pieza('subtitulos', 'mias', { sobre: true, hold: %(dura)s, s: %(s)s, y: %(y)s, c: '#ffffff', sombra: 'rgba(0,0,0,.6)' }, (g, t, p) => {
    const q = SUBS.find(q => t >= q[0] && t < q[1]); if (!q) return
    const s = g.cabe(q[2], V9.W * 0.76, p.s, 700), k = V9.pr(t, q[0], 0.08)
    g.c.save(); g.c.shadowColor = p.sombra; g.c.shadowBlur = s * 0.16; g.c.shadowOffsetY = s * 0.04
    g.txt(q[2], V9.W / 2, p.y, { s, w: 700, f: 'i', c: p.c, sc: V9.mix(0.94, 1, k) }); g.c.restore()
  })
})
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("--transcript", required=True); ap.add_argument("--cortes"); ap.add_argument("--salida", required=True, help="sin extensión")
    ap.add_argument("--cambios"); ap.add_argument("--letras", type=int, default=16, help="máximo por subtítulo"); ap.add_argument("--mayusculas", action="store_true", help="dejarlas como en la transcripción")
    ap.add_argument("--formato", default="9:16", help="el del video: 9:16, 4:5, 1:1, 16:9 o ancho x alto"); ap.add_argument("--y", type=int, help="altura del centro del texto"); ap.add_argument("--s", type=int, default=76, help="tamaño"); o = ap.parse_args()
    T = json.loads(Path(o.transcript).read_text("utf-8"))["words"]; cambios = json.loads(Path(o.cambios).read_text("utf-8")) if o.cambios else {}
    W, antes = [], 0.0
    if o.cortes:
        for c in json.loads(Path(o.cortes).read_text("utf-8")):
            W += [{"t": w["text"].strip(), "a": antes + max(0, w["start"] - c["in"]), "b": antes + min(c["out"], w["end"]) - c["in"], "pieza": c["in"]} for w in T[c["words"][0]:c["words"][1] + 1] if w.get("type", "word") == "word"]; antes += c["out"] - c["in"]
    else: W = [{"t": w["text"].strip(), "a": w["start"], "b": w["end"], "pieza": 0} for w in T if w.get("type", "word") == "word"]; antes = W[-1]["b"] + 0.5

    pelada = lambda s: s.strip(signos + "?!¿¡").lower()
    L = []
    for w in W:
        if w["t"].endswith("-") or pelada(w["t"]) in MULETILLAS or not pelada(w["t"]) or (L and pelada(L[-1]["t"]) == pelada(w["t"]) and w["a"] - L[-1]["b"] < 0.6): continue  # cortadas, muletillas y repetidas
        if w["t"].startswith("%") and L: L[-1] = {**L[-1], "t": L[-1]["t"].rstrip(signos) + w["t"], "b": w["b"]}; continue
        L.append(w)
    fijas = {v.lower() for f in cambios.values() for v in f.split()}
    def limpia(ws):
        s = " ".join(re.sub(f"[{signos}](?!\\d)", "", w["t"]) for w in ws)
        if not o.mayusculas: s = " ".join(x if x.strip("¿?¡!").isupper() and len(x.strip("¿?¡!")) > 1 else x.lower() for x in s.split())
        for a, b in cambios.items(): s = re.sub(rf"(?i)(?<!\w){re.escape(a)}(?!\w)", lambda _: b, s)
        return s

    # cada frase se parte por donde menos molesta: sin dejar una palabra floja al final ni una sola suelta
    def costo(ws, fin): n, s = len(ws), limpia(ws); return (n - 3) * 9 * (n > 3) + max(0, len(s) - o.letras) * (2 if n > 1 else 0) + 4 * (not fin and pelada(ws[-1]["t"]) in FLOJAS) + 3 * (n == 1 and len(s) < 9) + 1
    def parte(F):
        m = [(0, 0)]
        for b in range(1, len(F) + 1): m.append(min((m[a][0] + costo(F[a:b], b == len(F)), a) for a in range(max(0, b - 4), b)))
        b, R = len(F), []
        while b: a = m[b][1]; R.insert(0, F[a:b]); b = a
        return R

    C, F = [], []
    for w, sig in zip(L, L[1:] + [None]):
        F.append(w)
        if sig is None or w["t"][-1] in ".,?!;:…" or sig["a"] - w["b"] > 0.35: C += [[ws[0]["a"], ws[-1]["b"] + 0.15, limpia(ws)] for ws in parte(F)]; F = []
    for c, d in zip(C, C[1:]): c[1] = d[0] if d[0] - c[1] < 0.6 else c[1]  # sin parpadeos entre uno y otro
    C[-1][1] = min(C[-1][1], antes); C = [[round(a, 3), round(b, 3), s] for a, b, s in C]

    f = Path(o.salida); f.parent.mkdir(parents=True, exist_ok=True)
    h = lambda t: f"{int(t // 3600):02}:{int(t // 60 % 60):02}:{int(t % 60):02},{min(999, round(t % 1 * 1000)):03}"
    f.with_suffix(".srt").write_text("\n".join(f"{i}\n{h(a)} --> {h(b)}\n{s}\n" for i, (a, b, s) in enumerate(C, 1)), "utf-8")
    m = re.fullmatch(r"(\d+)x(\d+)", o.formato); alto = int(m[2]) if m else {"9:16": 1920, "4:5": 1350, "1:1": 1080, "16:9": 1080}[o.formato]
    f.with_suffix(".js").write_text(PIEZA % {"formato": f"[{m[1]}, {m[2]}]" if m else f"'{o.formato}'", "subs": json.dumps(C, ensure_ascii=False).replace("], [", "],\n    ["), "dura": round(antes, 3), "s": o.s, "y": o.y or round(alto * (0.6 if alto > 1080 else 0.86))}, "utf-8")
    print(f"{len(C)} subtítulos → {f.with_suffix('.srt')} y {f.with_suffix('.js')}\n\nLéelos de corrido:\n" + " / ".join(c[2] for c in C))


main()
