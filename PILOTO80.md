# Piloto vecinal 0.80

La presentación se guarda por navegador al saltarla o finalizarla. Se puede repetir desde Configuración. Los accesos directos a avisos, comunidad y juegos tienen prioridad.
[Abre la beta](https://vidreres-a-ma-080.singledeck32.chatgpt.site/) con la cuenta propietaria. Pulsa Perfil, elige alias y zona, guarda y entra en Gestió. El servidor reconoce al propietario por la identidad que acredita Sites. La beta no pide código. No confíes en esas cabeceras fuera de Sites. El alias es público entre participantes y no acredita identidad.

La base de datos de pruebas está aislada. No hay migración automática desde el sitio anterior. GitHub Pages continúa en 0.79.1. El alojamiento de pruebas mantiene acceso restringido por invitación. La interfaz incluye una pantalla de inicio de sesión para una eventual apertura. Al abrir Veïns se requiere iniciar sesión con ChatGPT y guardar un perfil para leer o publicar. No se comprueba la residencia. Los anuncios son visibles para todos los perfiles activos. Las propuestas comerciales solo las ven su autor y el administrador hasta la aprobación. La gestión está en Perfil. El tablón antiguo queda como archivo de borradores locales.

## Prueba con dos cuentas

1. Crear perfiles distintos. Usar material de prueba sin datos privados. Verificar que solo la cuenta propietaria ve Gestión.
2. En Perfil, activar avisos y guardar los temas. Activar Web Push en el dispositivo si está disponible. En iOS usar la PWA instalada. Con la aplicación cerrada, recibir desde otra cuenta un aviso del tema elegido y comprobar que el tema desactivado no avisa.
3. Publicar una foto, abrir Vecinos y pulsar Actualizar desde otra cuenta. Comentar, editar, denunciar y moderar. Resolver y comprobar que no se admiten más respuestas. Probar también el borrado.
4. En la campana elegir zona desde ajustes, hora y temas locales. Verificar lectura, persistencia y recordatorios al abrir la aplicación. Los resultados dependen de equipos favoritos y datos disponibles. La agenda cubre hoy y mañana. Los avisos locales no se envían en segundo plano.
5. Proponer un comercio y aprobarlo. Aparece en la comunidad. La incorporación al directorio requiere verificación independiente.

## Operación

Usar python infra/build.py dist y las migraciones drizzle en orden. Vincular DB a D1. Configurar OWNER80 con la dirección verificada de la cuenta propietaria en minúsculas, PUSH80 con la clave VAPID privada JWK y PUBLIC80 con la pública base64url. Mantener ACTIVATION_HASH vacío fuera de pruebas locales. No guardar secretos en Git. No reutilizar la clave REVE de Actions en otro proceso concurrente. El Worker combina copias de GitHub. La consulta directa requiere cuota independiente. Continúan los posibles retrasos del programador.

Las fotos se convierten en WebP sin metadatos, máximo tres de 960 px y 175000 caracteres base64 cada una. Se almacenan en D1 para el piloto. Se ocultan al caducar a los 30 días y se purgan al crear otra entrada o borrar su publicación. Antes de ampliar el piloto revisar almacenamiento, privacidad, retención de avisos y permisos. Para fotos se necesita un navegador que exporte WebP. No hay avatar ni sistema de verificación documental.
Los avisos push vecinales son genéricos, hasta tres dispositivos por usuario y treinta entregas por publicación. Proveedores admitidos en infra/push80.mjs. Solo se envían por publicaciones directas y respuestas según preferencias. Sin programador de recordatorios push, ni garantía de entrega. Verificar permisos y entrega física antes de invitar a más usuarios.
El límite de publicación es de diez entradas por hora y perfil. Faltan controles contra abuso masivo para apertura pública. Sin contratación de servicios. El consumo de almacenamiento, operaciones de base de datos y envíos crece con el uso.

Fuentes de las fichas nuevas [Llagostera](https://www.autoescolallagostera.com/) y [C-35](https://www.paginasamarillas.es/f/vidreres/autoescola-c-35_220905574_000000001.html). Reconfirmar la vigencia de C-35 antes de producción.

La clasificación muestra los puntos de las rondas diarias por semana, mes y mejor marca histórica por participante, con filtro por juego. Solo se incluye a quienes aceptan participar.
