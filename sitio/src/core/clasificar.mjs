/**
 * Tipo de producto a partir del título. Lo usan el importador (scripts/importar.mjs) y la web (categorias.ts).
 *
 * Gana el primer producto que se nombra en el título: en «Taladro percutor a batería 18 V» es el taladro, aunque el
 * título hable de batería. Lo que va detrás de «con», «sin», «para», «a»… es un complemento y solo cuenta si no hay
 * nada mejor («Batería de repuesto para taladro Makita» es una batería).
 */

const MAQUINAS = ["taladros", "atornilladores", "amoladoras", "sierras", "lijadoras", "multiherramientas"];

/** Piezas sueltas que nombran la máquina para la que sirven: se miran antes que las máquinas. */
const RECAMBIO =
  /(hojas?|discos?|cuchillas?|brocas?|puntas?|fresas?|papel(es)?|lijas?|accesorios|portabrocas|mandril|adaptador|soporte|base|llave de brida|escobillas|filtros?|bolsas?|boquillas?|lanza|kit de aspiracion|kit de herramientas para karcher)\b.{0,45}\b(para|de|compatible)\b/;

/** @type {[string, RegExp][]} */
const TIPOS = [
  ["accesorios", /\b(broca|fresa|portabrocas|mandril|mandrino|abrazadera|sargento|corona perforadora|escariador|avellanador)(s|es)?\b|\bdiscos? (de|diamante|abrasivo|lija)|\bhojas? (de|para) (sierra|calar|sable|multi)|\b(set|juego)s? de (\d+ )?(puntas|brocas|accesorios|discos|hojas|coronas|fresas)|\bpuntas (de|para) atornilla|\bpuntas para atornillador|\bpapel(es)? de lija|\bhojas de lija|\bcuchillas? |\baccesorios (variados|para|de)|\bcepillo (metalico|abrasivo|de laton)|\bplato (abrasivo|de lijado)|\bcabezal de lijado|\btambor de lijado|\bllave de brida|\bjuego de instalacion/],
  ["cargadores", /\bcargador(es)?\b|\bcharger\b/],
  ["baterias", /\bbaterias?\b|\bbattery\b|\bakku\b/],
  ["multiherramientas", /multi-?herramientas?|herramientas? (multifuncion|oscilantes?|rotativas?)|multi.?tool|\brotary tool|\boscilante|\bmulti-?cutter/],
  ["amoladoras", /\b(mini ?)?amoladora|\bradial\b|\besmeril|\bamol\.|\bangle grinder|\bcordless grinder|\brectificadora/],
  ["lijadoras", /lijadora|\blija orbital|\bpulidora|\bsander\b/],
  ["sierras", /\b(electro|moto)?sierra\b|\bserrucho|\bcaladora|\bingletadora|\btronzadora|\bcortadora de (metal|azulejo|ceramica)|\b(circular|jig|reciprocating|mitre) saw/],
  ["atornilladores", /atornillador(?! manual)|destornillador (electrico|de impacto|a bateria|inalambrico)|llave de (impacto|carraca (a|de) bateria)|\bimpact (driver|wrench)|\bimpulse driver|\bimpacto (conductor|hexagonal)|\bde impacto hexagonal|\bllave de pulsos/],
  ["taladros", /\btaladr|\bmartillo (perforador|percutor|demoledor|combinado|rotativo|cincelador|,? ?taladro)|\bperforador\b|\brotomartillo|\bhammer\b|\bpercussion drill|\bdrill\b|\bmartillo (compacto|electroneumatico|sds)/],
  ["aspiradores", /\baspirador(a|es|as)?\b|\bextractor de polvo/],
  ["linternas", /\blinterna|\bfocos?\b|\blampara\b|\bflood ?light|\bluz de (area|trabajo)|\bluces de trabajo|\bproyector led|\bluz (led|de trabajo)|\bpanel de luz/],
  ["compresores", /\bcompresor|\binflador|\bpistola (de )?(aire|pintura|pintar|pulverizar)|\bpulverizador de pintura|\baerografo|\bclavadora|\bgrapadora/],
  ["niveles", /\bnivel(es)?\b|\btelemetro|\bmedidor|\bmetro (laser|plegable)|\bcinta metrica|\bflexometro|\bdetector (de )?(metal|pared|multi)|\blaser de lineas/],
  ["cajas", /\bcajas? (de |para )?herramientas|\barcon\b|\bcaja (organizadora|apilable|porta)|\bmaletin\b|\bmaleta\b|\borganizador|\bcajonera|\bcarro de herramientas|\bmochila (de|porta) ?herramientas|\bbolsa (de|para|porta) ?herramientas|\btough ?system|\bpackout/],
  ["jardin", /\bhidrolimpiadora|\blimpiadora? de (alta presion|superficies|vapor)|\bdeshierbador|\bsoplador|\bcortasetos|\barreglasetos|\bcortacesped|\bpodadora\b|\btijeras? de poda|\bdesbrozadora|\bcortabordes|\bmotosierra|\bsierra podadora|\bpertiga|\brodillos universal|\bfregona|\bcepillo de lavado/],
  ["otros", /\bradio\b|\bsoldador\b|\bremachadora|\bdispositivo de aspiracion|\bpompe\b|\bcepillo telescopico/],
  ["manuales", /\balicates?\b|\btenazas?\b|\b(juego|set) de (vasos|llaves|destornilladores|formones|rasquetas)|\b(jgo\.?|juego)? ?llaves? (combinadas?|inglesa|ajustables?|stillson|allen|hexagonales|de vaso|de sifon|planas|mixtas?)|\bdestornillador(es)?\b(?! (electrico|de impacto|a bateria|inalambrico))|\btijeras? (corta|de electricista)|\bformon(es)?\b|\bmordaza|\bpinzas? (de resorte|para)|\batornillador manual|\blijadora? manual|\bfalsa escuadra|\bcaja de ingletar|\bmaestro (para|de)|\bsocket set|\bjuego vasos|\barcos? metales|\blapices|\bmazo\b|\bcizalla|\bcanteadora|\blijadora (manual|de esquinas|de superficies)/],
];

