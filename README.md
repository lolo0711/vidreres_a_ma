# Vidreres a mà · beta privada 0.92

[Guía, fuentes y restauración](docs/beta-092.md)

# Vidreres a mà · 0.89 consolidada

[Guía, comprobaciones y restauración](docs/consolidada-089.md)

[Revisión 091-r2 · auditoría y restauración](docs/revision-091-r2.md)

# Vidreres a mà 0.91

[Arquitectura, matriz y restauración](docs/entrega-091.md) · [Guía de uso](docs/manual-091.md)

# Vidreres a mà 0.90 · candidata local

[Entrega, fuentes, arquitectura, pruebas y restauración](docs/entrega-090.md) · [Guía de uso](docs/manual-090.md)

# Vidreres a mà 0.89.2

Configuración y seis secciones adaptadas al V10. Las pantallas usan views891.js y views891.css. Para comprobar los ajustes y la navegación ejecutar `npm run assets` y `python tests/views891.py` con Chromium y Playwright. El panel incorpora el GTFS oficial de TEISA para L018 y L104.

[Guía de cambios, pruebas y restauración](ENTREGA-089.md)

# Vidreres a mà 0.80 beta

Piloto vecinal con Worker y D1. Consulta [las instrucciones de prueba](PILOTO80.md).

GitHub Pages sirve la PWA desde main. El espacio vecinal y las clasificaciones sincronizadas requieren una sesión autorizada en el Worker privado. Los juegos individuales funcionan también desde Pages. Ver [cambios](CHANGELOG.md) y [arquitectura](INFRA-079.md).

## Historial anterior

# Vidreres a mà 0.9
PWA independiente. Subir archivos a la raíz de main. Conserva vidPrefs y vidPosts.
Agenda inicial verificada el 18/12/2026, no exhaustiva. Directorio de servicios: información municipal y boletín de noviembre de 2026. Horarios sujetos a cambios. Categorías comerciales sin fichas verificadas muestran el enlace al directorio. Widget nativo, guardias completas y buzón compartido pendientes. RSS opcional: el workflow requiere configuración y no garantiza publicación automática en Pages.

0.9: rediseño visual, navegación con avisos, teléfonos compactos, mapas de comercios y estilos accesibles. Sin nuevos datos verificados ni widget nativo.

## 0.10
Buzón vecinal separado de servicios, accesos directos por categoría y borradores locales conservados. No hay publicación compartida.

## 0.12
Modo sencillo, lectura, favorito local, guardias parciales, juegos y filtros vecinales. Sin nuevos datos externos verificados; fotos, trazados, horarios comerciales y guardias completas pendientes.

0.13: portada compacta, navegación de cinco pestañas, fichas de zona con enlace cartográfico, categorías vecinales y aranés experimental con fallback catalán. Población y viviendas pendientes de fuentes verificadas.

## 0.15
Portada compacta, navegación de cinco columnas, meteorología resumida y población provisional de cinco zonas (cifras de la propuesta anterior, pendientes de cotejo). Mapas externos y aranés experimental.

## 0.16
Gráficas climáticas SVG, periodos completos de 1/5/10/20 años, extremos diarios y tabla desplegable. Fotografías y series demográficas aún pendientes de verificar.

## 0.17
Historical weather labels, coverage and shared reference coordinates; new directory sections and sports source links. No verified live sports integration or new photographs.

## 0.18
Iconos diferenciados, referencias de icono PWA renovadas y enlaces adaptados a móvil. Si Android conserva el icono anterior, reinstalar el acceso directo sin borrar datos del sitio.

## 0.19
Directorio deportivo filtrable, instalaciones municipales, iconos diferenciados y fechas legibles. Resultados y clasificaciones aún sin integración. Se mantiene el icono de instalación 0.18.

## 0.21
Jornada, clasificación y favoritos por equipo. Filtros de deporte, categoría y modalidad. El archivo sports.json sigue sin resultados verificados. Cada club admite teams con id, name, category (prebenjamin, benjamin, alevin, infantil, cadete, juvenil, junior, senior, other), gender (female, male, mixed), y matrices upcoming/results/standings. No hay sincronización federativa automática todavía.

## 0.22
Filtros deportivos plegables y opción de restablecerlos. La integración federativa sigue pendiente: FCBQ ofrece Open Data a clubes, pero no se ha confirmado acceso para esta aplicación. FCF no accesible durante la consulta. sports.json conserva el esquema existente; no se publican marcadores sin verificar. No hay actualización automática federativa activa.

## 0.23
Selector de jornadas disponibles, histórico por equipo y pestaña de estadísticas. Actualizar sports.json en GitHub sin cambiar la versión de la app. No contiene marcadores reales: acceso y reutilización pendientes. No hay automatización federativa.

