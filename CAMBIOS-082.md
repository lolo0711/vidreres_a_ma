# Vidreres a mà 0.82

## Participación
Desde Perfil, abre Participa amb Vidreres a mà. Se necesita una sesión y un perfil. Para aportar fotografías indica el crédito público y confirma los derechos. Evita caras, matrículas y datos personales. Hay un límite de cinco propuestas por día y cuenta.

En Gestió → Propostes veïnals comprueba el contenido y los permisos. Al publicar una foto selecciona el lugar correcto, ya que sustituye su imagen destacada. La foto y el crédito serán públicos. El autor puede retirar su aportación desde Mis propuestas. La revisión de comercios, horarios y otros datos requiere corregir la fuente del directorio por separado.

## Prueba de la versión
Comprueba el perfil y las clasificaciones con dos cuentas. La foto es opcional. Revisa las preferencias de notificaciones por dispositivo y prueba la entrega con la aplicación cerrada en un móvil compatible. Los recordatorios de calendario se pueden importar por separado. La presentación se puede repetir desde Configuración.

## Operación
El despliegue aplica la migración 0005 sobre D1 y conserva las variables del Worker. Para volver a la versión anterior recupera el despliegue previo y conserva las tablas adicionales y los datos.

Por defecto REVE se actualiza desde GitHub. Si se traslada la consulta al Worker, activa primero REVE_STATUS_WORKER=1 en las variables del repositorio y espera una hora desde la última consulta. Configura REVE_STATUS_KEY como secreto del Worker y ENABLE_REVE_CRON=1 en el entorno de compilación y vuelve a desplegar. Evita dos procesos consultando la misma cuota.
