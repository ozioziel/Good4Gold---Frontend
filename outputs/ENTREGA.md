# Entrega audiovisual · Gold2Life (Gold4Good 2026)

Fecha: 2026-11-27. Guion seguido: `planeacion/entrevistas/Gold2Life-guion-y-produccion.md`.

## 1. Video demo

| Archivo | Qué es | Duración | Formato |
|---|---|---|---|
| `video-demo/Gold2Life.mp4` | **Versión con voz** (narración + 3 extractos de entrevistas + música + efectos). Es el render con voz de esta sesión; el archivo apareció renombrado así durante la pausa. | 2:25,6 | 1920×1080, 30 fps, H.264 + AAC 48 kHz estéreo, 58,6 MB |
| `video-demo/Gold2Life-demo-sin-voz.mp4` | Misma edición, **sin narración ni entrevistas**; conserva música y subtítulos. (No lo generé yo: apareció durante la pausa; verificado por niveles de audio.) | 2:25,6 | 1920×1080, 30 fps, H.264 + AAC |
| `video-demo/Gold2Life-demo-sin-narracion.mp4` | Variante **sin narración pero con las entrevistas** (útil para narrar en vivo y dejar sonar los testimonios). (Tampoco lo generé yo; verificado por niveles.) | 2:25,6 | 1920×1080, 30 fps, H.264 + AAC |
| `video-demo/subtitulos.srt` | 71 subtítulos sincronizados con la versión con voz (narración + entrevistas). | — | SRT UTF-8 |

Verificado con `ffprobe` (pistas, resolución, duración) y `volumedetect` en tres ventanas (narración 1,5–6,5 s; entrevista 22,5–28,5 s; mapa 60–70 s):
con voz −20 / −19 / −20 dB · sin voz −42 / −46 / −42 dB (solo música) · sin narración −42 / −19 / −22 dB. Las mediciones son de nivel, **no** una escucha humana.

**Estructura (tiempos reales):** gancho de los dos vasos 0:00–0:10 · problema con cifra PNUMA y testimonio 0:10–0:30 · solución y marca 0:30–0:42 · Infórmate 0:42–0:55 · Mapa comunitario con testimonio y tres señales 0:55–1:21 · Laboratorio virtual 1:21–1:39 · sin internet y QR 1:39–1:49 · Donaciones y testimonio 1:49–2:08 · cierre con URL y QR 2:08–2:26 (QR en pantalla 7,2 s).

**Plataforma real en pantalla:** todo el recorrido se grabó del sitio desplegado `https://gold2life.bell7738.com` (Chrome con GPU, 1920×1080), salvo Infórmate, que se grabó en local con la corrección de esta sesión (aún no desplegada). Las escenas del Inicio son las animaciones 3D reales; el cierre usa el póster real del amanecer del Inicio (la escena 3D se cerró al grabarla).

**Etiquetas en pantalla:** DEMO (lugares y publicaciones ficticias), TESTNET (aporte simulado; escrow probado en Stellar testnet), «Gold2Risk v0 · no estima mercurio», «Lab. virtual · no mide Hg», «Comunidad · no confirma Hg», «Textos en revisión con especialistas», «Ilustración · no son muestras reales».

**Voz:** narración sintética local (Kokoro-82M vía `hyperframes tts`, voz `ef_dora`). No se sintetizó ni clonó la voz de ninguna persona entrevistada.

**Música:** «Meditation Impromptu 02», Kevin MacLeod (incompetech.com), CC BY 4.0 — crédito obligatorio en la descripción del video (ver `video-demo/editable/musica/LICENCIA.md`). Efectos: biblioteca incluida en HyperFrames.

## 2. Editables y pistas separadas (`video-demo/editable/`)

- `proyecto/` — proyecto HyperFrames (`index.html` con voz, `index-sin-voz.html`, `index-limpio.html` sin subtítulos ni audio). Se edita en la app de escritorio de HyperFrames o con `npx hyperframes preview` dentro de la carpeta.
- `construir.py` — regenera las composiciones desde la voz, las grabaciones (`tramos.json`) y las transcripciones: `python -I construir.py proyecto` (o `--sin-voz`, `--limpio`).
- `pistas/voz-narracion-y-entrevistas.wav` y `pistas/musica-bajo-voz.wav` — pistas separadas alineadas al video.
- `voz/` — guion por escena (`guion.tsv`) y los WAV de la narración.
- `grabaciones/` — grabaciones originales de la plataforma (WebM).
- `transcripciones/` — tiempos por palabra de las entrevistas (faster-whisper).

## 3. Entrevistas (`entrevistas/`)

- `transcripciones.md` — transcripción automática completa de las tres entrevistas (no revisada palabra por palabra).
- `seleccion-y-tiempos.md` — extractos usados, tramo original, tiempo en el demo y motivo.
- Perfiles tomados de `planeacion/entrevistas/Guiones.txt`. No consta que alguien pidiera no aparecer en cámara: los clips dicen «Testimonio en audio · imagen no disponible».

