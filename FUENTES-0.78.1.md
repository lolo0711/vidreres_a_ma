# Vidreres a mà 0.78.1 beta

Revisión de 21/12/2026. Ampliación de [la documentación anterior](FUENTES-0.78.md). Beta privada, rama desarrollo-0.78. No se publica en Pages.

## Recarga

- [Red Eléctrica de España, REVE](https://www.mapareve.es/) y [especificación oficial](https://www.mapareve.es/docs/api/external/v1). Consulta autorizada para esta aplicación. Revisar las condiciones concedidas antes de cualquier uso comercial. El secreto REVE_API_KEY se inyecta únicamente en el paso de consulta de GitHub Actions. El cliente recibe datos seleccionados, nunca la clave.
- El inventario y los precios se recorren por páginas de 100. No hay filtro municipal en esos dos recursos. Se filtra por Vidreres o código INE 17/213 y coordenadas locales. Se conserva el cursor y la última información válida. La cobertura se amplía progresivamente. No se ha completado el recorrido nacional.
- Referencias iniciales de identificadores [eTecnic](https://fuelobserver.es/puntos-recarga/girona/vidreres/vidreres-selba-edrsr-1-nu8kibiozsvuctgbahva) e [Iberdrola](https://fuelobserver.es/puntos-recarga/girona/vidreres/e-gi-vidreres-001-2024007447). Cada identificador debe coincidir con REVE y su posición antes de incorporarse. Dirección y nombre de las semillas proceden del directorio. Se mantienen los enlaces de Electromaps y Open Charge Map. El inventario complementario RIPREE no respondió durante las pruebas.
- La API limita cada consulta a cinco por hora y aplica además un límite global. El cron propuesto usa los minutos 08, 23, 38 y 53 UTC. Alterna puntos para respetar la cuota de estados. Un punto puede quedar sin renovar durante varios turnos. Solo un estado explícito de EVSE permite colorear la disponibilidad. El campo operativo aislado no garantiza que esté libre. A los 20 minutos de la consulta la indicación vuelve a gris. El último cambio de estado del operador puede ser anterior. La hora del teléfono debe ser correcta.
- Las tarifas se vinculan por EVSE y conector. Se muestran componentes en EUR, con IVA aparte, durante su vigencia y como máximo 24 horas desde la consulta. No son un presupuesto. Las restricciones y el coste final se comprueban con el operador.
- Mapa bajo demanda con atribución a [OpenStreetMap](https://www.openstreetmap.org/copyright). No se almacena el mapa para uso sin conexión.

## Ejecución

GitHub solo activa cron desde la rama predeterminada. Se dejan preparados los horarios de REVE y del flujo general sin modificar main. El flujo REVE se ejecuta al cambiar su código en desarrollo y el general con los cambios de la rama. El navegador de la beta consulta los JSON publicados en desarrollo, con copia integrada y almacenamiento local si falla la red. Recargar la vista no ejecuta la API. El cliente vuelve a consultar el archivo de recarga cada cinco minutos mientras la vista está visible. Revisar destinos, permisos y frecuencia antes de habilitar los cron en producción.

## Imágenes

Cinco archivos de Wikimedia Commons, redimensionados a WebP, sin metadatos. [Registro de nombres y créditos](media/credits.json). Las obras con atribución y compartir igual conservan su licencia. Los iconos de interfaz son representativos. No se han importado escudos, retratos, carteles o fotografías de comercios sin permiso.

- [Castell de Sant Iscle](https://commons.wikimedia.org/wiki/File:Castell_de_sant_Iscle_de_Vidreres_(3).jpg) · Josep Maria Viñolas Esteva · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [Vidreres en 2008](https://commons.wikimedia.org/wiki/File:Vidreres.jpg) · Bosco Anton · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- [Santa Maria](https://commons.wikimedia.org/wiki/File:Vidreres,_Kirche,_Front.jpg), [Ayuntamiento](https://commons.wikimedia.org/wiki/File:Vidreres,_Rathaus.jpg) y [Cal Pere](https://commons.wikimedia.org/wiki/File:Vidreres,_Cal_Pere.jpg) · Karsten Ratzke · [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

## Revisión local

- [Mercado, artículos 2.1 a 2.3](https://vidreres.cat/wp-content/uploads/2024/04/Ordenanca-reguladora-de-la-venda-no-sedentaria.pdf). No consta una excepción confirmada para Navidad.
- [Guardias](https://vidreres.cat/farmacies-de-guardia/), [residuos](https://vidreres.cat/porta-a-porta/) y [festivos 2027](https://vidreres.cat/vidreres-fixa-els-dos-dies-festius-locals-per-a-lany-2027/). Los festivos locales no implican cambios de recogida sin aviso explícito. Pendientes las campañas ordinarias de 2027.
- [Agua](https://vidreres.cat/wp-content/uploads/2024/11/FAQS_Aigua-def.pdf), [Mas Flassià](https://vidreres.cat/mas-flassia/), [Aiguaviva](https://vidreres.cat/aavv-barri-aiguaviva-parc/), [La Goba](https://vidreres.cat/arriben-els-reis-dorient-a-vidreres/).
- [Instituto](https://vidreres.cat/institut-de-vidreres/), [centros educativos](https://vidreres.cat/c/administracio-i-arxiu/equipaments-generals/equipaments-educacio/), [biblioteca](https://vidreres.cat/biblioteca-joan-rigau/), [gobierno](https://vidreres.cat/equip-de-govern/) y [oposición](https://vidreres.cat/membres-de-loposicio/). Agenda y noticias remiten a la ficha municipal individual. Los detalles de algunas actividades se han resumido manualmente.
- [Juvenil femenino, jornada 11](https://wanafutbol.com/competicion/segona-divisio-femeni-juvenil/grup-1/jornada/11). Se ha podido contrastar el horario, sin acta ni resultado verificado. El adaptador de federaciones queda inactivo.
- [Open-Meteo](https://open-meteo.com/) · CC BY 4.0. El modelo no equivale a una estación local. Se añade una previsión de respaldo validada en Actions.

## Comprobaciones

Ejecutar python -B -m unittest y python tests/mobile.py desde el repositorio. La segunda prueba requiere Chromium y Playwright. Incluye datos meteorológicos de prueba y bloquea terceros. No comprueba instalación en Android físico, cobro ni ocupación real in situ.
