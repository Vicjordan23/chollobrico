/**
 * Bot de Telegram «¿me vale?» (23/12/2026). Lo atiende worker.mjs antes de llegar a Next: así gasta muy poca CPU.
 * Secreto de Cloudflare: MEVALE_BOT_TOKEN (bot propio, distinto del que publica en los canales). Sin él, las rutas dan 404.
 *   POST /api/mevale          avisos de Telegram, con la clave derivada del token
 *   GET  /api/mevale/activar  registra el webhook, las órdenes y la descripción (se puede repetir sin problema)
 * No guarda ni registra lo que escribe la gente. En grupos solo contesta a /mevale, si lo mencionan o si le responden.
 */
import { ayuda, responder } from "./respuestas.mjs";

const RUTA = "/api/mevale";
const DOMINIO = "https://chollobrico.es";
/** @type {Record<string, string>} */
const TEMAS = { freidora: "freidora", bateria: "bateria", coche: "coche electrico", tesla: "tesla" };
const PIE = "Webs propias con enlaces de afiliado.";

/** @param {string} t */
const escapar = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** @param {string} token */
export async function clave(token) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`mevale-webhook:${token}`));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** @param {import("./respuestas.mjs").Respuesta} r */
const texto = (r) => `<b>${escapar(r.titulo)}</b>\n\n${r.lineas.map(escapar).join("\n")}\n\n<i>${PIE}</i>`;

/** Enlaces de uno en uno; las opciones cortas, de dos en dos. @param {import("./respuestas.mjs").Boton[]} botones @param {boolean} [soloEnlaces] */
function teclado(botones, soloEnlaces = false) {
  /** @type {object[][]} */
  const filas = [];
  /** @type {object[]} */
  let fila = [];
  for (const b of botones) {
    if (b.url) filas.push([{ text: b.texto, url: b.url }]);
    else if (!soloEnlaces) {
      if (fila.length === 2 || !fila.length) filas.push((fila = []));
      fila.push({ text: b.texto, callback_data: b.pregunta });
    }
  }
  return { inline_keyboard: filas };
}

/** @param {import("./respuestas.mjs").Respuesta} r @param {boolean} [soloEnlaces] */
const mensaje = (r, soloEnlaces) => ({ text: texto(r), parse_mode: "HTML", link_preview_options: r.foto ? { url: r.foto, prefer_large_media: true } : { is_disabled: true }, reply_markup: teclado(r.botones, soloEnlaces) });

/** Qué pregunta hay que contestar, o null para callar. @param {any} m @param {string} idBot */
export function preguntaDe(m, idBot) {
  const t = m?.text;
  if (typeof t !== "string" || m.via_bot || m.from?.is_bot) return null;
  const orden = t.match(/^\/me_?vale(?:@\w+)?(?:\s+([\s\S]*))?$/i);
  if (orden) return orden[1] || m.reply_to_message?.text || "";
  // El anuncio de cada canal abre el bot en su tema: t.me/me_vale_bot?start=freidora
  if (m.chat.type === "private") return /^\/(start|help|ayuda)\b/i.test(t) ? (TEMAS[t.split(" ")[1]] ?? "") : t;
  if (m.chat.type !== "group" && m.chat.type !== "supergroup") return null;
  if (t.startsWith("/")) return null;
  const mencion = /@\w*me_?vale\w*/i;
  if (mencion.test(t)) return t.replace(mencion, "");
  return String(m.reply_to_message?.from?.id ?? "") === idBot ? t : null;
}

