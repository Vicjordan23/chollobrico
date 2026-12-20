// Convierte catalogo.json (raíz del repo, lo actualiza buscar.py cada día) en los datos que usa la web.
// Se ejecuta antes de cada build (prebuild). Sin dependencias.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const DATOS = join(AQUI, "..", "src", "datos");
const CATALOGO = process.env.CATALOGO ?? join(AQUI, "..", "..", "catalogo.json");

/** Regla de chollo de la marca: al menos un 10 % y 2 € de rebaja sobre el precio anterior de Amazon. */
export const MIN_PCT = 10;
export const MIN_AHORRO = 200;

export function esChollo(p) {
  if (!p.antes || p.antes <= p.p) return false;
  const ahorro = p.antes - p.p;
  return ahorro >= MIN_AHORRO && (ahorro * 100) / p.antes >= MIN_PCT;
}

export const slug = (t) =>
  t
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Título legible: corta en el primer separador fuerte y, si sigue largo, en una palabra. */
export function corto(t, maximo = 78) {
  t = t.replace(/\s+/g, " ").replace(/[\[\]]/g, "").trim();
  for (const sep of [" | ", " – ", " - ", ", ", " (", ": "]) {
    const i = t.indexOf(sep, 25);
    if (i > 0 && i <= maximo) {
      t = t.slice(0, i);
      break;
    }
  }
  if (t.length > maximo) t = t.slice(0, maximo).replace(/\s+\S*$/, "");
  return t.replace(/[\s,;:\-(]+$/, "");
}

const CATEGORIA_DE_GRUPO = {
  Taladro: "taladros",
  Atornillador: "atornilladores",
  Amoladora: "amoladoras",
  Sierra: "sierras",
  Lijadora: "lijadoras",
  Multiherramienta: "multiherramientas",
  Batería: "baterias",
  Cargador: "cargadores",
  Kit: "combos",
  Aspirador: "aspiradores",
  Linterna: "linternas",
  Caja: "cajas",
  Accesorios: "accesorios",
  Nivel: "niveles",
  Compresor: "compresores",
};

const sinAcentos = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const REGLAS = [
  ["combos", /\b(kit|pack|combo|set)\b.{0,30}(\d ?(piezas )?(herramientas|maquinas)|2 ?x|3 ?x|bateria|taladro)|\bcombo\b|\bkit\b.{0,20}(taladro|atornillador|amoladora|sierra)/],
  ["baterias", /\bbateria\b(?!.*(taladro|atornillador|amoladora|sierra|aspirador|linterna))|\bbaterias\b|\d ?ah\b.{0,20}\bbateria|bateria.{0,15}\d ?ah/],
  ["cargadores", /cargador.{0,30}(bateria|18 ?v|12 ?v|20 ?v|lxt|power x|one\+|m18)|\bcargador\b/],
  ["amoladoras", /amoladora|radial|esmeril/],
  ["lijadoras", /lijadora|lija orbital|pulidora/],
  ["sierras", /sierra|serrucho|caladora|ingletadora|motosierra/],
  ["multiherramientas", /multiherramienta|multi.?tool|oscilante/],
  ["atornilladores", /atornillador|destornillador electrico|llave de impacto|impacto/],
  ["taladros", /taladro|martillo (perforador|percutor|demoledor)|perforador|rotomartillo/],
  ["aspiradores", /aspirador/],
  ["linternas", /linterna|foco (led|de trabajo)|lampara de trabajo/],
  ["compresores", /compresor|pistola (de )?(aire|pintura|calor|clavos|grapas)|clavadora|grapadora/],
  ["niveles", /nivel|laser|medidor|telemetro|metro laser/],
  ["cajas", /caja de herramientas|maletin|organizador|cajonera|carro de herramientas|mochila de herramientas/],
  ["accesorios", /broca|disco|hoja de sierra|puntas? de atornillar|juego de (puntas|brocas)|cinta|abrazadera/],
];
/** Tipo de producto → comparativa del menú lateral (src/datos/comparativas.json). */
export const COMPARATIVA_DE = {
  taladros: "taladros",
  atornilladores: "atornilladores",
  amoladoras: "amoladoras",
  sierras: "sierras",
  lijadoras: "lijadoras",
  multiherramientas: "multiherramientas",
  baterias: "baterias",
  cargadores: "cargadores",
  combos: "kits-herramientas",
  aspiradores: "aspiradores-taller",
  linternas: "linternas-trabajo",
  cajas: "cajas-herramientas",
  accesorios: "brocas-discos",
  niveles: "niveles-laser",
  compresores: "compresores",
};

export function categoriaDe(p) {
  if (p.general && CATEGORIA_DE_GRUPO[p.grupo]) return CATEGORIA_DE_GRUPO[p.grupo];
  const t = sinAcentos(p.titulo);
  return REGLAS.find(([, r]) => r.test(t))?.[0] ?? "otros";
}

const limpio = (t) => t.replace(/\s+/g, " ").trim();

export function convertir(catalogo) {
  const hoy = catalogo.reduce((m, p) => (p.f > m ? p.f : m), "") || new Date().toISOString().slice(0, 10);
  const usados = new Set();
  const oficiales = catalogo.map((p) => {
    const titulo = corto(p.titulo);
    let s = slug(titulo).split("-").slice(0, 9).join("-");
    if (usados.has(s)) s = `${s}-${p.asin.toLowerCase()}`;
    usados.add(s);
    const categoria = categoriaDe(p);
    return {
      id: p.asin,
      slug: s,
      tienda: "amazon",
      categoria,
      titulo,
      tituloCompleto: limpio(p.titulo),
      descripcion: limpio(p.puntos?.[0] ?? "").slice(0, 400),
      modelos: p.general ? "" : p.grupo,
      enlace: `https://www.amazon.es/dp/${p.asin}`,
      foto: p.foto,
      fotos: p.fotos ?? [p.foto],
      precioTienda: p.p,
      desde: false,
      fecha: p.f,
      tipo: COMPARATIVA_DE[categoria] ?? categoria,
      puntos: (p.puntos ?? []).map(limpio).filter(Boolean).slice(0, 5),
    };
  });
  const ofertas = catalogo
    .filter(esChollo)
    .map((p) => ({ asin: p.asin, ahora: p.p, antes: p.antes, pct: Math.round(((p.antes - p.p) * 100) / p.antes), ref: "antes", flash: false, fin: "" }))
    .sort((a, b) => b.pct - a.pct);
  const bajadas = Object.fromEntries(catalogo.filter((p) => p.antes && p.antes > p.p).map((p) => [p.asin, { antes: p.antes, fecha: p.f }]));
  const cuenta = new Map();
  for (const p of catalogo) if (!p.general) cuenta.set(p.grupo, (cuenta.get(p.grupo) ?? 0) + 1);
  const modelos = [...cuenta]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([nombre, n]) => ({ id: slug(nombre), nombre, marca: nombre.split(" ")[0], n }));
  return { hoy, oficiales, ofertas, bajadas, modelos };
}

const json = (v) => JSON.stringify(v, null, 1) + "\n";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const catalogo = JSON.parse(readFileSync(CATALOGO, "utf8"));
  const { hoy, oficiales, ofertas, bajadas, modelos } = convertir(catalogo);
  mkdirSync(DATOS, { recursive: true });
  writeFileSync(join(DATOS, "oficiales.json"), json(oficiales));
  writeFileSync(join(DATOS, "ofertas.json"), json({ f: hoy, items: ofertas }));
  writeFileSync(join(DATOS, "bajadas.json"), json(bajadas));
  writeFileSync(join(DATOS, "modelos.json"), json(modelos));
  writeFileSync(join(DATOS, "stock.json"), json({ f: hoy, items: {} }));
  console.log(`Catálogo: ${oficiales.length} productos, ${ofertas.length} chollos, ${modelos.length} modelos (${hoy}).`);
}
