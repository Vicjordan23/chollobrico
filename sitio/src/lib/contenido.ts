import { MODELOS_WEB, type IdCategoria, type IdModelo, type PreguntaFrecuente } from "@/core";

/**
 * Textos editoriales de las páginas de cada plataforma de batería (hubs). Son consejos generales de compra, sin datos
 * inventados: los números (productos, precios, fechas) se calculan aparte con el catálogo real.
 */

export interface HubModelo {
  modelo: IdModelo;
  /** «Makita 18V LXT». */
  nombre: string;
  completo: string;
  /** Plataforma de batería (si no, es una marca de herramienta o accesorios). */
  bateria: boolean;
  parrafos: string[];
  preguntas: PreguntaFrecuente[];
  /** Párrafo de compatibilidad para las páginas de categoría de la plataforma. */
  nota: string;
}

/** Tipos que se enseñan por plataforma: en su página se ven solo los productos de esa plataforma. */
export const A_MEDIDA = ["taladros", "atornilladores", "amoladoras", "sierras", "lijadoras", "multiherramientas", "baterias", "cargadores", "combos", "aspiradores", "linternas", "accesorios", "jardin", "manuales"] as const;

const PRECIO_FINAL: PreguntaFrecuente = {
  pregunta: "¿El precio que veo es el final?",
  respuesta: "Es el precio de Amazon.es en la última revisión; se actualiza cada día. Confirma el importe en Amazon antes de pagar.",
};

