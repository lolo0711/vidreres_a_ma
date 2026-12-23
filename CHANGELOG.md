# 0.81 · desarrollo

- Piloto independiente con Google Identity Services, sesiones en D1 y despliegue de Worker. Requiere configurar las cuentas de los proveedores.

# 0.80 beta

- Presentación de cinco pantallas en el primer acceso, con aviso de demo, idioma, navegación táctil y repetición desde Configuración.
- Acceso unificado desde Inicio y Vecinos. Cámara y galería en anuncios, propuestas y avisos. Gestión de comercios y denuncias en Perfil. Récords individuales por juego.

- Anuncios inmediatos, categorías, tres fotos, edición del texto, resolución y caducidad de 30 días. Propuestas de comercio moderadas.
- Gestión para la cuenta propietaria, avisos por temas y Web Push vecinal opcional. Resumen local en la campana.
- Filtro de autoescuelas y dos fichas con contacto. Consulta de recarga a través del Worker en la beta.

# 0.79.1

- Inicio compacto, iconos PWA con margen, formularios de reserva y perfil adaptados a móvil.
- Seis zonas con evolución 2023–2025 de [Idescat](https://www.idescat.cat/codis/?c=172137&id=50&n=9&t=01-01-2025), calendario por zona y [Mas Flassià](https://commons.wikimedia.org/wiki/File:Mas_Flassià_(Vidreres).jpg) de Soniettte, CC BY-SA 4.0, adaptada a WebP. Sin cifras de vivienda no verificadas.
- Directorio de 70 fichas con 67 números de contacto, talleres y vales de The Main diferenciados de su carta.
- Juegos locales, reto del día y estadísticas. Los usuarios autorizados pueden activar en el sitio privado la sincronización de rondas diarias y la clasificación semanal o mensual. El servidor reconstruye jugadas y acepta un resultado por día y juego. No impide la resolución asistida.
- Comentarios sujetos a moderación, límites por perfil, baja voluntaria y eliminación de datos de juego. Migraciones 0001 y 0002 sobre la base D1 existente.
- REVE mediante GitHub Actions. Se conserva la última consulta válida por punto y se diferencia del cambio comunicado. El botón consulta los datos publicados. Los estados de más de 20 minutos pasan a desconocido. La llave del repositorio no se copia al navegador ni al Worker. El acceso directo opcional del Worker requiere una cuota independiente.
- Ensayos locales y en CI con Chromium y WebKit. Los navegadores de escritorio emulados no certifican la interfaz nativa de Android ni iOS.
- Para revertir Pages, revertir la fusión de esta versión preservando los datos posteriores y comprobar la etiqueta backup-0.79-edd71ce. No eliminar las tablas D1.
