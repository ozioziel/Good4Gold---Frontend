# Gold2Life

## Información verificable, priorización satelital y financiamiento trazable frente al mercurio de la minería aurífera en la cuenca del río Beni

**Informe técnico**
Gold4Good · Hackathon Oro Responsable Bolivia 2026
Gran Desafío 03 · Conocimiento y acción frente a la exposición del mercurio
Subdesafío principal: ORO-3.1 · Complementario: ORO-3.3
La Paz, 27 de noviembre de 2026 · Versión 1.0

| Recurso | Enlace |
|---|---|
| Plataforma desplegada | https://gold2life.bell7738.com |
| Repositorio (frontend, API, contrato y laboratorio virtual) | https://github.com/ozioziel/Good4Gold---Frontend |
| Documentación técnica | https://github.com/ozioziel/Good4Gold---Frontend/tree/main/docs |
| Contrato de escrow (Stellar testnet) | https://stellar.expert/explorer/testnet/contract/CBJEQGCIA24NJXIOIQPKIDUR4D3O5OPJGJMSNZJH3C3HP4FMQUZBGJCI |

---

## Resumen ejecutivo

En las comunidades ribereñas e indígenas de la cuenca del río Beni, la exposición al mercurio liberado por la minería aurífera ocurre sobre todo a través del pescado, un alimento que no se puede ni se debe abandonar. Las familias tienen poca información local y comprensible, los estudios existentes están dispersos y pedir un análisis químico depende de tener contactos. A la vez, abundan dos errores opuestos: creer que todo está contaminado o que no pasa nada.

**Gold2Life** es una plataforma web progresiva (PWA) que responde a ese problema con cuatro piezas conectadas: cartas de prevención breves y con fuente que se leen sin conexión; un mapa comunitario donde las personas preguntan, reportan y piden análisis, incluso sin internet mediante códigos QR; un laboratorio virtual que usa imágenes satelitales, la huella minera y la lluvia para priorizar dónde tomar muestras; y campañas de financiamiento con liberación de fondos por hitos verificados en la red de pruebas de Stellar.

El principio que ordena todo el sistema es **no confundir niveles de evidencia**. La plataforma separa en cada lugar tres señales: lo que reporta la comunidad (sirve para priorizar), lo que orienta el satélite (sirve para decidir dónde muestrear) y lo que midió un laboratorio (lo único que confirma mercurio, y solo en una muestra). Estas reglas las aplica el servidor, no solo la interfaz.

Resultados verificados a la fecha: la plataforma está desplegada y conectada a su API; el laboratorio virtual procesó 48 tramos de río de la zona Guanay–Mapiri–Beni para las épocas secas de 2019 a 2025 y señaló 2 tramos de prioridad alta en 2025; su indicador de turbidez muestra una correlación positiva moderada (Pearson r = 0,49 en escala logarítmica, 75 pares) con estimaciones independientes de sedimentos publicadas en *Nature*; y el contrato de escrow se probó en vivo en testnet con dos campañas completas. La plataforma **no mide ni estima mercurio**, no tiene todavía mediciones químicas reales cargadas ni alianzas institucionales confirmadas, y sus contenidos de salud esperan revisión de especialistas.

---

## 1. Contexto y problemática

### 1.1 Mercurio y minería aurífera

En parte de la minería aurífera artesanal y de pequeña escala se usa mercurio para formar una amalgama con el oro. Al quemar la amalgama, el mercurio pasa al aire; los relaves y el lavado lo llevan al suelo y al agua. Según la Evaluación Mundial del Mercurio, esta actividad es la mayor fuente de emisiones de mercurio al aire de origen humano, con unas 838 toneladas anuales, cerca del 38 % del total (PNUMA, 2019, datos de 2015).

En los ambientes acuáticos, algunos microorganismos transforman el mercurio en metilmercurio, que se acumula en los peces y aumenta a lo largo de la cadena alimentaria. El desarrollo del sistema nervioso de fetos y niños es especialmente vulnerable (OMS, 2024).