## 4. QR (`qr/`)

`gold2life-qr.png` (1200 px) y `gold2life-qr.svg`, codifican `https://gold2life.bell7738.com`, verde oscuro sobre crema con margen. Por indicación del usuario **no se probó la lectura**. Aparece en el cierre del video y del deck.

## 5. Corrección de Infórmate

`apps/web/src/pages/informate/Informate.tsx` e `informate.css`: visor de **una carta por pantalla** (ilustración a la izquierda e idea a la derecha en escritorio; apilado en móvil), flechas que se deshabilitan en los extremos, contador y barra de progreso, teclado (← →), gesto de deslizar, transición de salida/entrada con contenido escalonado y modo de movimiento reducido. Se mantuvieron contenido, fuentes, categorías y la planta.

Verificado: `npm run typecheck` y `npm run build` sin errores; navegador a 1440×900 y 375×812 sin desbordes ni errores de consola; teclado, flechas, extremos, filtros y deslizar probados por script.
**No está desplegado** (`gold2life.bell7738.com` sigue con la versión anterior) y **no hay commit**: queda pendiente tu autorización.

## 6. Recursos del pitch deck (`pitch-deck/videos/`)

15 clips en `pitch-deck/videos/`, todos **capturas animadas reales** de la plataforma (no fotos), 1920×1080, 30 fps. Detalle por clip, duración, audio y diapositiva en `pitch-deck/videos/indice-clips.md`.

- **Entrevistas** (audio original, subtítulos y rótulo «Testimonio en audio · imagen no disponible»): `01-entrevista-medica-cochabamba.mp4` (8,9 s), `02-entrevista-medica-cochabamba.mp4` (14,6 s), `03-entrevista-estudiante-enfermeria.mp4` (7,4 s), `entrevistas-compilado.mp4` (30,8 s, dentro del rango 30–45 s) y `entrevistas-corto.mp4` (16,3 s = 01 + 03, el que va en el pitch para no pasar los 3 minutos).
- **Visuales sin audio** para hablar encima: portada (oro), necesidad (mercurio), solución (globo), Infórmate, mapa con tres señales, mapa pidiendo análisis, laboratorio satelital, zona del laboratorio, QR sin internet y donaciones con hitos.
- El render «limpio» de todo el demo se canceló a pedido; los clips visuales se cortaron directamente de las grabaciones originales.

## 7. Presentación nueva

- **`pitch-deck/ORO-3.1_Gold2Life_Pitch.pptx`** (27 MB, 13 diapositivas, nombre según la regla de la plantilla «ORO-x.y_Equipo_Pitch»; falta el nombre del equipo). Archivo **nuevo**: la presentación existente no se abrió ni se tocó.
- **No se usó Google Slides**: esta sesión no tiene conector de Google. Se hizo el PPTX alternativo que prevé el guion; se puede subir a Google Drive o a Canva para editarlo allí (en Google Slides los videos incrustados de PowerPoint pueden no reproducirse; conviene usar los MP4 de `pitch-deck/videos/`).
- `pitch-deck/ORO-3.1_Gold2Life_Pitch.pdf` — respaldo estático (sin videos).

**Estructura y reglas de la plantilla oficial** (`planeacion/Gold4Good_Plantilla_Pitch_Deck_con_texto_guia.pptx`): portada (no cuenta) · N 0:00–0:40 · A 0:40–1:50 en cuatro diapositivas (propuesta, tres señales, con quién la probamos, en terreno) · B 1:50–2:25 · C 2:25–2:45 · cierre 2:45–3:00 · respaldos R1–R4 que no cuentan. Cada diapositiva lleva su tramo de tiempo, una frase guía y no más de 7 líneas de ~7 palabras; cada cifra tiene fuente y la única estimación está rotulada «estimación del equipo». Se quitaron la diapositiva de instrucciones y las franjas rojas de «pregunta del jurado». Notas del orador con lo que se dice y lo que aún no está probado.

**Movimiento:** transiciones nativas variadas en las 13 diapositivas; los 11 videos arrancan solos al entrar a la diapositiva (los mudos en bucle); en las 8 del pitch, tarjetas y textos entran con un fundido escalonado automático (sin clics). Las animaciones y la reproducción automática las escribió el propio PowerPoint (16.0), que abre el archivo sin reparaciones; las 13 diapositivas se exportaron a imagen y se revisaron.

**A completar por el equipo:** nombre del equipo (portada) y persona y correo de contacto (cierre). No están en el repositorio y no se inventaron.

Editables: `pitch-deck/editable/` — `construir_deck.js` (pptxgenjs), `transiciones.py`, `autoplay.ps1` (PowerPoint: autoplay, entradas y PNG), `cortar_clips.py`, `indice.py` e `img/`.