/** Qué hay que saber de cada plataforma o marca: solo hechos de catálogo y de compatibilidad, sin valoraciones. */
const MARCAS: Record<string, { bateria: boolean; intro: string; ojo: string; pregunta: [string, string] }> = {
  "makita-18v-lxt": {
    bateria: true,
    intro: "LXT es la plataforma de 18 V de Makita, con una de las gamas de máquinas más amplias del mercado: desde taladros y sierras hasta radios, focos y sopladores. Las referencias que acaban en Z suelen ser «solo cuerpo», sin batería ni cargador.",
    ojo: "Makita tiene otra línea de 18 V, la serie G, cuyas baterías no son compatibles con LXT. Fíjate en que la ficha diga LXT o batería BL18xx.",
    pregunta: ["¿Qué significa la Z en una referencia de Makita?", "Que la máquina se vende sola, sin batería ni cargador. Las que terminan en RTJ, TJ y similares suelen traer baterías, cargador y maletín; la ficha detalla cuántas y de qué capacidad."],
  },
  "bosch-professional-18v": {
    bateria: true,
    intro: "Bosch Professional 18V System es la línea azul de Bosch, la pensada para uso profesional. Las baterías se llaman GBA o ProCORE18V y los cargadores GAL.",
    ojo: "La línea verde de bricolaje de Bosch usa otra batería de 18 V que no encaja en la azul. Comprueba que la ficha diga Professional.",
    pregunta: ["¿Son compatibles las baterías Bosch verdes y azules?", "No. Aunque las dos sean de 18 V, la línea verde de bricolaje y la azul Professional usan anclajes distintos."],
  },
  "dewalt-18v-xr": {
    bateria: true,
    intro: "XR es la plataforma de 18 V de DeWalt. En las referencias europeas, la N suele indicar que la máquina va sin batería y las letras finales, si incluye maletín TSTAK.",
    ojo: "En fichas importadas verás «20V MAX»: es el nombre que DeWalt usa en Estados Unidos. Revisa el enchufe del cargador y la garantía si el vendedor es de fuera.",
    pregunta: ["¿Puedo usar una batería FLEXVOLT en una máquina XR de 18 V?", "Sí, las baterías FLEXVOLT cambian de tensión y funcionan en las máquinas XR de 18 V. Al revés no: una batería XR de 18 V no mueve una máquina de 54 V."],
  },
  "ryobi-one": {
    bateria: true,
    intro: "ONE+ es la plataforma de 18 V de Ryobi y mezcla taller, jardín, limpieza y hogar con la misma batería. Las referencias que acaban en -0 van sin batería ni cargador.",
    ojo: "Ryobi tiene otra gama de 36 V para jardín que no comparte batería con ONE+.",
    pregunta: ["¿Qué significa el -0 en una referencia de Ryobi?", "Que se vende sin batería ni cargador. Las que acaban en códigos como -120 o -2C20S los incluyen; la ficha dice cuántas baterías y de qué capacidad."],
  },
  "worx-20v": {
    bateria: true,
    intro: "PowerShare es la plataforma de 20 V de Worx, que también incluye máquinas de jardín y la familia de manualidades MakerX. Las referencias que acaban en .9 van sin batería.",
    ojo: "Las máquinas de 40 V de Worx usan dos baterías de 20 V a la vez: cuenta con ello al comprar.",
    pregunta: ["¿20 V de Worx es más que 18 V?", "No en la práctica: 20 V es la tensión máxima con la batería recién cargada y la nominal es de 18 V."],
  },
  "einhell-power-x-change": {
    bateria: true,
    intro: "Power X-Change (PXC) es la plataforma de 18 V de Einhell, con herramientas de taller y de jardín. En los nombres, «Solo» quiere decir que la máquina va sin batería ni cargador.",
    ojo: "Algunas máquinas de 36 V de Einhell llevan dos baterías de 18 V: la ficha lo indica.",
    pregunta: ["¿Las baterías Einhell valen en Parkside?", "No de forma directa: son plataformas distintas. Se venden adaptadores de terceros, pero ningún fabricante los respalda y pueden saltarse protecciones de la batería."],
  },
  "milwaukee-m18": {
    bateria: true,
    intro: "M18 es la plataforma de 18 V de Milwaukee, dirigida a profesionales. La gama FUEL lleva motor sin escobillas y el -0 al final de la referencia indica que va sin batería.",
    ojo: "M12 y M18 son sistemas distintos y las baterías no se intercambian, aunque hay cargadores de la marca que sirven para los dos.",
    pregunta: ["¿Qué diferencia hay entre M12 y M18?", "La tensión y el tamaño: M12 son máquinas más pequeñas y ligeras de 12 V; M18, de 18 V, dan más fuerza. Cada una usa sus baterías."],
  },
  "black-decker-18v": {
    bateria: true,
    intro: "La gama de 18 V de Black+Decker está pensada para casa y bricolaje ocasional: taladros, sierras de calar, lijadoras, aspiradores de mano y algo de jardín.",
    ojo: "Hay modelos antiguos con baterías de níquel que no son compatibles con las actuales de litio. Comprueba la referencia de tu batería (BL1518, BL2018…).",
    pregunta: ["¿Sirven las baterías de 20 V MAX de Black+Decker?", "Es la denominación de Estados Unidos. Mira que la ficha nombre tu máquina o la referencia de tu batería, porque no todas las series encajan."],
  },
  "hikoki-18v": {
    bateria: true,
    intro: "HiKOKI es el nombre actual de Hitachi Koki, así que muchas fichas siguen nombrando Hitachi. Sus baterías de 18 V se llaman BSL18xx.",
    ojo: "Las baterías Multi Volt (BSL36xx) funcionan en máquinas de 18 V y de 36 V de la marca, pero las BSL18xx no mueven una máquina de 36 V.",
    pregunta: ["¿Valen las baterías Hitachi en HiKOKI?", "Las de litio de tipo deslizante de 18 V, en general sí, porque es la misma marca con otro nombre. Comprueba la referencia BSL en la ficha."],
  },
  "metabo-18v": {
    bateria: true,
    intro: "Metabo usa en sus máquinas de 18 V la plataforma CAS (Cordless Alliance System), que comparte batería con otras marcas profesionales adheridas.",
    ojo: "«Metabo HPT» es otra marca: es el nombre de HiKOKI en Norteamérica. Sus baterías no son las de Metabo.",
    pregunta: ["¿Qué es CAS?", "Una alianza de fabricantes que comparten la misma batería de 18 V. Si tu máquina lleva el logo CAS, puedes usar baterías Metabo Li-Power o LiHD de 18 V."],
  },
  "stanley-fatmax-v20": {
    bateria: true,
    intro: "V20 es la plataforma de 18 V de Stanley FatMax (20 V de tensión máxima). Las referencias que llevan B y acaban en XJ suelen ir sin batería.",
    ojo: "Las máquinas FatMax anteriores, con baterías FMC68x, usan otro sistema: V20 vende un adaptador para algunas de ellas.",
    pregunta: ["¿Stanley FatMax V20 es de 18 o de 20 V?", "Es lo mismo dicho de dos formas: 18 V nominales y 20 V de máxima."],
  },
  "parkside-x20v": {
    bateria: true,
    intro: "Parkside es la marca de herramientas que vende Lidl y X20V Team es su plataforma de 20 V. En Amazon la ofrecen vendedores externos, así que el precio puede estar por encima del de la tienda.",
    ojo: "X12V y X20V son sistemas distintos. Mira siempre quién vende y quién se ocupa de la garantía.",
    pregunta: ["¿Qué batería lleva Parkside X20V?", "Las PAP 20 y las Smart PAPS de 20 V. Existen baterías compatibles de otras marcas: comprueba que nombren X20V Team."],
  },
  skil: {
    bateria: false,
    intro: "Skil fabrica herramienta eléctrica para bricolaje, con cable y de batería: taladros, lijadoras, sierras y amoladoras.",
    ojo: "Tiene máquinas de 12 V, 18 V y 20 V Max con baterías distintas: si compras una sin batería, comprueba cuál lleva.",
    pregunta: ["¿Las máquinas Skil traen batería?", "Depende de la referencia. Las que acaban en CA o llevan «sin batería» en el título van solas."],
  },
  dremel: {
    bateria: false,
    intro: "Dremel es la marca que popularizó la multiherramienta rotativa. Aquí están las máquinas, los accesorios originales y los de otras marcas que declaran compatibilidad.",
    ojo: "Los accesorios usan vástagos de varios diámetros (3,2 mm es el habitual). Necesitas la pinza o el portabrocas de esa medida.",
    pregunta: ["¿Valen los accesorios de otras marcas en una Dremel?", "Los de vástago de 3,2 mm suelen encajar. Comprueba también las revoluciones máximas del accesorio."],
  },
  wolfcraft: {
    bateria: false,
    intro: "wolfcraft es una marca alemana de accesorios para carpintería y bricolaje: soportes de taladro, guías, sargentos, brocas y útiles para placa de yeso.",
    ojo: "Muchos productos son guías o soportes para una máquina que ya tienes: mira qué diámetros y tamaños admiten.",
    pregunta: ["¿Qué vende wolfcraft?", "Sobre todo complementos: lo que sujeta, guía o mejora el trabajo de un taladro, una sierra o una amoladora de cualquier marca."],
  },
  fartools: {
    bateria: false,
    intro: "Fartools es una marca francesa de herramienta para bricolaje y reformas, conocida por sus renovadores de fachada y madera y sus útiles para pladur.",
    ojo: "Los cepillos y rodillos de los renovadores dependen del modelo (REX 80, REX 120, REX 200): compra el recambio de tu máquina.",
    pregunta: ["¿Qué es un renovador?", "Una máquina con un cepillo o rodillo ancho que decapa y limpia madera, piedra o metal. Se parece a una lijadora de banda, pero respeta mejor los relieves."],
  },
  karcher: {
    bateria: false,
    intro: "Kärcher es la marca alemana conocida por sus hidrolimpiadoras. Aquí también hay aspiradores de agua y polvo de la serie WD, limpiadoras de vapor y accesorios.",
    ojo: "Los accesorios de la gama doméstica (K2 a K7) y los de la profesional (HD) no son intercambiables.",
    pregunta: ["¿Qué Kärcher necesito?", "En hidrolimpiadoras, K2 para limpiezas pequeñas y ocasionales, y K3 o superior para terrazas y uso más frecuente. En aspiradores WD, el número también sube con la capacidad y la potencia."],
  },
  irwin: {
    bateria: false,
    intro: "Irwin fabrica herramienta de mano y accesorios: brocas, sargentos Quick-Grip, mordazas Vise-Grip, formones y tijeras de chapa.",
    ojo: "Algunas referencias son de importación y vienen en pulgadas: revisa las medidas.",
    pregunta: ["¿Qué son las Vise-Grip?", "Unos alicates de presión que se quedan cerrados sobre la pieza. Sirven para sujetar y para sacar tornillos o tuercas estropeadas."],
  },
  bahco: {
    bateria: false,
    intro: "Bahco es una marca de origen sueco de herramienta de mano: llaves, destornilladores, juegos de vasos, sierras y limas.",
    ojo: "En vasos y carracas mira el cuadradillo (1/4, 3/8 o 1/2) para que encajen con lo que ya tienes.",
    pregunta: ["¿Qué significa ERGO en Bahco?", "Es el nombre de su gama con mangos diseñados para mejorar el agarre y cansar menos la mano."],
  },
  silverline: {
    bateria: false,
    intro: "Silverline es una marca británica con un catálogo muy amplio de herramienta económica: llaves, alicates, brocas, puntas y consumibles.",
    ojo: "Las fichas suelen ser escuetas: comprueba medidas y número de piezas en las fotos.",
    pregunta: ["¿Para qué uso está pensada Silverline?", "Es una marca de precio bajo, orientada a bricolaje y uso ocasional."],
  },
};

