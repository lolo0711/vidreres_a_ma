# Vidreres a mà 0.79 · prueba privada

La PWA y /api/community comparten origen en Sites. El Worker sirve una lista cerrada de archivos. D1 usa la vinculación DB. El despliegue de Pages no ejecuta Workers. No fusionar hasta elegir el alojamiento de la API de producción, identidad y política de acceso. Los datos municipales siguen leyendo los JSON validados de main.

## Identidad y tratamiento

El perímetro de Sites autentica al visitante y establece oai-authenticated-user-id. Desplegar únicamente tras esa pasarela de confianza. Una cabecera enviada directamente por un cliente no acredita su identidad. Se conserva un identificador derivado por sitio. No se guardan contraseñas ni correos. El perfil se crea expresamente y el usuario puede borrar sus registros en cascada, salvo el administrador. La suspensión se aplica al perfil y no impide crear otro tras borrarlo.

El primer administrador necesita un código aleatorio entregado fuera de Git. Solo su SHA-256 se configura al construir el Worker mediante ACTIVATION_HASH. Sin esa variable no se puede activar. La operación es única en la base. La recuperación o transferencia del titular requiere intervención del operador. No copiar el código a los archivos estáticos, pruebas ni documentación.

Cada miembro ve los anuncios aprobados y los propios. Las propuestas comerciales se moderan igual que las vecinales y no acreditan la titularidad de un negocio. El directorio municipal y el tablón local antiguo permanecen separados. El administrador puede moderar, suspender y emitir avisos. Se muestran hasta 100 publicaciones, 100 revisiones, 200 perfiles y 50 avisos. Actualización en primer plano cada minuto o al abrir el panel. No hay envío de correo ni push en segundo plano.

## Pruebas y compilación

Ejecutar con Node 24, Python, Chromium y Playwright desde la raíz. Los datos de prueba residen en SQLite en memoria. Nunca exponer el servidor local de pruebas a la red.

```sh
python -B -m unittest
python tests/mobile.py
node tests/community.mjs
ACTIVATION_HASH=$(printf only-for-local-tests | sha256sum | cut -d' ' -f1) python infra/build.py /tmp/local79
node tests/community.mjs --serve
# En otra terminal
python tests/space.py
```

Para Sites ejecutar python infra/build.py con el directorio de salida dist del proyecto privado y la huella privada. Conservar su .openai/hosting.json con d1 igual a DB, copiar también el manifiesto a dist/.openai y mantener drizzle en la raíz y dist. Las migraciones ya aplicadas son inmutables. Verificar el despliegue y las tablas antes de compartir acceso. No usar datos personales reales hasta revisar privacidad, conservación, copias, moderación, controles de abuso y permisos de usuarios externos.

## Directorio y arranque

La revisión de la beta cubre las fichas de shops52, restData53 y farmacias. directory79.js contiene las ampliaciones y las referencias por nombre. Los teléfonos son datos publicados, sin comprobación telefónica. Las fuentes secundarias y guías históricas pueden quedar obsoletas. Los horarios de la Diputación se muestran como habituales, sin deducir apertura en festivos. El guion indica falta de datos. Se ha priorizado el horario propio de GAMMA y Forn Can Companyó. La notaría procede del Directorio Europeo de Notarios. Las únicas acciones de WhatsApp enlazan a los números publicados específicamente por Farmàcia More y Can Jan Vives. Las propuestas comunitarias no se mezclan automáticamente con estas fichas.

La imagen de Casino La Unió (2012, Karsten Ratzke, CC0) ilustra el edificio en esa fecha. Los créditos están en media/credits.json. No se deben importar fotos de establecimientos por el mero hecho de estar publicadas.

El sistema operativo decide escala, fondo y duración de su pantalla nativa según el dispositivo y el manifiesto. El icono maskable tiene margen de seguridad. La pantalla HTML se retira al primer render, sin espera mínima. Con la caché caliente puede ser imperceptible. Para las capturas, tests/directory.py pausa la descarga de un script solo en el navegador de prueba. Ejecutar python tests/directory.py desde la raíz con Chromium y Playwright.

## Uso desde GitHub Pages

Pages muestra el tablón local y ofrece un enlace al sitio privado con ?espai=1. Abrir ese enlace requiere autorización de Sites. El sitio privado abre el espacio vecinal y devuelve al usuario a la portada pública al cerrar el diálogo. No se transfieren credenciales ni preferencias entre orígenes. El servicio sigue siendo de acceso restringido. Ejecutar python tests/pages79.py para simular la navegación con dos orígenes locales.

Para revertir la publicación, revertir el commit de fusión de la 0.79 con git revert -m 1 en una rama desde main y revisar la diferencia frente a backup-0.78.1-3bef93f. Mantener los JSON recientes y comprobar la caché de la PWA. El despliegue de Pages no borra D1.
