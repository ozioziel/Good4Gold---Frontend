# Participación comunitaria y verificación

La participación en Gold2Life sirve para **priorizar y pedir**, no para confirmar. Este documento describe cómo se publica, cómo se separa la evidencia, quién puede hacer qué y cómo viaja un reporte sin internet. Las reglas están implementadas en `apps/api/src/dominio` y replicadas en el frontend para el modo local.

## Las tres señales de un lugar

Cada fuente de agua del mapa muestra tres señales que se calculan por separado y nunca se mezclan en un solo color.

| Señal | Quién la produce | Cómo se calcula | Qué no significa |
|---|---|---|---|
| **Comunidad** | Vecinos que publican «Lo vi» o respaldan un reporte | «Lo considera riesgoso» cuando **3 personas distintas** reportan o respaldan (`dominio/comunidad.ts`). Lo que espera moderación no cuenta. | No confirma mercurio |
| **Laboratorio virtual** | Imágenes satelitales, huella minera y lluvia (`science/`) | El nivel más reciente de `indicadores_ambientales` para ese lugar; en los ríos de la zona piloto, la prioridad de muestreo de Gold2Risk. | No mide ni estima mercurio |
| **Laboratorio oficial** | Un laboratorio participante, con método y fecha | Solo mediciones de Hg total en agua **validadas** por revisión técnica, comparadas con el criterio de su matriz (`dominio/evidencia.ts`). | No certifica que el agua sea potable |

En el mapa, cada señal se distingue por texto, icono y tipo de anillo (sólido o discontinuo), no solo por color.

### Estado de evidencia química

El estado químico de un lugar depende **solo** de la señal oficial. Las otras dos pueden, como máximo, llevarlo a «indicios de riesgo» cuando no existe ninguna medición.

| Estado | Criterio en el código |
|---|---|
| Sin información suficiente | No hay medición validada vigente |
| Indicios de riesgo | Sin mediciones, pero la comunidad lo considera riesgoso o el laboratorio virtual indica posible riesgo |
| Hg detectado / dentro del criterio | Medición validada que no supera el criterio. **Nunca se muestra como «potable».** |
| Sobre el criterio | Medición validada que supera el criterio de agua de consumo |
| No concluyente | «No detectado» con un límite de detección mayor que el criterio, o una medición posterior dentro del criterio después de una anterior sobre el criterio |

Reglas adicionales que el servidor aplica:

- «No detectado» exige el límite de detección y no guarda valor: **no es «ausente»**.
- El criterio de agua de consumo solo se aplica a agua y Hg total. No se aplica a peces, cabello ni sedimentos.
- El criterio de referencia (NB 512, 1 µg/L) está guardado con `verificado = false` y la API lo avisa en cada respuesta, hasta confirmarlo en la tabla oficial.
- Un resultado describe **una muestra**, en un lugar y una fecha; no se extiende a toda la comunidad.

## Tipos de publicación y roles

| Tipo | Quién puede crearlo |
|---|---|
| `lo_vi` (observación) | Ciudadano, representante, investigador, ONG, moderación |
| `pregunta` | Todos los roles con sesión |
| `analisis` (pedir un análisis) | Ciudadano, representante, investigador, ONG, moderación |
| `oficial` (alerta o recomendación) | Solo la autoridad sanitaria |

Un laboratorio **carga resultados, pero no emite alertas oficiales** (`dominio/roles.ts`). Respaldar o cuestionar una publicación exige explicar el motivo, y quien respalda muestra su rol.

| Rol | Qué aporta | Qué no puede hacer |
|---|---|---|
| Ciudadano / representante comunitario | Observaciones, preguntas, respaldos y solicitudes; el representante puede registrar en nombre de familias sin celular | Confirmar mercurio |
| Investigador verificado | Respuestas técnicas, revisión de resultados | Declarar contaminación sin documentación |
| Laboratorio verificado | Muestras con cadena de custodia y resultados con método y límites | Validar su propio resultado o emitir alertas |
| ONG verificada | Aceptar casos, coordinar, proponer campañas | — |
| Autoridad sanitaria | Alertas y recomendaciones oficiales | — |
| Moderación | Revisar solicitudes, publicaciones por QR y disputas | — |
| IA / laboratorio virtual | Prioridad de muestreo | Votar o certificar |

