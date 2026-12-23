// Pitch deck NUEVO de Gold2Life (contingencia del deck existente, que no se toca).
// Estructura y reglas de la plantilla oficial Gold4Good (planeacion/Gold4Good_Plantilla_Pitch_Deck_con_texto_guia.pptx):
// NABC en 3 minutos (N 40 s · A 70 s · B 35 s · C 20 s · Cierre 15 s), regla 7×7, cada cifra con su fuente,
// sin la diapositiva de instrucciones ni las franjas rojas; respaldos opcionales al final.
// Uso: node construir_deck.js <carpeta-con-node_modules-de-pptxgenjs> <salida.pptx>
const path = require('path');
const fs = require('fs');
const pptxgen = require(path.join(process.argv[2], 'node_modules', 'pptxgenjs'));
const SALIDA = process.argv[3];
const VID = path.join(__dirname, '..', 'videos');
const IMG = path.join(__dirname, 'img');

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13,333 × 7,5 in
pres.title = 'ORO-3.1 · Gold2Life · Pitch';
pres.subject = 'Información verificada y prevención frente al mercurio';
pres.theme = { headFontFace: 'Cambria', bodyFontFace: 'Calibri' };

// Diseño de Gold2Life (paleta del Inicio de la plataforma)
const K = { noche: '181A17', noche2: '22241F', noche3: '34362F', oro: 'D4AF55', oroClaro: 'E8CB7E', mercurio: 'A4ADB3', rio: '507F98', selva: '426C4A', marfil: 'F3F0E4', tinta2: 'C9C5B6', tinta3: '9C998C', demo: 'E3B45A', verde: '8FBF8A' };
const W = 13.333;
const H = 7.5;

pres.defineSlideMaster({
  title: 'G2_OSCURA',
  background: { color: K.noche },
  objects: [
    { text: { text: 'GOLD4GOOD · HACKATHON ORO RESPONSABLE BOLIVIA 2026', options: { x: 0.6, y: 7.0, w: 7, h: 0.3, fontFace: 'Calibri', fontSize: 9, color: K.tinta3, charSpacing: 2 } } },
    { text: { text: 'Gold2Life', options: { x: W - 2.6, y: 7.0, w: 1.6, h: 0.3, fontFace: 'Cambria', fontSize: 11, color: K.oro, italic: true, align: 'right' } } },
  ],
  slideNumber: { x: W - 0.95, y: 7.0, w: 0.4, h: 0.3, fontFace: 'Calibri', fontSize: 9, color: K.tinta3, align: 'right' },
});

const etiqueta = (s, texto, y = 0.45, color = K.oro) =>
  s.addText(texto, { x: 0.6, y, w: 8.5, h: 0.3, fontFace: 'Calibri', fontSize: 12, bold: true, color, charSpacing: 3, margin: 0, isTextBox: true });
const tiempo = (s, texto) =>
  s.addText(texto, { x: W - 4.1, y: 0.45, w: 3.5, h: 0.3, fontFace: 'Calibri', fontSize: 11, color: K.tinta3, align: 'right', margin: 0, isTextBox: true });
// Frase guía de cada diapositiva (como «[personas] pierden [qué] por [causa]» en la plantilla)
const frase = (s, texto, y = 0.85, w = 12.13, size = 26) =>
  s.addText(texto, { x: 0.6, y, w, h: 1.0, fontFace: 'Cambria', fontSize: size, color: K.marfil, margin: 0, valign: 'top', fit: 'shrink', isTextBox: true, objectName: 'frase' });

function tarjeta(s, { x, y, w, h, encabezado, cuerpo, color = K.oro, tam = 16, fondo = K.noche2 }) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fondo }, line: { color: K.noche3, width: 1 }, rectRadius: 0.12 });
  s.addText(encabezado, { x: x + 0.25, y: y + 0.18, w: w - 0.5, h: 0.28, fontFace: 'Calibri', fontSize: 11, bold: true, color, charSpacing: 2, margin: 0, isTextBox: true });
  s.addText(cuerpo, { x: x + 0.25, y: y + 0.52, w: w - 0.5, h: h - 0.66, fontFace: 'Calibri', fontSize: tam, color: K.marfil, margin: 0, valign: 'top', isTextBox: true });
}

