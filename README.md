# Gold2Life

> El satélite nos dice dónde buscar; la ciencia nos dice qué encontramos; la comunidad nos dice dónde hace falta actuar.

Plataforma web para comunidades, investigadores y donantes frente al **mercurio de la minería aurífera** en la cuenca del río Beni, Bolivia. Reúne información de prevención verificable, un mapa donde la comunidad pregunta y pide análisis, un laboratorio virtual que prioriza dónde tomar muestras y campañas de financiamiento trazables. Proyecto presentado al Gold4Good Hackathon Oro Responsable Bolivia 2026. «Gold2Life» es una marca provisional y configurable.

**Sitio:** https://gold2life.bell7738.com · **Informe técnico:** [docs/INFORME_TECNICO.md](docs/INFORME_TECNICO.md) · **Documentación:** [docs/](docs/README.md)

![Inicio: el lado invisible del oro](docs/capturas/inicio/01-oro.jpg)

## El problema

En parte de la minería aurífera artesanal se usa mercurio para separar el oro. En los ríos, ese mercurio puede transformarse en metilmercurio, que se acumula en el pescado, la principal vía de exposición de las familias ribereñas e indígenas. La minería de oro artesanal es la mayor fuente mundial de emisiones de mercurio al aire causadas por actividades humanas, cerca del 38 % del total (PNUMA, 2018). En la cuenca del Beni hay estudios desde hace tres décadas (Valdivieso et al., 2025), pero están dispersos y no llegan a quienes los necesitan.

El mercurio no se ve: un agua transparente puede contenerlo, un agua turbia no lo prueba y hervirla no lo elimina. Hoy las comunidades no tienen información local comprensible, pedir un análisis depende de tener contactos y quien financia rara vez puede seguir qué pasó con su aporte.

## La propuesta

Gold2Life convierte una necesidad comunitaria en una investigación respaldada por evidencia y en acciones de prevención financiables. Lo hace con una regla central: **separar siempre lo que dice la comunidad, lo que orienta el satélite y lo que midió un laboratorio**.

| Espacio | Qué ofrece |
|---|---|
| **Inicio** | Un recorrido en 3D que explica el problema con cifras citadas, con versión ligera para celulares modestos. |
| **Infórmate** | 33 cartas breves e ilustradas sobre mercurio, agua, salud y prevención, cada una con su fuente, legibles sin conexión. |
| **Mapa comunitario** | Cada lugar muestra tres señales separadas. Se publica, se respalda y se pide un análisis; sin internet, el reporte viaja por QR entre teléfonos. |
| **Laboratorio** | Globo con imágenes Sentinel-2 y MODIS, biblioteca científica, comparador de años, informes por zona y prioridad de muestreo por tramo de río. |
| **Donaciones** | Campañas nacidas de solicitudes reales, con escrow por hitos en Stellar testnet y un río de transparencia con cada transacción. |

## Alineación con el Gran Desafío 03

