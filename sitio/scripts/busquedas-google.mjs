// Qué busca la gente en Google en herramientas y bricolaje (21/12/2026, vic: «busca lo que más se busca por Google y
// haremos artículos a medida exacta de esas búsquedas»).
//
// Lee las sugerencias de búsqueda de Google (autocompletado, España, en español) para cada tipo de herramienta, cada
// marca y combinaciones con palabras de intención (mejor, vs, para, precio…). Guarda todas en src/datos/busquedas-google.json,
// ordenadas por aparición. De ahí salen los artículos a medida (scripts/temas-busquedas.mjs) y las consultas de buscar.py.
//
// Uso: node scripts/busquedas-google.mjs   (unos 5 minutos; repetir cada mes)
import { writeFileSync } from "node:fs";

const SALIDA = new URL("../src/datos/busquedas-google.json", import.meta.url);
const TIPOS = ["taladro", "taladro percutor", "atornillador", "atornillador de impacto", "amoladora", "sierra circular", "sierra de calar",
  "lijadora", "multiherramienta", "bateria herramientas", "cargador bateria herramientas", "kit herramientas", "caja de herramientas",
  "compresor", "aspirador taller", "nivel laser", "foco led trabajo", "juego de brocas", "llave de impacto", "cortasetos", "atornillador electrico",
  "taladro inalambrico", "herramientas bricolaje", "herramientas electricas", "set de herramientas"];
const MARCAS = ["makita", "bosch", "dewalt", "einhell", "ryobi", "parkside", "milwaukee", "metabo", "black decker", "hikoki", "worx", "stanley", "dremel", "skil", "karcher", "wolfcraft"];
const INTENCION = ["mejor", "mejores", "calidad precio", "para", "barato", "oferta", "vs", "o", "como elegir", "que comprar", "regalo", "principiantes"];
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function sugerencias(q) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=es&gl=es&q=${encodeURIComponent(q)}`;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (r.ok) return (await r.json())[1] ?? [];
    } catch {}
    await espera(2000 * (i + 1));
  }
  return [];
}

const consultas = new Set();
for (const t of TIPOS) {
  consultas.add(t);
  for (const i of INTENCION) { consultas.add(`${i} ${t}`); consultas.add(`${t} ${i}`); }
  for (const m of MARCAS) consultas.add(`${t} ${m}`);
}
for (const m of MARCAS) { consultas.add(m); consultas.add(`mejores herramientas ${m}`); consultas.add(`${m} vs`); }
const cuenta = new Map();
let n = 0;
for (const q of consultas) {
  const r = await sugerencias(q);
  r.forEach((s, pos) => cuenta.set(s, (cuenta.get(s) ?? 0) + (10 - pos)));
  if (++n % 50 === 0) console.log(`${n}/${consultas.size}`);
  await espera(250);
}
const lista = [...cuenta].sort((a, b) => b[1] - a[1]).map(([q, peso]) => ({ q, peso }));
writeFileSync(SALIDA, JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), fuente: "Sugerencias de búsqueda de Google (es-ES)", busquedas: lista }, null, 0) + "\n");
console.log(`${lista.length} búsquedas guardadas`);
