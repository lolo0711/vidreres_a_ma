# Vidreres a mà 0.93 · Interfaz de la beta

La identidad, cabecera, navegación y datos del usuario se conservan. ui93.css define superficies, tipografía, controles, foco y paleta adaptada al tema. ui93.js genera iconos y accesos que reutilizan las vistas existentes. Los datos no se migran. Los recursos se incluyen en el empaquetado del Worker y en el Service Worker.

## Uso

- Inicio → ajustes al lado de Avui a Vidreres. Pulsa una tarjeta para cambiar sus opciones. Arrastra el asa para ordenar o usa las flechas del teclado con el foco en el asa. Elige entre dos y cuatro y guarda. La configuración sigue usando cards90 y el mismo perfil.
- Veïns → Tot permite filtrar el contenido cargado. Las categorías abren sus formularios específicos. Los anuncios conservan sus fotos y el detalle desplegable. Las horas y la aportación del viaje se muestran juntas.
- Configuració → Privacitat incluye el consentimiento de estadísticas. Notificacions separa servicios e intereses. El botón de guardar mantiene la selección en el dispositivo.
- Telèfons → Preferits muestra solo números marcados. Tots conserva su posición en el directorio. Actualitat filtra por palabras del titular. Las categorías son orientativas.
- Xifres y Educació enlazan a series existentes. Los datos ilustrativos de las referencias no se importan.

## Comprobaciones y recuperación

Ejecutar npm run assets, npm test y python -B -m unittest. Con Chromium y Playwright, ejecutar python tests/beta29.py /tmp/vistes y después python tests/styles93.py /tmp/vistes. Las capturas de estas pruebas bloquean peticiones externas. Para probar cuentas separadas usar CAPTURES=/tmp/social python tests/social90.py con la base desechable local.

El punto previo es ce5e047. Para volver atrás, revertir en orden inverso los commits de esta entrega en main conservando las actualizaciones de datos posteriores. Asignar una clave nueva a la caché y verificar version.json, sw.js y el flujo public81. Publicar el mismo commit en main y desarrollo-0.81 y comprobar el dominio y /api/ready90.
