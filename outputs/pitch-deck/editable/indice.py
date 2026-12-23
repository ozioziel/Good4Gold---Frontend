"""Escribe videos/indice-clips.md con la duración y el audio reales de cada clip. Uso: python -I editable/indice.py (desde pitch-deck/)."""
import io
import json
import subprocess
from pathlib import Path

V = Path("videos")


def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


def con_audio(f):
    return subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip() != ""


pz = json.load(open(V / "editable-entrevistas" / "piezas.json", encoding="utf-8"))
USOS = {
    "portada-oro": ("1 · Portada", "Inicio real: gotas de oro forman el lingote"),
    "necesidad-mercurio": ("2 · N · Necesidad", "Inicio real: gotas de mercurio, paisaje minero y bajo el agua (ilustrativo)"),
    "informate-cartas": ("3 · A · Propuesta", "Infórmate corregido: una carta por pantalla, filtros y transición"),
    "mapa-tres-senales": ("4 · A · Tres señales", "Mapa: buscar, tarjeta del lugar y las tres señales desplegadas"),
    "entrevistas-corto": ("5 · A · Con quién la probamos", "Clips 01 + 03 seguidos (médica y estudiante de enfermería)"),
    "qr-sin-internet": ("6 · A · En terreno", "Simular sin conexión, publicar y QR con los datos del reporte"),
    "donaciones-hitos": ("7 · B · Beneficio por costo", "Oro → agua → brote, causa, monto y confirmación (aporte simulado)"),
    "laboratorio-satelite": ("8 · C · Competencia", "Prioridad por tramo (Gold2Risk v0) y comparador Sentinel-2 2016 ↔ 2025"),
    "solucion-globo": ("9 · Cierre", "Globo con Bolivia y los cuatro caminos de la solución"),
    "entrevistas-compilado": ("11 · R2", "Compilado de los tres testimonios"),
    "laboratorio-zona": ("12 · R3", "Dibujar una zona y obtener su informe con fuentes y limitaciones"),
    "mapa-pedir-analisis": ("— (libre)", "Publicar y pedir un análisis desde el mapa"),
}
o = ["# Índice de clips del pitch deck", "",
     "Capturas animadas reales de la plataforma (`gold2life.bell7738.com`; Infórmate grabado en local con la corrección), 1920×1080, 30 fps, H.264. "
     "Los clips visuales **no tienen audio** (para hablar encima); los de entrevistas conservan el **audio original**.", "",
     "| Clip | Duración | Audio | Dónde se usa | Qué muestra |", "|---|---|---|---|---|"]
for f in sorted(V.glob("*.mp4")):
    n = f.stem
    uso, que = USOS.get(n, ("—", ""))
    if n.startswith(("01-", "02-", "03-")):
        c = next(c for c in pz["piezas"] if c["id"] == n)
        uso, que = "Entrevistas (alternativa al compilado)", f"{c['quien']} · «{c['cita']}» · origen {c['origen']}"
    o.append(f"| `{f.name}` | {dur(f):.1f} s | {'original' if con_audio(f) else 'sin audio'} | {uso} | {que} |")
o += ["", "## Bloque de entrevistas", "",
      f"- `entrevistas-compilado.mp4`: {pz['total']:.1f} s (tres frases). Alternativa: los clips sueltos `01`, `02` y `03`. No reproducir ambos.",
      "- En el pitch de 3 minutos va `entrevistas-corto.mp4` (16,3 s: clips 01 + 03) para no pasar el tiempo; el compilado queda en el respaldo R2.",
      "- Perfiles según `planeacion/entrevistas/Guiones.txt`. Rótulo «Testimonio en audio · imagen no disponible»: no consta que alguien pidiera no aparecer.",
      "", "Editables: `editable-entrevistas/` (proyecto HyperFrames del compilado) y `../editable/cortar_clips.py` (cortes de los clips visuales)."]
io.open(V / "indice-clips.md", "w", encoding="utf-8").write("\n".join(o) + "\n")
print("ok")
