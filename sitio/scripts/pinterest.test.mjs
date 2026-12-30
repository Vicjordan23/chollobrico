import assert from "node:assert/strict";
import { test } from "node:test";
import { canalPinterest } from "../pinterest.mjs";

const pide = (ruta, respuesta) => canalPinterest(new Request(`https://chollobrico.es${ruta}`), async (url) => respuesta ?? new Response(url));

test("sirve solo los cuatro tableros", async () => {
  const res = await pide("/pinterest/averias.xml");
  assert.equal(await res.text(), "https://raw.githubusercontent.com/Vicjordan23/chollobrico/pines/averias.xml?web");
  assert.match(res.headers.get("content-type"), /rss/);
  assert.equal(await pide("/pinterest/otro.xml"), null);
  assert.equal(await pide("/averias"), null);
});

test("si GitHub falla, 503 y que vuelva luego", async () => {
  assert.equal((await pide("/pinterest/guias.xml", new Response("", { status: 404 }))).status, 503);
});