## 8. Limitaciones y pendientes

- En Donaciones (≈1:50–2:00) el rótulo TESTNET toca a la derecha un subtítulo largo durante unos segundos. Corregirlo exige volver a renderizar las versiones (≈14 min cada una).
- La escena 3D del Inicio se cerró al grabar el amanecer; el cierre usa el póster real de esa escena.
- La desconexión del Mapa es la simulada de la demo; no se grabó en celulares reales ni en modo avión real.
- Disco C: casi lleno (≈2 GB libres al terminar). Se borraron solo temporales de esta sesión (perfiles de Chrome de las grabaciones, capturas de exploración y la caché de extracción de HyperFrames).
- La sesión aparte de documentación técnica se detuvo, pero dejó escritos `README.md` y `docs/` (incluido `docs/INFORME_TECNICO.md`); no los revisé en esta sesión y no tienen commit.

## 9. Google Slides (creada después)

- **Presentación nueva:** «ORO-3.1_Gold2Life_Pitch» en Google Slides — https://docs.google.com/presentation/d/1HrG2DN-mhb8OTrdr_5dGG0p_dZXqIZkbXa7ihJGWi6I/edit (carpeta de Drive «Gold2Life - Pitch ORO-3.1»). La presentación existente «ORO-3.1_BELL7738_Pitch» solo se abrió para leerla y copiar su portada; no se modificó.
- **Portada:** copiada de la presentación del equipo, con su logo, el equipo BELL7738 (Oziel Ramos (líder), Daniel Rojas, Daniel Rueda, Christopher Barea; colaboración externa: Mauricio Chalco, apoyo en bioquímica), el QR y sus animaciones.
- **Videos:** 10 clips desde Drive, cada uno en su marco con «Reproducir automáticamente». Los testimonios (diapositivas 5 y 11) conservan el audio; el resto va silenciado. Google Slides no permite repetirlos en bucle.
- **Animaciones como las de la presentación del equipo:** transición «Disolver» en todas las diapositivas; en las diapositivas 2 a 9 las tarjetas están agrupadas y entran con «Fundido de entrada · Luego de la anterior», después de que arranca el video.
- **Cierre:** el contacto dice «BELL7738 · Oziel Ramos (líder)».
- **Diapositiva 10 · BELL7738** (después del cierre, antes de los respaldos R1–R4): «BELL7738» en grande; debajo, el 7738 blanco aparece, gira y se funde en un 7738 dorado girado 180°, que se lee «BELL»; luego entra «Dale la vuelta: 7738 se lee BELL». Todo automático (Fundido de entrada lento → Girar + Fundido de salida / Fundido de entrada + Girar → subtítulo). Revisado con «Reproducir».
- **Subido a tu Drive** (carpeta «Gold2Life - Pitch ORO-3.1»): el PPTX ligero y 11 MP4 (≈26 MB). Tu Drive estaba al 99 %.

## 10. Nueva versión del deck del equipo (mismo enlace)