const PREGUNTAS_BATERIA = (nombre: string): PreguntaFrecuente[] => [
  { pregunta: `¿Valen las baterías ${nombre} en todas las máquinas de la marca?`, respuesta: "Dentro de la misma plataforma y tensión, sí. Las baterías de una marca no encajan en las de otra, así que comprueba siempre el nombre de la plataforma en la ficha." },
  { pregunta: "¿Qué significa «solo cuerpo»?", respuesta: "Que la máquina se vende sin batería ni cargador. Es la forma más barata de ampliar tu juego si ya tienes baterías compatibles." },
];

/** Página de una plataforma o marca. */
function hub(m: { id: IdModelo; nombre: string }): HubModelo {
  const x = MARCAS[m.id];
  const bateria = x?.bateria ?? /\d+ ?v\b/i.test(m.nombre);
  return {
    modelo: m.id,
    nombre: m.nombre,
    completo: m.nombre,
    bateria,
    parrafos: [
      x?.intro ?? `Aquí reunimos los productos ${m.nombre} que se venden en Amazon.es.`,
      ...(x ? [x.ojo] : []),
      bateria ? "Si ya tienes baterías de esta plataforma, busca las máquinas «solo cuerpo»: suelen ser la forma más barata de ampliar." : "Abajo tienes los productos agrupados por tipo, con el precio revisado cada día.",
    ],
    preguntas: [...(x ? [{ pregunta: x.pregunta[0], respuesta: x.pregunta[1] }] : []), ...(bateria ? PREGUNTAS_BATERIA(m.nombre) : []), PRECIO_FINAL],
    nota: x?.ojo ?? (bateria ? `Comprueba que la ficha nombre la plataforma ${m.nombre} y la tensión.` : "Comprueba en la ficha las medidas y qué incluye la caja."),
  };
}

