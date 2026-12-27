# Vidreres a mà 0.89 · entrega

Base 0.88 de main en 84303c7, conservada en stable-088. Publicación autorizada en main y en la rama del Worker desarrollo-0.81 sin horarios reales. No se modifica la configuración del dominio.

## Uso y cambios

- Transporte permite elegir fecha, parada cuando haya varias, dirección y destino. La estrella guarda preferencias locales. La cuenta atrás se calcula desde el horario programado en hora peninsular. Abre el destino para consultar paradas. Sin datos verificados se muestran directamente los operadores y el aviso de falta de horarios.
- Configuración conserva los siete apartados, las opciones avanzadas y el manual bilingüe. Ayuda adapta las instrucciones a Android y iPhone. El botón de instalación depende de beforeinstallprompt. La detección de instalación se limita al modo independiente o al evento appinstalled. Se conserva el arranque 0.88 con el logotipo original, lema y firma, sin temporizador nuevo.
- Mercado busca por puesto o calle en las 16 referencias existentes y presenta próximas fechas previstas. El catálogo no contiene excepciones festivas confirmadas. Biblioteca distingue temporadas y filtra actividades municipales pasadas y duplicadas.
- Deportes conserva equipos, cinco resultados, histórico, clasificaciones y favoritos. Gestión muestra la cobertura técnica. El fichero de partida contiene 21 equipos revisados el 20/12/2026 y dos el día 19. El cálculo anterior cuenta desde medianoche UTC, por lo que el 27 los 23 podían superar siete días. La descarga del fichero no acredita una consulta a la federación. checkedAt registra la consulta indicada por el proveedor y resultsChangedAt la revisión que detectó cambios de marcador desde esta versión. No se reconstruyen fechas anteriores.
- Se mantienen rutas, patrimonio, fotos y créditos, agenda, residuos, farmacias, servicios vecinales y preferencias de la base. El diseño V10 se ha aplicado parcialmente. La cabecera, navegación y fichas existentes difieren del prototipo.

## Arquitectura y fuentes

Sin cambios de esquema, relaciones D1, autenticación, DNS ni proveedores. Los dos empaquetadores incluyen transit89.js y transit89.json. La caché PWA es vidreres-v0890. El panel lee el archivo local al abrirse. Los favoritos de transporte se guardan en busFavorites89 en el navegador y no se transfieren entre dominios.

El proceso de datos existente ejecuta transit89.py fuera del refuerzo deportivo de fin de semana. GTFS_VIDRERES debe ser una lista JSON de objetos con url HTTPS oficial del ZIP y stops como lista de identificadores municipales de texto revisados. No incluir secretos. Antes de activarlo comprobar licencia, tamaño, identificadores, duplicados entre operadores y horas de paso en ambos sentidos, especialmente L0537 y Olot. Se importan 42 días y el día anterior, calendar y calendar_dates. Se excluyen expediciones por frecuencia y embarques condicionados. Una descarga fallida conserva el fichero. Sin configuración no hay descarga. El archivo inicial está vacío.

Una integración futura GTFS-Realtime debe identificar proveedor, trip_id, fecha de servicio y secuencia de parada. Conservar el horario estático aparte. Mostrar estimación solo con TripUpdates vigente y posición solo con VehiclePositions fechado. Caducar ambos al perder vigencia. No hay integración GPS activa.

## Evidencia local

- 18 pruebas unittest superadas, incluidas fechas GTFS, excepciones y marcadores. Pasaron los seis scripts Node de tests, incluido charge791 tras construir /tmp/local79 con infra/build.py.
- Chromium con Playwright. Pasaron mobile, mobile82, pilot86, update87, welcome80, directory, pages79, login81, pilot80, beta791, stats84, space y release89 en las ejecuciones finales de cada prueba. Se actualizaron los selectores de perfil, el dominio y la versión esperada. Las pruebas vecinales requieren API local con SQLite en memoria, usuarios de prueba separados y base nueva para la activación del primer administrador. Se usó un adaptador temporal de infra/api.mjs con puertos locales alternativos. El servidor estático solo no basta. login81 usó Wrangler local y SDK simulado.
- Se probaron accesos del menú, temas, preferencias, modo sencillo, tamaños móviles, actualización y caché sin conexión. Capturas reales de siete vistas en dos temas. La prueba de transporte con horas usa casos sintéticos aislados. No se han certificado todos los recorridos de retroceso, instalación física, notificaciones reales, Safari o Chrome en terminales reales.
- Pendientes de contraste externo por acceso web rechazado o falta de registros y permisos verificables. Incluyen GTFS de Generalitat y operadores, Olot, resultados y automatismos federativos, guardias, excepciones de residuos y mercado, directorio y horarios de biblioteca. No se incorporaron imágenes nuevas, GPX, perfiles de elevación ni información histórica sin autorización o fuente. Queda la revisión completa de traducciones y fidelidad visual V10. El PDF original se conserva.

## Prueba y restauración

Con Node 24, Python y Chromium, ejecutar npm ci, npm run assets y seguir PILOTO81.md para el Worker local. Para probar la interfaz estática ejecutar python -m http.server 18779 --bind 127.0.0.1 y abrir http://127.0.0.1:18779/. Ejecutar python -m unittest y python tests/release89.py. Para recuperar la base sin tocar el trabajo actual usar git worktree add ../vidreres-088 84303c7 desde el repositorio. El ZIP de fuentes no contiene el historial Git. Para verificar la publicación, consultar el flujo Verificar acceso 0.89 en ambas ramas y comprobar version.json en https://vidreresama.mrgstudio.es/