### 1.2 La cuenca del río Beni

La cuenca del Beni, entre los departamentos de La Paz y Beni, concentra minería aurífera aluvial en el piedemonte andino (Guanay, Teoponte, Mapiri, Tipuani) y comunidades que dependen del río y del pescado aguas abajo. Existen estudios desde los años noventa sobre mercurio en agua, sedimentos, peces y personas (Maurice-Bourgoin et al., 2000). Un metaanálisis reciente de estudios entre 1995 y 2024 reúne esa información por zona; su registro más reciente en cabello humano (2022–2023) es de 4 µg/g de mercurio (Valdivieso et al., 2025). Se trata de un dato agregado de un estudio, no de un diagnóstico individual ni de una medición de la plataforma.

### 1.3 Brechas que aborda el proyecto

| Brecha | Manifestación |
|---|---|
| Información | El mensaje técnico (depende de especie, tamaño, río y época) no llega a las familias; los materiales suelen ser genéricos. |
| Desinformación | Conviven el miedo («ya estoy intoxicado») y la negación («no pasa nada»). Dejar de comer pescado por miedo puede dañar más que el mercurio. |
| Acceso a análisis | No existe un canal para que una necesidad comunitaria llegue a un laboratorio. |
| Conocimiento disperso | Estudios en PDF, sin metadatos comunes ni resolución útil para una comunidad concreta. |
| Financiamiento | Investigar cuesta, y quien financia rara vez puede seguir qué pasó con su aporte. |
| Conectividad | Muchas comunidades tienen conexión intermitente o nula y poca electricidad. |

Las brechas de información, desinformación y conectividad coinciden con el diagnóstico de la guía oficial del subdesafío ORO-3.1; la de conocimiento disperso, con la del ORO-3.3.

---

## 2. Desafío abordado

Gold2Life responde al **Gran Desafío 03 · Conocimiento y acción frente a la exposición del mercurio**, cuya meta es «hacer accesible y comprensible la información existente, con participación local, para convertirla en prevención, evaluación, atención y seguimiento adaptados a cada territorio».

**ORO-3.1 · Información verificada, riesgos y prevención (enfoque principal).** Pregunta cómo brindar información clara y adecuada a comunidades ribereñas e indígenas sobre la exposición al mercurio, sus efectos y las medidas de prevención. Exige funcionar sin internet, no culpabilizar ni prohibir, evitar el alarmismo y que las recomendaciones de salud sean validadas por la autoridad sanitaria.

**ORO-3.3 · Mapa vivo de estudios y proyectos (complementario).** Pregunta cómo integrar la información disponible sobre mercurio en Bolivia para identificar estudios existentes y evitar duplicaciones.

| Requisito de la guía | Respuesta de Gold2Life | Estado |
|---|---|---|
| Información clara y con fuente (3.1) | 33 cartas de 15 a 35 palabras, con fuente oficial enlazada | Implementado; en revisión editorial |
| Funcionar sin conectividad (3.1) | PWA instalable; cartas y reportes sin conexión; transporte de reportes por QR | Implementado; falta prueba con celulares reales |
| Distinguir riesgo, evidencia y miedo (3.1) | Tres señales separadas y reglas de evidencia en el servidor | Implementado |
| Información por especie, río y persona (3.1) | — | Pendiente (fase 2 del roadmap) |
| Lógica revisada por expertos y prueba de comprensión (3.1) | Entrevistas con profesionales de salud | Revisión experta y prueba de comprensión pendientes |
| Ver lo medido en un sitio y detectar vacíos (3.3) | Laboratorio con estudios, capas, solicitudes y prioridad de muestreo por tramo | Parcial: no es aún un catálogo institucional |
| Software libre y bajo costo (3.3) | Todo el stack es de código abierto y corre en un VPS con Docker | Implementado |

---

## 3. Objetivos

### 3.1 Objetivo general

