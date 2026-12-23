# Seguridad y privacidad

Gold2Life trata información sensible: dónde vive una comunidad, qué observó una persona, resultados que pueden estigmatizar un territorio y dinero de donantes. Este documento resume las medidas implementadas y las que faltan antes de operar con datos reales.

## Medidas implementadas

### Datos personales y territorio

| Medida | Dónde |
|---|---|
| Las coordenadas se redondean a 3 decimales (unos 100 m) antes de guardarse; nunca se guarda la ubicación de una vivienda | `apps/api/src/comun/validar.ts` (`aproximar`) |
| Los puntos de muestreo se guardan generalizados | `muestras.ubicacion` en `001_esquema.sql` |
| Las solicitudes públicas muestran solo nombre visible y rol, no el contacto | `apps/api/src/solicitudes` |
| El QR de un reporte no lleva fotos, credenciales, tokens, datos médicos ni ubicaciones exactas | `apps/web/src/lib/qrReporte.ts` |
| A la cadena de bloques solo van referencias opacas: hashes de la evidencia y de la campaña, nunca datos personales ni informes | `contracts/escrow` |
| No se publican datos de salud individuales; los datos de cabello del Inicio son agregados y citados | `docs/FUENTES.md` |
| Lo que llega por QR con autoría declarada queda en moderación y no cuenta para las señales hasta revisarse | `apps/api/src/lugares`, `apps/api/src/sync` |

### Integridad de la evidencia

- Las reglas de evidencia se aplican en el servidor, no solo en la interfaz.
- Quien carga un resultado no puede validarlo (restricción `CHECK` en `mediciones`).
- Una medición negativa posterior no borra una positiva anterior.
- Un laboratorio no puede emitir alertas oficiales; solo la autoridad.
- Toda mutación queda en la tabla `auditoria`.
- Las operaciones de sincronización son idempotentes por UUID: reenviar no duplica ni sobrescribe.

### Entrada no confiable

- Los cuerpos de la API se validan con esquemas Zod.
- El QR se valida por prefijo, tamaño (máximo 1400 caracteres), versión, UUID, tipos y longitudes. Ante cualquier duda se descarta, y nunca se abre ni ejecuta su contenido.
- Los permisos se leen de la base de datos en cada petición, no se confía en el rol escrito en el token.

### Secretos y configuración

- Los secretos viven en `.env`, que está en `.gitignore` y en `.dockerignore`. Los archivos `.env.example` no tienen credenciales.
- Las claves de Stellar son **solo de testnet**, y la API rechaza otra red (`STELLAR_RED=testnet`).
- La base de datos no publica puertos fuera de la red de Docker en el despliegue.
- La donación con billetera se registra solo si la transacción que llega firmada es exactamente la que preparó la API y la red la confirma.

### Fondos

- El contrato nunca acepta más que lo que falta para la meta.
- La organización no puede ser su propia verificadora.
- Los hitos se liberan en orden y solo con fondos suficientes.
- El reembolso solo puede enviar dinero al donante, una vez y en proporción a lo no liberado.

## Riesgos conocidos y pendientes

| Riesgo | Situación actual | Qué haría falta |
|---|---|---|
| Autenticación de demostración | `AUTH_MODE=demo`: cualquiera elige un rol y recibe un token HS256 firmado por la API | Autenticación real (por ejemplo Supabase Auth) y verificación de identidad y rol por moderación |
| Claves custodiadas por el servidor | El verificador DEMO y el donante DEMO firman con claves guardadas en el servidor | Cada verificador firma con su propia billetera; el servidor no custodia claves de terceros |
| Consentimiento comunitario | Las publicaciones son públicas una vez moderadas | Gobernanza de datos con organizaciones indígenas: qué se publica sobre su territorio y quién decide |
| Moderación y adjuntos | Moderación por API, adjuntos y notificaciones están pendientes | Flujo de moderación con historial, límites de tamaño y escaneo de archivos |
| Abuso y spam | Sin límite de peticiones por IP | Límites de publicación y de peticiones, y reporte de abuso |
| Firma del QR | El QR no está firmado | Firmas digitales opcionales, sin confundir integridad con veracidad científica |
| Licencias | Los mosaicos EOX desde 2018 son de uso no comercial | Otra fuente de imagen para cualquier uso comercial |

La plataforma no debe usarse con datos reales de personas mientras siga en modo de demostración.