// Video con marco y portada (primer fotograma útil); los videos se reproducen solos al entrar (autoplay.py)
function video(s, nombre, x, y, w, h, { pie } = {}) {
  const ruta = path.join(VID, nombre + '.mp4');
  if (!fs.existsSync(ruta)) throw new Error('Falta ' + ruta);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.06, y: y - 0.06, w: w + 0.12, h: h + 0.12, fill: { color: K.noche3 }, line: { color: K.oro, width: 1 }, rectRadius: 0.08 });
  if (process.env.SIN_VIDEOS) {
    // Versión para Google Slides: la portada del video ocupa su lugar; el MP4 se inserta desde Drive encima.
    s.addImage({ path: path.join(IMG, nombre + '.jpg'), x, y, w, h, altText: 'VIDEO ' + nombre + '.mp4', objectName: 'video ' + nombre });
  } else {
    s.addMedia({ type: 'video', path: ruta, x, y, w, h, cover: 'data:image/jpeg;base64,' + fs.readFileSync(path.join(IMG, nombre + '.jpg')).toString('base64'), objectName: 'video ' + nombre });
  }
  if (pie) s.addText(pie, { x, y: y + h + 0.1, w, h: 0.28, fontFace: 'Calibri', fontSize: 10, color: K.tinta3, margin: 0, isTextBox: true });
}

function paso(s, n, x, y, titulo, texto, color = K.oro) {
  s.addShape(pres.shapes.OVAL, { x, y, w: 0.52, h: 0.52, fill: { color }, line: { color } });
  s.addText(String(n), { x, y, w: 0.52, h: 0.52, fontFace: 'Cambria', fontSize: 16, bold: true, color: K.noche, align: 'center', valign: 'middle', margin: 0, isTextBox: true });
  s.addText(titulo, { x: x + 0.72, y: y - 0.02, w: 4.6, h: 0.32, fontFace: 'Cambria', fontSize: 18, bold: true, color: K.marfil, margin: 0, isTextBox: true });
  s.addText(texto, { x: x + 0.72, y: y + 0.32, w: 4.6, h: 0.32, fontFace: 'Calibri', fontSize: 14, color: K.tinta2, margin: 0, isTextBox: true });
}

// ============ 1 · Portada (no cuenta en los 3 minutos) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  video(s, 'portada-oro', 6.45, 0.6, 6.28, 3.53);
  etiqueta(s, 'HACKATHON ORO RESPONSABLE · BOLIVIA 2026', 0.75);
  s.addText('SUBDESAFÍO ORO-3.1', { x: 0.6, y: 1.15, w: 5.6, h: 0.32, fontFace: 'Calibri', fontSize: 14, bold: true, color: K.tinta2, margin: 0, isTextBox: true });
  s.addText([
    { text: 'Gold', options: { color: K.marfil } },
    { text: '2', options: { color: K.oro, italic: true } },
    { text: 'Life', options: { color: K.marfil } },
  ], { x: 0.6, y: 1.6, w: 5.7, h: 1.25, fontFace: 'Cambria', fontSize: 64, margin: 0, isTextBox: true });
  s.addText('El lado invisible del oro', { x: 0.6, y: 2.85, w: 5.7, h: 0.5, fontFace: 'Cambria', fontSize: 22, italic: true, color: K.oroClaro, margin: 0, isTextBox: true });
  s.addText([
    { text: 'BELL7738 · Oziel Ramos (líder) · Daniel Rojas · Daniel Rueda · Christopher Barea', options: { fontSize: 13, color: K.marfil, breakLine: true } },
    { text: 'Colaboración externa: Mauricio Chalco · Apoyo en bioquímica', options: { fontSize: 11, color: K.oro } },
  ], { x: 0.6, y: 3.5, w: 5.75, h: 0.9, fontFace: 'Calibri', margin: 0, valign: 'top', isTextBox: true, objectName: 'equipo' });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 4.95, w: 12.13, h: 1.75, fill: { color: 'FFFFFF' }, line: { color: 'FFFFFF' }, rectRadius: 0.1 });
  s.addText('ORGANIZAN Y APOYAN', { x: 0.85, y: 5.05, w: 4, h: 0.25, fontFace: 'Calibri', fontSize: 9, bold: true, color: '555555', charSpacing: 2, margin: 0, isTextBox: true });
  s.addImage({ path: path.join(IMG, 'gold4good.png'), x: 0.95, y: 5.33, w: 1.42, h: 1.2, altText: 'Logo Gold4Good Hackathon' });
  s.addImage({ path: path.join(IMG, 'organizadores.png'), x: 2.6, y: 5.32, w: 9.95, h: 1.15, altText: 'Organizadores y aliados del hackathon' });
  s.addNotes('Portada. No cuenta en los 3 minutos. El video es la animación real del Inicio de la plataforma.');
}