La verificación de identidad y la validez científica de un resultado son procesos distintos: un rol por sí solo no basta para declarar contaminación. En esta versión los roles son **DEMO** (el visitante los elige); la verificación real de identidad está pendiente.

## Ciclo de una solicitud de investigación

```mermaid
stateDiagram-v2
  [*] --> solicitada: la comunidad pide un análisis
  solicitada --> en_revision: moderación
  solicitada --> rechazada: moderación, con motivo
  en_revision --> asignada: una institución acepta
  en_revision --> rechazada: con motivo
  asignada --> pendiente_recursos: falta financiamiento
  asignada --> en_muestreo
  pendiente_recursos --> en_muestreo: campaña financiada
  en_muestreo --> en_analisis: laboratorio o investigador
  en_analisis --> revision_tecnica: laboratorio carga el resultado
  revision_tecnica --> resultados_publicados: revisión por otra persona
  resultados_publicados --> cerrada
  rechazada --> [*]
  cerrada --> [*]
```

El servidor rechaza una transición si:

- el rol no tiene esa acción en ese estado, o la acción es institucional y el rol no está verificado;
- se rechaza sin motivo;
- quien avanza un caso asignado no pertenece a la organización asignada;
- se pasa a revisión técnica sin ningún resultado cargado, o se publica con resultados sin revisar.

Si nadie acepta un caso, queda visible y pendiente. La plataforma no promete respuestas que no puede garantizar.

## Transporte sin conexión por QR

Pensado para comunidades con conectividad ocasional y sin comprar hardware: se usan los celulares que ya existen.

```mermaid
sequenceDiagram
  participant A as Teléfono A (sin señal)
  participant B as Teléfono B (transportista)
  participant S as Servidor
  A->>A: crea el reporte (UUID) y lo guarda en la cola local
  A->>B: muestra un QR con el reporte completo (G2R1:)
  B->>B: escanea, valida formato y tamaño, pide confirmación
  B->>B: guarda el reporte como pendiente
  Note over B: recupera señal
  B->>S: POST /sync/operations (opId = UUID)
  S->>S: deduplica por UUID, autoría «declarada», a moderación
  S-->>B: acuse: creada o duplicada
```

| Aspecto | Implementación (`apps/web/src/lib/qrReporte.ts`, `apps/api/src/dominio/qr.ts`) |
|---|---|
| Formato | Prefijo `G2R1:` + JSON en base64url. Versión, UUID, tipo (`con`, `obs`, `sol`), comunidad, fuente opcional, fecha, texto de hasta 280 caracteres y autoría declarada opcional (hasta 60). Máximo 1400 caracteres. |
| No contiene | Fotos, credenciales, tokens, datos médicos ni ubicaciones exactas de viviendas. |
| Lectura | Con la cámara donde el navegador ofrece `BarcodeDetector`; si no, pegando el código. Ante cualquier duda de formato, se descarta: nunca se abre ni ejecuta contenido del QR. |
| Confianza | El QR es transporte, no prueba de identidad, autenticidad ni contaminación. Quien transporta no se vuelve autor ni validador. |

**Qué está probado:** generación, escaneo o pegado, importación sin duplicar y envío idempotente al servidor (pruebas de integración y prueba de punta a punta en Chrome headless). **Qué falta probar:** dos celulares reales en modo avión con la PWA instalada.

## Campañas y verificación de hitos

Una campaña nace de una solicitud aceptada y solo la propone la organización asignada. Tiene meta, hitos en orden (muestreo, análisis, resultados, acciones) y un **verificador independiente** distinto de la organización. El verificador aprueba cada hito con la evidencia; a la cadena va solo su hash. Si una disputa documentada lleva a cancelar, cada donante recupera su parte proporcional de lo no liberado. El detalle del contrato está en [`contracts/escrow/README.md`](../contracts/escrow/README.md).

La cadena aporta trazabilidad del dinero. **No valida la ciencia** ni reemplaza la verificación en campo. Todo funciona en **Stellar testnet**: los fondos no tienen valor real.
