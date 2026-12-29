import type { IdCategoria, IdModelo, PreguntaFrecuente } from "@/core";
import { MODELOS } from "@/core/modelos";
import { yaPublicado } from "./calendario";
import type { Ranking } from "./ranking-motor";

/**
 * Artículos «Los mejores…» de Chollobrico (20/12/2026). El texto editorial son consejos generales verdaderos; los
 * productos, sus datos y el orden salen del catálogo en cada build (ver ranking-motor.ts). Si un artículo se queda con
 * menos de 3 productos, no se publica. Hay uno por tipo de herramienta y uno por plataforma de batería y tipo.
 */

const AFILIADO: PreguntaFrecuente = {
  pregunta: "¿Cobráis por recomendar estos productos?",
  respuesta:
    "Los enlaces son de afiliado: si compras, Amazon nos paga una pequeña comisión y a ti te cuesta lo mismo. El orden de la lista no depende de la comisión: sale de lo que anuncia cada ficha y del precio de hoy.",
};

const PROBADO: PreguntaFrecuente = {
  pregunta: "¿Habéis probado estas herramientas?",
  respuesta:
    "No. Comparamos lo que anuncia cada vendedor en Amazon.es y el precio revisado a diario. Por eso decimos «según la ficha» y no inventamos notas ni pruebas.",
};

interface Tipo {
  id: IdCategoria;
  /** «las mejores amoladoras» */
  plural: string;
  singular: string;
  grupo: Ranking["grupo"];
  /** Qué mirar al comprar (consejos generales verdaderos). */
  mirar: string[];
  errores: string[];
  datos: Ranking["datos"];
  pros: Ranking["pros"];
  intro: string;
}


const TENSION = { etiqueta: "Tensión", re: "\\b(12|14[,.]4|18|20|36) ?v\\b", formato: (c: string) => `${c} V` };
const BATERIA = { etiqueta: "Batería", re: "(\\d(?:[,.]\\d)?) ?ah", formato: (c: string) => `${c.replace(".", ",")} Ah` };
const SOLO_CUERPO = { etiqueta: "Solo cuerpo", re: "solo cuerpo|sin bater[ií]a|tool only|bare" };
const BRUSHLESS = { etiqueta: "Sin escobillas", re: "brushless|sin escobillas|sin carb[oó]n" };

