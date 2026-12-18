require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { lookupStock, formatStock } = require("./stock");

const command = (process.env.COMMAND || "/ID").toUpperCase();
const allowedGroupId = (process.env.ALLOWED_GROUP_ID || "").trim();

const client = new Client({
  authStrategy: new LocalAuth({ clientId: "click-store-stock" }),
  puppeteer: { headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] }
});

client.on("qr", qr => {
  console.log("Escaneá este QR desde WhatsApp > Dispositivos vinculados:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", async () => {
  console.log("CLICK STORE BOT conectado.");
  const chats = await client.getChats();
  console.log("Grupos detectados (copiá el ID exacto del grupo deseado):");
  chats.filter(c => c.isGroup).forEach(c => console.log(`${c.name} | ${c.id._serialized}`));
  if (!allowedGroupId) console.log("Falta ALLOWED_GROUP_ID en .env. El bot no responderá hasta configurarlo.");
});

client.on("message", async msg => {
  try {
    if (!msg.from.endsWith("@g.us")) return;
    if (!allowedGroupId || msg.from !== allowedGroupId) return;

    const body = (msg.body || "").trim();
    const escaped = command.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = body.match(new RegExp(`^${escaped}\\s+(\\d{6,15})$`, "i"));
    if (!match) return;

    const uid = match[1];
    await msg.reply("⏳ Consultando disponibilidad para el UID " + uid + "...");
    const result = await lookupStock(uid);
    await msg.reply(formatStock(uid, result));
  } catch (err) {
    console.error("Error procesando mensaje:", err.message);
    await msg.reply("⚠️ No se pudo completar la consulta. Intentá nuevamente más tarde.");
  }
});

client.on("auth_failure", msg => console.error("Error de autenticación:", msg));
client.on("disconnected", reason => console.log("WhatsApp desconectado:", reason));
client.initialize();
