"""Post-proceso del deck: transiciones nativas (pptxgenjs no las escribe). La reproducción automática la aplica autoplay.ps1 con PowerPoint.

Uso: python -I transiciones.py deck.pptx carpeta-videos
- <p:transition> después de <p:clrMapOvr>.
- <p:timing>: cada video arranca al entrar a la diapositiva; los clips sin audio se repiten en bucle.
"""
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

ruta, VID = Path(sys.argv[1]), Path(sys.argv[2])
TRANS = {
    1: '<p:transition spd="slow"><p:fade/></p:transition>',
    2: '<p:transition spd="med"><p:push dir="u"/></p:transition>',
    3: '<p:transition spd="med"><p:wipe dir="r"/></p:transition>',
    4: '<p:transition spd="med"><p:push dir="l"/></p:transition>',
    5: '<p:transition spd="slow"><p:fade thruBlk="1"/></p:transition>',
    6: '<p:transition spd="med"><p:cover dir="l"/></p:transition>',
    7: '<p:transition spd="med"><p:push dir="u"/></p:transition>',
    8: '<p:transition spd="med"><p:wipe dir="r"/></p:transition>',
    9: '<p:transition spd="slow"><p:fade/></p:transition>',
}
POR_DEFECTO = '<p:transition spd="med"><p:fade/></p:transition>'


def info(nombre):
    f = VID / f"{nombre}.mp4"
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)
    audio = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip() != ""
    return int(dur * 1000), audio


def timing(videos):
    """videos: [(spid, dur_ms, con_audio)] → XML de reproducción automática al entrar a la diapositiva."""
    n = [4]

    def nid():
        n[0] += 1
        return n[0]

    llamadas, nodos = "", ""
    for i, (spid, dur, audio) in enumerate(videos):
        a, b = nid(), nid()
        tipo = "afterEffect" if i == 0 else "withEffect"
        llamadas += (f'<p:par><p:cTn id="{a}" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="{tipo}">'
                     f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst><p:cmd type="call" cmd="playFrom(0.0)">'
                     f'<p:cBhvr><p:cTn id="{b}" dur="{dur}" fill="hold"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr>'
                     f'</p:cmd></p:childTnLst></p:cTn></p:par>')
    for spid, dur, audio in videos:
        c = nid()
        bucle = "" if audio else ' repeatCount="indefinite"'
        nodos += (f'<p:video><p:cMediaNode vol="80000"><p:cTn id="{c}"{bucle} fill="hold" display="0">'
                  f'<p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
                  f'</p:cMediaNode></p:video>')
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            + llamadas +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            + nodos +
            '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')


tmp = Path(tempfile.mkdtemp())
with zipfile.ZipFile(ruta) as z:
    z.extractall(tmp)
    orden = z.namelist()
resumen = []
for xml in sorted((tmp / "ppt" / "slides").glob("slide*.xml"), key=lambda p: int(re.findall(r"\d+", p.name)[0])):
    k = int(re.findall(r"\d+", xml.name)[0])
    s = xml.read_text(encoding="utf-8")
    bloque = TRANS.get(k, POR_DEFECTO)
    vids = [(int(i), *info(nom)) for i, nom in re.findall(r'<p:cNvPr id="(\d+)" name="video ([^"]+)"', s)]
    # La reproducción automática la escribe PowerPoint (autoplay.ps1): el XML hecho a mano no abre.
    if "<p:transition" not in s:
        if "</p:clrMapOvr>" in s:
            s = s.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + bloque, 1)
        elif "<p:extLst>" in s[s.rfind("</p:cSld>"):]:
            pos = s.rfind("<p:extLst>")
            s = s[:pos] + bloque + s[pos:]
        else:
            s = s.replace("</p:sld>", bloque + "</p:sld>", 1)
    xml.write_text(s, encoding="utf-8")
    resumen.append(f"{k}:{len(vids)}v")
salida = ruta.with_suffix(".tmp.pptx")
with zipfile.ZipFile(salida, "w", zipfile.ZIP_DEFLATED) as z:
    for nombre in orden:
        p = tmp / nombre
        if p.is_file():
            z.write(p, nombre, compress_type=zipfile.ZIP_STORED if nombre.startswith("ppt/media/") else zipfile.ZIP_DEFLATED)
shutil.move(salida, ruta)
shutil.rmtree(tmp, ignore_errors=True)
print("transiciones y autoplay:", " ".join(resumen))