// ============ 2 · N · Necesidad (0:00 – 0:40) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'N · NECESIDAD');
  tiempo(s, '0:00 – 0:40  ·  40 s');
  frase(s, '«Las familias del río no saben si su agua o su pescado tienen mercurio»');
  video(s, 'necesidad-mercurio', 0.66, 2.05, 6.6, 3.71, { pie: 'Animación de la plataforma: ilustrativa, no es una medición' });
  tarjeta(s, { x: 7.6, y: 2.0, w: 5.13, h: 1.15, encabezado: 'A QUIÉN LE PASA', cuerpo: 'Familias ribereñas de la cuenca del Beni' });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.6, y: 3.3, w: 5.13, h: 1.55, fill: { color: K.noche2 }, line: { color: K.noche3 }, rectRadius: 0.12 });
  s.addText('EL DATO QUE LO PRUEBA', { x: 7.85, y: 3.45, w: 4.6, h: 0.28, fontFace: 'Calibri', fontSize: 11, bold: true, color: K.oro, charSpacing: 2, margin: 0, isTextBox: true });
  s.addText('≈ 838 t/año', { x: 7.85, y: 3.72, w: 2.6, h: 0.7, fontFace: 'Cambria', fontSize: 34, color: K.oroClaro, margin: 0, isTextBox: true });
  s.addText('de mercurio al aire por la minería de oro artesanal', { x: 10.35, y: 3.75, w: 2.2, h: 0.7, fontFace: 'Calibri', fontSize: 12, color: K.marfil, margin: 0, isTextBox: true });
  s.addText('PNUMA, Global Mercury Assessment 2018', { x: 7.85, y: 4.45, w: 4.7, h: 0.28, fontFace: 'Calibri', fontSize: 10, italic: true, color: K.tinta3, margin: 0, isTextBox: true });
  tarjeta(s, { x: 7.6, y: 5.0, w: 5.13, h: 1.15, encabezado: 'POR QUÉ OCURRE', cuerpo: 'No se ve y no hay dónde medirlo' });
  s.addNotes('NECESIDAD (40 s). Abrir con la persona: una familia del Beni que pesca y toma agua del río. El mercurio no se ve ni se huele; hervir el agua no lo elimina. Dato: ≈838 t de Hg al año al aire desde la minería de oro artesanal y de pequeña escala, ≈38 % del total humano (PNUMA, Global Mercury Assessment 2018, datos 2015). Respaldo regional si preguntan: 4 µg/g de Hg en cabello humano, registro 2022–2023 en la cuenca del Beni (Valdivieso et al., 2025) — dato agregado, no diagnóstico. Causa: en postas rurales no hay laboratorios para medir mercurio (testimonio de una médica de provincias de Cochabamba) y los estudios están dispersos y en lenguaje técnico.');
}