/** La respuesta a un aviso de Telegram: el método que Telegram ejecuta al leer el cuerpo, o null. @param {any} aviso @param {string} idBot */
export function atender(aviso, idBot) {
  if (aviso.message) {
    const m = aviso.message;
    const p = preguntaDe(m, idBot);
    if (p === null) return null;
    const enGrupo = m.chat.type !== "private";
    return {
      method: "sendMessage",
      chat_id: m.chat.id,
      ...(m.is_topic_message ? { message_thread_id: m.message_thread_id } : {}),
      ...(enGrupo ? { reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } } : {}),
      ...mensaje(p.trim() ? responder(p) : ayuda()),
    };
  }
  if (aviso.callback_query?.message && aviso.callback_query.data) {
    const c = aviso.callback_query;
    return { method: "editMessageText", chat_id: c.message.chat.id, message_id: c.message.message_id, ...mensaje(responder(c.data)) };
  }
  if (aviso.inline_query) {
    const q = aviso.inline_query;
    const r = responder(q.query ?? "");
    // En cualquier chat: solo se ofrece lo que ya es una respuesta. Las preguntas con botones no funcionan fuera del bot.
    const vale = r.entendida && !r.botones.some((b) => b.pregunta);
    const { reply_markup, ...contenido } = mensaje(r, true);
    return {
      method: "answerInlineQuery",
      inline_query_id: q.id,
      cache_time: 300,
      results: vale ? [{ type: "article", id: "r", title: r.titulo, description: r.lineas[0], reply_markup, input_message_content: { message_text: contenido.text, parse_mode: "HTML", link_preview_options: contenido.link_preview_options } }] : [],
    };
  }
  return null;
}

/** @param {string} token @param {string} metodo @param {object} cuerpo */
async function llamar(token, metodo, cuerpo) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${metodo}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(8000) });
    return /** @type {{ ok: boolean, description?: string, result?: any }} */ (await r.json());
  } catch {
    return { ok: false, description: "Telegram no respondió." };
  }
}

/** @param {string} token */
async function activar(token) {
  const pasos = [
    ["setWebhook", { url: `${DOMINIO}${RUTA}`, secret_token: await clave(token), allowed_updates: ["message", "callback_query", "inline_query"], max_connections: 20 }],
    ["setMyCommands", { commands: [{ command: "mevale", description: "Pregunta si algo te vale: /mevale molde para 5 litros" }] }],
    ["setMyDescription", { description: "¿Me vale? Dime qué tienes y te digo si encaja: accesorios de freidora de aire, baterías de herramientas, carga de coche eléctrico y accesorios Tesla." }],
    ["setMyShortDescription", { short_description: "Te digo si un accesorio, una batería o un cargador vale para lo que tienes." }],
  ];
  const yo = await llamar(token, "getMe", {});
  const lineas = [yo.ok ? `Bot: @${yo.result.username}` : `El token no funciona: ${yo.description}`];
  if (yo.ok) for (const [metodo, cuerpo] of pasos) {
    const r = await llamar(token, /** @type {string} */ (metodo), /** @type {object} */ (cuerpo));
    lineas.push(`${metodo}: ${r.ok ? "bien" : r.description}`);
  }
  return new Response(lineas.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}

/** Devuelve null si la petición no es del bot. @param {Request} peticion @param {{ MEVALE_BOT_TOKEN?: string }} env @param {{ waitUntil(p: Promise<unknown>): void }} ctx */
export async function atenderBot(peticion, env, ctx) {
  const ruta = new URL(peticion.url).pathname;
  if (ruta !== RUTA && ruta !== `${RUTA}/activar`) return null;
  const token = (env.MEVALE_BOT_TOKEN ?? "").trim();
  if (!token) return new Response("El bot no está activado.", { status: 404 });
  if (ruta !== RUTA) return peticion.method === "GET" ? activar(token) : new Response(null, { status: 405 });
  if (peticion.method !== "POST") return new Response(null, { status: 405 });
  if (peticion.headers.get("x-telegram-bot-api-secret-token") !== (await clave(token))) return new Response(null, { status: 401 });
  try {
    /** @type {any} */
    const aviso = await peticion.json();
    if (aviso.callback_query) ctx.waitUntil(llamar(token, "answerCallbackQuery", { callback_query_id: aviso.callback_query.id }));
    const r = atender(aviso, token.split(":")[0]);
    return r ? Response.json(r) : new Response(null, { status: 200 });
  } catch {
    // Un 200 evita que Telegram repita sin fin un aviso que no se puede leer.
    return new Response(null, { status: 200 });
  }
}