Esquema: cada club tiene name, sport y teams. Cada equipo tiene id estable, name, category, gender y rounds. Cada elemento de rounds tiene number (entero positivo), date (ISO), results, upcoming, standings y statistics (matrices de filas de texto/números). Las jornadas son las de cada competición, no necesariamente coinciden en fechas. En clasificación global se muestra la última jornada disponible por equipo. Añadir source y updatedAt al documento al publicar datos comprobados. Conservar jornadas previas al actualizar. No publicar datos personales de menores sin autorización.

0.24: datos parciales de prueba, 10 resultados juvenil femenino, fuente WanaFutbol; autorización de reutilización pendiente, no publicar como servicio comercial sin verificar. Modalidades restantes sin confirmar.

## 0.25
Marcadores compactos, clasificación completa de ambos juveniles (consulta 19/12), cuatro resultados de básquet en tres equipos. Jornadas de básquet no confirmadas: se muestran por fecha. Cobertura parcial; permisos pendientes.

## 0.26
Instalaciones con fuentes oficiales y enlaces a fotos; un resultado adicional de cadete masculino; ajustes de márgenes y navegación. Cobertura deportiva parcial, fotos integradas y permisos pendientes.

## 0.29
Navegación deportiva simplificada, sin menús duplicados. Se conservan los datos de 0.28. Fotografías autorizadas pendientes.

## 0.31
Version única para configuración y pie. Aviso de actualización y búsqueda comercial por categoría en mapa.

## 0.32
Municipal elections route, historical results with source discrepancy noted, library activity archive, settings switch and sports CSS.

## 0.35
Clasificación única, estilos electorales y lista de lectura local.

## 0.36
Biblioteca: agenda, horario orientativo, archivo plegable. Ayuntamiento y elecciones: oposición publicada en 2023. Historia: enlace a ficha única de fiestas.

## 0.40
Educación: cinco centros, contactos publicados y formación complementaria. Entidades: 18 fichas con búsqueda y filtro. Comercio: accesos al mercado y asociación comercial. Urbanizaciones: accesos a mapas, asociaciones y avisos. Rediseño compacto de biblioteca y gobierno. Sin servidor nuevo ni nuevas fotos.

## 0.44
Biblioteca compacta, horario por día y temporada, acciones de contacto, secciones plegables y búsqueda de rutas por nombre. Datos heredados sin nueva verificación; sin mapas de tracks ni fotos nuevas.

## 0.47
Biblioteca: CSS de contactos y horarios. Seis rutas con métricas oficiales, Correbous y fechas separadas de noticias y agenda. Sin nuevas fotos autorizadas, GPX ni sincronización automática de agenda, biblioteca o deportes.

## 0.50
Historia por pestañas, cronología narrativa, gráfico demográfico y clasificación adaptable. Cobertura de resultados parcial; sin nuevos datos ni escudos.

## 0.51
Navegación de historia con acceso directo a cifras; buzón compacto, filtros agrupados y resolución local de avisos.

## 0.52
Pestañas de historia en flujo normal, estilos vecinales y directorio parcial de 49 establecimientos. Fuente: https://www.ddgi.cat/comerc-a-casa/vidreres/public/negocis . Vigencia y reutilización del directorio completo pendientes de confirmar.

0.54: ajustes visuales de buzón vecinal, comercios y gastronomía; precios pendientes de verificar.

## 0.55
Recarga eléctrica: directorio provisional, sin disponibilidad en directo. Espai Jove: prototipo local para adultos, sin publicación compartida.

## 0.56
Icono de recarga, formulario fecha/hora en filas independientes, fichas Electromaps y coordenadas Open Charge Map (CC BY 4.0). Disponibilidad en vivo no integrada: solicitar acceso https://www.mapareve.es/api-contacto. No se interpreta estado operativo como libre.

## 0.57
Movilidad agrupa transporte público, recarga, rutas y coche compartido. Espai Jove enlaza a coche compartido. Formularios y filtros adaptados a pantallas estrechas. Trayectos guardados únicamente en local, sin reservas reales.

## 0.58
Corrección visual de movilidad, formularios, accesos rápidos y cuenta atrás del Ranxo.

## Beta 0.60
Corrección de icono y filtros de Espai Jove.

## Beta 0.61
Cloudflare Web Analytics (visitas agregadas); acceso a compartir coche separado de las quedadas. Verificar recepcion de datos tras publicar y actualizar aviso de privacidad.

## 0.62
Deportes: selector único, tres vistas principales, último resultado por equipo y filtros plegables. Espai Jove: menú independiente para quedadas y coche compartido. Gastronomía: 20 fichas, teléfonos y categorías; fotos y precios sin permiso o confirmación quedan pendientes.

