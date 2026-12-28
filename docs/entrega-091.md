[Revisión 091-r2 y matriz actualizada](revision-091-r2.md)

# Vidreres a mà 0.91 · informe técnico

28/12/2026 · [Aplicación](https://vidreresama.mrgstudio.es) · [Guía](manual-091.md) · [Histórico y fuentes](entrega-090.md)

## Arquitectura y matriz de persistencia

PWA estática con caché de recursos Cache Storage y preferencias en localStorage. No se encontró uso directo de IndexedDB en los módulos revisados. GitHub Pages dirige al dominio del Worker. En Cloudflare la sesión de Google determina la identidad en servidor. La API comprueba sesión, origen, perfil, permisos de propietario y moderación. La copia de un ajuste en el navegador no concede permisos.

| Área | Datos y relaciones | Estado 0.91 |
|---|---|---|
| Cuenta y perfil | sessions81, profiles, avatar, zona y visibilidad | D1 existente. Se unifica la zona con Inicio y se respeta showZone en el tablón |
| Apariencia y favoritos | preferences91 por propietario y clave, copia local y cola de escritura | Nuevo. Idioma, tema, letra, sencillo, equipos, clubes, comercios, empleo, mercado, recarga, líneas, destinos y paradas |
| Inicio | settings90 y cards90 local | Orden y configuración remotos, restauración de valores iniciales. Sin sesión se conserva el modo local |
| Tauler, respuestas y fotos | posts.parent, photos, reports, notices | D1 existente. Integrado en Veïns y en el contador de anuncios |
| Espai Jove y quedadas | items90 de tipo meet, members90 | Misma actividad en ambas vistas. Agenda municipal complementaria de solo lectura |
| Mercado | items90 de tipo market con fotos WebP, private90 y preferencias | D1. Revisión previa, propietario, estados, búsqueda, mensajes privados y favoritos |
| Coche | items90 de tipo ride con recurrencia y members90 | D1. Solicitud y confirmación por serie. Quedan accesibles borradores y pruebas locales anteriores |
| Moderación y avisos | profiles.admin, reports, estado de items90, blocks90, notices, devices80, push_server82 | Moderación en servidor. Avisos de reserva en buzón. Entrega push real pendiente de prueba |
| Participación y fotos editoriales | submissions82, local_images82, editorial87, poll84 | D1. Imágenes publicadas por administración. Excepciones de recogida por zona y día |
| Juegos, presencia y estadísticas | players, rounds, presence84, usage84, throttle | Persistencia remota cuando se participa. Partidas locales y borradores se conservan |
| Residuos | catalog86, reglas ISO, editorial87 y copia local | Pauta provisional para cinco zonas. Aiguaviva Park mantiene contenedores |
| Farmacias, noticias, agenda y biblioteca | municipal.json y últimas copias locales, COFGI y Ayuntamiento | Diario colegial más calendario anual. Sin calendario completo de guardias 2027 verificado |
| Transporte | transit89.json y sagales90.js, preferencias D1 | TEISA L018/L104 y Sagalés e4/663. Sin garantía de cobertura total ni GPS |
| Recarga | charging.json, API del Worker, charge_checks, evCatalog91 y evData781 | Catálogo local separado de disponibilidad. Estado desconocido a partir de 20 minutos |
| Deportes | sports.json, favoritos locales y D1 | Diseño conservado. Sin fuente de actualización autorizada en la ejecución revisada |
| Empleo, meteorología | jobs.json, forecast.json, Open-Meteo y caché | Datos públicos. Favoritos de empleo sincronizables |
| Rutas, masías, mercado semanal, comercios, centros, fiestas, ayuda, galería | Catálogos estáticos, enlaces y medios del repositorio, aportaciones editoriales según pantalla | Conservados. Foto 12 de Halloween ya corregida en 0.89.1 |

## Relaciones principales

```mermaid
erDiagram
 profiles ||--o{ preferences91 : guarda
 profiles ||--o| settings90 : personaliza
 profiles ||--o{ posts : escribe
 posts o|--o{ posts : respuestas
 posts ||--o{ photos : adjunta
 posts ||--o{ reports : recibe
 profiles ||--o{ items90 : publica
 items90 ||--o{ members90 : plazas
 profiles ||--o{ members90 : participa
 items90 ||--o{ private90 : mensajes
 profiles ||--o{ private90 : emite_recibe
 profiles ||--o{ blocks90 : bloquea
 profiles ||--o{ notices : recibe
 profiles ||--o{ devices80 : registra
 profiles ||--o{ submissions82 : propone
```

Definiciones completas, índices y borrado en cascada en [drizzle](../drizzle). La comprobación de preparación compila las columnas sociales sin devolver registros. El Worker comprueba la estructura anterior antes de crear únicamente tablas e índices ausentes de 0010 y 0011 mediante un lote fijo e idempotente. Las demás migraciones conservan su control de aprobación. La comprobación de esquema no demuestra la identidad, el contenido ni los permisos de una cuenta real.

## Diagnóstico y funcionamiento

La comprobación remota anterior devolvía 503. La lista social dependía del esquema nuevo, descartaba errores de consulta y no incluía los hilos del tablón. La cabecera podía seguir mostrando un alias válido. El perfil y la preferencia local de zona se leían por separado. Se separan ahora los errores de sesión y consulta. La interfaz mantiene los guiones en caso de fallo y registra la incidencia sin contenido privado.

Trobades suma actividades publicadas con una próxima fecha. Anuncis suma raíces vecinales visibles sin resolver de los últimos 30 días y artículos publicados disponibles. Trajectes suma viajes vigentes con capacidad. Las respuestas y los avisos municipales no suman. Los hilos y los artículos tienen identificadores independientes. No se intenta deduplicar dos textos publicados manualmente en ambos sistemas. El tablón anterior obtiene hasta 240 registros por consulta, incluidas respuestas. En volúmenes superiores puede faltar historial visible. Inicio relee al entrar, al recuperar visibilidad y cada minuto. El listado se puede actualizar manualmente.

[Porta a porta](https://vidreres.cat/porta-a-porta/) y [Navidad](https://vidreres.cat/servei-de-recollida-porta-a-porta-durant-les-festes-de-nadal/). Las reglas reutilizan febrero de 2026 por sector, día y paridad ISO. Ganan las excepciones administrativas y después las fechas municipales explícitas. Se conserva la fuente de La Goba antes de extrapolar. Un nuevo calendario oficial requiere incorporarlo al catálogo o a las excepciones. No hay un lector general de PDF.

[Guardias municipales](https://vidreres.cat/farmacies-de-guardia/) hasta el 27/12/2026. [COFGI](https://www.cofgi.org/farmacies/farmacies-de-guardia) confirmó el día 28 Vilardell, de 09:00 a 21:00, atención no presencial. Se comprueba fecha, estructura y cobertura regional. Se conserva el día anterior para franjas nocturnas. Las fechas no verificadas no se extrapolan.

[REVE](https://www.mapareve.es/) tuvo intervalos de seis horas entre ejecuciones frente a una vigencia de 20 minutos. [Ejecución del 28/12](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52313640424) con dos consultas de estado correctas y dos 404 en el sondeo de candidatos. Se conserva el catálogo y se reintenta a los 30 y 90 segundos y luego cada 15 minutos. El proceso de datos también activa el recolector. Se mantiene la cuota del servidor y los secretos quedan fuera del cliente. El programador externo no garantiza puntualidad.

[TEISA](https://github.com/teisa-bus/teisa-dades-obertes) y [Sagalés](https://www.sagales.com/uploads/imagenes/c74edf66d8a92fd26d8a4b8f9fee185f1a5beb55.pdf). Hora de la llamada local con recogida permitida, fechas de servicio y pasos posteriores a medianoche. Sin horarios añadidos para Moventis sin evidencia vigente. Los datos deportivos conservan las fechas de comprobación de partidos y tablas. No se atribuye una modificación a una simple consulta.

## Pruebas y límites

21 pruebas Python. npm test con sesiones firmadas de prueba, permisos, propiedad, respuestas, reservas, estados, moderación, mensajes y eliminación. Node con schema91, waste91, transit891, reve86, calendar82, rules791 y charge791. Incluye actualización de esquema repetida, 1.825 combinaciones de fecha y zona, semana 53, festivos, error 503, recuperación y caducidad.

Chromium local con SQLite desechable y contextos separados. social90.py comprueba dos cuentas, una segunda sesión del mismo usuario, plaza confirmada, inscripción, aprobación de anuncio y foto, mensaje, hilos y contadores, dos a cuatro tarjetas, recarga de página, Olot, zona, retroceso y modo sencillo. Se ejecutaron además mobile, views891, update87, revision891, welcome80, mobile82, beta791, pilot80, pilot86 y release89. Se descartó una primera ejecución contra un servidor antiguo que ocupaba el puerto 18779 y se repitió la serie con el servidor correcto en 18795. Capturas de prueba con datos de ensayo aislados. Sin escrituras de prueba en cuentas reales.

Pendientes de validación física con dos dispositivos y cuentas Google, caducidad real de sesión, actualización de una instalación antigua en el dominio, notificaciones push reales y revisión exhaustiva de traducciones y fechas en todas las pantallas. Los ajustes sin conexión pueden entrar en conflicto entre dispositivos. No se ha añadido verificación documental de edad. Las pruebas locales no certifican cobertura total de operadores, clasificaciones ni turnos de 2027.

## Despliegue y restauración

Publicar main, esperar Pages y las automatizaciones, sincronizar datos y avanzar desarrollo-0.81 por avance rápido para Workers Builds. Comprobar la acción Verificar acceso en ambas ramas, version.json, HTML, shell vidreres-v091, manifiesto, recursos y /api/ready90. Los datos JSON pueden avanzar por separado en main.

Referencia previa de main [8d21e23](https://github.com/lolo0711/vidreres_a_ma/commit/8d21e2391dbc92c480f065985a9d84944a1d0c27), rama local restore-091. Worker anterior 68377aa. Para revertir, respaldar D1 y el último main, crear un commit inverso de los cambios funcionales en orden inverso, conservar los JSON posteriores y las tablas aditivas, asignar una clave nueva al Service Worker y repetir las pruebas y el despliegue. Como contención inmediata se puede reactivar el despliegue anterior en Cloudflare. No borrar tablas, perfiles ni cachés de preferencias.

## Registro de publicación

- [Compilación 4eb2ebb y prueba de Pages](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52314352123). La compilación de la PWA conserva los identificadores de instalación y cambia la clave de la caché.
- [Pruebas de comunidad](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52314356368). Pasaron el trabajo de servidor y los trabajos móviles en Chromium y WebKit. El flujo de cuatro tarjetas y dos cuentas de social90.py se ejecutó por separado en Chromium.
- [Colector diario](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52314352189). La primera lectura rechazó el formato de la tabla. Después de admitir la columna auxiliar, el trabajo automático confirmó tres turnos del 28/12/2026 y actualizó municipal.json en ceb9af6. La fuente deportiva seguía sin estar configurada.
- [Dominio y esquema D1](https://github.com/lolo0711/vidreres_a_ma/actions/runs/52314356353). Workers Builds terminó correctamente en 4eb2ebb. Durante la propagación la consulta de versión con parámetro y la directa discreparon. La repetición completa pasó en el dominio, incluida la petición sin parámetro, el HTML, los recursos, el Service Worker, el manifiesto y la comprobación de tablas. Falta la comprobación con el perfil Lolo711 y otro dispositivo físico.
