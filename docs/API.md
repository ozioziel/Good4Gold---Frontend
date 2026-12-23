# API y modelo de datos

La API (`apps/api`) es un servicio REST en NestJS 12 sobre PostgreSQL 17 con PostGIS 3.5. La referencia ruta por ruta, con quién puede llamarla y qué devuelve, está en [`apps/api/README.md`](../apps/api/README.md). Este documento resume las convenciones, agrega las rutas del laboratorio virtual y describe el modelo de datos.

## Convenciones

| Tema | Regla |
|---|---|
| Base | Local: `http://localhost:3000`. Producción: el mismo dominio de la web, bajo `/api` (por ejemplo `https://gold2life.bell7738.com/api/health`). |
| Autenticación | `Authorization: Bearer <token>`. En `AUTH_MODE=demo`, `POST /auth/demo` entrega un token HS256 para un rol de demostración. La autenticación real está pendiente. |
| Validación | Los cuerpos se validan con esquemas Zod (`apps/api/src/comun/validar.ts` y los servicios de cada módulo). Una entrada inválida responde 400. |
| Permisos | El rol se lee de la base, no del token. Las acciones institucionales exigen rol verificado. |
| Idempotencia | Las publicaciones y las operaciones de sincronización usan un UUID generado en el teléfono. Reenviar la misma operación devuelve el mismo acuse sin aplicarla otra vez. |
| Privacidad | Las coordenadas se redondean a 3 decimales (unos 100 m). Las solicitudes públicas muestran solo nombre visible y rol. |
| Datos simulados | Toda fila de demostración lleva `demo = true` y la respuesta lo expone. |
| Avisos | Las respuestas que usan un criterio normativo sin verificar (NB 512) o resultados del laboratorio virtual incluyen un texto de aviso. |
| Auditoría | Toda mutación queda en la tabla `auditoria`. |

## Rutas por recurso

| Recurso | Rutas principales |
|---|---|
| Salud | `GET /health` |
| Sesión DEMO | `POST /auth/demo`, `GET /auth/demo/personas`, `GET /auth/yo` |
| Lugares y comunidades | `GET /water-sources`, `GET /water-sources/:id`, `GET /communities`, `GET /communities/:id` |
| Publicaciones | `GET /water-sources/:id/posts`, `POST /posts`, `POST /posts/:id/corroborations`, `POST /posts/:id/comments` |
| Solicitudes de investigación | `GET /research-requests`, `GET /research-requests/:id`, `POST /research-requests`, `POST /research-requests/:id/support`, `PATCH /research-requests/:id/status` |
| Muestras y mediciones | `POST /samples`, `POST /measurements`, `POST /measurements/:id/reviews`, `GET /water-sources/:id/measurements` |
| Sincronización | `POST /sync/operations`, `GET /sync/communities/:id` |
| Campañas y escrow | `GET /escrow`, `GET /campaigns`, `GET /campaigns/:id`, `POST /campaigns`, `POST /campaigns/:id/donations/demo`, `POST /campaigns/:id/donations/prepare`, `POST /donations/:id/submit`, `POST /milestones/:id/reviews`, `POST /campaigns/:id/cancel`, `POST /campaigns/:id/refunds` |
| Laboratorio virtual | `GET /laboratory/tramos`, `GET /laboratory/tramos/:id`, `GET /laboratory/runs`, `GET /laboratory/predictions` |

### Laboratorio virtual (solo lectura)

Estas rutas no figuran en el README de la API; leen los resultados que carga `science/`.

| Ruta | Devuelve |
|---|---|
| `GET /laboratory/tramos` | `FeatureCollection` GeoJSON con los 48 tramos de río y, para la última temporada evaluada, su prioridad (`alta`, `media`, `baja`, `insuficiente`), las reglas que la explican, los datos que faltaron y la huella minera. Incluye un campo `aviso`. |
| `GET /laboratory/tramos/:id` | La serie por temporada de un tramo: hectáreas de minería nueva y acumulada, NDTI, NDVI, BSI, lluvia previa, sus anomalías (z) y la prioridad de cada año. |
| `GET /laboratory/runs` | Las últimas 20 corridas del pipeline con su manifiesto (fuentes, licencias, parámetros y commit). |
| `GET /laboratory/predictions` | `{ "estado": "en_pausa", "predicciones": [] }`. No se publican estimaciones de mercurio. |

Ejemplo contra el sitio desplegado:

```bash
curl -s https://gold2life.bell7738.com/api/health
# {"ok":true,"marca":"Gold2Life","auth":"demo","postgis":"3.5.3"}
curl -s https://gold2life.bell7738.com/api/laboratory/predictions
```

### Sincronización sin conexión

`POST /sync/operations` recibe un lote de operaciones creadas sin conexión, propias o recibidas por QR. Cada operación trae su `opId` (UUID) y se aplica en su propia transacción, con un candado por `opId`. El resultado de cada una es `creada`, `duplicada` o `rechazada` con motivo.

