/**
 * Bot «¿me vale?» (23/12/2026): de una pregunta escrita a una respuesta. Sin red, sin IA y sin guardar nada.
 * Solo afirma lo que ya dicen nuestras webs; si falta un dato, lo pregunta con botones. Los enlaces van SIEMPRE a nuestras
 * webs: Amazon solo permite los enlaces con etiqueta en sitios propios y este bot se puede usar en grupos ajenos.
 *
 * Cada botón es { texto, url } o { texto, pregunta }: el segundo vuelve a entrar aquí como si se hubiera escrito.
 * @typedef {{ texto: string, url?: string, pregunta?: string }} Boton
 * @typedef {{ titulo: string, lineas: string[], botones: Boton[], entendida: boolean, foto?: string }} Respuesta
 * `foto`: página nuestra cuya imagen se enseña bajo la respuesta. Nunca fotos de Amazon: tendrían que enlazar a su ficha.
 */
import { PLATAFORMAS } from "../src/core/plataformas.mjs";
import { SISTEMAS } from "../src/core/sistemas.mjs";
import { COCHES } from "./coches.mjs";

const WEBS = {
  recetas: "https://recetasdeairfryer.com",
  voltio: "https://chollovoltio.es",
  brico: "https://chollobrico.es",
  tesla: "https://chollesla.es",
};

/** @param {keyof typeof WEBS} web @param {string} ruta */
export const enlace = (web, ruta) => `${WEBS[web]}${ruta}?utm_source=telegram&utm_medium=bot&utm_campaign=mevale`;

/** @param {string} texto */
export const limpiar = (texto) =>
  texto
    .slice(0, 300)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** @param {string} titulo @param {string[]} lineas @param {Boton[]} botones @returns {Respuesta} */
const resp = (titulo, lineas, botones, entendida = true) => ({ titulo, lineas, botones, entendida });

// ---------- Freidora de aire ----------

const FREIDORA = /freidora|air ?fryer|\bpapel\b|\bmoldes?\b|\brejillas?\b|\bcestas?\b|\blitros?\b|cosori|cecotec|cecofry|\bninja\b|\bphilips\b|\btefal\b|aigostar|moulinex/;

/** Rangos en litros tal como los dan las fichas (guía «Accesorios compatibles» de Recetas de Airfryer). */
const ACCESORIOS = [
  { id: "papel", nombre: "Papel de 16 x 16 cm (HONYAO)", de: 2, a: 3.5, ruta: "/honyao-papel-freidora-de-aire-16x16-200-hojas-review/" },
  { id: "papel", nombre: "Papel de 20-24 cm (edihome)", de: 5, a: 8, ruta: "/edihome-papel-para-freidora-de-aire-100-hojas-review/" },
  { id: "molde", nombre: "Molde de silicona de 19-23 cm", de: 4.5, a: 8, nota: "para cestas cuadradas", ruta: "/molde-de-silicona-para-freidora-de-aire-cual-comprar/" },
  // La ficha da dos rangos (3,5-5,8 y 4,2-5,8 cuartos de galón): dentro del común se afirma y en el resto se avisa.
  { id: "rejilla", nombre: "Rejilla de 3 niveles, 20,5 x 20,5 cm", de: 4, a: 5.4, dudaDe: 3.3, ruta: "/rejillas-y-soportes-multinivel-para-freidora-de-aire/" },
];

/** @param {number} n */
const coma = (n) => n.toLocaleString("es-ES", { maximumFractionDigits: 1 });