Facilitar que las comunidades de la cuenca del Beni accedan a información de prevención confiable y conviertan sus preocupaciones sobre el mercurio en investigaciones respaldadas por evidencia y en acciones financiables, sin confundir sospecha con contaminación confirmada.

### 3.2 Objetivos específicos

1. Ofrecer información de prevención breve, ilustrada, con fuente y disponible sin conexión.
2. Permitir que una comunidad consulte, reporte y solicite análisis desde un mapa, también sin internet.
3. Separar de forma verificable las observaciones comunitarias, los indicadores satelitales y las mediciones de laboratorio.
4. Priorizar con criterios explicables los tramos de río donde conviene tomar muestras.
5. Vincular cada campaña de financiamiento a una solicitud concreta y hacer trazable cada aporte y liberación de fondos.

---

## 4. Sustento científico

### 4.1 Formas y vías de exposición

El mercurio elemental, el inorgánico y el metilmercurio tienen comportamientos y riesgos distintos. Para las poblaciones ribereñas, la vía dominante es la ingesta de metilmercurio en el pescado; para quienes procesan la amalgama, la inhalación de vapores (OMS, 2024). Cocinar o hervir no elimina el mercurio. Por eso los mensajes de prevención deben orientar qué y cuánto consumir, no prohibir el pescado, y deben adaptarse a cada región.

### 4.2 Qué puede y qué no puede observar un satélite

Los satélites ópticos miden reflectancia. Con ella se pueden estimar cambios en el color y la turbidez del agua, la pérdida de vegetación y la aparición de suelo desnudo asociada a la minería aluvial. **No miden mercurio disuelto ni metilmercurio.**

La relación entre turbidez y mercurio es indirecta: parte del mercurio viaja unido a partículas y materia orgánica, y la minería aluvial aumenta la carga de sedimentos de los ríos tropicales (Dethier et al., 2023). Esa relación depende del lugar, de la época y de la forma química. Por ello el proyecto usa la turbidez solo como criterio para priorizar dónde muestrear.

### 4.3 Tres niveles de evidencia

| Nivel | Pregunta | Herramienta | Qué no permite afirmar |
|---|---|---|---|
| Actividad minera | ¿Hay minería aluvial cerca del río y cuánto creció? | Detecciones de Amazon Mining Watch sobre Sentinel-2 | Que se use mercurio |
| Indicador de riesgo ambiental | ¿Este tramo justifica muestrear antes que otros? | Anomalías de turbidez, suelo desnudo, lluvia y huella minera (Gold2Risk) | Que haya mercurio ni en qué concentración |
| Confirmación química | ¿Hay mercurio en esta muestra? | Análisis de laboratorio con método, límites y revisión técnica | Que el agua sea potable, o que el resultado valga para toda la comunidad |

### 4.4 Criterios normativos

Como referencia preliminar para agua de consumo se identificó la norma boliviana NB 512 (valor citado de 1 µg/L de mercurio). El valor no se ha verificado todavía en la tabla oficial vigente; la plataforma lo guarda marcado como no verificado y lo advierte en cada respuesta. Ese criterio no se aplica a peces, cabello ni sedimentos, y un resultado dentro del criterio no certifica potabilidad.

---

## 5. Metodología

### 5.1 Desarrollo del producto

El desarrollo siguió un orden deliberado. Primero se construyó el frontend completo con datos de demostración claramente marcados, pestaña por pestaña, con aprobación del estilo de cada una. Después se implementó la API con las reglas de evidencia en el servidor, se conectó el frontend manteniendo un modo local de respaldo, se escribió y desplegó el contrato de escrow en testnet y, por último, se construyó el laboratorio virtual con datos reales de la zona piloto. Cada componente se documentó con lo que es real, lo que es DEMO y lo que está pendiente.

### 5.2 Reglas de evidencia y participación

Las reglas están escritas como funciones puras en el servidor y cubiertas por pruebas:

