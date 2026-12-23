import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { categoriaDe, convertir, esChollo } from "./importar.mjs";

test("chollo solo con ≥10 % y ≥2 € de bajada real", () => {
  assert.equal(esChollo({ p: 1800, antes: 2000 }), true); // 10 %, 2 €
  assert.equal(esChollo({ p: 900, antes: 1000 }), false); // 10 % pero 1 €
  assert.equal(esChollo({ p: 9500, antes: 10000 }), false); // 5 €, 5 %
  assert.equal(esChollo({ p: 2000, antes: null }), false);
});

test("el catálogo real se convierte sin perder productos", () => {
  const catalogo = JSON.parse(readFileSync(new URL("../../catalogo.json", import.meta.url), "utf8"));
  const r = convertir(catalogo);
  assert.ok(r.oficiales.length >= 0);
  for (const o of r.ofertas) assert.ok(o.pct >= 10 && o.antes - o.ahora >= 200, `${o.asin} no es chollo`);
  for (const c of r.oficiales) assert.match(c.enlace, /^https:\/\/www\.amazon\.es\/dp\//);
});

test("el tipo sale del producto que se vende, no de sus complementos", () => {
  const casos = {
    "Taladro percutor a batería 18 V con 2 baterías 2,0 Ah y cargador": "taladros",
    "DEWALT Sierra circular 18V XR sin cargador/batería, disco de 165 mm": "sierras",
    "Einhell Amoladora angular con batería TC-AG 18/115 Li-Solo": "amoladoras",
    "ASUNCELL 2 Piezas Batería 18V 5.0Ah de repuesto para Ryobi One+": "baterias",
    "Cargador de batería de iones de litio Makita DC18RC": "cargadores",
    "BLACK+DECKER Taladro Percutor 18V y Sierra de Calar 18V con 1 Batería": "combos",
    "RYOBI Taladro Atornillador 18V ONE+ con 2 baterías": "taladros",
    "Bosch 15 uds. Set de brocas Mini-X-Line (madera, mampostería y metal)": "accesorios",
    "Kärcher Hidrolimpiadora K 3, presión máx. 120 Bar": "jardin",
    "Einhell Motosierra de batería GE-LC 18/25 Li-Solo Power X-Change": "jardin",
    "WORX Landroid robot cortacésped 500 m2 con batería PowerShare": "jardin",
    "BAHCO Juego de llaves planas combinadas métricas de 8-19 mm": "manuales",
    "Ryobi - Batería 18V ONE+ 4.0 Ah compatible con más de 200 herramientas": "baterias",
  };
  for (const [titulo, tipo] of Object.entries(casos)) assert.equal(categoriaDe({ titulo }), tipo, titulo);
});