/** Páginas de plataforma: solo las que la web ofrece (con productos suficientes). */
export const HUBS: Record<string, HubModelo> = Object.fromEntries(MODELOS_WEB.map((m) => [m.id, hub(m)]));

/** Consejo de compra por tipo de producto (genérico y verdadero para cualquier marca). */
export const CONSEJOS_CATEGORIA: Record<IdCategoria, string> = {
  taladros: "Mira la tensión (18 V es lo habitual), el par y si tiene percusión para ladrillo. Si ya tienes baterías de la marca, compra el «solo cuerpo».",
  atornilladores: "En un atornillador, el par en Nm y el peso deciden. Las llaves de impacto de 200 Nm o más sirven para tornillos grandes. Revisa si trae puntas.",
  amoladoras: "Elige el diámetro de disco (115 mm manejable, 125 mm versátil) y comprueba que lleve protector y empuñadura lateral. Usa siempre gafas y guantes.",
  sierras: "Circular para tableros, de calar para formas y sable para derribo. Revisa el diámetro de hoja y la profundidad de corte, y usa la hoja adecuada al material.",
  lijadoras: "Para acabado fino, orbital; para desbaste, de banda. Que tenga recogida de polvo y papel con velcro te ahorra mucho tiempo.",
  multiherramientas: "Sirve para cortes a ras y sitios estrechos, no como sustituta de una sierra. Que admita accesorios estándar te permite cambiar de marca de hojas.",
  baterias: "La batería debe ser de tu plataforma y tensión. 2 Ah sirve para trabajos ligeros y 5 Ah o más para sierras y amoladoras. Desconfía de las que no tienen marca.",
  cargadores: "Comprueba la plataforma y la tensión. Un cargador rápido o doble ahorra tiempo cuando tienes varias baterías.",
  combos: "Un kit es un chollo solo si las máquinas son las que vas a usar. Revisa qué baterías y cargador incluye y si trae maletín.",
  aspiradores: "Si lo usas en obra o garaje, que aspire agua y polvo. Mira la capacidad del depósito y si se puede conectar a tus máquinas.",
  linternas: "Para trabajar de noche, 1000 lúmenes o más. Mira la autonomía y la resistencia al agua y al golpe.",
  cajas: "Una caja apilable y de plástico resistente dura más. Las divisiones para tornillos y brocas pequeñas ahorran tiempo.",
  accesorios: "Usa la broca o el disco del material: madera, metal u hormigón. Un buen juego de accesorios rinde más que una máquina cara con accesorios malos.",
  niveles: "Un nivel láser autonivelante pone líneas rectas solo. El láser verde se ve mejor con luz; mira el alcance y si trae trípode.",
  compresores: "Mira la presión máxima, los litros del depósito y el ruido. Un compresor pequeño no basta para herramientas que consumen mucho aire.",
  jardin: "En una hidrolimpiadora cuentan el caudal y la presión; en sopladores, cortasetos y podadoras, el peso y si comparten batería con tus herramientas. Aleja a niños y animales mientras trabajas.",
  manuales: "Mira que traiga las medidas que usas de verdad y que el acero sea cromo-vanadio en llaves y vasos. Una llave de la medida exacta no estropea la tuerca.",
  otros: "Productos variados que no encajan en las demás categorías: revisa en cada ficha para qué plataforma y tensión están pensados.",
};