// ============ 3 · A · Propuesta (0:40 – 1:00) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'A · ENFOQUE · NUESTRA PROPUESTA');
  tiempo(s, '0:40 – 1:00  ·  20 s');
  frase(s, '«Para las familias del río, información verificada y un canal para pedir análisis»');
  paso(s, 1, 0.6, 2.2, 'Infórmate', '33 cartas cortas, cada una con fuente');
  paso(s, 2, 0.6, 3.15, 'Mapa comunitario', 'Reportar y pedir un análisis', K.mercurio);
  paso(s, 3, 0.6, 4.1, 'Laboratorio virtual', 'El satélite prioriza dónde muestrear', K.mercurio);
  paso(s, 4, 0.6, 5.05, 'Donaciones', 'Fondos que se liberan por hitos', K.mercurio);
  video(s, 'informate-cartas', 6.5, 2.05, 6.23, 3.5, { pie: 'Infórmate en la plataforma real · textos en revisión con especialistas' });
  s.addNotes('PROPUESTA (20 s). Qué es y cómo se usa en una frase. Infórmate es la respuesta directa a ORO-3.1: prevención en lenguaje simple con fuentes de OPS/OMS, PNUMA, planetGOLD y el Convenio de Minamata. Las otras piezas convierten una duda en un análisis real. Sitio en línea: gold2life.bell7738.com (datos simulados marcados DEMO).');
}

// ============ 4 · A · Tres señales (1:00 – 1:15) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'A · ENFOQUE · SIN DESINFORMACIÓN');
  tiempo(s, '1:00 – 1:15  ·  15 s');
  frase(s, '«Una sospecha no es una contaminación confirmada»');
  video(s, 'mapa-tres-senales', 0.66, 2.05, 6.6, 3.71, { pie: 'Mapa comunitario real · lugar ficticio marcado DEMO' });
  tarjeta(s, { x: 7.6, y: 2.0, w: 5.13, h: 1.15, encabezado: 'COMUNIDAD', cuerpo: 'Prioriza; no confirma mercurio', color: K.demo });
  tarjeta(s, { x: 7.6, y: 3.3, w: 5.13, h: 1.15, encabezado: 'LABORATORIO VIRTUAL', cuerpo: 'Orienta; no mide mercurio', color: K.mercurio });
  tarjeta(s, { x: 7.6, y: 4.6, w: 5.13, h: 1.15, encabezado: 'LABORATORIO OFICIAL', cuerpo: 'Mide una muestra concreta', color: K.verde });
  s.addNotes('TRES SEÑALES (15 s). Cada lugar muestra tres señales separadas. Un voto o una imagen satelital nunca se convierten en «hay mercurio»; un resultado de laboratorio vale para esa muestra y no certifica potabilidad. El servidor aplica estas reglas y tiene pruebas automáticas.');
}

// ============ 5 · A · Con quién la probamos (1:15 – 1:35) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'A · ENFOQUE · CON QUIÉN LA PROBAMOS');
  tiempo(s, '1:15 – 1:35  ·  20 s');
  frase(s, '«Lo que nos dijeron profesionales de salud»');
  video(s, 'entrevistas-corto', 0.66, 2.05, 6.6, 3.71, { pie: 'Audio original · 16 s · el presentador hace silencio' });
  tarjeta(s, { x: 7.6, y: 2.0, w: 5.13, h: 1.5, encabezado: 'QUIÉNES (POR ROL)', cuerpo: 'Médica · provincias de Cochabamba\nEstudiante de enfermería · Madrid', tam: 15 });
  tarjeta(s, { x: 7.6, y: 3.65, w: 5.13, h: 1.05, encabezado: 'QUÉ RESULTÓ', cuerpo: 'Confirman el problema y la necesidad', tam: 15 });
  tarjeta(s, { x: 7.6, y: 4.85, w: 5.13, h: 1.05, encabezado: 'AÚN NO PROBAMOS', cuerpo: 'Uso real con comunidades en terreno', tam: 15, color: K.demo });
  s.addNotes('VALIDACIÓN (20 s, 16 s son audio). Clic o esperar el video y quedarse en silencio. Las entrevistas validan el problema, no la plataforma. Decirlo: «Aún no probamos con comunidades en terreno». Hay un compilado de 31 s con una tercera frase en el respaldo R2.');
}

