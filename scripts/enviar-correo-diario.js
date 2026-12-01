import fs from "node:fs";
import path from "node:path";
import tls from "node:tls";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(__dirname, "..");

function cargarEnvLocal() {
  const rutaEnv = path.join(raiz, ".env");
  if (!fs.existsSync(rutaEnv)) return;
  const lineas = fs.readFileSync(rutaEnv, "utf8").split(/\r?\n/);
  for (const linea of lineas) {
    const limpia = linea.trim();
    if (!limpia || limpia.startsWith("#")) continue;
    const eq = limpia.indexOf("=");
    if (eq === -1) continue;
    const clave = limpia.slice(0, eq).trim();
    const valor = limpia.slice(eq + 1).trim();
    if (!process.env[clave]) {
      process.env[clave] = valor;
    }
  }
}

function obtenerFechaGuatemala() {
  const ahora = new Date();
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guatemala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(ahora);

  const mapa = Object.fromEntries(partes.map((p) => [p.type, p.value]));
  return {
    anio: Number(mapa.year),
    mes: Number(mapa.month),
    dia: Number(mapa.day)
  };
}

function crearCuerpoCorreo({ dia, nombre, url }) {
  const enlaceHtml = url
    ? `<p style="margin:24px 0;"><a href="${url}" style="display:inline-block;padding:13px 24px;border-radius:999px;background:#cfa85b;color:#102119;font-weight:700;text-decoration:none;">Abrir mi sobre de hoy</a></p>`
    : "";

  const textoExtra = dia === 18
    ? "Hoy empieza nuestra aventura rumbo a Izabal y tu sobre de hoy ya te espera."
    : dia === 25
    ? "Feliz Navidad, hoy se desbloquea el último sobre de nuestro calendario."
    : "Tu sobre del día ya está desbloqueado con un recuerdo pensado para ti.";

  return `<!DOCTYPE html>
<html lang="es">
<body style="margin:0;padding:24px;background:#102119;font-family:Arial,sans-serif;color:#f7f3e8;">
  <div style="max-width:520px;margin:0 auto;padding:28px;border-radius:18px;background:#183225;border:1px solid rgba(207,168,91,0.45);">
    <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#cfa85b;">Día ${dia} de diciembre</p>
    <h1 style="margin:0 0 14px;font-size:26px;color:#fcfaf4;">Buenos días, ${nombre}</h1>
    <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#cfe0d2;">${textoExtra}</p>
    ${enlaceHtml}
    <p style="margin:18px 0 0;font-size:15px;color:#fcfaf4;">Con todo mi amor, Pablo Bocel</p>
  </div>
</body>
</html>`;
}

function enviarSmtpGmail({ remitente, appPassword, destino, asunto, html }) {
  return new Promise((resolve, reject) => {
    const socket = tls.connect(465, "smtp.gmail.com", { servername: "smtp.gmail.com" });
    let buffer = "";
    let paso = 0;

    const enviarLinea = (linea) => {
      socket.write(`${linea}\r\n`);
    };

    socket.on("error", reject);
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      if (!buffer.endsWith("\r\n")) return;
      const lineas = buffer.trim().split("\r\n");
      const ultima = lineas[lineas.length - 1];
      if (/^\d{3}-/.test(ultima)) return;
      buffer = "";

      const codigo = Number(ultima.slice(0, 3));
      if (codigo >= 400) {
        socket.destroy();
        reject(new Error(`Error SMTP ${codigo}: ${ultima}`));
        return;
      }

      if (paso === 0) {
        paso = 1;
        enviarLinea("EHLO localhost");
      } else if (paso === 1) {
        paso = 2;
        enviarLinea("AUTH LOGIN");
      } else if (paso === 2) {
        paso = 3;
        enviarLinea(Buffer.from(remitente).toString("base64"));
      } else if (paso === 3) {
        paso = 4;
        enviarLinea(Buffer.from(appPassword).toString("base64"));
      } else if (paso === 4) {
        paso = 5;
        enviarLinea(`MAIL FROM:<${remitente}>`);
      } else if (paso === 5) {
        paso = 6;
        enviarLinea(`RCPT TO:<${destino}>`);
      } else if (paso === 6) {
        paso = 7;
        enviarLinea("DATA");
      } else if (paso === 7) {
        paso = 8;
        const asuntoB64 = Buffer.from(asunto, "utf8").toString("base64");
        const htmlB64 = Buffer.from(html, "utf8")
          .toString("base64")
          .replace(/.{1,76}/g, "$&\r\n")
          .trimEnd();
        const mensaje = [
          `Date: ${new Date().toUTCString()}`,
          `From: Pablo Bocel <${remitente}>`,
          `To: <${destino}>`,
          `Subject: =?UTF-8?B?${asuntoB64}?=`,
          "MIME-Version: 1.0",
          "Content-Type: text/html; charset=UTF-8",
          "Content-Transfer-Encoding: base64",
          "",
          htmlB64,
          "."
        ].join("\r\n");
        enviarLinea(mensaje);
      } else if (paso === 8) {
        paso = 9;
        enviarLinea("QUIT");
        socket.end();
        resolve();
      }
    });
  });
}

async function main() {
  cargarEnvLocal();
  const { mes, dia } = obtenerFechaGuatemala();
  const diaForzado = process.env.DIA_FORZADO ? Number(process.env.DIA_FORZADO) : null;
  const diaEnviar = diaForzado || (mes === 12 ? dia : null);

  if (!diaEnviar || diaEnviar < 1 || diaEnviar > 25) {
    console.log("Hoy no corresponde envío de calendario de adviento.");
    return;
  }

  const destino = process.env.CORREO_NOVIA || "";
  const remitente = process.env.GMAIL_REMITENTE || "";
  const appPassword = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  const nombre = process.env.NOMBRE_NOVIA || "mi amor";
  const url = process.env.URL_CALENDARIO || "";

  if (!destino || !remitente || !appPassword) {
    console.log("Faltan CORREO_NOVIA, GMAIL_REMITENTE o GMAIL_APP_PASSWORD para enviar el correo.");
    process.exitCode = 1;
    return;
  }

  const asunto = `Tu sobre del día ${diaEnviar} de diciembre ya se puede abrir`;
  const html = crearCuerpoCorreo({ dia: diaEnviar, nombre, url });

  await enviarSmtpGmail({ remitente, appPassword, destino, asunto, html });
  console.log(`Correo enviado para el día ${diaEnviar} a ${destino}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