/** @param {string} t */
function freidora(t) {
  const guia = { texto: "Guía de accesorios compatibles", url: enlace("recetas", "/accesorios-compatibles-freidora-de-aire/") };
  const tipo = /papel/.test(t) ? "papel" : /molde|silicona/.test(t) ? "molde" : /rejilla|niveles/.test(t) ? "rejilla" : "";
  const m = t.match(/(\d{1,2}(?:[.,]\d{1,2})?) ?(?:l\b|litros?)/);
  const litros = m ? Number(m[1].replace(",", ".")) : 0;
  const doble = /doble|dual|dos cestas|2 cestas|twinfry|\bdz\d/.test(t);
  if (!litros) {
    const de = tipo || "accesorio";
    return resp(
      "¿Cuántos litros tiene tu freidora?",
      ["El tamaño manda más que la marca. Lo pone en la ficha o en la etiqueta de debajo.", "Si es de doble cesta, cuenta los litros de un solo cajón."],
      [...[3, 4, 5, 6, 7].map((l) => ({ texto: `${l} L`, pregunta: `freidora ${l} litros ${tipo}`.trim() })), { ...guia, texto: `Medir mi cesta para elegir ${de}` }],
    );
  }
  if (litros < 2 || litros > 8) {
    return resp(
      `Freidora de ${coma(litros)} L: no tenemos una medida confirmada`,
      [
        litros > 8 ? "Las fichas que hemos leído llegan hasta 8 L. Si es de doble cesta, pregunta por los litros de un solo cajón." : "Las fichas que hemos leído empiezan en 2 L.",
        "Mide la base de la cesta por dentro y compárala con la medida del accesorio.",
      ],
      [guia],
    );
  }
  const lista = ACCESORIOS.filter((a) => !tipo || a.id === tipo);
  const lineas = lista.map((a) => {
    const nota = a.nota ? `, ${a.nota}` : "";
    if (litros >= a.de && litros <= a.a) return `✅ ${a.nombre}${nota}`;
    if (a.dudaDe && litros >= a.dudaDe && litros < a.de) return `⚠️ ${a.nombre}: la ficha se contradice en este tamaño, mide antes`;
    return `❌ ${a.nombre}: su ficha dice ${a.dudaDe ? "de unos 3,3 a 5,5 L" : `de ${coma(a.de)} a ${coma(a.a)} L`}`;
  });
  const valen = lista.filter((a) => litros >= a.de && litros <= a.a);
  if (!valen.length) lineas.push("Ninguna de estas medidas está confirmada para tu tamaño. Mide la cesta antes de comprar.");
  if (/redond/.test(t)) lineas.push("⚠️ Tu cesta es redonda: el molde y la rejilla son cuadrados y pueden no asentar. El papel se adapta mejor.");
  else lineas.push("Mide la base por dentro: si vas justo, elige el tamaño menor.");
  if (doble) lineas.push("⚠️ En las de doble cesta cuentan los litros de cada cajón, no los totales.");
  if (tipo !== "molde" && tipo !== "rejilla") lineas.push("No dejes nunca el papel sin comida encima: puede tocar la resistencia y quemarse.");
  const enlaces = valen.map((a) => ({ texto: a.nombre.split(",")[0], url: enlace("recetas", a.ruta) }));
  return { ...resp(`Freidora de ${coma(litros)} L`, lineas, [...enlaces, guia]), foto: (tipo && enlaces[0]?.url) || guia.url };
}

// ---------- Baterías de herramientas ----------

/** Cómo nombra la gente cada sistema (los títulos de Amazon, que mira plataformas.mjs, son más largos). */
const MARCAS = /** @type {Record<string, RegExp>} */ ({
  "makita-18v-lxt": /makita|\blxt\b/,
  "bosch-professional-18v": /bosch|ampshare/,
  "dewalt-18v-xr": /de ?walt|flexvolt/,
  "einhell-power-x-change": /einhell|\bpxc\b|power x.?change/,
  "ryobi-one": /ryobi/,
  "parkside-x20v": /parkside|x ?20 ?v/,
  "milwaukee-m18": /milwaukee|\bm ?18\b/,
  "metabo-18v": /metabo/,
  "black-decker-18v": /black ?(\+|and|y|&)? ?decker/,
  "hikoki-18v": /hikoki|hitachi/,
  "worx-20v": /\bworx\b/,
  "stanley-fatmax-v20": /stanley|fatmax/,
});