- Si quien sube el lote no es el autor (llegó por QR), queda registrado como **transportista**. La publicación se guarda con autoría «declarada» y pasa a moderación.
- Si el lugar del QR no se reconoce, la publicación queda «por ubicar» y no se pierde.
- Un QR de tipo `sol` crea una solicitud con solicitante declarado.

### Donaciones con billetera

1. `POST /campaigns/:id/donations/prepare` arma la transacción de aporte sin firmar.
2. La billetera del donante (Freighter, red Testnet) la firma en el navegador.
3. `POST /donations/:id/submit` envía la transacción firmada. La API la acepta solo si es exactamente el aporte preparado, y registra la donación solo cuando la red la confirma. Un reenvío responde 409.

## Modelo de datos

Tres migraciones definen el esquema: `001_esquema.sql` (comunidad, evidencia, sincronización y auditoría), `002_campanas.sql` (campañas y escrow) y `003_laboratorio.sql` (laboratorio virtual).

```mermaid
erDiagram
  organizaciones ||--o{ usuarios : "agrupa"
  comunidades ||--o{ fuente_comunidad : ""
  fuentes_agua ||--o{ fuente_comunidad : ""
  fuentes_agua ||--o{ publicaciones : "recibe"
  usuarios ||--o{ publicaciones : "escribe"
  publicaciones ||--o{ respaldos : "respaldada"
  publicaciones ||--o{ respuestas : "respondida"
  fuentes_agua ||--o{ solicitudes : "motiva"
  solicitudes ||--o{ solicitud_apoyos : "apoyada"
  solicitudes ||--o{ solicitud_eventos : "historial"
  organizaciones ||--o{ solicitudes : "asignada"
  solicitudes ||--o{ muestras : "origina"
  organizaciones ||--o{ muestras : "analiza"
  muestras ||--o{ mediciones : "resultado"
  fuentes_agua ||--o{ alertas_oficiales : "alerta"
  fuentes_agua ||--o{ indicadores_ambientales : "indicador"
  fuentes_agua ||--o{ predicciones : "estimación"
  solicitudes ||--o| campanas : "financia"
  campanas ||--o{ hitos : "etapas"
  campanas ||--o{ donaciones : "aportes"
  campanas ||--o{ movimientos_escrow : "transacciones"
  fuentes_agua ||--o{ tramos : "río"
  tramos ||--o{ mineria_tramo : "por año"
  tramos ||--o{ indicadores_temporada : "por año"
  tramos ||--o{ evaluaciones_riesgo : "por año"
  corridas_modelo ||--o{ evaluaciones_riesgo : "produce"
```

| Grupo | Tablas | Reglas que el esquema hace cumplir |
|---|---|---|
| Personas | `usuarios`, `organizaciones` | Rol y verificación por persona; la organización es la unidad que acepta casos. |
| Territorio | `comunidades`, `fuentes_agua`, `fuente_comunidad` | Una comunidad puede tener varias fuentes y una fuente servir a varias comunidades. |
| Señal «Comunidad» | `publicaciones`, `respaldos`, `respuestas` | El `id` de la publicación lo genera el teléfono; autoría `verificada` o `declarada`; origen `en_linea`, `qr` o `sin_conexion`; moderación `publicada`, `por_revisar` u `oculta`. |
| Señal «Laboratorio virtual» | `indicadores_ambientales`, `predicciones` | Las predicciones están en una tabla aparte: **una predicción nunca se guarda como medición**. |
| Solicitudes | `solicitudes`, `solicitud_apoyos`, `solicitud_eventos` | Estado del trámite e historial de cada transición con su actor y nota. |
| Señal «Laboratorio oficial» | `muestras`, `mediciones`, `criterios`, `alertas_oficiales` | Matriz (`agua`, `sedimento`, `pez`, `cabello`) y analito (`hg_total`, `metilmercurio`, `hg_disuelto`, `hg_particulado`) separados. «No detectado» exige límite de detección y no guarda valor. Quien carga un resultado no puede validarlo. Los criterios llevan `verificado`. |
| Sin conexión | `operaciones_sync` | Una fila por `opId`, con resultado y transportista. |
| Financiamiento | `campanas`, `hitos`, `donaciones`, `movimientos_escrow` | Toda campaña nace de una solicitud. La organización y el verificador son organizaciones distintas. |
| Laboratorio virtual | `corridas_modelo`, `tramos`, `mineria_tramo`, `indicadores_temporada`, `evaluaciones_riesgo` | Cada resultado apunta a la corrida que lo produjo y a su manifiesto. |
| Trazabilidad | `auditoria` | Usuario, acción, recurso y momento de cada mutación. |

## Semillas

`db/semillas/001_demo.sql` carga dos tipos de datos:

- **Reales, sin resultados:** 10 localidades y 5 ríos de OpenStreetMap en la cuenca del Beni. Aparecen «sin información suficiente» hasta que exista una medición.
- **DEMO:** lugares ficticios, publicaciones, solicitudes, mediciones y personas de prueba, todos con `demo = true`, iguales a los del frontend.

En una instalación real se desactivan con `SEMILLAS=0`.
