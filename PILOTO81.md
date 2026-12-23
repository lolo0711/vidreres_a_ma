# Vidreres a mà · Piloto 0.81

La web 0.80 de GitHub Pages continúa en producción. La rama desarrollo-0.81 incluye un despliegue independiente con su propia URL y base vacía. No transmite los datos del espacio privado de ChatGPT a otra empresa ni migra perfiles. Cada participante del piloto deberá crear su alias.

## Infraestructura

```text
GitHub · desarrollo-0.81
   │  Workers Builds · compilación y migraciones
   ▼
Cloudflare Workers · una URL HTTPS
   ├── PWA y juegos individuales sin registro
   ├── Perfil → Google Identity Services → verificación en servidor
   │                                      └── cookie segura (7 días)
   ├── API compartida → D1
   │                   ├── perfiles, sesiones y permisos
   │                   ├── anuncios, fotos WebP, comentarios y denuncias
   │                   └── partidas diarias y clasificaciones voluntarias
   └── Datos municipales y REVE ← copias validadas de GitHub Actions
```

El Worker comprueba la firma y los campos de los tokens mediante jose y las claves de Google. Construye la identidad a partir de sub y descarta las cabeceras de identidad externas. El permiso de administrador se configura en el servidor. No se guarda el correo en D1. No se verifica residencia. Cualquier cuenta admitida con perfil puede leer fotos y mensajes. Los anuncios caducan a los 30 días y se purgan en la siguiente publicación. Las propuestas comerciales se moderan antes de mostrarse a los demás.

## Activación en cuentas propias

1. Crear la base D1 vacía `vidreres-pilot` en la cuenta Cloudflare Free, preferentemente con jurisdicción UE. No usar la base privada anterior. No activar facturación. Copiar el UUID de esta base en la variable de compilación `D1_ID`.
2. En Workers & Pages conectar el repositorio de GitHub con un Worker nuevo llamado `vidreres-pilot`. Elegir `desarrollo-0.81` como rama de producción de este piloto. Usar Node 24, Python 3, comando de compilación `npm ci && npm run assets && npm test` y de despliegue `node infra/deploy81.mjs`. Necesita permisos de Workers y D1 en esa cuenta. El script aplica migraciones y despliega solo al ejecutarse expresamente en ese proyecto. Sin configuración de Google las rutas de cuenta responden 503. Desactivar los despliegues de ramas ajenas.
3. En [Google Auth Platform](https://console.cloud.google.com/auth/clients) configurar marca, soporte y audiencia externa en pruebas. Crear cliente de tipo Aplicación web. En orígenes JavaScript autorizados registrar el origen HTTPS exacto del Worker sin rutas. Añadir las cuentas de prueba necesarias. Guardar solo el ID público terminado en `.apps.googleusercontent.com` como variable de ejecución `GOOGLE_CLIENT_ID` en el Worker. No necesita secreto OAuth. Consultar [configuración de Google](https://developers.google.com/identity/oauth2/web/guides/get-google-api-clientid).
4. Antes de difundir la URL, entrar personalmente en Perfil desde el navegador del móvil. Con sesión iniciada abrir `/api/auth/me` en ese mismo origen y copiar el valor account al secreto de ejecución `ADMIN_ACCOUNT` en Cloudflare. Guardar, volver a abrir Perfil y comprobar Gestión. No elegir un alias para asignar el permiso. Para transferir la administración, retirar el permiso del propietario anterior en D1 antes de asignar el nuevo.
5. Con dos cuentas independientes verificar anuncio, foto, comentario, denuncia, aprobación comercial, puntos del reto diario, clasificación y eliminación. La participación requiere aceptar las normas y pulsar Participar para las clasificaciones. La sincronización de juegos es opcional. Probar cierre de sesión y cambio de cuenta. Web Push requiere sus propias claves VAPID y prueba física. Los datos locales del navegador permanecen en el dispositivo.
6. Antes de abrirlo fuera del grupo de prueba completar privacidad, consentimiento y condiciones, bloqueo entre usuarios, control de abuso, procedimiento de borrado y licencias. No exportar datos de vecinos a potenciales clientes.

## Pruebas reproducibles

Con Node 24 ejecutar `npm ci`, `npm test`, `npm run assets`, `npx wrangler d1 migrations apply DB --local` y `npx wrangler deploy --dry-run`. Para probar la navegación local ejecutar `npx wrangler dev --local --port 18881 --var GOOGLE_CLIENT_ID:local-test` y desde otra terminal `python tests/login81.py` con Chromium y Playwright. Los tokens y el SDK de estas pruebas son simulados. No demuestran una conexión con Google real.

Cloudflare publica [límites de Workers](https://developers.cloudflare.com/workers/platform/limits/) y [tarifas D1](https://developers.cloudflare.com/d1/platform/pricing/). El plan gratuito tiene límites de CPU, 100 000 solicitudes diarias de Worker y 100 000 filas escritas al día en D1. Las fotos y los avisos por cada miembro son los primeros consumos que conviene vigilar. No se ha contratado un plan de pago.
