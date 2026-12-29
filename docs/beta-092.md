# Vidreres a mà · beta privada 0.92

29/12/2026 · Compilación 092-beta-29-r2. [Manual de base](manual-091.md) · [Esquema y relaciones](entrega-091.md) · [Operación](revision-091-r2.md).

## Cómo probar la beta

- Explorar → Ajuntament i eleccions → Eleccions. Elegir Municipals, Parlament o Generals y cambiar año. La flecha vuelve al Ayuntamiento. El hemiciclo de concejales corresponde solo a las municipales.
- Explorar → Educació. El selector muestra la serie anual de matriculaciones, la comparación de ESO o las distribuciones por centro y curso. La misma visualización aparece en Vidreres en xifres.
- Zona muestra primero la recogida y los avisos de la zona seleccionada. Salut permite llamar a 112 y a 061. No probar las llamadas sin motivo real. Actualitat separa avisos recientes por título, una clasificación que puede omitir avisos.
- Veïns presenta los filtros en dos filas en pantalla normal. Espai Jove y borradores se encuentran antes de las publicaciones en Tot. En Gent gran se puede activar y desactivar el modo sencillo.
- En Participa, informar de problemas con versión, pantalla, pasos y navegador. No incluir datos personales. No se envían invitaciones.

## Fuentes y límites

Las cifras son instantáneas de lectura incluidas en views891.js. Para actualizar, contrastar las actas, sustituir únicamente la serie correspondiente y repetir las pruebas. No se modifican las tablas de D1, los permisos, ni las preferencias existentes.

- [Escrutinio BOE, página 87](https://www.boe.es/boe/dias/2023/09/22/pdfs/BOE-A-2023-19866.pdf#page=87). Vidreres, municipales 2023, 2.981 votantes de 5.978 electores y 2.956 votos válidos. Se mantienen 2015 y 2019 del repositorio.
- [Parlament, Generalitat vía RTVE](https://resultados-elecciones.rtve.es/autonomicas/2024/catalunya/girona/vidreres/). Convocatorias de 2012, 2015, 2017, 2021 y 2024. [Congreso, Interior vía RTVE](https://resultados-elecciones.rtve.es/generales/2023/congreso/catalunya/girona/vidreres/). 2011, 2015, 2016, abril y noviembre de 2019 y 2023. Participación confirmada en la última elección de cada tipo. Se identifica como pendiente en las anteriores.
- [Departament d’Educació vía MunicipalData](https://www.municipaldata.cat/municipis/vidreres/educacio/). Alumnado matriculado en centros del municipio en 2024 y 2025 según el agregador. La cobertura puede cambiar. No sumar estas cifras con el detalle escolar ni interpretarlas como alumnado residente.
- [Rec Clar 103, página 13](https://vidreres.cat/wp-content/uploads/2023/11/AAFF_Rec_Clar_103_compressed-1.pdf#page=13) y [Pla local de joventut, páginas 36 y 37](https://vidreres.cat/wp-content/uploads/2025/10/PLA-LOCAL-DE-JOVENTUT-DE-VIDRERES-2025-2028.pdf#page=37). ESO 2023/24 y 2024/25, infantil y primaria 2023/24, cursos de ESO y bachillerato 2024/25. No hay serie completa por centro y etapa ni se infieren datos de menores.

## Validación y reversión

Ejecutar npm run assets, npm test, python -B -m unittest, python tests/beta29.py /tmp/beta29 y python tests/social90.py. Comparar las capturas con los dos prototipos aprobados. Se conservó la cabecera con zona y los créditos de las fotografías. El comparador usa datos locales, sin sesión ni tráfico externo. La carpeta social usa dos perfiles de prueba aislados. No se han probado móviles físicos ni cuentas reales. Los adjuntos nuevos no estaban montados y las decisiones externas al hilo no se han podido contrastar.

Despliegue en main y desarrollo-0.81. Comprobar public81, community y Pages. Restauración anterior de main en 70c568eda1175a20b16cc40627db3a442bbd3aa8 y del Worker en 76cfa414d78d1c1c9b57f5ab5c2996f1dd4275d0. Revertir los commits de la beta en orden inverso, conservando actualizaciones de datos posteriores. Repetir pruebas y desplegar ambas ramas. No vaciar D1 ni borrar perfiles.
