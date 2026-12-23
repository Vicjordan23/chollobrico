import { test } from "node:test";
import assert from "node:assert/strict";
import { atender, atenderBot, clave, preguntaDe } from "../bot/bot.mjs";
import { COCHES } from "../bot/coches.mjs";
import { responder } from "../bot/respuestas.mjs";
import { PLATAFORMAS } from "../src/core/plataformas.mjs";
import { SISTEMAS } from "../src/core/sistemas.mjs";

const todo = (p) => { const r = responder(p); return [r.titulo, ...r.lineas].join("\n"); };

test("freidoras: respeta los litros de las fichas", () => {
  assert.match(todo("me vale un molde para mi freidora de 5 litros?"), /✅ Molde/);
  assert.match(todo("papel airfryer 4 L"), /Ninguna de estas medidas/);
  assert.match(todo("rejilla freidora 3,5l"), /⚠️ Rejilla/);
  assert.match(todo("freidora 9 litros doble cesta"), /un solo cajón/);
  assert.match(todo("molde cosori"), /Cuántos litros/);
  assert.match(todo("molde 6 l redonda"), /redonda/);
});

test("baterías: no mezcla sistemas", () => {
  assert.match(todo("bateria makita 18v en una xgt de 40v"), /No vale[\s\S]*XGT/);
  assert.match(todo("¿la M18 vale en una Milwaukee M12?"), /No vale/);
  assert.match(todo("bateria dewalt en stanley"), /sistemas distintos[\s\S]*mismo grupo/);
  assert.match(todo("bateria makita en taladro parkside"), /sistemas distintos/);
  assert.match(todo("batería"), /De qué marca/);
  for (const p of PLATAFORMAS) assert.ok(SISTEMAS[p.id], p.id);
});

test("coches: la potencia la limita el menor", () => {
  assert.match(todo("kia ev3 con wallbox 22 kw"), /11 kW/);
  assert.match(todo("leapmotor t03 trifasico 11 kw"), /cargará a 3,7 kW/);
  assert.match(todo("cable tipo 1 para byd dolphin"), /❌ Tipo 1/);
  assert.match(todo("cable tipo 2"), /cualquier marca/);
  assert.ok(COCHES.length >= 38);
});

test("Tesla: si el año no basta, pregunta", () => {
  assert.match(todo("alfombrillas model y juniper"), /Juniper \(2025/);
  assert.match(todo("model y 2022"), /2020 a 2024/);
  assert.match(todo("tesla model 3 2023"), /Qué versión/);
  assert.match(todo("tesla model y 2025"), /Qué versión/);
  assert.match(todo("vale lo del juniper en un model y 2022"), /versiones distintas/);
  assert.match(todo("cable tipo 2 para tesla model 3"), /Tipo 2/);
});

test("ningún enlace a Amazon y todo botón lleva a una respuesta", () => {
  const vistas = new Set();
  const cola = ["", "freidora", "bateria", "coche electrico", "tesla", "model x", "freidora 9 l", ...COCHES.map((c) => c[1]), ...PLATAFORMAS.map((p) => p.nombre)];
  while (cola.length) {
    const p = cola.pop();
    if (vistas.has(p)) continue;
    vistas.add(p);
    const r = responder(p);
    for (const b of r.botones) {
      if (b.url) assert.match(b.url, /^https:\/\/(recetasdeairfryer\.com|chollovoltio\.es|chollobrico\.es|chollesla\.es)\//);
      else {
        assert.ok(new TextEncoder().encode(b.pregunta).length <= 64, b.pregunta);
        assert.ok(responder(b.pregunta).entendida, b.pregunta);
        cola.push(b.pregunta);
      }
    }
    assert.doesNotMatch(JSON.stringify(r), /amazon\.|amzn|tag=/i);
  }
  for (const p of PLATAFORMAS) assert.match(responder(`bateria ${p.nombre}`).botones[0].url, new RegExp(p.id), p.nombre);
  for (const c of COCHES) assert.match(responder(c[1]).botones[0].url, new RegExp(`/modelo/${c[0]}\\?`), c[1]);
});

test("en grupos solo habla si se lo piden", () => {
  const g = { type: "supergroup", id: -1 };
  assert.equal(preguntaDe({ chat: g, text: "me vale un molde de 5 litros?" }, "9"), null);
  assert.equal(preguntaDe({ chat: g, text: "/start@otro_bot" }, "9"), null);
  assert.equal(preguntaDe({ chat: g, text: "/mevale@me_vale_bot kia ev3" }, "9"), "kia ev3");
  assert.equal(preguntaDe({ chat: g, text: "5 litros", reply_to_message: { from: { id: 9 } } }, "9"), "5 litros");
  assert.equal(preguntaDe({ chat: { type: "private", id: 1 }, text: "/start" }, "9"), "");
  assert.equal(preguntaDe({ chat: { type: "private", id: 1 }, text: "/start coche" }, "9"), "coche electrico");
  assert.equal(preguntaDe({ chat: { type: "private", id: 1 }, text: "/start otra" }, "9"), "");
  assert.equal(atender({ message: { chat: g, text: "hola" } }, "9"), null);
  assert.equal(atender({ inline_query: { id: "1", query: "tesla" } }, "9").results.length, 0);
  assert.equal(atender({ inline_query: { id: "1", query: "kia ev3" } }, "9").results.length, 1);
});

test("la ruta exige token y clave de Telegram", async () => {
  const ctx = { waitUntil() {} };
  const pide = (k) => new Request("https://chollobrico.es/api/mevale", { method: "POST", headers: { "x-telegram-bot-api-secret-token": k }, body: JSON.stringify({ message: { message_id: 1, chat: { id: 5, type: "private" }, text: "<b>makita" } }) });
  assert.equal(await atenderBot(new Request("https://chollobrico.es/guias"), {}, ctx), null);
  assert.equal((await atenderBot(pide("x"), {}, ctx)).status, 404);
  const env = { MEVALE_BOT_TOKEN: "9:prueba" };
  assert.equal((await atenderBot(pide("x"), env, ctx)).status, 401);
  const r = await atenderBot(pide(await clave("9:prueba")), env, ctx);
  assert.equal((await r.json()).method, "sendMessage");
});

test("la foto sale de nuestra web y solo en freidoras", () => {
  const m = (text) => atender({ message: { message_id: 1, chat: { id: 5, type: "private" }, text } }, "9").link_preview_options;
  assert.match(m("molde freidora 5 litros").url, /recetasdeairfryer\.com\/molde-de-silicona/);
  assert.match(m("freidora 5 litros").url, /accesorios-compatibles/);
  assert.equal(m("bateria makita").is_disabled, true);
});
