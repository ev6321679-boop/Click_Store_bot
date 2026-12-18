const axios = require("axios");

async function lookupStock(uid) {
  const url = process.env.STOCK_API_URL;
  if (!url) {
    return {
      configured: false,
      message: "La consulta de stock todavía no está conectada. Falta configurar STOCK_API_URL con una API autorizada de PagoStore."
    };
  }

  // Contrato esperado del proveedor:
  // POST { uid } -> { playerName, region, packages: [{ name, available }] }
  // Ajustar este adaptador a la documentación real del proveedor.
  const response = await axios.post(
    url,
    { uid },
    {
      timeout: 15000,
      headers: process.env.STOCK_API_KEY
        ? { Authorization: `Bearer ${process.env.STOCK_API_KEY}` }
        : {}
    }
  );

  return { configured: true, data: response.data };
}

function formatStock(uid, result) {
  if (!result.configured) {
    return `💎 *CLICK STORE | CONSULTA FF*\\nUID: ${uid}\\n\\n⚠️ ${result.message}`;
  }

  const d = result.data || {};
  const packages = Array.isArray(d.packages) ? d.packages : [];
  const lines = packages.map(p =>
    `${p.available ? "🟢" : "🔴"} ${p.name}: ${p.available ? "Disponible" : "Sin stock"}`
  );

  return [
    "💎 *CLICK STORE | STOCK FREE FIRE*",
    `🆔 UID: ${uid}`,
    `👤 Nombre: ${d.playerName || "No informado"}`,
    `🌎 Región: ${d.region || "No informada"}`,
    "",
    "*PAQUETES*",
    ...(lines.length ? lines : ["No se recibieron paquetes del proveedor."]),
    "",
    "_Consulta automática; verificar vigencia del resultado._"
  ].join("\\n");
}

module.exports = { lookupStock, formatStock };
