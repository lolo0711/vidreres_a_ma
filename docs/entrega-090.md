# Vidreres a mà 0.90 · candidata de revisión

28 de diciembre de 2026. Rama local `candidata-090`. Base de partida y rama de restauración `restore-090`, commit `a8900ff9e1b8de7aca9c3b552ef05ac0ac77674b`, último main descargado al iniciar el trabajo. No se han enviado cambios a producción, ejecutado migraciones remotas, modificado claves ni contratado servicios.

## Comparación con 0.89.2

| Área | Base revisada | Candidata |
|---|---|---|
| Inicio | Farmacia y residuos fijos | Mismas tarjetas iniciales y nueve opciones. Selección de dos a cuatro, orden, parada, destino, equipo y cargador. Recuentos a partir de elementos vigentes visibles para cada perfil |
| Navegación | Cabecera, logo, cuatro accesos inferiores, accesos rápidos, Participa y comercios | Identidad, temas, noticias, agenda, meteorología y navegación conservados. Tres enlaces compactos bajo la comunidad |
| Vecinos | Cuenta, avisos, publicaciones, fotos, respuestas y moderación D1 | Filtros, novedades, empleo, creación, anuncios y reservas junto al tablón anterior |
| Juventud y coche | Registros en localStorage | Publicaciones compartidas. Las pruebas antiguas continúan en local sin transferir datos personales |
| Mercado | Mercado semanal | Se conserva. Nueva compraventa vecinal en dos columnas, estados, fotos, búsqueda, favoritos locales, mensajes, bloqueo y denuncia |
| Servicios | GTFS de TEISA L018 y L104, foto 12 ya en Halloween, calendario y REVE de 0.89.2 | Se conservan las 51 fotos. Se amplían autobuses y residuos. Se reutilizan las validaciones de farmacia y recarga |
| Formularios | Cinco campos de hora nativos y control de edad grande | Campos HH:MM de 24 horas con validación y casilla acotada. No se reproduce el selector nativo en la candidata |

[Manual de uso](manual-090.md)

## Arquitectura y permisos

La aplicación sigue siendo una PWA. Las dos compilaciones incluyen social90.js, social90.css y sagales90.js. El Service Worker usa vidreres-v090. La actualización reemplaza la caché del shell sin vaciar localStorage. La caché no incluye sesiones, mensajes ni respuestas de comunidad.

El Worker verifica la sesión de Google y genera la identidad para infra/api.mjs. La operación social90 reutiliza POST /api/community, verificación de origen, límites de cuerpo y respuesta privada sin caché. Los identificadores de propietario se calculan en servidor. La identidad simulada del servidor de pruebas solo debe usarse en loopback. Nunca se debe exponer el servidor de tests a Internet.

La migración 0010_social.sql crea tablas nuevas e índice, sin modificar las tablas anteriores.

| Relación | Propósito |
|---|---|
| profiles 1 a N items90 | Propiedad de quedadas, ofertas de coche y anuncios con datos por tipo y fotos WebP |
| profiles N a M items90 mediante members90 | Clave única por persona y publicación. La confirmación condiciona la escritura a la capacidad restante |
| items90 1 a N private90 | Conversaciones entre propietario e interesado, con emisor y destinatario relacionados con profiles |
| profiles N a M profiles mediante blocks90 | Bloqueos personales para nuevas interacciones del módulo |
| profiles 1 a 1 settings90 | Selección y orden de tarjetas. La zona y los equipos favoritos originales siguen en el dispositivo |
| profiles 1 a N notices | Avisos internos de solicitudes, confirmaciones, cancelaciones y mensajes |

Los borrados de cuenta y de publicaciones usan referencias con eliminación en cascada para los datos dependientes. Las solicitudes de coche cubren la serie completa. Los cambios de trayecto con reservas se rechazan para evitar alterar condiciones acordadas. Las publicaciones no administrativas se revisan antes de ser públicas. Las denuncias retiran el contenido hasta revisión. Las fotos se procesan con images80 y validación WebP. No se publican listas de asistentes. La mayoría de edad se declara, sin verificación documental. Los filtros de texto y la revisión humana no garantizan la detección de todos los artículos o contactos prohibidos. Antes de abrir a usuarios reales hay que validar el protocolo de moderación, protección de menores, retención de mensajes y carga en D1.

## Fuentes y límites

