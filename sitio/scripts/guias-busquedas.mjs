// Guías a medida de lo que se busca en Google (21/12/2026). Lee src/datos/busquedas-google.json (scripts/busquedas-google.mjs)
// y escribe src/datos/guias-busquedas.json con una guía por búsqueda (la mejor de cada tipo de herramienta y de intención).
// Los títulos se corrigen a mano (TITULOS); los productos salen del catálogo en cada build (nada de notas ni pruebas inventadas).
// Uso: node scripts/guias-busquedas.mjs [máximo=60] [primeraFecha=AAAA-MM-DD] [porDía=1]
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const D = new URL("../src/datos/", import.meta.url);
const busquedas = JSON.parse(readFileSync(new URL("busquedas-google.json", D), "utf8")).busquedas;
const maximo = Number(process.argv[2] ?? 60);
const desde = new Date((process.argv[3] ?? "2026-12-23") + "T00:00:00Z");
const porDia = Number(process.argv[4] ?? 1);
const modelos = JSON.parse(readFileSync(new URL("modelos.json", D), "utf8")).filter((m) => (m.n ?? 0) >= 12);

const TIPOS = [
  ["taladros", /taladro|rotomartillo/, "taladros", ["Percutor o no: para ladrillo y hormigón necesitas función percutor; para madera y metal basta un taladro atornillador.", "Mira los amperios hora de la batería (2 Ah para uso suelto, 4 Ah o más para trabajos largos) y si incluye dos baterías y cargador.", "El par (Nm) indica la fuerza de atornillado: a más par, más versatilidad."]],
  ["atornilladores", /atornillador|llave de impacto|destornillador/, "atornilladores", ["Un atornillador de impacto da más par y es mejor para tornillos largos y tuercas; el atornillador normal es más ligero y preciso.", "Comprueba si la batería está incluida o es «solo cuerpo».", "El embrague regulable evita pasarte de apriete y dañar el material."]],
  ["amoladoras", /amoladora|radial/, "amoladoras", ["Para uso en casa, el disco de 115 o 125 mm es lo más versátil.", "Elige siempre el disco adecuado al material (metal, piedra, desbaste).", "Una protección bien ajustada y el interruptor de seguridad importan más que la potencia."]],
  ["sierras", /sierra|caladora|ingletadora/, "sierras", ["La sierra circular corta recto; la de calar permite curvas y la de sable sirve para demolición.", "La calidad de la hoja influye tanto como la máquina.", "Mira la profundidad de corte y si admite aspiración."]],
  ["lijadoras", /lijadora|pulidora/, "lijadoras", ["La orbital deja buen acabado en madera; la de banda desbasta más rápido.", "Que admita aspiración mantiene limpio el taller.", "Compra papeles de lija adecuados al grano que necesitas."]],
  ["multiherramientas", /multiherramienta|oscilante/, "multiherramientas", ["Sirve para cortes de precisión, lijado y raspado en sitios estrechos.", "Comprueba que admita accesorios de varias marcas.", "La velocidad variable ayuda según el material."]],
  ["baterias", /bater[ií]a/, "baterías", ["Las baterías y cargadores no son intercambiables entre plataformas: comprueba el sistema (Makita LXT, Bosch 18V, DeWalt XR…).", "Los Ah miden autonomía: 2 Ah para uso ligero, 4-5 Ah para sierras y amoladoras.", "Desconfía de baterías sin marca a precio muy bajo."]],
  ["cargadores", /cargador/, "cargadores", ["El cargador debe ser de tu plataforma y tensión.", "Un cargador rápido ahorra tiempo si tienes varias baterías.", "Comprueba que admita la capacidad (Ah) de tus baterías."]],
  ["combos", /\b(kit|pack|combo)\b|set de herramientas|herramientas electricas|herramientas bricolaje/, "kits y packs", ["Mira qué máquinas lleva, cuántas baterías y si incluye cargador y maletín.", "Un kit ahorra frente a comprar por separado, pero solo si vas a usar todas las máquinas.", "Elige bien la plataforma de batería: las siguientes máquinas tendrán que ser de la misma."]],
  ["cajas", /caja de herramientas|malet[ií]n/, "cajas de herramientas", ["Elige el tamaño según lo que guardas, y que cierre bien.", "Los compartimentos extraíbles ordenan los tornillos y puntas.", "Con ruedas si vas a moverla con carga."]],
  ["accesorios", /broca|juego de/, "brocas y accesorios", ["Usa brocas del material correcto: metal, pared o madera.", "Un juego con maletín mantiene todo localizado.", "Las de titanio llevan un recubrimiento que reduce el roce en metal."]],
  ["niveles", /nivel|l[aá]ser/, "niveles láser", ["El láser verde se ve mejor con luz que el rojo.", "Los modelos autonivelantes ahorran tiempo.", "Comprueba el alcance y si trae trípode o soporte."]],
  ["compresores", /compresor/, "compresores", ["Mira la presión máxima y el caudal, no solo el depósito.", "Para hinchar ruedas basta uno portátil.", "Los de taller necesitan más potencia y más depósito."]],
  ["linternas", /foco|linterna/, "focos de trabajo", ["Los lúmenes importan, pero también la autonomía de la batería.", "Un soporte regulable deja las manos libres.", "Con batería de la misma plataforma que tus herramientas, mejor."]],
  ["aspiradores", /aspirador/, "aspiradores de taller", ["Mira la potencia de succión y la capacidad del depósito.", "Los que aspiran agua y polvo valen para taller y coche.", "Un filtro de calidad protege el motor."]],
];
const EXCLUIR = /ni[ñn]os|infantil|gasolina|chinas?|lidl|aldi|carrefour|mercadona|segunda mano|wallapop|leroy|amazon|pdf|manual|youtube|video|juguete|dibujo/i;
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const intencion = (q) =>
  /\bvs\b| o /.test(q) && /(taladro|atornillador|llave|bosch|makita|dewalt|einhell|ryobi|parkside|milwaukee|metabo|hikoki|worx)/.test(q) ? "vs"
  : /como elegir|que .* comprar|cual elegir/.test(q) ? "elegir"
  : /mejor|calidad precio|mejores marcas/.test(q) ? "mejores"
  : /barato|oferta|precio/.test(q) ? "baratos"
  : /principiantes|para casa|para el hogar|regalo/.test(q) ? "inicio"
  : null;