const COMBO =
  /\bcombo\b|\bkit combinado|\b(kit|pack|set|juego|paquete)\b.{0,25}\b\d{1,2} ?(herramientas|maquinas)\b|^.{0,30}\b\d{1,2} (herramientas|maquinas)\b|\b\d-tool\b|\bkit de (fontaneria|herramientas electricas|maquina)|\bjuego de herramientas electricas|\bjuego basico\b/;

/** ¿Lo que va justo antes convierte a esta palabra en un complemento? */
const COMPLEMENTO = /(\b(con|sin|para|a|incl|incluye|inclu[a-z]*|compatible|recargable|w\/)\b[^|,;:()]{0,22}|\bsans )$/;
/** «de batería», «+ cargador», «y cargador», «solo cuerpo de batería»: tampoco es el producto principal. */
const COMPLEMENTO_BATERIA = /\b(de|por|y|cuerpo)\b[^|,;:()]{0,14}$/;

/** @param {string} texto */
export function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * @param {string} titulo
 * @returns {string}
 */
export function tipoDeTitulo(titulo) {
  const t = normalizar(titulo);
  /** @type {{ id: string; i: number }[]} */
  const principales = [];
  /** @type {{ id: string; i: number }[]} */
  const complementos = [];
  for (const [id, regla] of TIPOS) {
    for (const m of t.matchAll(new RegExp(regla, "g"))) {
      const antes = t.slice(0, m.index);
      const energia = id === "baterias" || id === "cargadores";
      const esComplemento = COMPLEMENTO.test(antes) || (energia && COMPLEMENTO_BATERIA.test(antes));
      (esComplemento ? complementos : principales).push({ id, i: m.index });
    }
  }
  const porOrden = (a, b) => a.i - b.i;
  principales.sort(porOrden);
  complementos.sort(porOrden);
  const primero = principales[0];

  const titular = t.split(/[|(]/)[0];
  const combo = titular.search(COMBO);
  if (combo >= 0 && !(["accesorios", "cajas", "baterias", "cargadores", "manuales"].includes(primero?.id) && primero.i < combo)) return "combos";
  // «Taladro percutor y sierra de calar 18 V»: dos máquinas en un mismo paquete.
  const maquinas = principales.filter((p) => MAQUINAS.includes(p.id) && p.i < titular.length);
  const otra = maquinas.find((p) => p.id !== maquinas[0].id);
  if (otra && maquinas[0] === primero && / y |\+/.test(t.slice(primero.i, otra.i))) return "combos";

  const recambio = t.match(RECAMBIO);
  if (recambio && recambio.index < 25 && (!primero || recambio.index < primero.i)) return "accesorios";
  // «Batería de sierra de calar R18JS-0 (solo cuerpo)»: una batería no se vende «solo cuerpo»; es mala traducción.
  const cuerpo = /solo (el )?cuerpo|cuerpo solo/.test(t) && primero?.id === "baterias";
  if (primero && !cuerpo) return primero.id;
  const util = complementos.find((c) => c.id !== "baterias" && c.id !== "cargadores");
  return util?.id ?? (cuerpo ? undefined : complementos[0]?.id) ?? "otros";
}