- La señal «Comunidad» considera un lugar «riesgoso» cuando tres personas distintas lo reportan o respaldan; nunca confirma mercurio.
- La señal «Laboratorio oficial» usa solo mediciones validadas por una persona distinta de quien las cargó.
- «No detectado» exige el límite de detección; si ese límite supera el criterio, el resultado es no concluyente.
- Una medición negativa posterior no borra una positiva anterior.
- Un laboratorio carga resultados pero no emite alertas oficiales; eso corresponde a la autoridad sanitaria.
- El ciclo de una solicitud (solicitada, en revisión, asignada, en muestreo, en análisis, revisión técnica, resultados publicados, cerrada o rechazada) se valida en cada transición según el rol y la organización asignada.

### 5.3 Laboratorio virtual

El pipeline (`science/`, Python) trabaja sobre la zona piloto del piedemonte Guanay–Teoponte–Mapiri y el río Beni hasta Rurrenabaque, en las épocas secas (junio a septiembre) de 2019 a 2025:

1. **Tramos.** Los ríos Kaka, Mapiri, Tipuani, Coroico, Alto Beni y Beni, tomados de OpenStreetMap, se dividen en 48 tramos de unos 15 km con su grafo de aguas arriba.
2. **Gold2Mining.** Se suman las hectáreas de minería detectadas por Amazon Mining Watch en una franja de 3 km de cada tramo, por año.
3. **Gold2Spectral.** Con Sentinel-2 L2A (Collection 1), se calculan la turbidez relativa (NDTI) en el agua y la vegetación (NDVI) y el suelo desnudo (BSI) en la orilla, usando solo píxeles sin nubes. Cada temporada se compara con los demás años del mismo tramo mediante un z robusto.
4. **Lluvia.** Con CHIRPS v3 se estima la lluvia de los diez días previos a cada imagen, para no atribuir a la minería la turbidez causada por lluvias.
5. **Gold2Risk v0.** Reglas explicables asignan prioridad alta, media, baja o «sin datos suficientes». La prioridad alta exige minería nueva aguas arriba y turbidez anómala persistente no explicada por lluvia. Los umbrales son ilustrativos y esperan revisión de especialistas.

Cada corrida registra fuentes, licencias, parámetros y commit en un manifiesto. El detalle está en `docs/GEOESPACIAL.md` y `docs/METODOLOGIA.md`.

### 5.4 Validación

| Tipo | Qué se hizo | Estado |
|---|---|---|
| Técnica | Pruebas de dominio e integración de la API contra PostGIS real, pruebas del contrato en Rust, pruebas del pipeline, verificación de tipos y build; recorridos de punta a punta en navegador | Ver sección 8 y `docs/PRUEBAS.md` |
| Científica | Comparación del NDTI con sedimentos en suspensión estimados por Dethier et al. (2023) | Realizada; no sustituye mediciones de campo |
| Con usuarios | Entrevistas en audio con profesionales de salud | Análisis en curso; prueba de comprensión con familias pendiente |
| Con especialistas | Revisión de las cartas y de los umbrales | Pendiente |

---

## 6. Descripción de la solución

| Módulo | Función | Usuarios |
|---|---|---|
| **Inicio** | Recorrido narrativo en 3D sobre el oro, el mercurio, el río y la mirada desde el espacio, con cifras citadas y versión ligera | Público general |
| **Infórmate** | 33 cartas ilustradas en ocho categorías (oro, mercurio, agua, salud, prevención, naturaleza, minería responsable, comunidad), cada una con su fuente, legibles sin conexión | Familias, docentes, promotores de salud |
| **Mapa comunitario** | Tres señales por lugar; publicar, respaldar con motivo, responder y pedir análisis; cola sin conexión y transporte por QR | Comunidades y promotores |
| **Laboratorio** | Globo con Sentinel-2 y MODIS, comparador de años, biblioteca de estudios, prioridad de muestreo por tramo e informe descargable por zona | Investigadores e instituciones |
| **Donaciones** | Campañas vinculadas a solicitudes, aporte con billetera Freighter o cuenta de prueba, hitos con verificador independiente y río de transparencia | Donantes y organizaciones |
| **Panel por rol** | Solicitudes y acciones permitidas para cada rol | Instituciones y moderación |