// ============ 6 · A · En terreno (1:35 – 1:50) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'A · ENFOQUE · EN TERRENO');
  tiempo(s, '1:35 – 1:50  ·  15 s');
  frase(s, '«Funciona con los celulares que ya existen y señal ocasional»');
  video(s, 'qr-sin-internet', 6.5, 2.05, 6.23, 3.5, { pie: 'Desconexión simulada en la demo · QR con los datos del reporte' });
  tarjeta(s, { x: 0.6, y: 2.0, w: 5.6, h: 1.3, encabezado: 'EN CONDICIONES REALES', cuerpo: 'Sin internet: se guarda y viaja por QR' });
  tarjeta(s, { x: 0.6, y: 3.45, w: 5.6, h: 1.3, encabezado: 'QUIÉN LA USA Y LA SOSTIENE', cuerpo: 'Comunidades, laboratorios y socios por acordar' });
  tarjeta(s, { x: 0.6, y: 4.9, w: 5.6, h: 1.3, encabezado: 'CONSENTIMIENTO', cuerpo: 'Contacto vía socios, libre y revocable', color: K.verde });
  s.addNotes('EN TERRENO (15 s). App web instalable; sin comprar hardware. Sin señal, el reporte se guarda y pasa a otro teléfono por QR; quien lo lleva no se vuelve autor. Probado en navegador; falta probar en celulares reales de gama baja y modo avión. Sostenimiento posible: cooperación y convenios universitarios (nada acordado). El QR no lleva fotos, contraseñas, datos médicos ni ubicaciones exactas de viviendas.');
}

// ============ 7 · B · Beneficio por costo (1:50 – 2:25) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'B · BENEFICIO POR COSTO');
  tiempo(s, '1:50 – 2:25  ·  35 s');
  frase(s, '«Sin equipos nuevos, cada aporte se libera solo contra un hito»');
  video(s, 'donaciones-hitos', 0.66, 2.05, 6.6, 3.71, { pie: 'Donaciones real · aporte simulado · escrow probado en Stellar testnet' });
  tarjeta(s, { x: 7.6, y: 2.0, w: 5.13, h: 1.25, encabezado: 'EL BENEFICIO', cuerpo: 'Pedidos que llegan a un análisis real', tam: 15 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.6, y: 3.4, w: 5.13, h: 1.25, fill: { color: K.noche2 }, line: { color: K.noche3 }, rectRadius: 0.12 });
  s.addText('EL COSTO', { x: 7.85, y: 3.55, w: 4.6, h: 0.28, fontFace: 'Calibri', fontSize: 11, bold: true, color: K.oro, charSpacing: 2, margin: 0, isTextBox: true });
  s.addText('0 Bs', { x: 7.85, y: 3.82, w: 1.5, h: 0.7, fontFace: 'Cambria', fontSize: 32, color: K.oroClaro, margin: 0, isTextBox: true });
  s.addText('en equipos: usa celulares existentes (estimación del equipo)', { x: 9.3, y: 3.85, w: 3.25, h: 0.7, fontFace: 'Calibri', fontSize: 12, color: K.marfil, margin: 0, isTextBox: true });
  tarjeta(s, { x: 7.6, y: 4.8, w: 5.13, h: 1.25, encabezado: 'EL PLAZO', cuerpo: 'MVP en línea; piloto con laboratorio socio', tam: 15 });
  s.addNotes('BENEFICIO POR COSTO (35 s). Indicadores propuestos: solicitudes aceptadas y concluidas, tiempo a la primera respuesta. Línea de base: hoy no existe un canal público para que una comunidad pida un análisis. El costo de un análisis de Hg por muestra está por cotizar con laboratorios (IBMETRO, UMSA; ninguna alianza confirmada): no inventamos esa cifra. El escrow propio en Soroban se probó en vivo en Stellar testnet: hitos liberados, bloqueo sin fondos y reembolso, sin dinero real.');
}