## 0.63 — Revisión exclusiva de Deportes (20/12/2026)
- Se sustituye el módulo de competición anterior por una única navegación: competición, favoritos, clubes e instalaciones. Fútbol, baloncesto y fútbol sala separados; tres vistas principales; pulsando un equipo se accede a cinco últimos resultados disponibles, calendario y clasificación desplegable.
- 23 fichas (Sporting Vidrerenca 9, Nou Caulès 6, Atlètic Vidreres FS 7, Joves de Vidreres 1). 18 clasificaciones orientativas: las 17 de fútbol/fútbol sala y la del sénior masculino de baloncesto. Los equipos con información incompleta no se mezclan con resultados válidos.
- Nuevas fuentes: WanaFutbol (resultados enlazados a actas; clasificación orientativa), El Rebot y Basquet Hero. Los enlaces originales se incluyen en las fichas. Sin escudos ni fotos nuevos. Se mantiene la instalación PWA, preferencias y favoritos anteriores.
- Actualizar solicita sports.json sin caché HTTP, conserva la copia anterior si hay un error, archivo inválido o desactualizado y distingue descarga de una consulta externa. El histórico, favoritos y datos publicados se conservan localmente. La fecha es la de publicación del conjunto, no la fecha de todos los partidos.
- NO hay datos federativos en directo ni scraping automático. El archivo sports.json debe publicarse con datos comprobados y fecha ISO actual; se admiten actualizaciones parciales conservando equipos y jornadas previos. No cambiar la temporada sin actualizar el código y la copia inicial. Las fuentes permiten consultar información más reciente directamente. Hay cobertura parcial en baloncesto y algunos calendarios.
- Próximo paso: registrar el dominio público de la PWA en el widget de WanaFutbol, respetando sus condiciones y atribución; consultar a FCBQ/club la disponibilidad de datos autorizados para baloncesto. No publicar comercialmente la recopilación sin confirmar las condiciones de reutilización.
- Pruebas: sintaxis JS, validación de datos, generación de vistas, filtros, clasificaciones, cinco resultados, favoritos, navegación de clubes e instalaciones, actualización parcial y fallo de red mediante pruebas de lógica. Navegador visual/Android real pendiente (Chromium no estaba instalado).

Para instalar: sustituir los archivos de la raíz del proyecto por los de este ZIP, incluyendo index.html, sports.json, version.json y sw.js. No eliminar datos ni desinstalar la PWA. El nuevo service worker cambia la versión de caché a 0.63.

## 0.64 — Deportes: navegación compacta
- Cabecera de una línea con iconos de actualizar, favoritos y menú; los accesos a clubes e instalaciones pasan al menú de tres puntos.
- Selector único de deporte, filtros por categoría/modalidad bajo un icono, y pestañas Partidos/Resultados/Clasificación con subrayado sin cajas. Los filtros activos se indican en una línea breve y tienen botones Limpiar/Aplicar dentro del panel.
- Se elimina el aviso visual repetitivo de descarga correcta; se conserva fecha de publicación, hora de consulta, estado accesible y aviso visible si hay error o datos anteriores.
- El equipo y marcador forman una tarjeta pulsable; favoritos conservan su propio botón y se mantiene el acceso a detalles de equipo.
- No cambia sports.json ni los datos, favoritos, ajustes o secciones restantes de la 0.63. Actualización por GitHub con service worker de caché 0.64.
- Verificadas sintaxis y lógica de las vistas, filtrado, favoritos, menús, clasificaciones, cinco resultados, actualización parcial y conservación de datos ante fallo de conexión. Falta prueba en el móvil real.

## 0.65 — Borsa de treball (20/12/2026)