/** Otro sistema de la misma marca: si la pregunta lo nombra, la respuesta es la línea `no[i]` de SISTEMAS. */
const OTRO_SISTEMA = /** @type {Record<string, [RegExp, number][]>} */ ({
  "makita-18v-lxt": [[/\bxgt\b|40 ?v/, 0], [/serie g\b|\bbl18\d\dg\b/, 1], [/\bcxt\b|12 ?v/, 2]],
  "bosch-professional-18v": [[/12 ?v/, 0]],
  "dewalt-18v-xr": [[/12 ?v/, 0]],
  "ryobi-one": [[/36 ?v|max ?power/, 0]],
  "parkside-x20v": [[/12 ?v/, 0]],
  "milwaukee-m18": [[/\bm ?12\b|12 ?v/, 0]],
  "metabo-18v": [[/\bhpt\b/, 0], [/12 ?v/, 1]],
  "black-decker-18v": [[/12 ?v|36 ?v/, 0]],
});

const HERRAMIENTA = /taladro|amoladora|atornillador|sierra|lijadora|martillo|herramienta|desbrozadora|cortacesped|soplador|radial|\b(12|18|20|36|40|54) ?v\b/;

/** @param {string[]} ids */
const botonesSistema = (ids) => ids.map((id) => ({ texto: `Qué vale con ${nombreSistema(id)}`, url: enlace("brico", `/me-vale-mi-bateria/${id}`) }));
/** @param {string} id */
const nombreSistema = (id) => PLATAFORMAS.find((p) => p.id === id)?.nombre ?? id;

/** @param {string} t */
const sistemasDe = (t) => Object.keys(MARCAS).filter((id) => MARCAS[id].test(t));

/** @param {string} t @param {string[]} ids */
function bateria(t, ids) {
  if (!ids.length) {
    return resp(
      "¿De qué marca es tu batería?",
      ["Cada marca tiene su sistema y casi nunca se mezclan."],
      [...PLATAFORMAS.map((p) => ({ texto: p.nombre.replace(/ X 20 V Team$| (18|20) V.*| V20$/, ""), pregunta: `bateria ${p.id.split("-")[0] === "black" ? "black decker" : p.id.split("-")[0]}` })), { texto: "Ver todos los sistemas", url: enlace("brico", "/me-vale-mi-bateria") }],
    );
  }
  if (ids.length > 1) {
    const dudas = ids.map((id) => SISTEMAS[id].duda).filter((d, i) => d && ids.some((o, j) => j !== i && MARCAS[o].test(limpiar(d))));
    return resp(
      `${ids.slice(0, 3).map(nombreSistema).join(" y ")}: son sistemas distintos`,
      ["⚠️ No tenemos ninguna fuente que confirme que sus baterías se puedan intercambiar, así que no cuentes con ello.", .../** @type {string[]} */ (dudas)],
      botonesSistema(ids.slice(0, 3)),
    );
  }
  const id = ids[0];
  const s = SISTEMAS[id];
  const choque = (OTRO_SISTEMA[id] ?? []).find(([regla]) => regla.test(t));
  const botones = botonesSistema([id]);
  if (choque) return resp(`No vale con ${nombreSistema(id)}`, [`❌ ${s.no[choque[1]]}`, `✅ Sí vale: ${s.si[0]}`], botones);
  return resp(nombreSistema(id), [...s.si.map((x) => `✅ ${x}`), ...s.no.map((x) => `❌ ${x}`), ...(s.duda ? [`⚠️ ${s.duda}`] : [])], botones);
}

// ---------- Coche eléctrico ----------

const COCHE = /** @type {[RegExp, string][]} */ ([
  [/atto ?2/, "byd-atto-2"], [/atto ?3/, "byd-atto-3"], [/dolphin/, "byd-dolphin-surf"], [/\bseal\b/, "byd-seal"],
  [/e-?c3\b/, "citroen-e-c3"], [/raval/, "cupra-raval"], [/deepal|\bs05\b/, "deepal-s05"], [/geely|\be2\b/, "geely-e2"],
  [/\bev2\b/, "kia-ev2"], [/\bev3\b/, "kia-ev3"], [/\bb05\b/, "leapmotor-b05"], [/\bb10\b/, "leapmotor-b10"], [/\bt03\b/, "leapmotor-t03"],
  [/\bcla\b/, "mercedes-cla"], [/renault ?5|\br5\b/, "renault-5-e-tech"], [/elroq/, "skoda-elroq"], [/c-?hr/, "toyota-c-hr"],
  [/\bid\.? ?4\b/, "volkswagen-id-4"], [/ex30/, "volvo-ex30"], [/xpeng|\bg6\b/, "xpeng-g6"],
]);
const CARGA = /tipo ?[12]\b|wallbox|schuko|\d ?kwh?\b|trifasic|monofasic|chademo|\bccs\b|punto de carga|coche electrico|electrico|enchufable|cargador (portatil|de coche|para (el )?coche)|cable de carga/;