El proyecto responde al Gran Desafío 03, «Conocimiento y acción frente a la exposición del mercurio», según las [guías oficiales del hackathon](https://drive.google.com/drive/folders/162fPPZF_NiGmnRWDk7sU8HBeeU2CLN9h).

**ORO-3.1 · Información verificada, riesgos y prevención (enfoque principal).** La guía pregunta cómo brindar información clara y adecuada a comunidades ribereñas e indígenas sobre la exposición al mercurio, sus efectos y las medidas de prevención, con herramientas que funcionen sin internet y sin alarmismo.

| La guía pide | Gold2Life hoy | Falta |
|---|---|---|
| Información clara, sin alarmismo, con fuente | 33 cartas con fuente oficial enlazada; mensajes que no prohíben ni culpabilizan | Revisión por especialistas y la autoridad sanitaria (las cartas están marcadas «En revisión») |
| Funcionar sin conectividad | PWA que guarda la app y las cartas; reportes sin conexión y transporte por QR | Prueba con dos celulares reales en modo avión |
| Distinguir riesgo, evidencia y miedo | Tres señales separadas y reglas de evidencia aplicadas por el servidor | — |
| Información por especie, río y persona | — | Tablas por especie y río con nombres locales; es la fase 2 del [roadmap](docs/roadmap.md) |
| Construir con las comunidades, en su idioma | Interfaz en español; entrevistas con profesionales de salud | Lenguas originarias, audio y prueba de comprensión con usuarios |

**ORO-3.3 · Mapa vivo de estudios y proyectos (complementario).** El Laboratorio reúne estudios y capas georreferenciadas, señala dónde conviene medir y deja registro de solicitudes y resultados. Todavía no es un catálogo institucional con extracción asistida de metadatos; eso está en la fase 3 del roadmap.

## Capturas

<p>
  <img src="docs/capturas/informate/01-cartas.jpg" width="49%" alt="Infórmate: cartas de prevención con su fuente">
  <img src="docs/capturas/mapa/03-tres-senales.jpg" width="49%" alt="Mapa comunitario: las tres señales de un lugar">
</p>
<p>
  <img src="docs/capturas/laboratorio/02-explorador-capas.jpg" width="49%" alt="Laboratorio: capas con su fuente y etiqueta REAL o DEMO">
  <img src="docs/capturas/laboratorio/01-prioridad-por-tramo.jpg" width="49%" alt="Laboratorio: prioridad de muestreo por tramo de río">
</p>
<p>
  <img src="docs/capturas/donaciones/02-aporte-confirmado.jpg" width="49%" alt="Donaciones: aporte confirmado en Stellar testnet">
  <img src="docs/capturas/donaciones/01-rio-transparencia.jpg" width="49%" alt="Donaciones: río de transparencia">
</p>

La captura de Infórmate corresponde al sitio desplegado el 27 de noviembre de 2026. Más capturas en [`docs/capturas/`](docs/capturas).

## Funcionalidades y estado

| Funcionalidad | Estado |
|---|---|
| Cinco pestañas, modo claro y oscuro, PWA instalable | Implementado |
| Cartas de prevención con fuente | Implementado; contenido en revisión |
| Publicar, respaldar con motivo, responder y pedir análisis | Implementado, con datos DEMO |
| Tres señales separadas y estados de evidencia química calculados en el servidor | Implementado |
| Ciclo de solicitudes con transiciones validadas por rol | Implementado; roles DEMO |
| Reportes sin conexión, QR y sincronización idempotente | Implementado; falta prueba en celulares reales |
| Imágenes Sentinel-2 y MODIS, comparador de años, informe por zona | Implementado; indicadores del informe DEMO |
| Prioridad de muestreo por tramo (Gold2Mining, Gold2Spectral, Gold2Risk v0) | Implementado con datos reales 2019–2025; umbrales sin revisión de especialista |
| Escrow por hitos en Stellar testnet, aporte con Freighter o cuenta DEMO | Implementado y probado en vivo en testnet |
| Estimar mercurio desde el satélite (Gold2Mercury) | En pausa: no hay muestras de Bolivia para validarlo |
| Autenticación real, moderación por API, alertas oficiales, adjuntos | Pendiente |
| Alianzas institucionales | Ninguna confirmada |

El detalle por pestaña está en [docs/modulos.md](docs/modulos.md) y el registro de lo probado en [docs/ESTADO.md](docs/ESTADO.md).

## Arquitectura

```mermaid
flowchart LR
  U["PWA<br/>apps/web"] -- "/api" --> A["API NestJS<br/>apps/api"]
  A --> D[("PostgreSQL + PostGIS")]
  A -- "Soroban RPC" --> E["Escrow<br/>contracts/escrow<br/>Stellar testnet"]
  S["Laboratorio virtual<br/>science/ (Python)"] --> D
  U --> T["Teselas públicas<br/>OSM, EOX Sentinel-2, NASA GIBS"]
  S --> F["Sentinel-2 L2A, Amazon Mining Watch,<br/>CHIRPS, OpenStreetMap"]
```

- La web funciona sola con datos DEMO; con una API, el servidor aplica las reglas de evidencia, los permisos y la sincronización.
- El laboratorio virtual corre por lotes fuera de la web y carga sus resultados en PostGIS. **Prioriza dónde muestrear; no mide mercurio.**
- El contrato de escrow topa los aportes en la meta, exige un verificador distinto de la organización, libera hitos en orden con el hash de la evidencia y reembolsa en proporción si la campaña se cancela. Contrato en testnet: [`CBJEQ…GJCI`](https://stellar.expert/explorer/testnet/contract/CBJEQGCIA24NJXIOIQPKIDUR4D3O5OPJGJMSNZJH3C3HP4FMQUZBGJCI).

Decisiones técnicas y diagramas en [docs/arquitectura.md](docs/arquitectura.md).

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | React 19, Vite 8, TypeScript 7, React Router 8, MapLibre GL 6, three.js, GSAP, i18next, service worker propio |
| Backend | NestJS 12 (compilado con SWC), `pg`, Zod, jose |
| Base de datos | PostgreSQL 17, PostGIS 3.5 |
| Blockchain | Stellar testnet, contrato Soroban en Rust (soroban-sdk 28), USDC de prueba de Circle, Freighter |
| Laboratorio virtual | Python 3.12, uv, rasterio, pystac-client, shapely, pyproj, psycopg |
| Despliegue | Docker Compose, nginx, Caddy (opcional) |

## Estructura del repositorio

```
apps/
  web/              PWA: páginas por pestaña, datos DEMO, i18n, escenas 3D, service worker
  api/              API NestJS: módulos, dominio (reglas), migraciones SQL, semillas y pruebas
contracts/
  escrow/           Contrato Soroban de escrow por hitos y sus pruebas
science/
  g2/               Pipeline: tramos, minería, lluvia, espectral, riesgo, validación, carga
  config/           Parámetros y umbrales v0
  datos/            Resultados versionados de la corrida 2019–2025 y datos externos de validación
deploy/             nginx, Caddy y arranque de la API para docker compose
docs/               Documentación técnica, informe, capturas y planificación
docker-compose.yml  Despliegue: db + api + web (+ caddy, + ciencia)
```

## Ejecutar en local

Requisitos: Node.js 22 o superior, Docker (para la base de datos) y, para el laboratorio virtual, Python 3.12 con [uv](https://docs.astral.sh/uv/). El contrato requiere Rust y `stellar-cli`.

**Solo la web, con datos DEMO** (no necesita base de datos):

```bash
npm install
npm run dev                  # http://localhost:5180
```

**Web conectada a la API:**

```bash
npm install
cp apps/api/.env.example apps/api/.env          # cambia JWT_SECRET
cp apps/web/.env.example apps/web/.env.local    # VITE_API_URL=http://localhost:3000
npm run api:db               # PostGIS en Docker (puerto 5433), migraciones y semillas
npm run api:dev              # API en http://localhost:3000
npm run dev                  # web en http://localhost:5180 (otra terminal)
```

Sin las variables `STELLAR_*` y `ESCROW_CONTRACT_ID`, las rutas de campañas responden 503 y la pestaña Donaciones usa campañas DEMO locales.

**Resultados del laboratorio virtual** (ya versionados en el repositorio):

```bash
cd science && uv sync && uv run python -m g2 cargar
```

### Variables de entorno

Ningún archivo `.env` se sube a git. Los `.env.example` no contienen credenciales.

| Variable | Dónde | Para qué |
|---|---|---|
| `VITE_API_URL` | `apps/web/.env.local` | URL de la API. Vacía: la web funciona solo con datos DEMO |
| `VITE_BRAND_NAME` | `apps/web/.env.local` | Nombre de la marca (por defecto Gold2Life) |
| `DATABASE_URL` | `apps/api/.env` | Conexión a PostgreSQL |
| `PORT`, `CORS_ORIGINS` | `apps/api/.env` | Puerto de la API y orígenes permitidos |
| `AUTH_MODE`, `JWT_SECRET` | `apps/api/.env`, `.env` | Modo de autenticación (`demo`) y secreto para firmar tokens |
| `MARCA` | `apps/api/.env`, `.env` | Marca que reporta la API |
| `STELLAR_RPC_URL`, `STELLAR_RED`, `ESCROW_CONTRACT_ID`, `USDC_CONTRACT_ID` | `apps/api/.env`, `.env` | Red de pruebas, contrato de escrow y activo |
| `STELLAR_ADMIN_SECRET`, `STELLAR_VERIFICADOR_SECRET`, `STELLAR_ORG_DEMO_PUBLIC`, `STELLAR_DONANTE_DEMO_SECRET` | `apps/api/.env`, `.env` | Cuentas de testnet de la demostración (secretas) |
| `POSTGRES_PASSWORD`, `SEMILLAS`, `POSTGIS_IMAGE`, `PUERTO_WEB`, `DOMINIO` | `.env` (despliegue) | Base, datos DEMO, imagen de PostGIS, puerto y dominio para HTTPS |

### Pruebas

```bash
npm run typecheck && npm run api:typecheck
npm run build                          # build de producción de la PWA
npm run api:test                       # dominio + integración contra PostGIS real
(cd contracts/escrow && cargo test)    # contrato de escrow
(cd science && uv run pytest)          # piezas del laboratorio virtual
```

Resultados de la última verificación en [docs/pruebas.md](docs/pruebas.md).

## Desplegar

```bash
cp .env.example .env              # completa POSTGRES_PASSWORD y JWT_SECRET (y Stellar si habrá campañas)
docker compose up -d --build      # db + api + web (nginx con proxy a /api)
docker compose --profile laboratorio run --rm ciencia cargar
```

HTTPS con Caddy, actualización y respaldos en [docs/DESPLIEGUE.md](docs/DESPLIEGUE.md).

## Principios de evidencia

- Una foto, un voto o una estimación satelital **no confirman mercurio**: solo lo confirma un análisis químico.
- Un resultado dentro del límite **no certifica potabilidad**, y «no detectado» no es «ausente».
- Un resultado vale para **una muestra**, no para toda una comunidad.
- Una predicción **nunca se guarda como medición**.
- Hervir el agua no elimina el mercurio.
- No se inventan cifras ni alianzas; todo lo simulado se marca **DEMO** y todo lo financiero, **TESTNET**.

## Enlaces

| Recurso | Enlace |
|---|---|
| Plataforma desplegada | https://gold2life.bell7738.com |
| Estado de la API | https://gold2life.bell7738.com/api/health |
| Repositorio (frontend, API, contrato y laboratorio en un solo monorepo) | https://github.com/ozioziel/Good4Gold---Frontend |
| Contrato de escrow en testnet | https://stellar.expert/explorer/testnet/contract/CBJEQGCIA24NJXIOIQPKIDUR4D3O5OPJGJMSNZJH3C3HP4FMQUZBGJCI |
| Informe técnico | [docs/INFORME_TECNICO.md](docs/INFORME_TECNICO.md) |
| Guías oficiales del Desafío 03 | https://drive.google.com/drive/folders/162fPPZF_NiGmnRWDk7sU8HBeeU2CLN9h |

## Datos y licencias

OpenStreetMap (ODbL) · Copernicus Sentinel-2 (Earth Search) · EOX Sentinel-2 cloudless (CC BY-NC-SA 4.0 desde 2018) · NASA GIBS (MODIS) · Amazon Mining Watch (CC BY 4.0) · CHIRPS v3 (UCSB) · Dethier et al. 2023 (CC BY 4.0). Registro completo en [docs/FUENTES.md](docs/FUENTES.md). El código del repositorio todavía no tiene una licencia declarada.

## Resumen del informe técnico

**Problema.** En la cuenca del río Beni, la minería aurífera usa mercurio. Las familias ribereñas e indígenas dependen del pescado, pero la información existente es técnica, está dispersa y casi nunca llega a ellas. Además:
- Pedir un análisis depende de tener contactos.
- Los estudios no se conectan con lo que la comunidad observa.
- Las alertas comunitarias, las estimaciones satelitales y los resultados de laboratorio suelen mezclarse, como si valieran lo mismo.

**Solución.** Una PWA ligera que conecta a comunidades, investigadores, laboratorios, autoridades sanitarias y donantes en cinco espacios: Inicio, Infórmate, Mapa comunitario, Laboratorio y Donaciones.
- **Flujo central:** una persona reporta o pide un análisis desde el mapa, incluso sin conexión y por QR. Una organización acepta el caso. Un laboratorio carga el resultado de una muestra y otra persona lo revisa. Si hace falta financiamiento, una campaña con escrow por hitos deja cada movimiento trazable.

**Tecnología.**
- **Web:** React 19, Vite, MapLibre y three.js.
- **API:** NestJS con PostgreSQL/PostGIS, que aplica las reglas de evidencia y los roles en el servidor.
- **Escrow:** contrato Soroban propio en Stellar **testnet**.
- **Laboratorio virtual:** pipeline en Python.
- **Despliegue:** Docker Compose en un VPS.

**Laboratorio virtual.** Prioriza dónde muestrear; **no mide mercurio**.
- **Gold2Mining:** hectáreas mineras por tramo, a partir de Amazon Mining Watch.
- **Gold2Spectral:** anomalías de turbidez (NDTI) con Sentinel-2, descontando la lluvia con CHIRPS.
- **Gold2Risk v0:** reglas explicables con umbrales sin revisión de especialista.
- **Resultado de la temporada seca 2025, en 48 tramos:** 2 de prioridad alta (Kaka-02 y Mapiri-04), 31 media, 14 baja y 1 con información insuficiente.
- **Gold2Mercury:** en pausa, porque no hay muestras de Bolivia para validarlo.

**Validación.**
- **NDTI frente a sedimentos de Dethier et al. (2023):** 75 pares, r = 0,49 (log), ρ = 0,25. Es una relación de débil a moderada, que respalda usar anomalías y no valores absolutos; **no es una validación con mediciones directas de campo**.
- **Pruebas automatizadas:** 41 del API, 6 del contrato y 6 del laboratorio.
- **Pruebas en vivo:** dos campañas completas en testnet.
- **Usuarios y especialistas:** la propuesta se contrastó con ellos durante la hackathon.

**Qué es real y qué no.**
- **Real:** el API y su base, los datos satelitales y de minería, el laboratorio virtual y el escrow en red de prueba.
- **DEMO:** las cuentas (ingreso por rol, sin autenticación real), y los lugares, publicaciones y algunos resultados de ejemplo.
- **Sin confirmar:** ninguna alianza institucional está confirmada.

**Limitaciones principales.**
- Los satélites ópticos no detectan mercurio disuelto.
- Solo se analiza la época seca, por las nubes.
- La prioridad «media» del Beni sale inflada porque la minería aguas arriba no se atenúa con la distancia.
- Las cartas de Infórmate están pendientes de revisión con especialistas y con la autoridad sanitaria.
- Detalle en [`docs/limitaciones.md`](docs/limitaciones.md).

**Próximos pasos.**
- Muestrear tramos de prioridad alta y baja con un laboratorio competente.
- Gold2Risk v1, con atenuación por distancia y revisión de especialistas.
- Autenticación real y pruebas en celulares de gama baja.
- Catálogo de estudios con metadatos estándar (ORO-3.3).
- Información por especie, río y persona, construida con las comunidades.
- Detalle en [`docs/roadmap.md`](docs/roadmap.md).

## Equipo

Repositorio desarrollado por [ozioziel](https://github.com/ozioziel) y [daniel69zz](https://github.com/daniel69zz).