// ============ 8 · C · Competencia (2:25 – 2:45) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'C · COMPETENCIA Y ALTERNATIVAS');
  tiempo(s, '2:25 – 2:45  ·  20 s');
  frase(s, '«A diferencia de estudios sueltos, unimos duda, evidencia y acción»');
  video(s, 'laboratorio-satelite', 6.5, 2.05, 6.23, 3.5, { pie: 'Laboratorio virtual real · Sentinel-2 · no mide mercurio' });
  tarjeta(s, { x: 0.6, y: 2.0, w: 5.6, h: 1.3, encabezado: 'LO QUE YA EXISTE', cuerpo: 'Estudios, mapas de minería, guías OPS' });
  tarjeta(s, { x: 0.6, y: 3.45, w: 5.6, h: 1.3, encabezado: 'POR QUÉ NO ALCANZA', cuerpo: 'Dispersos, técnicos y sin canal comunitario' });
  tarjeta(s, { x: 0.6, y: 4.9, w: 5.6, h: 1.3, encabezado: 'NUESTRA DIFERENCIA', cuerpo: 'Del pedido comunitario al análisis', color: K.oroClaro });
  s.addNotes('COMPETENCIA (20 s). Existen el metaanálisis del Beni (Valdivieso et al., 2025), la detección satelital de minería (Amazon Mining Watch), guías de OPS y planetGOLD. Ninguno conecta la duda de una comunidad con un análisis, ni sigue el dinero. La alternativa más común es no hacer nada o depender de un contacto personal.');
}

// ============ 9 · Cierre (2:45 – 3:00) ============
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'CIERRE');
  tiempo(s, '2:45 – 3:00  ·  15 s');
  frase(s, '«El satélite dice dónde buscar, la ciencia qué hay y la comunidad dónde actuar»', 0.85, 12.13, 24);
  video(s, 'solucion-globo', 0.66, 2.05, 6.6, 3.71);
  tarjeta(s, { x: 7.6, y: 2.0, w: 2.45, h: 1.75, encabezado: 'DÓNDE MÁS', cuerpo: 'Otras cuencas auríferas amazónicas', tam: 14 });
  tarjeta(s, { x: 10.28, y: 2.0, w: 2.45, h: 1.75, encabezado: 'SIGUIENTE PASO', cuerpo: 'Revisar cartas y sumar un laboratorio', tam: 14 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.6, y: 3.95, w: 5.13, h: 2.25, fill: { color: 'F4F1E6' }, line: { color: 'F4F1E6' }, rectRadius: 0.12 });
  s.addImage({ path: path.join(IMG, 'gold2life-qr.png'), x: 7.75, y: 4.05, w: 2.05, h: 2.05, altText: 'QR de gold2life.bell7738.com' });
  s.addText([
    { text: 'CONTACTO', options: { bold: true, fontSize: 11, color: '7A5C27', charSpacing: 2, breakLine: true } },
    { text: 'gold2life.bell7738.com', options: { bold: true, fontSize: 15, color: K.noche, breakLine: true } },
    { text: 'BELL7738 · Oziel Ramos (líder)', options: { fontSize: 12, color: '7A5C27' } },
  ], { x: 9.95, y: 4.2, w: 2.65, h: 1.7, fontFace: 'Calibri', margin: 0, valign: 'top', isTextBox: true });
  s.addText('El oro tiene valor. La vida no tiene precio.', { x: 0.6, y: 6.2, w: 7.0, h: 0.4, fontFace: 'Cambria', fontSize: 16, italic: true, color: K.oroClaro, margin: 0, isTextBox: true });
  s.addNotes('CIERRE (15 s). Repetir el propósito y el siguiente paso concreto: revisar las cartas con especialistas y sumar un laboratorio y una organización para un piloto en el Beni. Luego vienen 2 minutos de preguntas: usar los respaldos.');
}

