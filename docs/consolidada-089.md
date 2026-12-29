# Vidreres a mà · 0.89 consolidada

Candidata privada · 29/12/2026 · [Aplicación](https://vidreresama.mrgstudio.es)

Se conserva el esquema y la aplicación de 091-r2. El identificador de distribución es 089-consolidada-1. No ejecutar migraciones de versiones anteriores. [Matriz de almacenamiento y relaciones](entrega-091.md) · [Operación y permisos](revision-091-r2.md) · [Manual](manual-091.md).

## Referencias y decisiones

Los controles de revisión y las muestras solo aparecen en la comparación. Navegación final de cuatro SVG, barra de 58 px más borde y área segura. Texto normal de 16 px asociado al valor histórico 17 para conservar perfiles. La cabecera original, los temas y los controles funcionales se mantienen. El complemento es una reconstrucción.

| Pantalla | Comparación y alcance |
|---|---|
| Inici | Banner, previsión y distribución configurable. Los accesos comparten iconos con Explorar |
| Zona | Fotografía y servicios de la zona seleccionada. La retirada de Caldera ya estaba hecha |
| Veïns | Se conserva el tablón compartido y sus filtros en vez de duplicar entradas. Las capturas sin servidor muestran el estado de error y las de social muestran datos de prueba |
| Explorar | Banners reales más bajos y tarjetas en tres columnas, última fila centrada. Se mantienen categorías adicionales |
| Mobilitat | Accesos a transporte, coche, carga y rutas |
| Agenda | Calendario y eventos de la fuente municipal |
| Comerços y Gastronomia | Se conservan directorio, teléfono, filtros y reservas existentes. No se añaden fotografías sin autorización |
| Residus | Calendario por zona y excepciones. El año provisional se distingue del oficial |
| Telèfons | Agrupación por entidad, favorito por número, sin móvil pendiente en resultados. Biblioteca Aiguaviva se clasifica como servicio |
| Salut | Guardias de COFGI y alternativas sujetas a fecha y municipio |
| Actualitat | Fecha local en lugar de ISO. Mantiene fuentes y detalles |
| Xifres y Eleccions | Cifras tabulares y unidades juntas. Las comparaciones no publicadas permanecen pendientes |
| Coneix Vidreres y Festes | Fotografías y créditos existentes. Porcentajes sobre los 1.685 votos de la consulta, incluidos blancos y nulos |
| Educació y Gent gran | Fichas existentes y opción sencilla. Sin inferencias sobre menores |
| Configuració, idioma, accesibilidad y ayuda | Se conservan controles reales de idioma y tamaño en vez de las opciones ilustrativas. Importación con texto propio |
| Mercado semanal, rutas, detalle y masías | V10 con mapas, fuentes, contenidos y favoritos de la aplicación |
| Autobuses | Se mantienen favoritos y fechas reales. Sin GPS ni horarios de muestra |
| Deportes y biblioteca | Vista funcional de deportes 0.88 y agenda disponible de Biblioteca en lugar de textos de revisión |
| Arranque | Logo original de 88 px, línea de progreso de 84 × 4 y versión en pie |

## Validación reproducible

Ejecutar npm ci, npm run assets, python -B -m unittest y npm test. Las pruebas de navegador requieren Playwright y Chromium. Usar python tests/consolidada089.py DIRECTORIO_DEL_ZIP_EXTRAIDO DIRECTORIO_DE_CAPTURAS y CAPTURES apuntando al mismo destino con python tests/directory.py para el arranque. El comparador usa el servidor local con tráfico externo bloqueado. 29 vistas en claro y oscuro más arranque, 320, 360, 393, 430 y 1024 px, y 320 con texto de 25 px. Se comprueba ancho de documento, navegación y errores JavaScript. No equivale a certificar todos los controles con lector de pantalla.

Pruebas locales superadas en las ejecuciones finales de cada bloque. 21 unitarias Python, Google simulado, comunidad, schema91, waste91, transit891, reve86, calendar82, rules791, charge791, mobile, update87, revision891, views891, exception91, social90, directory, welcome80, mobile82, beta791, pilot80, pilot86, release89 y stats84. El turno del 28 se reproduce con el registro de COFGI de 7efe6ef porque la descarga diaria rota. El ensayo de actualización parte de cachés 078 y 091-r2 y preserva otra caché. Los dos perfiles autorizados son contextos aislados con SQLite desechable y el código del Worker. No se usaron cuentas reales ni se añadieron datos en producción. No se probó en dispositivos físicos.

## Datos, despliegue y restauración

Datos de Vidreres y REVE actualizan main. Revisar cada fuente individual aunque el flujo termine en verde. Los deportes siguen con cobertura parcial y requieren autorización para nuevas fuentes. TEISA 2027_v7 y horarios publicados de Sagalés no garantizan la cobertura de todos los operadores. Faltan confirmaciones oficiales de algunas excepciones, series educativas y datos comparables. No se han llamado todos los teléfonos ni verificado personalmente cada comercio o cargo.

Publicar el mismo commit en main y desarrollo-0.81. Verificar los flujos public81, community y Pages, version.json, sw.js y /api/ready90. El último solo comprueba preparación del esquema. Para restaurar, revertir en orden inverso los commits de esta entrega sobre main, regenerar activos y pasar las pruebas antes de avanzar ambas ramas. Referencia anterior de main 041778cc0ad049b4f68df5d0bab8c59b901ce9de, anterior del Worker 7efe6ef82e3df4e46a131fa29f9dd5c6098a669f. No revertir datos automáticos, D1 ni perfiles. Ante incidencia urgente usar la versión anterior del Worker y comprobar dominio. Recoger incidencias en Participa con pantalla, pasos, versión y navegador sin datos personales.