const TIPOS: Tipo[] = [
  {
    id: "taladros", plural: "taladros y martillos percutores", singular: "taladro", grupo: "Máquinas",
    mirar: ["La tensión (18 V es lo habitual) y que sea compatible con las baterías que ya tienes.", "Si perforas ladrillo u hormigón, necesitas percusión; para madera y metal basta un taladro atornillador.", "El par máximo y el portabrocas: de 13 mm admite brocas más gruesas."],
    errores: ["Comprar el kit con baterías cuando ya tienes la plataforma: ahí conviene la versión «solo cuerpo».", "Mirar solo la potencia y no la capacidad de la batería."],
    datos: [TENSION, BATERIA, BRUSHLESS, SOLO_CUERPO],
    pros: [{ re: "brushless|sin escobillas", texto: "Motor sin escobillas, que suele durar más." }, { re: "percusi[oó]n|percutor", texto: "Con percusión para ladrillo y hormigón." }],
    intro: "Un buen taladro de batería cubre el 90 % del bricolaje de casa: colgar estantes, montar muebles y perforar madera, metal y, con percusión, ladrillo.",
  },
  {
    id: "atornilladores", plural: "atornilladores y llaves de impacto", singular: "atornillador", grupo: "Máquinas",
    mirar: ["El par máximo en Nm: las llaves de impacto de 200 Nm o más sirven para tornillos grandes y ruedas.", "El peso: para trabajar por encima de la cabeza se nota mucho.", "El portapuntas hexagonal de ¼″ para cambiar de punta rápido."],
    errores: ["Usar un atornillador pequeño para tornillos largos de madera: se calienta y se agota la batería.", "Olvidar las puntas: muchos kits no las incluyen."],
    datos: [TENSION, BATERIA, BRUSHLESS, SOLO_CUERPO],
    pros: [{ re: "(\\d{2,3}) ?nm", texto: "Par de $1 Nm según la ficha." }, { re: "brushless|sin escobillas", texto: "Motor sin escobillas." }],
    intro: "Los atornilladores de batería y las llaves de impacto son lo más usado de cualquier caja de herramientas: montar muebles, tablones de terraza y tornillería en general.",
  },
  {
    id: "amoladoras", plural: "amoladoras", singular: "amoladora", grupo: "Máquinas",
    mirar: ["El diámetro de disco: 115 mm es más manejable y 125 mm la más versátil.", "Si es de batería, los amperios hora; si es de cable, la potencia en W.", "Que lleve protector regulable y empuñadura lateral: es una máquina que exige respeto."],
    errores: ["Usar discos de corte para desbastar o al revés.", "Trabajar sin gafas ni guantes."],
    datos: [{ etiqueta: "Disco", re: "(115|125|150|180|230) ?mm", formato: (c: string) => `${c} mm` }, { etiqueta: "Potencia", re: "(\\d{3,4}) ?w\\b", formato: (c: string) => `${c} W` }, TENSION, SOLO_CUERPO],
    pros: [{ re: "brushless|sin escobillas", texto: "Motor sin escobillas." }, { re: "arranque suave|soft ?start", texto: "Arranque suave." }],
    intro: "Una amoladora de 115 o 125 mm corta metal, azulejo y tubo, y desbasta y pule con el disco adecuado. Es de las máquinas que más rápido se amortizan.",
  },
  {
    id: "sierras", plural: "sierras", singular: "sierra", grupo: "Máquinas",
    mirar: ["Para tableros y tablones, una circular; para formas, una de calar; para derribo y poda, una sable.", "El diámetro de la hoja y la profundidad de corte.", "La compatibilidad de la hoja: una mala hoja arruina una buena sierra."],
    errores: ["Usar la hoja equivocada para el material.", "Cortar sin sujetar bien la pieza."],
    datos: [TENSION, { etiqueta: "Hoja", re: "(\\d{2,3}) ?mm", formato: (c: string) => `${c} mm` }, BRUSHLESS, SOLO_CUERPO],
    pros: [{ re: "brushless|sin escobillas", texto: "Motor sin escobillas." }, { re: "l[aá]ser|gu[ií]a", texto: "Guía de corte incluida." }],
    intro: "Con una buena sierra de batería cortas tablero, tablón y tubo sin cables ni enchufes: es la herramienta que más cambia lo que puedes hacer en casa.",
  },
  {
    id: "lijadoras", plural: "lijadoras", singular: "lijadora", grupo: "Máquinas",
    mirar: ["El tipo: orbital para acabado fino, de banda para desbaste rápido, delta para rincones.", "Que tenga conexión a aspirador o bolsa: el polvo de lijar es lo peor del trabajo.", "El tamaño y la sujeción del papel: velcro para cambiar de grano en segundos."],
    errores: ["Empezar con grano fino sobre pintura gruesa: se atasca.", "Lijar sin mascarilla."],
    datos: [TENSION, { etiqueta: "Papel", re: "(\\d{2,3}) ?mm", formato: (c: string) => `${c} mm` }, { etiqueta: "Aspiración", re: "aspira|bolsa de polvo|recogida de polvo" }, SOLO_CUERPO],
    pros: [{ re: "aspira|bolsa de polvo|recogida de polvo", texto: "Con recogida de polvo." }],
    intro: "La lijadora deja la madera lista para pintar o barnizar en minutos. Para casa, una orbital de 125 mm suele ser la compra más acertada.",
  },
  {
    id: "multiherramientas", plural: "multiherramientas", singular: "multiherramienta", grupo: "Máquinas",
    mirar: ["Que admita accesorios estándar para poder cambiar de marca de hojas.", "La velocidad variable: cada material pide la suya.", "El cambio de accesorio sin llave."],
    errores: ["Pensar que sustituye a una sierra: es para cortes a ras y sitios estrechos."],
    datos: [TENSION, BRUSHLESS, SOLO_CUERPO],
    pros: [{ re: "sin llave|cambio r[aá]pido", texto: "Cambio de accesorio sin llave." }],
    intro: "Una multiherramienta oscilante corta a ras de suelo, lija en rincones y raspa juntas: resuelve lo que ninguna otra máquina alcanza.",
  },
  {
    id: "baterias", plural: "baterías de herramientas", singular: "batería", grupo: "Baterías y carga",
    mirar: ["La compatibilidad exacta con tu plataforma: una batería Makita no vale para Bosch.", "Los amperios hora: 2 Ah para trabajos ligeros y 5 Ah o más para sierras y amoladoras.", "Que sea de la marca o de un fabricante conocido: las baterías baratas sin marca fallan más."],
    errores: ["Comprar una batería compatible barata sin comprobar el sistema de protección.", "Guardarlas del todo descargadas."],
    datos: [TENSION, BATERIA],
    pros: [{ re: "(\\d(?:[,.]\\d)?) ?ah", texto: "Capacidad de $1 Ah según la ficha." }],
    intro: "La batería es la parte más cara de tu plataforma. Comprarla en oferta, y solo la máquina «solo cuerpo», es la forma más barata de ampliar tu juego.",
  },
  {
    id: "cargadores", plural: "cargadores de batería para herramientas", singular: "cargador", grupo: "Baterías y carga",
    mirar: ["La compatibilidad con tu plataforma y tensión.", "Los amperios de carga: un cargador rápido ahorra mucho tiempo.", "Si carga dos baterías a la vez."],
    errores: ["Comprar un cargador universal sin comprobar tu sistema de batería."],
    datos: [TENSION, { etiqueta: "Doble", re: "doble|dual|2 bater[ií]as" }],
    pros: [{ re: "r[aá]pid", texto: "Carga rápida." }],
    intro: "Un segundo cargador, sobre todo uno rápido o doble, evita parar a esperar con la batería vacía en medio de un trabajo.",
  },
  {
    id: "combos", plural: "kits y packs de herramientas", singular: "kit", grupo: "Máquinas",
    mirar: ["Qué máquinas lleva, cuántas baterías y si incluye cargador y maletín.", "Que las máquinas sean las que vas a usar: un kit de 6 piezas con 3 que no necesitas no es un chollo.", "La plataforma: te casará con una marca durante años."],
    errores: ["Pagar un kit enorme cuando solo necesitas taladro y atornillador."],
    datos: [TENSION, BATERIA, { etiqueta: "Maletín", re: "malet[ií]n|caja|bolsa" }],
    pros: [{ re: "malet[ií]n|caja", texto: "Incluye maletín o caja." }],
    intro: "Un kit con varias máquinas, dos baterías y cargador suele salir mucho más barato que comprar cada pieza por separado, sobre todo en ofertas.",
  },
  {
    id: "aspiradores", plural: "aspiradores de taller", singular: "aspirador", grupo: "Taller y accesorios",
    mirar: ["Que aspire agua y polvo si lo vas a usar en obra o garaje.", "La capacidad del depósito y la potencia de succión.", "Que se pueda conectar a la herramienta para aspirar el polvo al lijar o cortar."],
    errores: ["Aspirar polvo muy fino sin filtro adecuado."],
    datos: [{ etiqueta: "Depósito", re: "(\\d{1,3}) ?(l|litros)\\b", formato: (c: string) => `${c} L` }, { etiqueta: "Potencia", re: "(\\d{3,4}) ?w\\b", formato: (c: string) => `${c} W` }],
    pros: [{ re: "agua y polvo|seco y h[uú]medo|wet", texto: "Aspira agua y polvo." }],
    intro: "Un aspirador de taller limpia en segundos lo que una escoba tarda minutos, y con la manguera conectada a la máquina evita el polvo en el aire.",
  },
  {
    id: "linternas", plural: "focos y linternas de trabajo", singular: "foco", grupo: "Taller y accesorios",
    mirar: ["Los lúmenes: 1000 o más para trabajar en un garaje oscuro.", "La autonomía y si usa tus mismas baterías.", "La resistencia al agua y al golpe."],
    errores: ["Fiarse de lúmenes inflados de marcas desconocidas."],
    datos: [{ etiqueta: "Lúmenes", re: "(\\d{3,5}) ?(lm|l[uú]menes)", formato: (c: string) => `${c} lm` }, TENSION],
    pros: [{ re: "recargable|bater[ií]a", texto: "Recargable." }],
    intro: "Un foco led recargable ilumina bien el trabajo en garajes, sótanos y patios, sin enchufes ni cables por medio.",
  },
  {
    id: "cajas", plural: "cajas y organizadores de herramientas", singular: "caja", grupo: "Taller y accesorios",
    mirar: ["El material: plástico resistente y cierres metálicos duran más.", "Que sea apilable: cuando crece la colección, se agradece.", "Las divisiones para tornillos y brocas pequeñas."],
    errores: ["Comprar una caja pequeña para una colección que crece."],
    datos: [{ etiqueta: "Apilable", re: "apilable|modular|stack" }, { etiqueta: "Ruedas", re: "ruedas" }],
    pros: [{ re: "apilable|modular|stack", texto: "Apilable o modular." }],
    intro: "Una caja bien organizada ahorra tiempo buscando y protege las herramientas del golpe y la humedad.",
  },
  {
    id: "accesorios", plural: "brocas, discos y accesorios", singular: "juego de accesorios", grupo: "Taller y accesorios",
    mirar: ["El material al que está destinado cada pieza: madera, metal, hormigón.", "La calidad del acero: HSS para metal, widia para hormigón.", "Que el estuche venga ordenado."],
    errores: ["Usar brocas de madera en metal: se queman."],
    datos: [{ etiqueta: "Piezas", re: "(\\d{2,3}) ?(piezas|pcs|unidades)", formato: (c: string) => `${c} piezas` }],
    pros: [{ re: "(\\d{2,3}) ?(piezas|pcs)", texto: "Juego de $1 piezas." }],
    intro: "Un buen juego de brocas, discos y puntas rinde más que una máquina cara con accesorios malos.",
  },
  {
    id: "niveles", plural: "niveles láser y medidores", singular: "nivel láser", grupo: "Taller y accesorios",
    mirar: ["Autonivelante: se pone recto solo.", "El color del láser: el verde se ve mejor con luz.", "El alcance y si trae trípode."],
    errores: ["Usar el láser rojo a pleno sol: casi no se ve."],
    datos: [{ etiqueta: "Láser", re: "(verde|rojo)" }, { etiqueta: "Autonivelante", re: "autonivel" }],
    pros: [{ re: "verde", texto: "Láser verde, más visible." }],
    intro: "Un nivel láser pone líneas rectas en la pared en segundos, lo que cambia colgar baldas, azulejar o poner rodapié.",
  },
  {
    id: "compresores", plural: "compresores y pistolas de aire", singular: "compresor", grupo: "Taller y accesorios",
    mirar: ["La presión máxima y los litros del depósito.", "El ruido: los hay silenciosos para garaje de casa.", "Los accesorios incluidos."],
    errores: ["Comprar un compresor pequeño para herramientas que consumen mucho aire."],
    datos: [{ etiqueta: "Presión", re: "(\\d{1,2}) ?bar", formato: (c: string) => `${c} bar` }, { etiqueta: "Depósito", re: "(\\d{1,3}) ?(l|litros)\\b", formato: (c: string) => `${c} L` }],
    pros: [{ re: "silencioso|bajo ruido", texto: "Funcionamiento silencioso." }],
    intro: "Un compresor portátil sirve para inflar, pintar y clavar: es la máquina todoterreno del garaje.",
  },
];