- Nueva sección accesible desde Explorar, Más, accesos rápidos (configurables) y modo sencillo. Se conservan las preferencias y los accesos personalizados. Las secciones anteriores, incluido Deportes 0.64, no se modifican.
- Selección inicial de 8 ofertas y 11 vacantes contrastadas en las fichas del Servicio Integral de Ocupación del Consell Comarcal de la Selva. Vidreres primero, municipios próximos después y otras localidades al final. No es un catálogo exhaustivo ni se representan distancias exactas.
- Búsqueda por puesto y municipio, filtros de zona/sector/jornada, favoritos y exclusión automática de ofertas cuyo plazo haya terminado (fecha de Madrid). Fichas con datos resumidos y enlace de inscripción; la oferta oficial prevalece si hay cambios o discrepancias. La selección indica fecha de publicación de los datos y avisa si supera siete días.
- Al entrar se consulta jobs.json, sin caché HTTP. El botón de actualizar vuelve a consultar ese archivo publicado, NO extrae nuevas ofertas directamente de los portales. La selección de partida se incluye en index.html para funcionar sin red. Se valida el archivo y se conserva la última copia válida ante error o fecha anterior. Para actualizar, editar y publicar jobs.json con fecha ISO de comprobación, IDs únicos y enlaces de las ofertas oficiales; retirar las cerradas o canceladas antes de su vencimiento. No cambiar el esquema sin adaptar el código.
- Busco trabajo: acceso al registro municipal y comarcal, contacto del Antic Escorxador, orientación, cursos y enlace al canal oficial de avisos de empleo de La Selva (WhatsApp). No hay notificaciones propias de la app todavía.
- Empresas: acceso a intermediación municipal y registro comarcal, formulario para preparar un correo a promocioeconomica@vidreres.cat. No se envía automáticamente ni se publica en la aplicación. El usuario revisa el contenido y abre su cliente de correo. No se almacenan currículums, DNI, candidatos ni contactos privados. Los favoritos y filtros se guardan en este dispositivo.
- Fuentes y fechas en FUENTES-0.65.md. Antes de explotación comercial o actualización automatizada, confirmar condiciones de reutilización con las entidades; no hay scraping ni integración autenticada.
- La publicación de anuncios propios entre dispositivos requerirá backend, cuentas, moderación, consentimiento y procedimientos de retirada; no está activada.
- Pruebas: sintaxis JS, validación de datos, 8 fichas/11 vacantes, búsqueda, filtros persistentes, favoritos, idiomas CA/ES, caducidad, actualización y errores, formulario y textos escapados; comprobación de integración con navegación, portada y Deportes. La prueba visual en navegador y Android queda pendiente (Chromium no está instalado en este entorno).

Instalación: descomprimir y sustituir los archivos de la raíz del proyecto en GitHub, incluyendo index.html, jobs.json, version.json y sw.js. La PWA usa caché 0.65. No es necesario borrar la aplicación ni sus datos.

## 0.66 — Bolsa de trabajo compacta y ajuste de Gastronomía

- Una sola cabecera de Bolsa de trabajo: actualizar y favoritos como iconos en la misma línea; se elimina el subtítulo duplicado. Las pestañas y el buscador siguen accesibles, con los filtros plegables.
- Listado de ofertas reducido a puesto, municipio, número de vacantes, salario y jornada/contrato; iconos por sector y separadores ligeros. Recuento de ofertas y vacantes según filtros. Se mantiene la legibilidad con el tamaño de letra configurable y modo oscuro.
- Pulsar una fila abre su detalle, con la información disponible, salario bruto, fechas, fuente y enlace oficial de inscripción. La estrella tiene su propia zona pulsable. Se mantienen los favoritos y filtros de la 0.65. Volver desde el detalle restaura la posición anterior de la lista; navegación atrás/adelante mediante historial.
- Se elimina exclusivamente el acceso a «El Ranxo y tradiciones» de Gastronomía; la información de El Ranxo continúa en Fiestas y tradiciones y la cuenta atrás de Inicio. Se conservan las fichas gastronómicas, reservas y demás secciones.
- Los datos de jobs.json y sports.json son exactamente los de 0.65; la actualización conserva el mecanismo y las limitaciones de esa versión.
- Comprobadas sintaxis y lógica de listado, navegación e historial, filtros, favoritos, actualización y errores, desaparición de ofertas, idioma, modo sencillo y rutas de las secciones. Prueba visual en el teléfono todavía pendiente.

Instalación: descomprimir y sustituir los archivos de la raíz del proyecto en GitHub. Caché PWA 0.66; no desinstalar ni borrar datos.

## 0.67
Inicio visual, accesos temáticos, calendario mensual y ajustes de espaciado. Se conservan datos y funciones de 0.66.

## 0.68
Estilos de navegación, accesos y eventos.

## 0.69
Catálogo común de accesos, iconos y colores claro/oscuro; deduplicación electoral y cuadrícula adaptable.
0.70: tema amarillo/negro, iconos, gráfica solar y estado de consulta deportiva. No incluye capturador federativo automático; sports.json sigue siendo la fuente publicada. Pantalla de arranque nativa depende del navegador y reinstalación PWA.

## Beta 0.71
Tema neutro amarillo/negro, aviso directo de actualización y comprobación periódica. No elimina almacenamiento local. Resultados deportivos: automatización de fuentes pendiente.

## Beta 0.72
Paleta dorada suave, selección discreta, iconos temáticos y colores de arranque del manifiesto renovados. Conserva almacenamiento local y datos. Android puede mantener la pantalla de arranque instalada hasta actualizar su WebAPK; no borrar datos.
