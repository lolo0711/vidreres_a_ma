# Vidreres a mà 0.91 · revisión 091-r2

[Producción](https://vidreresama.mrgstudio.es) · [Guía de uso](manual-091.md) · [Matriz completa, arquitectura, permisos y fuentes](entrega-091.md)

## Auditoría y cambios

| Grupo | Persistencia | Estado de esta revisión |
|---|---|---|
| Identidad y zona | Google, sessions81 y profiles | Perfil común a Inicio y comunidad. Se mantiene la visibilidad voluntaria de la zona |
| Apariencia, favoritos y tarjetas | preferences91, settings90 y copia local | Cola por cuenta, selección de dos a cuatro, orden, vista previa esquemática y restauración |
| Tauler y respuestas | posts y photos | El filtro de anuncios activos pide las raíces con la misma condición que el contador. Al abrir cada hilo se leen sus respuestas |
| Actividades, trayectos y reservas | items90 y members90 | Publicación contextual compartida, recurrencia por serie, filtro de reservas propias. La sección de datos locales solo aparece si hay registros anteriores |
| Compraventa | items90 con fotografías WebP | Portada única y galería horizontal al abrir. Categoría De mà en mà en Veïns, Mercat semanal separado |
| Contacto, moderación y avisos | private90, reports, blocks90, estado de items90, notices y devices80 | Propiedad comprobada en servidor. Avisos de reserva en buzón. Push físico pendiente |
| Administración y participación | editorial87, submissions82, local_images82 y poll84 | Excepciones por zona y fecha. No se modifican registros por navegar |
| Juegos y métricas | players, rounds, usage84, presence84 y almacenamiento local | Sin migraciones. Ver matriz principal |
| Residuos | catalog86, reglas ISO y caché de excepciones D1 | Pauta provisional donde falta un calendario oficial. Aiguaviva Park conserva contenedores |
| Farmacias, biblioteca, noticias, agenda y empleo | Instantáneas municipales y COFGI, JSON y caché | La consulta colegial es diaria. El último calendario anual contrastado termina el 27/12/2026 |
| Recarga | REVE, charge_checks, instantánea pública y copia local | Reintento también con tarjeta de Inicio visible. La disponibilidad caduca en 20 minutos |
| Transporte | GTFS TEISA y tabla Sagalés, favoritos en preferences91 | Se aplican líneas, destinos y paradas al abrir y en Inicio. Cobertura adicional sin confirmar |
| Deportes | sports.json y favoritos D1 | Fechas de consulta y de publicación separadas. 18 de 23 equipos con tabla. Sin fuente autorizada para completar datos |
| Resto de directorios, fotografías y PWA | Archivos, API meteorológica, localStorage y Cache Storage | Sin uso directo de IndexedDB localizado. Se conserva el logo y la navegación |

El esquema y las relaciones no requieren migración. El diagrama completo sigue en la entrega 0.91. El siguiente detalle muestra la conexión de los contadores.

```mermaid
erDiagram
 profiles ||--o{ posts : escribe
 posts o|--o{ posts : respuestas
 posts ||--o{ photos : adjuntos
 profiles ||--o{ items90 : publica
 items90 ||--o{ members90 : reservas
 profiles ||--o{ members90 : solicita
 items90 ||--o{ private90 : contacto
 profiles ||--o{ notices : recibe
 profiles ||--o{ preferences91 : favoritos
 profiles ||--o| settings90 : inicio
```

La consulta general del tablón mantiene el límite anterior de 240. La consulta específica de Anuncis evita que las respuestas desplacen las publicaciones activas. No se han leído publicaciones privadas de Lolo711.

## Aportación excepcional

El calendario devolvía dos secciones hermanas y el cambio de mes sustituía solo la primera. Se reprodujeron tres oficinas tras dos cambios. Ahora el calendario reemplaza únicamente su contenido. La oficina y los puntos son componentes independientes. El catálogo no contenía fichas duplicadas.

Se contrastaron [la oficina municipal](https://vidreres.cat/modificacions-en-el-servei-de-recollida-porta-a-porta-a-partir-del-30-dabril/) y [los contactos publicados por el Ayuntamiento](https://vidreres.cat/wp-content/uploads/2025/01/2024_11_Fiscalitat.pdf#page=5). Can Turronet, C. Orient 40, martes y jueves de 10 a 12 h, 622 330 825 y portaporta@vidreres.cat. No se han podido verificar simultáneamente ubicación, horarios y requisitos de acceso de puntos excepcionales por zona. Se mantiene un aviso por zona y el enlace de consulta. La deixalleria municipal figura separada.

## Contraste con los esquemas A–G

A y B conservan el orden y la distribución de Inicio. La vista previa muestra iconos y nombres. C integra las publicaciones y limita las ofertas generales. Para los filtros específicos se aplica la acción directa acordada, con selector general en Tot. D conserva los eventos municipales aparte de las quedadas. E mantiene el nombre aprobado De mà en mà y presenta una sola portada por artículo. F muestra las horas en la misma línea y conserva el formulario compartido y los avisos. G separa oficina y depósito. Las vistas vacías usan iconos SVG en lugar de las ilustraciones de las propuestas previas.

## Operación

Usar main para Pages y avanzar desarrollo-0.81 para Workers Builds. Comprobar la acción Verificar acceso en ambas ramas y el endpoint de preparación. La versión visible continúa en 0.91. La compilación se identifica mediante build 091-r2 en version.json y vidreres-v091-r2 en sw.js.

Restauración de main en 3848a7b749b74a28f2bbf977f72d71ea6c1dd8c6, rama local restore-091-r2. Worker anterior 4eb2ebb. Conservar instantáneas posteriores y D1. Revertir los commits funcionales en orden inverso mediante git revert, asignar otra clave de caché y ajustar las comprobaciones del build. Verificar y desplegar de nuevo. Para una retirada inmediata usar la versión anterior del Worker.
