"""Clips animados del pitch, cortados de las grabaciones reales de la plataforma (sin voz ni subtítulos).

Uso: python -I cortar_clips.py <carpeta-grabaciones-mp4> <carpeta-videos> <carpeta-img>
Cada clip: lista de tramos (archivo, inicio, fin, velocidad) que se concatenan. Se acelera con setpts
para que el movimiento de la interfaz se vea fluido y entre en el tiempo de cada diapositiva.
"""
import subprocess
import sys
from pathlib import Path

SRC, VID, IMG = (Path(a) for a in sys.argv[1:4])
CLIPS = {
    "portada-oro": ([("inicio.mp4", 4.0, 19.0, 1.0)], 9.0),
    "necesidad-mercurio": ([("inicio.mp4", 19.0, 40.5, 1.5)], 2.5),
    "solucion-globo": ([("inicio.mp4", 40.0, 54.6, 1.0)], 3.0),
    "informate-cartas": ([("informate.mp4", 6.8, 37.0, 1.6)], 1.0),
    "mapa-tres-senales": ([("mapa.mp4", 5.0, 30.0, 1.5)], 12.0),
    "mapa-pedir-analisis": ([("mapa.mp4", 33.0, 51.7, 1.8)], 6.0),
    "laboratorio-satelite": ([("laboratorio.mp4", 9.0, 40.0, 2.0)], 11.0),
    "laboratorio-zona": ([("zona.mp4", 18.0, 42.0, 2.0)], 9.0),
    "qr-sin-internet": ([("qr.mp4", 4.0, 12.0, 1.3), ("qr.mp4", 38.0, 54.0, 1.5)], 13.0),
    "donaciones-hitos": ([("donaciones.mp4", 30.0, 57.0, 4.5), ("campana.mp4", 10.0, 52.0, 2.2)], 14.0),
}
for nombre, (tramos, t_port) in CLIPS.items():
    entradas, filtros = [], []
    for i, (arch, a, b, vel) in enumerate(tramos):
        entradas += ["-ss", str(a), "-to", str(b), "-i", str(SRC / arch)]
        filtros.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{vel},fps=30,format=yuv420p[v{i}]")
    f = ";".join(filtros) + ";" + "".join(f"[v{i}]" for i in range(len(tramos))) + f"concat=n={len(tramos)}:v=1:a=0[o]"
    salida = VID / f"{nombre}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *entradas, "-filter_complex", f, "-map", "[o]", "-c:v", "libx264", "-crf", "21",
                    "-preset", "veryfast", "-movflags", "+faststart", str(salida)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t_port), "-i", str(salida), "-frames:v", "1", "-q:v", "3", str(IMG / f"{nombre}.jpg")], check=True)
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(salida)], capture_output=True, text=True).stdout.strip()
    print(f"{nombre}.mp4 {float(d):.1f} s")
