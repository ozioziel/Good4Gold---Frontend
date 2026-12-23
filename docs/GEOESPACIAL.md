# Procesamiento geoespacial y satelital

Gold2Life usa información geoespacial de dos maneras. La web **muestra** capas públicas (mapas base e imágenes satelitales) sin procesarlas. El laboratorio virtual (`science/`) **procesa** imágenes y rásteres por lotes y deja resultados por tramo de río en PostGIS. La metodología con la que se interpretan esos resultados está en [METODOLOGIA.md](METODOLOGIA.md).

## Capas que muestra la web

| Capa | Fuente | Resolución | Dónde se usa | Licencia |
|---|---|---|---|---|
| Mapa base vectorial, ríos y rótulos | OpenFreeMap con datos de OpenStreetMap | Vectorial | Mapa comunitario y Laboratorio | ODbL 1.0 |
| Mosaicos anuales Sentinel-2 sin nubes (2016, 2018–2025) | EOX IT Services, s2maps.eu | 10 m | Laboratorio, comparador de años | 2016: CC BY 4.0 · 2018 en adelante: CC BY-NC-SA 4.0 (no comercial) |
| MODIS Terra color real diario | NASA EOSDIS GIBS | 250 m | Laboratorio | Uso libre con atribución |
| NDVI de 8 días (MODIS) | NASA EOSDIS GIBS | 250 m | Laboratorio | Uso libre con atribución |
| Prioridad de muestreo por tramo | Resultado propio (`GET /laboratory/tramos`) | Tramos de ~15 km | Laboratorio y señal del mapa | Derivado de las fuentes de abajo |
| Contornos del globo del Inicio | Natural Earth 1:50m (`world-atlas`) | — | Inicio | Dominio público |

Cada capa del Laboratorio indica su fuente y una etiqueta **REAL** o **DEMO**. El panel del Laboratorio advierte que ningún satélite mide mercurio.

**Herramientas de la web sobre estas capas:**

- Globo (proyección `globe` de MapLibre) o vista 2D en un toque.
- Comparador de años con una línea que recorta el mosaico de otro año (por ejemplo 2016 frente a 2025).
- «Investigar zona»: dibujar un polígono, calcular su área y los ríos que cruza, reunir estudios y capas, y descargar un informe en Markdown con fuentes y limitaciones. Los indicadores de ese informe que no vienen del pipeline están marcados DEMO.
- El Mapa comunitario abre el Laboratorio en el mismo punto con `?lat=&lon=`.
- El service worker guarda hasta 1500 teselas ya vistas para consultar la zona sin conexión.

## Laboratorio virtual: zona, periodo y referencia espacial

| Parámetro | Valor (`science/config/parametros.yaml`) |
|---|---|
| Zona piloto | Piedemonte Guanay–Teoponte–Mapiri (ríos Kaka, Mapiri, Tipuani, Coroico y Alto Beni) y el río Beni hasta Rurrenabaque |
| Caja envolvente (WGS84) | Oeste −68,45 · Sur −15,85 · Este −67,25 · Norte −14,30 |
| Sistema métrico | EPSG:32719 (UTM 19S), el de todas las teselas Sentinel-2 de la zona |
| Periodo | Épocas secas (1 de junio a 30 de septiembre) de 2019 a 2025, cuando hay menos nubes en los Yungas |

## Pipeline

```mermaid
flowchart LR
  OSM["OpenStreetMap<br/>ríos (Overpass)"] --> T["tramos<br/>48 tramos de ~15 km<br/>con grafo aguas arriba"]
  AMW["Amazon Mining Watch<br/>cicatrices mineras 10 m"] --> M["mineria<br/>ha nuevas y acumuladas<br/>por tramo y año"]
  S2["Sentinel-2 L2A C1<br/>Earth Search STAC"] --> E["espectral<br/>NDTI, NDVI, BSI<br/>por escena y temporada"]
  CH["CHIRPS v3<br/>pentadas"] --> L["lluvia<br/>2 pentadas previas<br/>a cada escena"]
  T --> M
  T --> E
  T --> L
  L --> E
  M --> R["riesgo<br/>Gold2Risk v0"]
  E --> R
  R --> C["cargar<br/>PostGIS (migración 003)"]
  D["Dethier et al. 2023<br/>sedimentos estimados"] --> V["validacion"]
  E --> V
```

Cada paso se ejecuta con `uv run python -m g2 <paso>` y deja su registro en `science/datos/derivados/manifiesto.json` (fecha, commit, fuente, licencia y conteos). Los resultados de la corrida 2019–2025 están versionados en `science/datos/derivados/` y se cargan en segundos.

### 1. Tramos (`g2/tramos.py`)

- Ríos de OpenStreetMap consultados por nombre dentro de la caja de la zona (la consulta Overpass está en [`science/README.md`](../science/README.md)).
- Se cortan en tramos de unos 15 km en el sentido del flujo. Dos tramos se consideran conectados si están a menos de 1200 m, porque OSM tiene huecos de alrededor de 1 km.
- Resultado: **48 tramos** (Beni 14, Alto Beni 8, Coroico 8, Tipuani 7, Kaka 6, Mapiri 5) y el grafo de qué tramos quedan aguas arriba de cada uno.