**Acceso rural.** La aplicación se instala una vez con conexión. Sin internet, una persona crea un reporte que queda en su teléfono; la aplicación genera un QR que contiene el reporte (no un enlace); otra persona lo escanea y lo guarda; cuando alguien recupera señal, el servidor lo recibe sin duplicarlo y registra a quien lo transportó, que no se vuelve autor ni validador. El QR no lleva fotos, credenciales, datos médicos ni ubicaciones de viviendas. No se requiere comprar hardware.

**Financiamiento trazable.** Una campaña nace de una solicitud aceptada y solo la propone la organización asignada. El contrato inteligente nunca acepta más que la meta, exige un verificador distinto de la organización, libera los hitos en orden con el hash de la evidencia y, si la campaña se cancela tras una disputa documentada, devuelve a cada donante su parte de lo no liberado. A la cadena no van datos personales. La blockchain aporta trazabilidad del dinero; no valida la ciencia.

---

## 7. Arquitectura

```mermaid
flowchart LR
  U["PWA<br/>React + MapLibre + three.js"] -- "HTTPS /api" --> A["API<br/>NestJS"]
  A --> D[("PostgreSQL + PostGIS")]
  A -- "Soroban RPC" --> E["Contrato de escrow<br/>Stellar testnet"]
  S["Laboratorio virtual<br/>Python, por lotes"] --> D
  S --> F["Sentinel-2 · Amazon Mining Watch<br/>CHIRPS · OpenStreetMap"]
```

| Componente | Tecnología |
|---|---|
| Frontend | React 19, Vite, TypeScript, MapLibre GL, three.js, service worker propio |
| Backend | NestJS 12, PostgreSQL 17 con PostGIS 3.5 |
| Contrato | Rust y soroban-sdk en Stellar testnet, con USDC de prueba |
| Laboratorio virtual | Python 3.12, rasterio, pystac-client, shapely |
| Despliegue | Docker Compose con nginx y HTTPS |

Decisiones relevantes: las reglas de evidencia viven en el servidor; la web sigue funcionando con datos de demostración si la API falla; el laboratorio corre por lotes y el navegador solo muestra resultados; todo el stack es de código abierto. Detalle en `docs/ARQUITECTURA.md`.

---

## 8. Resultados obtenidos

Solo se informan resultados verificados en el repositorio, en la plataforma desplegada o en la red de pruebas.

### 8.1 Plataforma

- Las cinco pestañas, el ingreso por rol y el panel funcionan en https://gold2life.bell7738.com. La API desplegada responde en `/api/health` con PostGIS 3.5.3 y sirve los resultados del laboratorio virtual.
- Verificación del 27 de noviembre de 2026: verificación de tipos de la web y de la API sin errores, build de producción correcto, compilación de la API correcta y 6 de 6 pruebas del pipeline científico aprobadas. Los resultados de las pruebas de integración de la API y del contrato se registran en `docs/PRUEBAS.md`.
- Recorridos de punta a punta en navegador: publicar en el mapa, cambiar el estado de una solicitud desde el panel, enviar al servidor un reporte recibido por QR sin duplicarlo y aportar a una campaña en testnet.

### 8.2 Laboratorio virtual

| Indicador | Valor |
|---|---|
| Tramos de río procesados | 48 |
| Lecturas de Sentinel-2 por escena y tramo | 2719 |
| Pentadas de lluvia CHIRPS | 189 |
| Temporadas evaluadas | Épocas secas 2019–2025 (prioridades desde 2021) |

**Prioridad de muestreo, temporada 2025:** 2 tramos de prioridad alta, 31 media, 14 baja y 1 sin datos suficientes.