/** «amoladoras» y «sierras» son femeninas: «Las mejores…», «una amoladora», «todas». */
const FEMENINOS = new Set<IdCategoria>(["amoladoras", "sierras", "lijadoras", "multiherramientas", "baterias", "cajas"]);
const esFem = (t: Tipo) => FEMENINOS.has(t.id);
/** «brocas, discos y accesorios» concuerda con la primera palabra. */
const pluralFem = (t: Tipo) => esFem(t) || t.id === "accesorios";
const losMejores = (t: Tipo) => (pluralFem(t) ? "Las mejores" : "Los mejores");

function general(t: Tipo): Ranking {
  return {
    slug: `mejores-${t.plural.split(" ")[0]!.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z]/g, "").toLowerCase()}`,
    titulo: `${losMejores(t)} ${t.plural}`,
    h1: `${losMejores(t)} ${t.plural}`,
    descripcion: `Comparamos ${t.plural} de Amazon.es con el precio de hoy, lo que anuncia cada ficha y cuál elegir según tu caso.`,
    resumen: `${pluralFem(t) ? "Las" : "Los"} ${t.plural} con mejor precio hoy.`,
    grupo: t.grupo,
    filtro: { categoria: t.id },
    respuesta: `Antes de comprar ${esFem(t) ? "una" : "un"} ${t.singular}, mira la plataforma de batería y qué incluye: suele ser mejor comprar «solo cuerpo» si ya tienes baterías.`,
    intro: [t.intro],
    datos: t.datos,
    pros: t.pros,
    queMirar: t.mirar,
    errores: t.errores,
    preguntas: [AFILIADO, PROBADO],
  };
}

