# Portadas 0.98
Las ilustraciones originales generadas para los menús representan escenas temáticas. No documentan lugares o personas reales. Se reutilizan por familia en Explorar y en pantallas relacionadas. El texto se traduce por separado. Zona y las rutas conservan sus fotografías y créditos. La portada de Inicio conserva el diseño existente.

El registro art98 de ui93.js y las familias de vida82.js usan media/menu98-*.webp. Al añadir una ilustración hay que incluirla en la lista de sw.js y renovar la clave de la caché. El paquete del Worker incluye automáticamente media/*.webp. No hay migraciones ni cambios en los permisos.

Desde la raíz, python tests/covers98.py /tmp/portades comprueba carga y anchura y guarda capturas de 43 vistas en tres configuraciones de Chromium. El servidor de capturas es estático y no consulta cuentas ni servicios externos. La interacción con perfiles usa tests/social90.py por separado.

Restauración mediante reversión de los tres commits de la entrega en orden inverso, manteniendo las actualizaciones automáticas de datos. Punto previo ceffe6d. Renovar la clave del Service Worker y la comprobación de versión antes de volver a publicar en main y desarrollo-0.81.