- **`pitch-deck/ORO-3.1_BELL7738_Pitch.pptx`** (27 MB, 14 diapositivas, videos incrustados): reemplaza el contenido de «ORO-3.1_BELL7738_Pitch.pptx» de Drive (https://docs.google.com/presentation/d/1byN6eiB7OF6N1fTa_AJDFB4WuRmU279G) como **nueva versión del mismo archivo**, para conservar el enlace.
- Orden: portada original del equipo (copiada tal cual del deck anterior, con su logo, QR, nombres y animaciones) · diapositivas 2–9 del pitch con videos automáticos · cierre con «BELL7738 · Oziel Ramos (líder)» · **10 · BELL7738** (el 7738 blanco aparece, gira 180° y queda al revés; aparece el 7738 dorado al revés, que se lee «BELL», y luego «Dale la vuelta: 7738 se lee BELL»; todo automático) · R1–R4.
- **Respaldo del deck anterior:** `pitch-deck/respaldo-deck-equipo/ORO-3.1_BELL7738_Pitch_original-2026-11-27.pptx` (descargado de Drive con tu permiso); además queda en el historial de versiones de Drive.
- Se arma con `node editable/construir_deck.js <pptxgenjs> ORO-3.1_BELL7738_Pitch.pptx`, `python -I editable/transiciones.py ORO-3.1_BELL7738_Pitch.pptx videos`, `editable/autoplay.ps1` y `editable/animar_bell.ps1 -Portada <deck del equipo>`. Los dos scripts de PowerPoint ya no cierran PowerPoint si tienes otra presentación abierta.
- Revisado: las 14 diapositivas exportadas a imagen; la portada pegada recupera su fondo oscuro.

## 11. Video del pitch con el guion v2 (`video-pitch/`)

- **`video-pitch/Gold2Life-pitch.mp4`**: video narrado de 2:59,7 que sigue `pitch-deck/GUION_PITCH.md` (guion v2 del equipo ajustado a 3 minutos).
  - Formato: 1920×1080, 30 fps.
  - Contenido: las grabaciones reales de la plataforma y las tres entrevistas con audio original (Mireya Montaño; Ezequiel Torres, dos extractos).
  - Final: la tarjeta BELL7738. El 7738 gira 180° y se vuelve dorado, y así se lee BELL. Después viene el cierre con el QR.
- **Orden:**
  - Vasos.
  - Problema.
  - «Por eso nace Gold2Life».
  - Infórmate.
  - Mapa y tres señales.
  - Entrevistas.
  - Sin internet.
  - Donaciones y piloto.
  - Laboratorio virtual con «La comunidad plantea la pregunta, la tecnología orienta y la ciencia confirma».
  - Visión con «Lo invisible no tiene por qué permanecer desconocido».
  - BELL7738.
- **Voz:** Kokoro (`ef_dora`, local) a 0,92 y acelerada un 6 % con `atempo`, sin cambiar el tono, para entrar en 3 minutos.
  - En la voz, «BELL7738» se pronuncia «Bel siete siete tres ocho».
  - En los subtítulos se escribe «BELL7738».
- **Rótulos:** DEMO, TESTNET, «Estimación del equipo · 300 Bs difusión y facilitación · sin análisis», «Ilustración · no son muestras reales» y las tres señales.
- **«Tienen distinta conductividad»:** se dice sobre vasos ilustrados. No hay medidor en el video.
- **Editable:** `video-pitch/editable/`.
  - `construir_pitch.py`, `tramos-pitch.json`.
  - `voz/guion.tsv` con los textos de subtítulo y `voz/*.txt` con lo que lee la voz.
  - `proyecto/` (HyperFrames). Los videos y audios de `proyecto/assets` son enlaces duros a los del demo para no ocupar disco.
  - Regenerar: `python -I construir_pitch.py proyecto`, luego `npx hyperframes render -o ../../Gold2Life-pitch.mp4 --video-frame-format jpg` dentro de `proyecto/`.
- **Revisado:**
  - `hyperframes check` sin errores y fotogramas clave revisados.
  - Render: 179,7 s, H.264 1920×1080 30 fps con AAC 48 kHz estéreo, 56 MB.
  - Niveles de audio: voz −20,7 dB a los 3 s; entrevista −19,1 dB a los 72 s; BELL −20,9 dB a los 168 s. Son mediciones de nivel, no una escucha.
  - Fotogramas del MP4 revisados: vasos, entrevista, tres señales, giro 7738 → BELL y cierre con QR.
- **Subtítulos:** `video-pitch/subtitulos-pitch.srt` (85).

## 12. Video de fondo del pitch hecho con Remotion (`video-pitch-remotion/`)

- **`video-pitch-remotion/Gold2Life-fondo-pitch.mp4`** (2026-11-28): 3:00, 1920×1080, 30 fps, H.264 + AAC 48 kHz estéreo, 67,7 MB. Acompaña el pitch en vivo: **sin narración**, solo música y las voces originales de tres citas de entrevistas (Mireya Gabriela Montaño Callizaya; Ezequiel Torres, dos citas; 17,9 s en total). Sin referencias a personas del jurado.
- **Escenas:** vasos (0:00) · problema con escenas 3D reales del Inicio (0:18) · entrevistas con subtítulos por palabra (0:36) · montaje y logo (0:59) · mapa comunitario (1:04) · dos teléfonos y QR sin internet, luego la visión del líder (1:14) · laboratorio con comparador 2016/2025, fuentes, Gold2Risk y los 48 tramos reales con 2 de prioridad alta (1:38) · donaciones con escrow por hitos y reembolso (2:06) · piloto y equipo BELL7738 (2:28) · cierre con QR grande (2:42).
- **Proyecto editable:** `planeacion/video/remotion/` (ver su README: escenas, tiempos, música, rótulos de veracidad y cómo volver a renderizar con `npm run render`).
- **Música:** composición original generada por código (`planeacion/video/remotion/herramientas/musica.py`), sin muestras de terceros, anclada a las escenas. No había catálogo de música disponible; se puede reemplazar por otra pista.
- **Verificado** (`herramientas/verificar.py`): formato y duración con ffprobe; sonoridad por tramo: entrevistas −14 LUFS, el resto entre −22 y −13 LUFS (mediciones de nivel, **no** una escucha humana); el QR del sitio se lee con OpenCV en fotogramas del MP4 a 0:08, 1:10, 2:54 y 2:58; 34 fotogramas revisados.
- **No hecho:** escucha humana de la música y la mezcla; prueba del QR en el proyector; ajuste de tiempos con un ensayo real de la narración.