function porPlataforma(t: Tipo, m: { id: IdModelo; nombre: string }): Ranking {
  return {
    slug: `mejores-${t.id}-${m.id}`,
    publicar: "2026-12-30",
    titulo: `${losMejores(t)} ${t.plural} ${m.nombre}`,
    h1: `${losMejores(t)} ${t.plural} ${m.nombre}`,
    descripcion: `${t.plural[0]!.toUpperCase()}${t.plural.slice(1)} ${m.nombre} en Amazon.es con el precio de hoy y qué mirar antes de comprar.`,
    resumen: `${t.plural[0]!.toUpperCase()}${t.plural.slice(1)} de ${m.nombre}.`,
    grupo: "Por plataforma",
    filtro: { categoria: t.id, modelo: m.id, soloModelo: true },
    respuesta: `Si ya tienes baterías ${m.nombre}, busca la versión «solo cuerpo»: la misma máquina sale bastante más barata sin batería ni cargador.`,
    intro: [t.intro, `Aquí solo entran ${t.plural} de la plataforma ${m.nombre}, así que ${esFem(t) ? "todas" : "todos"} funcionan con tus baterías.`],
    datos: t.datos,
    pros: t.pros,
    queMirar: t.mirar,
    errores: t.errores,
    preguntas: [AFILIADO, PROBADO],
  };
}

const TODOS: Ranking[] = [...TIPOS.map(general), ...MODELOS.flatMap((m) => TIPOS.map((t) => porPlataforma(t, m)))];

/** Todos, también los programados (para el calendario y las pruebas). */
export const TODOS_LOS_RANKINGS: Ranking[] = TODOS;

/** Publicados hoy: sin fecha o con la fecha ya llegada (ver calendario.ts). */
export const RANKINGS: Ranking[] = TODOS.filter(yaPublicado);

export const RANKING_POR_SLUG = new Map(RANKINGS.map((r) => [r.slug, r]));