| Tramo de prioridad alta | Minería nueva aguas arriba (2 años) | Anomalía de turbidez |
|---|---|---|
| Río Kaka, tramo 02 | 494,8 ha | z = 2,45, persistente y no explicada por lluvia |
| Río Mapiri, tramo 04 | 179,4 ha | z = 4,98, persistente y no explicada por lluvia |

Estos tramos son candidatos para muestrear primero. **No son tramos con mercurio confirmado.** Además, 29 de los 31 tramos de prioridad media lo son por la huella minera acumulada aguas arriba, lo que indica que los umbrales deben refinarse con especialistas.

**Validación contra sedimentos.** En 75 pares tramo-año de las épocas secas 2019–2021, el NDTI de Gold2Spectral y la concentración de sedimentos estimada por Dethier et al. (2023) muestran una correlación de Pearson de 0,49 (logaritmo de sedimentos) y de Spearman de 0,25. La relación es positiva y de débil a moderada: el indicador sigue la dirección de los sedimentos, pero no permite estimar concentraciones. Ambas series son estimaciones satelitales; no es una validación con mediciones directas de campo.

### 8.3 Financiamiento en testnet

El contrato de escrow está desplegado en Stellar testnet y se probó en vivo a través de la API con USDC de prueba:

- **Campaña A (meta de 3 USDC):** aporte de 1, liberación del hito 1, bloqueo del hito 2 por falta de fondos, aporte de 2 firmado con billetera, liberación del hito 2 y campaña completada.
- **Campaña B (meta de 4 USDC):** aporte de 2, liberación de un hito de 1, cancelación por moderación y reembolso de 1 al donante.

Ambas campañas quedaron conciliadas con el estado del contrato. Los fondos de testnet no tienen valor real.

### 8.4 Lo que todavía no se obtuvo

- Ninguna medición química real de mercurio está cargada; los resultados de laboratorio que muestra la plataforma son de demostración.
- Ninguna institución participante está confirmada.
- Las cartas de prevención no han sido revisadas por especialistas ni por la autoridad sanitaria, y no se ha hecho una prueba de comprensión con familias.
- El modelo para estimar mercurio desde el satélite (Gold2Mercury) está en pausa por falta de muestras de Bolivia con coordenadas.

---

## 9. Impacto esperado

El impacto que se describe es una hipótesis a medir en un piloto, no un resultado.

| Dimensión | Impacto esperado | Cómo se mediría |
|---|---|---|
| Prevención | Familias que identifican correctamente cómo reducir su exposición sin dejar de comer pescado | Prueba de comprensión antes y después de usar las cartas |
| Adopción | Promotores de salud y docentes que usan las cartas en sus comunidades | Número de promotores y comunidades alcanzadas |
| Acceso a análisis | Necesidades comunitarias que llegan a un laboratorio | Solicitudes aceptadas y concluidas; tiempo hasta la primera respuesta |
| Eficiencia del muestreo | Muestras orientadas a donde más probablemente se necesitan | Comparar resultados en tramos de prioridad alta y baja |
| Transparencia | Donantes que pueden seguir cada aporte hasta su uso | Campañas con hitos verificados y conciliadas con el contrato |
| Desinformación | Menos confusión entre sospecha y contaminación | Incidencias de mensajes alarmistas o erróneos reportadas por moderación |

No se atribuirán reducciones de exposición ni mejoras de salud sin medirlas.

---

## 10. Limitaciones

**Científicas.** El satélite no mide mercurio. El NDTI es una turbidez relativa sin calibración de campo. La validación disponible es contra otra estimación satelital. Los umbrales de Gold2Risk son ilustrativos. Detectar minería no prueba uso de mercurio, y la cobertura de Amazon Mining Watch puede no incluir las cabeceras andinas. La principal vía de exposición, el pescado, todavía no tiene datos por especie y río en la plataforma. El criterio de la NB 512 está sin verificar.