const ACENTOS = [[/\belectric(o|a|os|as)\b/g, "eléctric$1"], [/\bbateria\b/g, "batería"], [/\bbaterias\b/g, "baterías"], [/\binalambric(o|a|os|as)\b/g, "inalámbric$1"],
  [/^como /, "cómo "], [/^que /, "qué "], [/\bpara que\b/g, "para qué"], [/\blaser\b/g, "láser"], [/\bmas\b/g, "más"], [/\bcual\b/g, "cuál"], [/\bpercutor\b/g, "percutor"]];
const bien = (s) => ACENTOS.reduce((t, [re, r]) => t.replace(re, r), s);
const cap = (s) => { const t = bien(s); return t[0].toUpperCase() + t.slice(1); };
const slugDe = (q) => norm(q).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const elegidas = new Map();
for (const { q, peso } of busquedas) {
  if (EXCLUIR.test(q) || q.split(" ").length < 3) continue;
  const nq = norm(q);
  const tipo = TIPOS.find(([, re]) => re.test(nq));
  const inte = intencion(nq);
  if (!tipo || !inte) continue;
  const marca = modelos.find((m) => nq.includes(norm(m.marca === m.nombre ? m.nombre : m.nombre.split(" ")[0])));
  const clave = `${tipo[0]}|${inte}|${marca?.id ?? ""}`;
  if (!elegidas.has(clave)) elegidas.set(clave, { q, nq, peso, tipo, inte, marca });
}
// Revisión a mano (22/12/2026): solo se quedan las búsquedas con algo propio que decir y productos detrás. Las de «cómo elegir»
// y «qué comprar» están escritas en src/lib/guias-elegir.ts; las de «oferta/barato» sin marca ya las responden /categoria y /mejores.
const TITULOS = {
  "mejores-herramientas-electricas-calidad-precio": "Herramientas eléctricas con buena relación calidad-precio",
  "kit-regalo-herramientas": "Kit de herramientas para regalar",
  "oferta-amoladora-bosch": "Amoladoras Bosch en oferta",
  "oferta-amoladora-makita": "Amoladoras Makita en oferta",
  "oferta-amoladora-einhell": "Amoladoras Einhell en oferta",
  "oferta-amoladora-dewalt": "Amoladoras DeWalt en oferta",
  "mejor-atornillador-de-impacto-dewalt": "Atornilladores de impacto DeWalt: cuál elegir",
  "mejor-atornillador-de-impacto-makita": "Atornilladores de impacto Makita: cuál elegir",
  "mejor-atornillador-de-impacto-milwaukee": "Atornilladores de impacto Milwaukee: cuál elegir",
  "ofertas-herramientas-electricas-makita": "Herramientas eléctricas Makita en oferta",
};
const lista = [...elegidas.values()].sort((a, b) => b.peso - a.peso).slice(0, maximo).filter((x) => TITULOS[slugDe(x.q)]);