// ============ 10 · BELL7738 (después del cierre; no cuenta en los 3 minutos) ============
// El 7738 dorado está girado 180°: al revés se lee «BELL». Las animaciones las escribe animar_bell.ps1.
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA' });
  etiqueta(s, 'EQUIPO');
  s.addText([
    { text: 'BELL', options: { color: K.oro } },
    { text: '7738', options: { color: K.marfil } },
  ], { x: 0.6, y: 0.85, w: 12.13, h: 1.6, fontFace: 'Cambria', fontSize: 110, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'bell-titulo' });
  const num = (color, extra) => s.addText('7738', { x: 0.6, y: 2.55, w: 12.13, h: 2.6, fontFace: 'Cambria', fontSize: 170, color, align: 'center', valign: 'middle', margin: 0, isTextBox: true, ...extra });
  num(K.marfil, { objectName: 'bell-7738' });
  num(K.oro, { rotate: 180, objectName: 'bell-al-reves' });
  s.addText('Dale la vuelta: 7738 se lee BELL', { x: 0.6, y: 5.35, w: 12.13, h: 0.8, fontFace: 'Cambria', fontSize: 30, color: K.oro, align: 'center', valign: 'middle', margin: 0, isTextBox: true, objectName: 'bell-subtitulo' });
  s.addNotes('Diapositiva final del equipo (no cuenta en los 3 minutos). El 7738 aparece, gira y se convierte en el 7738 dorado al revés, que se lee BELL.');
}