**Técnicas.** La autenticación es de demostración. Los lugares con resultados y las organizaciones son ficticios. La moderación, las alertas oficiales por API, los adjuntos y las notificaciones están pendientes. El modo sin conexión no se ha probado en celulares reales en modo avión. El escaneo de QR con cámara depende del navegador. La aplicación solo está en español. Los mosaicos de EOX desde 2018 tienen licencia no comercial.

El registro completo está en `docs/LIMITACIONES.md`.

---

## 11. Sostenibilidad

**Costo.** Todo el software es de código abierto y las fuentes de datos usadas son de acceso libre. La plataforma corre en un único servidor con Docker; el laboratorio virtual se recalcula por lotes en alrededor de hora y media y sus resultados se cargan en segundos. No se requiere hardware en las comunidades: se usan los celulares que ya existen. No se ha elaborado todavía un presupuesto de operación.

**Mantenimiento.** El contenido (cartas, estudios, criterios) está separado del código y lleva fecha de revisión y fuente. Actualizar el laboratorio es una corrida del pipeline con parámetros versionados.

**Institucionalización.** La operación real requiere que una o más instituciones asuman la moderación, la revisión técnica de resultados y la actualización del contenido. Se identificaron como posibles aliadas, sin acuerdos confirmados, organizaciones con presencia en la cuenca y capacidad analítica (WCS Bolivia, CPILAP, planetGOLD Bolivia, UMSA, IBMETRO, INLASA, SEDES). Las fuentes posibles de sostenimiento son la cooperación internacional, convenios universitarios e institucionales y fondos ambientales; ninguna está acordada.

**Gobernanza de datos.** Las comunidades deben decidir qué se publica sobre su territorio. Las coordenadas se generalizan, no se publican datos de salud individuales y a la cadena de bloques solo van referencias opacas.

---

## 12. Escalabilidad y replicabilidad

- **Otras cuencas.** El pipeline del laboratorio se configura con una caja envolvente, una lista de ríos y un periodo; las fuentes (Sentinel-2, Amazon Mining Watch, CHIRPS, OpenStreetMap) cubren toda la Amazonía. Replicarlo en otra cuenca minera exige revisar umbrales y cobertura, no reescribir el sistema.
- **Otros contaminantes.** Las tres señales y las reglas de evidencia se aplican a cualquier contaminante con análisis químico; el modelo de datos ya separa matriz y analito.
- **Más usuarios.** La API es sin estado y la base usa PostGIS con índices espaciales; la web es estática y se puede servir desde una red de distribución.
- **Límites para escalar.** Más que la técnica, limitan la validación científica, la revisión de contenidos por la autoridad sanitaria y los acuerdos con laboratorios.

---

## 13. Conclusiones

Gold2Life demuestra que es posible construir, con herramientas abiertas y de bajo costo, una plataforma que acerque información de prevención a comunidades con poca conectividad y que conecte sus necesidades con la investigación y el financiamiento, sin prometer más de lo que la evidencia permite.

Su aporte central no es una tecnología de detección, sino una forma de **organizar la evidencia**: lo que dice la comunidad, lo que orienta el satélite y lo que confirma un laboratorio se muestran juntos pero nunca se confunden, y el servidor hace cumplir esa separación.

Los siguientes pasos son, en orden: validar las cartas con especialistas y con familias, construir la información por especie y río que el desafío ORO-3.1 identifica como faltante, revisar los umbrales del laboratorio virtual y medir en campo si la priorización acierta. Ese orden prioriza la validación sobre la ampliación de funciones.

---

## Referencias