const INTRO = {
  mejores: (t, q) => [`Si buscas «${bien(q)}», aquí tienes lo que hay hoy en Amazon.es ordenado por descuento real sobre el precio anterior, con su precio actual.`, "No inventamos notas ni pruebas: te damos criterios para elegir y los productos disponibles hoy."],
  elegir: (t, q) => [`«${bien(q)}»: una guía rápida para acertar con la compra y los productos disponibles hoy en Amazon.es.`, "Los precios cambian a lo largo del día: confirma siempre el precio final en la ficha."],
  baratos: (t, q) => [`Lo más barato y rebajado en ${t} que hay hoy en Amazon.es, con el descuento real sobre el precio anterior.`, "Barato no siempre es mejor: mira los criterios antes de elegir."],
  vs: (t, q) => [`«${bien(q)}»: las diferencias que importan al comprar y las opciones de hoy en Amazon.es.`, "Cada herramienta sirve para un uso distinto; elige según lo que vayas a hacer."],
  inicio: (t, q) => [`¿Empiezas con ${t}? «${bien(q)}»: qué mirar y qué hay hoy en Amazon.es.`, "Con pocas herramientas bien elegidas cubres la mayoría de las tareas de casa."],
};
const AFILIADO = { pregunta: "¿Los enlaces son de afiliado?", respuesta: "Sí. Si compras desde uno de nuestros enlaces, Amazon nos paga una pequeña comisión y a ti no te cuesta nada más. Los productos se eligen por el catálogo y el precio de hoy, no por la comisión." };
const guias = [];
const slugs = lista.map((x) => slugDe(x.q));
lista.forEach((x, i) => {
  const [cat, , nombre, tips] = x.tipo;
  const v = x.marca ? { version: x.marca.id } : {};
  const titulo = TITULOS[slugs[i]];
  const pub = new Date(desde.getTime() + Math.floor(i / porDia) * 86400000).toISOString().slice(0, 10);
  const bloques = [{ titulo: `Lo más rebajado en ${nombre}`, categoria: cat, orden: "descuento", ...v }, { titulo: `${cap(nombre)} por menos de 100 €`, categoria: cat, maxEuros: 100, orden: "descuento", ...v }];
  if (x.inte === "baratos") bloques.splice(1, 1, { titulo: `${cap(nombre)} por menos de 50 €`, categoria: cat, maxEuros: 50, orden: "descuento", ...v });
  guias.push({
    slug: slugs[i], publicar: pub, busqueda: x.q, titulo, h1: titulo,
    descripcion: `${titulo}: criterios para elegir y los ${nombre} que hay hoy en Amazon.es con su precio actual y descuento real.`,
    resumen: `${titulo}: qué mirar al comprar y las ofertas de hoy.`,
    intro: INTRO[x.inte](nombre, x.q), tituloLista: "Qué mirar al comprar", comoElegir: tips, bloques,
    preguntas: [AFILIADO], lecturas: [`/guias/${slugs[(i + 1) % slugs.length]}`, `/guias/${slugs[(i + 2) % slugs.length]}`],
  });
});
writeFileSync(new URL("guias-busquedas.json", D), JSON.stringify(guias, null, 1) + "\n");
console.log(`${guias.length} guías`);
for (const g of guias.slice(0, 25)) console.log(g.publicar, g.titulo);
