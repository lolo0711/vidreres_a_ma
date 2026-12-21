# Vidreres a mà 0.78 · beta de desarrollo

Revisión del 21 de diciembre de 2026. La rama de pruebas es `desarrollo-0.78`. No se despliega GitHub Pages.

## Procedencia y límites

- [Ayuntamiento](https://vidreres.cat/) · Titulares del [RSS](https://vidreres.cat/feed/) y datos de [The Events Calendar](https://vidreres.cat/wp-json/tribe/events/v1/events). Se conservan como complemento las citas del programa de Navidad, con enlace al PDF en cada registro. Se omiten contenidos íntegros, imágenes y eventos vencidos en la interfaz. No hay traducción automática de los títulos.
- [Guardias](https://vidreres.cat/farmacies-de-guardia/) · Se identifican las cuatro farmacias de Vidreres por teléfono. El horario publicado es de 9 a 21 h. La tabla no indica el año por fila. El importador solo acepta la campaña de 2026. Para otra campaña hay que verificar el año, las filas, los teléfonos y el horario antes de cambiar el importador. El calendario local no cubre Sils ni turnos de noche.
- [Aviso de residuos del 18 de diciembre](https://vidreres.cat/servei-de-recollida-porta-a-porta-durant-les-festes-de-nadal/) · Seis excepciones domésticas y traslado comercial al día 26. La próxima fecha se cuenta desde mañana, con la de hoy por separado. Sin extrapolar las semanas de 2026 a 2027.
- [Idescat 2024](https://www.idescat.cat/codis/?c=172137&id=50&n=9&t=01-01-2024) y [2025](https://idescat.cat/codis/?c=172137&id=50&n=9&t=01-01-2025) · Entidades singulares, incluidos los diseminados. Mas Flassià suma 1.563 en el núcleo y cinco en el diseminado en 2025. No se estiman viviendas a partir de habitantes.
- [Ofertas de la Selva](https://ocupacio.selva.cat/ofertas/) · Primeros 20 enlaces de la lista. Solo se admiten fichas con localidad identificable en la descripción, publicación, inscripción, cierre y vacantes. Se conservan las ofertas anteriores hasta el cierre previsto. No se detectan sistemáticamente las retiradas anticipadas. [Oferta de Sils](https://ocupacio.selva.cat/oferta/professionals-datencio-sociosanitaria) revisada el 21 de diciembre.
- [Can Castells](https://www.cancastellsbyb.com/la-nostra-carta), [The Main](https://themain.cat/contacte-reserva/), [El Portal](https://elportalvidreres.com/), [Can Pou](https://www.canpou.net/ca/el-restaurant/), [SAÒ](https://acesvidreres.cat/associat/sao-restaurant-gastrobar/), [Carpi](https://carpipizza.com/pedir-comida-a-domicilio-o-recoger) y [Òptica Milent](https://ayudagafas.es/girona/vidreres/optica-milent-vidreres/). Se incluyen solo los datos contrastados en la revisión parcial del directorio. No se toman precios de cartas antiguas.
- [Open-Meteo](https://open-meteo.com/en/docs) · Estimaciones de modelo para 41.79, 2.78 en Europe/Madrid. [Archivo](https://open-meteo.com/en/docs/historical-weather-api) con meses o años completos. Datos CC BY 4.0. Se descartan valores ausentes y periodos incompletos. La copia histórica debe coincidir con el periodo solicitado.
- Deportes · Véase [FUENTES-0.63.md](FUENTES-0.63.md). Las consultas a [FCF](https://www.fcf.cat/) y [Bàsquet Català](https://www.basquetcatala.cat/) no permitieron confirmar una licencia de extracción. El encuentro UE Figueres contra CEF Sporting-Vidrerenca del 20 de diciembre sigue pendiente. Los filtros y favoritos conservan las claves existentes.

## Automatizaciones y comprobaciones

GitHub Actions ejecuta las pruebas en cada push de desarrollo. Después actualiza las fuentes por separado y solo permite escribir los tres JSON en desarrollo. Una fuente fallida deja un aviso y mantiene su copia. Los cambios del bot no vuelven a activar el flujo. GitHub solo ejecuta cron desde la rama predeterminada. Mientras el flujo no exista allí, las 05:17 y 15:17 UTC son una programación pendiente. Si se autoriza el paso a producción, revisar primero el destino de escritura, que sigue fijado en desarrollo.

El adaptador deportivo permanece inactivo sin autorización. Requiere un suministro compatible en HTTPS de FCF o FCBQ, la variable de repositorio SPORTS_FEED con su URL pública y SPORTS_REUSE_APPROVED igual a yes tras verificar los derechos. No se ha encontrado tal suministro. Cada documento incluye season y updates. Cada actualización identifica club, id de equipo, checkedAt, source y matches o standings. Los partidos incluyen date, kind (results, pending o upcoming), match (local, marcador u hora, visitante) y opcionalmente competition. La tabla sigue latestStandings de sports.json. Las altas de equipos y los cambios de temporada requieren revisión.

Ejecutar desde la raíz con Python 3.11 o posterior.

- `python -B -m unittest` comprueba los datos y los importadores sin Internet.
- `node --check sw.js` revisa la sintaxis del service worker.
- `python tests/mobile.py` requiere Playwright para Python y Chromium. Levanta un servidor limitado a loopback, simula la caché antigua y las respuestas meteorológicas y no envía tráfico a Analytics.
- `python -B update_municipal.py` actualiza los archivos locales con red. Revisar el diff antes de publicar manualmente.