### 2. Huella minera: Gold2Mining (`g2/mineria.py`)

- No se entrenó un detector propio: se reutiliza el ráster de cicatrices mineras de **Amazon Mining Watch** (Earth Genome y Pulitzer Center, CC BY 4.0, 10 m), leído por HTTP solo en las ventanas de la zona.
- Cada píxel con valor es una cicatriz minera detectada en un año o trimestre.
- Se suma el área en una franja de 3 km a cada lado de cada tramo, sin que las franjas se solapen entre tramos.
- Resultado por tramo y año: hectáreas nuevas y acumuladas.

### 3. Lluvia (`g2/lluvia.py`)

- 189 pentadas de **CHIRPS v3.0** (Climate Hazards Center, UCSB), tomadas en el punto medio de cada tramo.
- Para cada escena se suma la lluvia de las dos pentadas previas (unos 10 días). Sirve para no confundir turbidez por lluvia con turbidez por minería.

### 4. Índices espectrales: Gold2Spectral (`g2/espectral.py`)

- **Fuente:** Sentinel-2 L2A **Collection 1** en Earth Search (Element 84), por STAC y sin cuenta. Esa colección tiene escala y offset homogéneos en toda la serie y evita el salto de 2022. Como tiene un hueco en la zona entre abril y noviembre de 2022, ese año usa la colección original, que declara la misma escala y offset; el manifiesto lo registra.
- **Selección:** escenas con hasta 25 % de nubes; por cada tesela y temporada se procesan las 8 más despejadas.
- **Máscara:** solo píxeles de clase SCL 4, 5, 6 y 7 (vegetación, suelo, agua, sin clasificar). Se descartan sombras, nubes, cirros y nieve. Cada lectura de escena y tramo exige al menos 50 % de píxeles válidos.
- **Agua:** píxeles con MNDWI > 0 dentro de 250 m del eje del río; se exigen al menos 20 píxeles de agua a 20 m.
- **Orilla:** anillo de 300 a 1500 m alrededor del río.

| Índice | Fórmula (bandas Sentinel-2) | Dónde se mide | Qué indica |
|---|---|---|---|
| NDTI | (B04 − B03) / (B04 + B03) | Agua | Turbidez relativa: más alto, agua más cargada de sedimentos |
| MNDWI | (B03 − B11) / (B03 + B11) | — | Máscara de agua (> 0) |
| NDVI | (B08 − B04) / (B08 + B04) | Orilla | Vegetación |
| BSI | ((B11 + B04) − (B08 + B02)) / ((B11 + B04) + (B08 + B02)) | Orilla | Suelo desnudo |

- Se toma la mediana por escena y luego la mediana de la temporada. La corrida produjo **2719 lecturas** por escena y tramo.
- **Anomalía:** cada temporada se compara con los demás años del mismo tramo con un z robusto: (x − mediana) / (1,4826 · MAD), con un MAD mínimo para no inflar el z cuando los años son casi iguales. Se exigen al menos 3 años de referencia y 3 escenas en la temporada.

### 5. Prioridad: Gold2Risk (`g2/riesgo.py`)

Combina las salidas anteriores con reglas explicables. Sus reglas, resultados y lectura están en [METODOLOGIA.md](METODOLOGIA.md#gold2risk-v0-prioridad-de-muestreo).

### 6. Carga en PostGIS (`g2/cargar.py`)

Escribe tramos (geometría), huella minera, indicadores por temporada, evaluaciones de riesgo y la corrida con su manifiesto (migración `003_laboratorio.sql`). También actualiza `indicadores_ambientales` para que el Mapa comunitario muestre la señal real del laboratorio virtual en los ríos de la zona.

```bash
cd science && uv sync
uv run pytest                    # piezas puras
uv run python -m g2 cargar       # carga los resultados versionados (DATABASE_URL o apps/api/.env)
uv run python -m g2 todo         # recalcula todo: unas 1,5 h, depende de la red
```

En el servidor: `docker compose --profile laboratorio run --rm ciencia cargar`.

## Limitaciones geoespaciales

- **Cobertura de Amazon Mining Watch:** sigue su propio límite de la cuenca amazónica. En las cabeceras andinas, un cero puede significar «fuera de cobertura».
- **Ríos estrechos:** Tipuani y Coroico tienen pocos píxeles de agua a 20 m; el número de píxeles se reporta.
- **Aguas arriba:** se aproxima con la red de OSM y una franja de 3 km; no es una cuenca hidrológica delimitada.
- **Lluvia:** CHIRPS tiene 0,05° de resolución y se toma en un solo punto por tramo.
- **Mosaicos EOX 2018 en adelante:** licencia no comercial. Un uso comercial exigiría otra fuente.
