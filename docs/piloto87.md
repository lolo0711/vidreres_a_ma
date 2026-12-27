# Vidreres a mà · piloto 0.87

El enlace de pruebas de Pages termina en /?local=1. Sirve contenido estático sin Google ni escritura en D1. No instalar ese origen para la transición. La aplicación funcional continúa en el Worker. La documentación privada se genera por separado.

## Calendario y patrimonio

catalog86.js mantiene días por sector y fechas orientativas de cada zona. Prevalecen las excepciones municipales. Una cadena vacía indica ausencia de servicio, un campo ausente indica información pendiente. Para ampliar, obtener año y sector explícitos de https://vidreres.cat/porta-a-porta/ y contrastar los cambios con el Ayuntamiento. Para La Goba se han usado también fechas de https://gobasantjaume.com/porta-porta-goba/. El punto excepcional necesita dirección, acceso, horario y fracciones admitidas. La oficina informativa y la deixalleria son servicios distintos.

La ficha de Junta usa cargos aportados por la comunidad. La web y el directorio de documentos proceden de https://gobasantjaume.com/. Verificar vigencia antes de añadir nombres. La referencia de 2016 es histórica. Consultar https://vidreres.cat/pgou/ para las revisiones del catálogo. Las fichas enlazan con su fuente descriptiva individual. Sin datos de propiedad ni coordenadas domiciliarias.

## Cambios de modelo

0009_editorial.sql añade editorial87 sin modificar tablas existentes. id TEXT PK distingue farm-, board- y association-. body TEXT JSON de contenido público con nombre, zona, descripción bilingüe, alias, protección, contacto institucional, cargos, novedades, asamblea, proyectos, documentos, fuente e imagen local autorizada. updated INTEGER en milisegundos UTC. Sin claves foráneas. GET /api/editorial obtiene las fichas. POST /api/community con acción editorial87 exige perfil administrador activo. No introducir datos privados. Las sugerencias siguen la moderación existente. Los favoritos telefónicos se guardan en localStorage bajo phones87.

## Operación

Realizar exportación remota de D1 y comprobar restauración aislada antes de 0009. Validar primero con base de pruebas. ENABLE_MRG_DOMAIN=1 solo en un despliegue aprobado añade el dominio a la misma aplicación y conserva workers.dev. Mantener el cliente Google, registrar el origen HTTPS nuevo y volver a iniciar sesión. Exportar preferencias antes del cambio. Instalar de nuevo y volver a autorizar avisos. Nunca copiar cookies. Para revertir, restaurar la versión anterior del Worker y conservar la tabla adicional. En Pages revertir el cambio de la aplicación sin sobrescribir las actualizaciones de datos posteriores.

## Verificación

Ejecutar npm test, python -B -m unittest, node tests/reve86.mjs, npm run assets y wrangler deploy --dry-run. Con Chromium y Playwright, tests/mobile.py y tests/pilot86.py (servidor aislado de tests/community.mjs --serve). Revisar en Android real el arranque en frío y en dos dispositivos las sesiones, notificaciones y publicaciones.

## Publicación de la misma 0.87

El build de producción está vinculado a desarrollo-0.81. Avanzar esa referencia solo tras validar main y con aprobación de despliegue. El flujo public81 comprueba HTML, manifiesto, versión y service worker en cada destino. La instalación de Pages conserva local=1. En el Worker el arranque usa la raíz y el identificador de instalación no cambia. Android controla la pantalla nativa anterior al primer render.

El despliegue de código no requiere migrar D1. Una vez respaldada y verificada la base, la migración requiere las dos variables de aprobación del build APPLY_APPROVED_MIGRATIONS=1 y APPROVED_THROUGH=0009_editorial.sql. Retirar ambas después. No activar si existen otras migraciones pendientes.