1. Programa de las Naciones Unidas para el Medio Ambiente (2019). *Global Mercury Assessment 2018*. Ginebra: UNEP Chemicals and Health Branch. Key findings: https://wedocs.unep.org/bitstream/handle/20.500.11822/29830/GMAKF_EN.pdf
2. Organización Mundial de la Salud (2024). *El mercurio y la salud* (nota descriptiva). https://www.who.int/es/news-room/fact-sheets/detail/mercury-and-health
3. Organización Panamericana de la Salud. *Mi comunidad se cuida del mercurio*. https://www.paho.org/es/documentos/mi-comunidad-se-cuida-mercurio
4. Valdivieso, et al. (2025). Mercurio en la cuenca del río Beni: metaanálisis 1995–2024. *Revista Boliviana de Química* 42(2), 97–113. https://bolivianchemistryjournaliiq.umsa.bo/wp-content/uploads/2025/12/6.-nMercuryBeniRiver-Valdivieso2025.pdf
5. Maurice-Bourgoin, L., Quiroga, I., Chincheros, J., Courau, P. (2000). Mercury distribution in waters and fishes of the upper Madeira rivers and mercury exposure in riparian Amazonian populations. *Science of the Total Environment* 260, 73–86.
6. Dethier, E. N., et al. (2023). A global rise in alluvial mining increases sediment load in tropical rivers. *Nature* 620, 787–793. https://doi.org/10.1038/s41586-023-06309-9
7. Funk, C., Peterson, P., Harrison, L., et al. (2026). The Climate Hazards Center Infrared Precipitation with Stations, Version 3. *Scientific Data* 13, 718. https://doi.org/10.1038/s41597-026-07096-4
8. Earth Genome y Pulitzer Center. *Amazon Mining Watch* (datos de cicatrices mineras). https://source.coop/earthgenome/amazon-mining-watch
9. Gerson, J. R., et al. (2022). Datos de química de agua superficial, precipitación, hojas, suelo y aire cerca de minería de oro artesanal (Madre de Dios, Perú). *Ecology* 103(5); datos en Dryad: https://doi.org/10.6078/D1DH6F
10. Convenio de Minamata sobre el Mercurio. https://minamataconvention.org/
11. planetGOLD Bolivia. https://www.planetgold.org/bolivia
12. Copernicus Sentinel-2 L2A Collection 1, vía Earth Search (Element 84). https://earth-search.aws.element84.com/v1
13. Gold4Good · Hackathon Oro Responsable Bolivia 2026. Guías de los subdesafíos ORO-3.1 y ORO-3.3. https://drive.google.com/drive/folders/162fPPZF_NiGmnRWDk7sU8HBeeU2CLN9h

---

## Anexo A · Glosario

| Término | Significado |
|---|---|
| Metilmercurio | Forma orgánica del mercurio que producen microorganismos en el agua y que se acumula en los peces |
| NDTI | Índice de turbidez de diferencia normalizada, calculado con las bandas roja y verde de Sentinel-2 |
| z robusto | Medida de cuánto se aparta un valor de la mediana de los demás años, escalada por la desviación absoluta mediana |
| Tramo | Segmento de río de unos 15 km usado como unidad de análisis |
| PWA | Aplicación web progresiva: se instala desde el navegador y funciona sin conexión |
| Escrow por hitos | Fondos retenidos por un contrato y liberados por etapas tras la aprobación de un verificador |
| Testnet | Red de pruebas de Stellar; sus fondos no tienen valor real |
| DEMO | Dato simulado para la demostración, marcado así en la interfaz y en la base de datos |

## Anexo B · Documentación de respaldo

| Tema | Documento del repositorio |
|---|---|
| Arquitectura y decisiones | `docs/ARQUITECTURA.md` |
| Módulos | `docs/MODULOS.md` |
| API y modelo de datos | `docs/API.md` |
| Procesamiento geoespacial | `docs/GEOESPACIAL.md` |
| Metodología e IA | `docs/METODOLOGIA.md` |
| Participación y verificación | `docs/PARTICIPACION.md` |
| Seguridad y privacidad | `docs/SEGURIDAD.md` |
| Fuentes y licencias | `docs/FUENTES.md` |
| Pruebas | `docs/PRUEBAS.md` |
| Limitaciones | `docs/LIMITACIONES.md` |
| Roadmap | `docs/ROADMAP.md` |
