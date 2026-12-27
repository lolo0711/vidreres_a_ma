# Revisión local de 0.89.1 · 27 de diciembre de 2026

Base 18af082, rama revision-0891. Sin publicación, cambios de versión ni cambios de CSS.

## Transporte

[La ejecución de datos](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52173277971) no tenía GTFS_VIDRERES configurado. El fichero de horarios estaba vacío. Además se confundían subida y bajada en el regreso y se preseleccionaba una parada. La actualización ahora usa por defecto el [GTFS de TEISA](https://github.com/teisa-bus/teisa-dades-obertes/releases/latest/download/gtfs-teisa.zip), conserva el último fichero si falla la descarga y admite fuentes adicionales. Se muestran ambas direcciones de Mercadona, P0423 hacia Sils y P0424 hacia Lloret. Si todas las salidas han pasado se despliegan como anteriores.

Datos de [TEISA, Transports Elèctrics Interurbans, SA](https://github.com/teisa-bus/teisa-dades-obertes), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selección y conversión a JSON de paradas, recorridos, permisos y fechas del GTFS 2027_v7, del 01/11/2026 al 31/12/2027. Horas locales programadas, sin GPS.

De 63 PDF de horarios del repositorio del operador, dos mencionan Vidreres. El 101 de septiembre de 2016 coincide con la captura. El L104 de septiembre de 2020 menciona Bar Portal y CAP. Se priorizan las paradas y excepciones del GTFS reciente. El 101/L018 no permite trayectos locales entre Lloret y Vidreres en ninguno de los sentidos.

| Día de prueba | Vidreres hacia Olot |
| --- | --- |
| 28/12/2026 y 02/01/2027 | 10:33 y 19:33 |
| 27/12/2026, 01/01 y 06/01/2027 | 19:33 |
| 04/07/2027 | 10:33 y 19:33 |

El 28/12 la L104 sale hacia Santa Coloma de Farners a las 08:20 y hacia Breda a las 15:35. No extrapolar a otras fechas. Quedan pendientes Sagalés y Moventis. El entorno devolvió HTTP 403 para sus webs y para el GTFS interurbano de la Generalitat y su réplica. Esto no demuestra una caída de esos servicios.

## Farmacias

La copia municipal de 3b233c9 contiene 78 fechas. La última es Vilardell el 27/12 de 09:00 a 21:00. El filtrado al terminar el turno dejaba la lista vacía. El importador heredado de 0.78 fijaba 2026. Ahora valida año, teléfonos, cobertura anual y franja. Un calendario sin año solo se acepta en 2026 si coincide con la copia ya verificada. Se conserva la última copia ante errores y se distingue consulta fallida, calendario sin validar, ausencia de turno publicado y fin de cobertura. Ninguno demuestra ausencia de asistencia.

La [página municipal](https://vidreres.cat/farmacies-de-guardia/) devolvió 403 desde este entorno. Falta validar en la siguiente ejecución con acceso el calendario real de 2027. No se han repetido turnos de 2026.

## Recarga

[REVE en Actions](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52165029129) respondió 200 en inventario, ambos estados y conectores. Las advertencias posteriores procedían de pruebas de fallo, ahora aisladas. [La comprobación del Worker](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52173278001) a las 21:21 UTC seguía en modo snapshot con lecturas de las 20:12 UTC, caducadas a las 20:32. No hay indicios de rechazo de la clave de Actions. No se inspeccionaron valores secretos.

El cron anterior y el de 0.89.1 solicitan cuatro ejecuciones por hora, pero hubo publicaciones a las 15:44, 17:08 y 20:12 UTC. La cuota de cinco estados por hora tampoco permite seis lecturas para mantener dos puntos siempre vigentes. Se priorizan puntos caducados y se reservan consultas para ejecuciones posteriores. La consulta manual renueva la clave de caché por minuto y una fecha futura ya no bloquea lecturas válidas. Se conserva la caducidad de 20 minutos.

No se puede garantizar continuidad con Actions. Para validar el modo Worker habría que coordinar el traspaso de cuota, desactivar primero las consultas de estado de Actions, esperar una hora y comprobar el cron y la rotación en el Worker con su secreto configurado. No se han cambiado credenciales ni desplegado servicios.

## Galería y pruebas superadas

La foto 12 de La Goba muestra disfraces de Halloween. Solo cambió su categoría. Comparación de identificadores contra 18af082 con las 51 fotos intactas.

- python -B -m unittest, 20 pruebas.
- node tests/transit891.mjs, calendarios, orden, regreso y restricciones de embarque.
- node tests/reve86.mjs y node tests/charge791.mjs tras compilar en /tmp/local79, cuota, fallos simulados, caducidad y recuperación.
- npm test y python tests/mobile.py, regresiones de cuentas, comunidad, preferencias y funcionamiento sin conexión.
- tests/views891.py sobre una compilación aislada y python tests/revision891.py, Chromium a 320 y 390 px, navegación, horarios, límites de guardia y caducidad. Las pruebas locales no acreditan el funcionamiento continuo de servicios externos.