const PUNTOS = {
  schuko: { nombre: "enchufe normal de 10 A", fases: 1, amperios: 10 },
  mono16: { nombre: "punto monofásico de 3,7 kW", fases: 1, amperios: 16 },
  mono32: { nombre: "punto monofásico de 7,4 kW", fases: 1, amperios: 32 },
  tri16: { nombre: "punto trifásico de 11 kW", fases: 3, amperios: 16 },
  tri32: { nombre: "punto trifásico de 22 kW", fases: 3, amperios: 32 },
};

/** @param {string} t @returns {keyof typeof PUNTOS | ""} */
export function puntoDe(t) {
  const tri = /trifasic/.test(t);
  if (/schuko|enchufe/.test(t)) return "schuko";
  if (/\b22 ?kw\b/.test(t) || (tri && /\b32 ?a/.test(t))) return "tri32";
  if (/\b11 ?kw\b/.test(t) || tri) return "tri16";
  if (/\b7([.,][24])? ?kw\b|\b32 ?a/.test(t)) return "mono32";
  if (/\b3[.,][67] ?kw\b|\b16 ?a/.test(t)) return "mono16";
  return "";
}

/** kW reales: el menor entre el coche y lo que comparten coche y punto. @param {number} kwAC @param {number} fases @param {{ fases: number, amperios: number }} p */
export const potencia = (kwAC, fases, p) => Math.min(kwAC, (Math.min(fases, p.fases) * p.amperios * 230) / 1000);

/** Del 20 al 80 %, contando un 10 % de pérdidas (como la calculadora de Chollo Voltio). @param {number} kwh @param {number} kw */
function tiempo(kwh, kw) {
  const min = Math.round(((kwh * 0.6) / 0.9 / kw) * 12) * 5;
  const h = Math.floor(min / 60);
  return h ? `${h} h${min % 60 ? ` ${min % 60} min` : ""}` : `${min} min`;
}