// ============ Respaldos (no cuentan en los 3 minutos) ============
function tabla(s, filas, anchos, y = 1.7) {
  const cab = filas[0].map((t) => ({ text: t, options: { bold: true, color: K.noche, fill: { color: K.oro }, fontSize: 11, fontFace: 'Calibri' } }));
  const cuerpo = filas.slice(1).map((f) => f.map((t) => ({ text: t, options: { color: K.marfil, fill: { color: K.noche2 }, fontSize: 11, fontFace: 'Calibri', valign: 'top' } })));
  s.addTable([cab, ...cuerpo], { x: 0.6, y, w: 12.13, colW: anchos, border: { type: 'solid', pt: 0.75, color: K.noche3 }, margin: 0.08 });
}
const respaldo = (s, codigo, titulo) => {
  etiqueta(s, `${codigo}  ·  RESPALDO OPCIONAL  ·  NO CUENTA EN LOS 3 MINUTOS`, 0.45, K.tinta3);
  frase(s, titulo, 0.85, 12.13, 24);
};
pres.addSection({ title: 'Respaldo' });
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA', sectionTitle: 'Respaldo' });
  respaldo(s, 'R1', 'Evidencia y fuentes del problema');
  tabla(s, [
    ['CIFRA O TESTIMONIO', 'QUÉ DICE', 'DE DÓNDE SALE', 'EN QUÉ DIAPOSITIVA'],
    ['≈ 838 t/año (≈ 38 %)', 'Hg al aire desde la minería de oro artesanal y de pequeña escala', 'PNUMA, Global Mercury Assessment 2018 (datos 2015)', 'N · Necesidad'],
    ['4 µg/g', 'Hg en cabello humano, registro 2022–2023, cuenca del Beni (agregado, no diagnóstico)', 'Valdivieso et al. 2025, Rev. Boliviana de Química 42(2)', 'Notas de N'],
    ['Metilmercurio', 'Se acumula en peces y llega a las personas por la dieta', 'OMS, «El mercurio y la salud»', 'Infórmate'],
    ['«El mercurio no se ve y viaja por los ríos…»', 'El riesgo es invisible y llega lejos', 'Entrevista: médica, provincias de Cochabamba', 'A · Con quién'],
    ['«No hay laboratorios para medir el mercurio»', 'En postas rurales no se puede medir', 'Misma entrevista', 'N y R2'],
    ['«La información por sí sola no soluciona…»', 'Hay que convertirla en prevención', 'Entrevista: estudiante de enfermería, UC3M', 'A · Con quién'],
  ], [2.9, 3.9, 3.5, 1.83]);
  s.addNotes('Fuentes completas en docs/FUENTES.md del repositorio. Si no hay fuente, se rotula «Estimación del equipo» (solo el costo de 0 Bs en equipos).');
}
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA', sectionTitle: 'Respaldo' });
  respaldo(s, 'R2', 'Con quién y con qué lo probamos');
  tabla(s, [
    ['CON QUIÉN O QUÉ', 'QUÉ PROBAMOS', 'QUÉ RESULTÓ', 'QUÉ SIGUE'],
    ['Médica, estudiante de enfermería y salubrista (por rol)', 'Entrevistas sobre el problema', 'Confirman riesgo invisible, falta de laboratorios rurales e información técnica', 'Revisar cartas con especialistas'],
    ['Sedimentos de Dethier et al. 2023 (satélite calibrado)', 'Turbidez relativa (NDTI), épocas secas 2019–2021', 'Pearson r = 0,49 en 75 pares tramo-año: débil a moderada', 'Validar con mediciones de campo'],
    ['Stellar testnet', 'Escrow por hitos desde la API', 'Hitos liberados, bloqueo sin fondos y reembolso', 'Verificador con billetera propia'],
    ['Pruebas automáticas', 'API contra PostGIS real', '38 pruebas: evidencia, trámite y QR sin duplicados', 'Celulares reales y modo avión'],
  ], [3.1, 2.8, 3.7, 2.53], 1.7);
  video(s, 'entrevistas-compilado', 0.66, 4.9, 2.9, 1.63);
  s.addText('Compilado de testimonios · 31 s · audio original', { x: 3.85, y: 5.55, w: 6, h: 0.3, fontFace: 'Calibri', fontSize: 12, color: K.tinta2, margin: 0, isTextBox: true });
  s.addNotes('Las pruebas con IA no cuentan como validación. Gold2Mercury (estimar Hg desde el satélite) está en pausa: no hay muestras de Bolivia con coordenadas para validarlo.');
}
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA', sectionTitle: 'Respaldo' });
  respaldo(s, 'R3', 'Laboratorio virtual: prioriza dónde muestrear, no mide mercurio');
  video(s, 'laboratorio-zona', 0.66, 2.05, 6.6, 3.71, { pie: 'Zona dibujada e informe con fuentes y limitaciones' });
  tarjeta(s, { x: 7.6, y: 2.0, w: 5.13, h: 3.75, encabezado: 'GOLD2RISK v0 · SIN REVISIÓN DE ESPECIALISTA', cuerpo: [
    { text: 'Huella minera: Amazon Mining Watch', options: { bullet: true, breakLine: true } },
    { text: 'Turbidez y suelo desnudo: Sentinel-2', options: { bullet: true, breakLine: true } },
    { text: 'Lluvia previa: CHIRPS v3', options: { bullet: true, breakLine: true } },
    { text: 'Resultado: alta, media, baja o sin datos', options: { bullet: true, breakLine: true } },
    { text: '«Baja» no significa agua segura', options: { bullet: true } },
  ], tam: 15 });
  s.addNotes('Detectar minería no es lo mismo que un indicador de riesgo ambiental, y ninguno confirma mercurio: solo un análisis químico lo hace en una muestra concreta.');
}
{
  const s = pres.addSlide({ masterName: 'G2_OSCURA', sectionTitle: 'Respaldo' });
  respaldo(s, 'R4', 'El cambio para la familia');
  const cadena = [
    ['1 · EL PROBLEMA', 'Duda sin respuesta sobre su agua'],
    ['2 · QUÉ HACEMOS', 'Información y pedido de análisis'],
    ['3 · RESULTADO', 'Muestra analizada y publicada'],
    ['4 · EL CAMBIO', 'Decisiones de prevención informadas'],
  ];
  cadena.forEach(([t, d], i) => tarjeta(s, { x: 0.6 + i * 3.1, y: 1.9, w: 2.85, h: 1.55, encabezado: t, cuerpo: d, tam: 14 }));
  tabla(s, [
    ['RESULTADO', 'INDICADOR', 'LÍNEA DE BASE', 'CÓMO SE MEDIRÍA'],
    ['Pedidos atendidos', 'Solicitudes aceptadas y concluidas', 'Hoy no hay canal público', 'Registro de la plataforma'],
    ['Respuesta oportuna', 'Días hasta la primera respuesta', 'Por medir en el piloto', 'Historial de cada solicitud'],
    ['Fondos trazables', 'Hitos verificados con evidencia', 'Por medir en el piloto', 'Contrato de escrow'],
  ], [2.9, 3.4, 2.9, 2.93], 3.75);
  s.addNotes('No atribuimos reducciones de exposición ni mejoras de salud sin medirlas.');
}

(async () => {
  await pres.writeFile({ fileName: SALIDA });
  console.log('escrito', SALIDA);
})();
