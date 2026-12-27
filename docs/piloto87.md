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

## Candidata 0.88 · 27/12/2026

Base 75a35bb. La 0.87 continúa publicada. Las pruebas HTTPS del flujo estado87 (ejecución 52139494863) obtuvieron 200 en ambos dominios de la aplicación. La dirección principal es https://vidreresama.mrgstudio.es. Conservar workers.dev y el mismo binding D1. No aplicar migraciones para esta revisión. La edición de fichas de 0.87 requiere comprobar 0009 por separado antes de habilitarla.

Para cambiar de origen, guardar preferencias en Configuración → Opciones avanzadas en el origen antiguo. Importar en el nuevo y comprobar idioma, zona, tema, tipografía y modo sencillo. Autenticarse con la misma cuenta y conceder de nuevo permisos de avisos. Probar ambos accesos antes de retirar la instalación anterior. Los favoritos locales, las cookies, la autorización de avisos y la instalación no se transfieren con el archivo. El QR apunta a producción y no abre la candidata.

### Datos y automatizaciones

El importador deportivo valida por separado checkedAt y standingsCheckedAt y conserva la revisión más reciente. SPORTS_FEED_FUTSAL admite un segundo origen FCF con el mismo formato y autorización que SPORTS_FEED. La actualización de resultados reales requiere fuentes autorizadas. No se han activado proveedores. El colector de GitHub evita volver a consultar un estado con menos de 12 minutos, con tope de cinco consultas por hora UTC. Caducidad de 20 minutos. El Worker evita la segunda descarga de inventario durante una recuperación. Producción seguía en modo snapshot en la comprobación. No habilitar a la vez dos colectores de estado.

### Fuentes adicionales

- Mercado, apartados 2.1 a 2.3 de https://vidreres.cat/wp-content/uploads/2024/03/Ordenanca-reguladora-de-la-venda-no-sedentaria.pdf. Venta autorizada de 8 a 14 h el jueves. Retirada posible desde las 13 h. Fechas sin excepción contrastada siguen marcadas como previsión. Faltan fotos del mercado con permiso y documentación de su origen histórico.
- Rutas de La Selva Turisme en https://www.laselvaturisme.com/es/que-hacer/naturaleza/ con identificadores 240, 116, 788, 900, 122 y 543. La variante por Caulès (802) es distinta de 900. Se conserva el mapa municipal.
- https://www.poblesdecatalunya.cat/element.php?e=6662 y https://www.poblesdecatalunya.cat/element.php?e=6665. Datos resumidos con enlaces, sin reutilizar las fotografías de ese portal. Filtros de protección solo con valores documentados. El mapa enlaza hitos públicos de la zona.
- https://www.sagales.com/linia/663?direction=1 y noticia 866 de Sagalés. Las franjas de las cabeceras no sirven para calcular el paso local. Faltan horarios vigentes de cada parada, incluidos festivos.
- El calendario de recogida sigue siendo parcial. Las páginas municipales localizadas para años anteriores no permiten completar 2026 ni 2027. Para activar puntos excepcionales y paradas móviles, solicitar al servicio municipal direcciones, sectores, fechas, condiciones y horarios.

### Validación y recuperación

Ejecutar npm run assets antes de tests/update87.py. Este test comprueba el arranque y las respuestas de versión. Las suites tests/mobile.py y tests/pilot86.py cubren actualización sin conexión, accesibilidad visual, traslado de preferencias, navegación y galería. tests/reve86.mjs, test_updates.py y test_reve.py simulan fallos y cambios de fecha. Quedan la instalación desde Android e iOS reales y las pruebas con datos vigentes. No publicar la rama de trabajo sin autorización, ya que las ramas main y desarrollo-0.81 tienen automatizaciones. Si se autoriza el lanzamiento, anotar el despliegue previo para restaurarlo desde Workers en caso necesario.

Los 16 puestos se agrupan directamente desde contacts79 y conservan sus fuentes del directorio Comerç a casa de la Diputació de Girona. Es una selección documental, no un censo de licencias activas. Las imágenes de Casino La Unió y Santa Maria sirven de referencia del centro y conservan los créditos de Commons.
