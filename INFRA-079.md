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