- [TEISA, GTFS CC BY 4.0](https://github.com/teisa-bus/teisa-dades-obertes). Se conserva la selección de expediciones, restricciones y excepciones de 2027_v7. [Revisión anterior](revision-0891.md).
- [Sagalés, PDF e4 y 663 desde el 30/11/2026](https://www.sagales.com/uploads/imagenes/c74edf66d8a92fd26d8a4b8f9fee185f1a5beb55.pdf). Transcripción de cabeceras y paradas municipales. Se identifican 36 expediciones por sentido en laborable y 15 en fin de semana o festivo. Se aplican [festivos de Cataluña](https://treball.gencat.cat/ca/ambits/relacions_laborals/ci/calendari_laboral/calendari-festes-2027/) hasta diciembre de 2027. Revisar cambios de PDF, desvíos, servicios a demanda y fiestas locales. El PDF no se renueva de forma automática. No se ha certificado cobertura de todos los operadores. Los PDF encontrados de Moventis/Sarfa corresponden a otros períodos.
- [Farmacias](https://vidreres.cat/farmacies-de-guardia/). El [proceso municipal](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52179212361) recuperó 78 fechas hasta el 27/12/2026. Calendario de 2027 sin validar. La falta de datos posteriores no acredita ausencia de guardia.
- [Porta a porta](https://vidreres.cat/porta-a-porta/), [excepciones de Navidad](https://vidreres.cat/servei-de-recollida-porta-a-porta-durant-les-festes-de-nadal/) y [La Goba](https://gobasantjaume.com/porta-porta-goba/). La tabla del barrio solo registraba recogidas. Se incorporan los días vacíos documentados de diciembre a 10/01/2027. Las excepciones municipales prevalecen para hogares. Otras zonas continúan sin calendario completo, sin extrapolación.
- [REVE](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52179212204). Las actualizaciones funcionaron, pero las dos últimas copias de la base se separan seis horas. Caducan a los 20 minutos. Se conserva el tope de cinco consultas de estado por hora. La continuidad requiere coordinar el colector y las credenciales del Worker. No se cambió la cuota ni se validó una nueva configuración real.
- Deportes. El mismo proceso municipal dejó constancia de que falta una fuente autorizada. El archivo del 20/12/2026 incluye clasificación para 18 de 23 equipos, cinco equipos de baloncesto sin ella. La integración admite resultados y próximos partidos. No se ha certificado su actualidad ni la integridad de todas las tablas.

## Pruebas ejecutadas

- 20 pruebas Python con python -B -m unittest. npm test con sesiones firmadas locales y control de identidad, permisos, moderación, borrado y comunidad. Pruebas adicionales de propiedad, rechazo de sobreocupación, recurrencia, aislamiento de mensajes de un tercer usuario y bloqueo.
- tests/social90.py con Chromium, dos contextos independientes de 320 y 390 px, SQLite desechable y cuentas de prueba. Creación de trayecto, solicitud, confirmación, inscripción en quedada, anuncio con foto y aprobación, favorito, búsqueda, mensaje privado, contadores 1/1/0, configuración, recuperación del perfil tras borrar la selección local, retroceso y modo sencillo. Nueve capturas reales con contenido de prueba. No se probaron dos teléfonos físicos ni acceso real de Google o D1 remoto.
- tests/mobile.py, mobile82.py, views891.py, update87.py, pilot86.py, release89.py y revision891.py. Modos claro, oscuro y sencillo, anchos de 320 a 640 px, ajustes, fotos, menús, accesibilidad básica, actualización de Service Worker y conservación del orden sin conexión. Corregido el selector de Participa detectado por mobile82. La prueba de horarios usa una hora fija para distinguir las salidas pasadas.
- tests/transit891.mjs, calendar82.mjs, reve86.mjs, charge791.mjs y rules791.mjs. Calendarios y restricciones, hora de paso, cambios de hora, caducidad, rotación, fallos simulados y 810 rondas de juego. Pruebas de transporte al cruzar medianoche en release89.
- Vista previa privada de archivos public81 comprobada en el puerto 3000 con versión 0.90 y caché vidreres-v090. No incluye la API de cuentas. No hay datos de prueba publicados. No se probaron Safari/iOS, dos dispositivos físicos, carga masiva ni cambios en proveedores externos.

## Reproducción y restauración

Con Node 24, Python, Chromium y Playwright, ejecutar desde la raíz npm ci --ignore-scripts, npm run assets, npm test, python -B -m unittest y python tests/social90.py. El último comando utiliza el puerto local 18790. Para las suites del puerto 18779, compilar primero con python infra/build.py /tmp/local79 e iniciar node tests/community.mjs --serve solo en local.

Para consultar la base sin alterar la candidata, ejecutar git worktree add --detach ../base-0892 a8900ff. Para restaurar la vista previa desde un árbol limpio, cambiar a restore-090 y ejecutar npm run assets. Mantener la rama candidata para recuperar los cambios. La producción sigue intacta. En un futuro despliegue autorizado, respaldar D1 y validar 0010_social.sql en preproducción antes de cambiar las ramas de publicación. Para revertir el código desplegado, recuperar la compilación previa y conservar las tablas nuevas mientras se evalúan los datos. No borrar tablas ni sustituir el historial remoto.