/** @param {string} t @param {string} modelo */
function coche(t, modelo) {
  const calculadora = { texto: "Calcular mi carga exacta", url: enlace("voltio", "/calculadora-carga-coche-electrico") };
  const nota = /tipo ?1\b|chademo/.test(t)
    ? ["❌ Tipo 1 y CHAdeMO son otros conectores: no entran en una toma Tipo 2."]
    : /\bccs\b/.test(t)
      ? ["Los cargadores rápidos CCS llevan su propio cable: no tienes que comprar ninguno."]
      : [];
  const id = puntoDe(t);
  if (!modelo) {
    return resp(
      "Carga de coche eléctrico",
      [...nota, "✅ Los eléctricos que se venden hoy en Europa cargan en alterna con conector Tipo 2, así que un cable o cargador Tipo 2 sirve para cualquier marca.", "Lo que cambia es la velocidad: manda el que menos potencia admita, el coche o el punto de carga.", "Dime tu coche y te digo cuánto tarda. Por ejemplo: «Kia EV3 con wallbox de 7,4 kW»."],
      [calculadora],
    );
  }
  const versiones = COCHES.filter((c) => c[0] === modelo);
  const puntos = id ? [id] : /** @type {(keyof typeof PUNTOS)[]} */ (["schuko", "mono32", "tri16"]);
  const [, , , kwAC, fases] = versiones[0];
  const lineas = [...nota, "✅ Le vale cualquier cable o cargador con conector Tipo 2.", `Admite hasta ${coma(kwAC)} kW en alterna${fases === 1 ? ", en monofásico" : ""}.`];
  for (const p of puntos) {
    const punto = PUNTOS[p];
    const kw = potencia(kwAC, fases, punto);
    const limita = (punto.fases * punto.amperios * 230) / 1000 > kw + 0.2 ? ` (cargará a ${coma(kw)} kW, el tope del coche con ese punto)` : "";
    lineas.push(`🔌 Con ${punto.nombre}${limita}, del 20 al 80 %: ${versiones.map((v) => `${tiempo(v[2], kw)}${versiones.length > 1 ? ` con ${coma(v[2])} kWh` : ""}`).join(" o ")}.`);
  }
  lineas.push("Tiempos aproximados.");
  return resp(versiones[0][1].replace(/ \(.*/, "").replace(/ (Standard Range|Long Range|Active|Comfort|Pure|Urban Range|60|200)$/, ""), lineas, [
    { texto: "Accesorios para este coche", url: enlace("voltio", `/modelo/${modelo}`) },
    calculadora,
  ]);
}

// ---------- Tesla ----------

const TESLA = /tesla|model[o]? ?[3ysx]\b|juniper|highland|cybertruck/;

/** Consejos de compra de chollesla.es/que-tesla-tengo (lib/identificar.ts de teslachollos). */
const VERSIONES = /** @type {Record<string, { nombre: string, compra: string, ruta: string }>} */ ({
  "3-legacy": { nombre: "Model 3 de 2017 a 2023", compra: "✅ Busca productos que digan 2017-2023.\n⚠️ Lo que ponga Highland o 2024 puede no encajar.", ruta: "/modelo/model-3" },
  "3-highland": { nombre: "Model 3 Highland (2024 en adelante)", compra: "✅ Busca Highland o 2024 en adelante.\n❌ En pantalla, alfombrillas y consola no te sirve lo del Model 3 anterior.", ruta: "/modelo/model-3-highland" },
  "3-standard": { nombre: "Model 3 Standard", compra: "✅ Busca que la ficha nombre la versión Standard.\n❌ Lo de la pantalla trasera del Highland no te vale.", ruta: "/modelo/model-3" },
  "y-legacy": { nombre: "Model Y de 2020 a 2024", compra: "✅ Busca productos que digan 2020-2024.\n⚠️ Lo que ponga Juniper o 2025 puede no encajar.", ruta: "/modelo/model-y" },
  "y-juniper": { nombre: "Model Y Juniper (2025 en adelante)", compra: "✅ Busca Juniper o 2025 en adelante.\n❌ En pantalla, alfombrillas y maletero no te sirve lo del Model Y anterior.", ruta: "/modelo/model-y-juniper" },
  "y-standard": { nombre: "Model Y Standard", compra: "✅ Busca que la ficha nombre la versión Standard.\n⚠️ Lo del Juniper puede no encajar.", ruta: "/modelo/model-y" },
});

/** Versiones nombradas. 2023 (Model 3) y 2025 en adelante (los dos) no bastan para saber cuál es: se pregunta. @param {string} t */
export function versionesDe(t) {
  const es3 = /model[o]? ?3\b|highland/.test(t);
  const esY = /model[o]? ?y\b|juniper/.test(t);
  /** @type {Set<string>} */
  const v = new Set();
  const anos = [...t.matchAll(/\b20(1[7-9]|2\d)\b/g)].map((m) => Number(m[0]));
  if (/highland/.test(t)) v.add("3-highland");
  if (/juniper/.test(t)) v.add("y-juniper");
  if (/standard|estandar/.test(t)) v.add(esY ? "y-standard" : "3-standard");
  if (/legacy|antiguo|anterior/.test(t)) v.add(esY && !/model[o]? ?3\b/.test(t) ? "y-legacy" : "3-legacy");
  for (const a of anos) {
    if (es3 && a <= 2022) v.add("3-legacy");
    if (es3 && a === 2024) v.add("3-highland");
    if (esY && !es3 && a >= 2020 && a <= 2024) v.add("y-legacy");
  }
  return { es3, esY, v: [...v] };
}

/** @param {string} t */
function tesla(t) {
  const saber = { texto: "¿Qué Tesla tengo?", url: enlace("tesla", "/que-tesla-tengo") };
  const { es3, esY, v } = versionesDe(t);
  if (/model[o]? ?[sx]\b|cybertruck/.test(t) && !es3 && !esY)
    return resp("Todavía no tengo datos de ese modelo", ["Por ahora respondo del Model 3 y del Model Y. En la web puedes mirar los productos que nombran tu modelo."], [{ texto: "Ver Chollesla", url: enlace("tesla", "/") }]);
  if (CARGA.test(t) && (es3 || esY || !v.length))
    return resp("Carga de Tesla", ["✅ Los Model 3 y Model Y que se venden en Europa cargan en alterna con conector Tipo 2: el mismo cable sirve para todas sus versiones."], [{ texto: "Coste de cargar un Tesla", url: enlace("tesla", "/calculadora-coste-carga-tesla") }]);
  if (v.length > 1)
    return resp(
      "Son versiones distintas",
      [`⚠️ ${v.map((x) => VERSIONES[x].nombre).join(" y ")}: no des por hecho que un accesorio valga para las dos. Tiene que nombrarlas la ficha.`],
      [...v.slice(0, 2).map((x) => ({ texto: VERSIONES[x].nombre, url: enlace("tesla", VERSIONES[x].ruta) })), saber],
    );
  if (v.length === 1) {
    const d = VERSIONES[v[0]];
    return resp(d.nombre, d.compra.split("\n"), [{ texto: "Accesorios para este coche", url: enlace("tesla", d.ruta) }, saber]);
  }
  /** @type {Boton[]} */
  const opciones = [];
  if (es3 || !esY) opciones.push({ texto: "Model 3 hasta 2023", pregunta: "tesla model 3 legacy" }, { texto: "Model 3 Highland", pregunta: "tesla highland" }, { texto: "Model 3 Standard", pregunta: "tesla model 3 standard" });
  if (esY || !es3) opciones.push({ texto: "Model Y hasta 2024", pregunta: "tesla model y legacy" }, { texto: "Model Y Juniper", pregunta: "tesla juniper" }, { texto: "Model Y Standard", pregunta: "tesla model y standard" });
  return resp("¿Qué versión de Tesla tienes?", ["Entre versiones cambian la pantalla, la consola y el suelo, así que el año importa. Si no lo sabes, míralo en la web con dos o tres preguntas."], [...opciones, saber]);
}

// ---------- Entrada ----------

/** @returns {Respuesta} */
export function ayuda() {
  return resp(
    "¿Me vale?",
    ["Pregúntame si un accesorio, una batería o un cargador sirve para lo que tienes. Por ejemplo:", "• molde para freidora de 5 litros", "• batería Makita de 18 V en una de 40 V", "• Kia EV3 con wallbox de 7,4 kW", "• alfombrillas Model Y Juniper"],
    [
      { texto: "🍟 Freidora de aire", pregunta: "freidora" },
      { texto: "🔋 Batería de herramienta", pregunta: "bateria" },
      { texto: "🔌 Coche eléctrico", pregunta: "coche electrico" },
      { texto: "🚗 Tesla", pregunta: "tesla" },
    ],
    false,
  );
}

/** @param {string} pregunta @returns {Respuesta} */
export function responder(pregunta) {
  const t = limpiar(pregunta);
  if (!t) return ayuda();
  if (TESLA.test(t)) return tesla(t);
  if (/freidora|air ?fryer/.test(t)) return freidora(t);
  const modelo = COCHE.find(([regla]) => regla.test(t))?.[1] ?? "";
  const sistemas = sistemasDe(t);
  if (sistemas.length && !modelo) return bateria(t, sistemas);
  if (modelo || CARGA.test(t)) return coche(t, modelo);
  if (FREIDORA.test(t)) return freidora(t);
  if (/bateria/.test(t) || HERRAMIENTA.test(t)) return bateria(t, []);
  const nada = ayuda();
  return { ...nada, titulo: "No he entendido la pregunta", lineas: ["Dime la marca y el modelo, o elige un tema:"] };
}
