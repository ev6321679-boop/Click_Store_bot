CLICK STORE — BOT DE STOCK PARA UN GRUPO

QUÉ HACE
- Escucha únicamente el grupo cuyo ID configures.
- Solo procesa mensajes con el formato /ID 28362838474.
- Responde en el mismo grupo.
- No responde a otros grupos ni a mensajes sin el comando.
- Consulta stock real SOLO cuando conectes una API compatible.

REQUISITOS
- Node.js 20 o superior.
- Una computadora o servidor que permanezca encendido.
- Una API de consulta de stock autorizada y su documentación.

INSTALACIÓN
1. Descomprimí el ZIP.
2. Instalá Node.js 20+.
3. Abrí una terminal dentro de esta carpeta.
4. Ejecutá: npm install
5. Copiá .env.example a .env.
6. Ejecutá: npm start
7. Escaneá el QR desde WhatsApp > Dispositivos vinculados.
8. En la consola aparecerán los grupos y sus IDs.
9. Pegá el ID del grupo correcto en ALLOWED_GROUP_ID dentro de .env.
10. Reiniciá el bot.

CONEXIÓN DE STOCK
El archivo src/stock.js es un adaptador de ejemplo. NO consulta PagoStore por sí solo.
Para activarlo se necesita la URL, autenticación y formato de respuesta de un proveedor autorizado.
No pegues contraseñas, códigos de verificación ni cookies de WhatsApp en chats o servicios externos.

IMPORTANTE
Este proyecto usa whatsapp-web.js, una integración no oficial basada en WhatsApp Web.
Puede dejar de funcionar y WhatsApp puede limitar o suspender la cuenta. No hay garantía de disponibilidad.
La respuesta de stock no debe considerarse real hasta configurar y probar la API del proveedor.
