import type { PreguntaFrecuente } from "@/core";
import type { Guia, BloqueGuia } from "./guias";

/**
 * Guías de regalos y de compra de Chollobrico (20/12/2026). Texto editorial = consejos generales verdaderos; nada de
 * pruebas ni notas inventadas. Los productos, precios y descuentos de cada bloque salen del catálogo en cada build,
 * así que el precio que se ve es el de hoy. Programadas con `publicar` (ver calendario.ts).
 */

const AFILIADO: PreguntaFrecuente = {
  pregunta: "¿Los enlaces son de afiliado?",
  respuesta:
    "Sí. Si compras desde uno de nuestros enlaces, Amazon nos paga una pequeña comisión y a ti no te cuesta nada más. Los productos se eligen por el catálogo y el precio de hoy, no por la comisión.",
};

const ENVIO: PreguntaFrecuente = {
  pregunta: "¿Llegará a tiempo para Navidad o Reyes?",
  respuesta:
    "Depende del vendedor y de tu código postal. Antes de comprar mira la fecha de entrega que enseña Amazon en la ficha: si aparece Prime o «llega mañana», es la opción segura para fechas ajustadas.",
};

const bloque = (titulo: string, extra: Partial<BloqueGuia>, texto?: string): BloqueGuia => ({ titulo, texto, ...extra });

const GENERALES = ["Mira siempre el precio final en la ficha de Amazon: puede cambiar a lo largo del día.", "Si el regalo usa batería, comprueba que la tensión (12, 18 o 20 V) sea la plataforma que ya tiene la persona. Si no la sabes, regala algo que no dependa de ella.", "Para acertar, mejor una herramienta que se use a menudo (atornillador, linterna, nivel) que una muy especializada."];

export const GUIAS_NUEVAS: Guia[] = [
  {
    slug: "regalos-de-herramientas-para-navidad",
    publicar: "2026-12-20",
    titulo: "Regalos de herramientas para Navidad: ideas por presupuesto",
    h1: "Regalos de herramientas para Navidad",
    descripcion: "Ideas de regalos de herramientas y bricolaje para Navidad, ordenadas por precio y con el precio de hoy en Amazon.es.",
    resumen: "Qué herramienta regalar en Navidad según tu presupuesto, con el precio de hoy.",
    intro: [
      "Una herramienta es un regalo que se usa de verdad: cuelga estantes, arregla un grifo o evita llamar al técnico. Aquí tienes ideas para todos los bolsillos, con el precio de hoy en Amazon.es.",
      "Hemos agrupado las propuestas por presupuesto para que elijas rápido. Los precios cambian a lo largo del día, así que confirma siempre el precio final en la ficha antes de comprar.",
    ],
    tituloLista: "Cómo acertar con el regalo",
    comoElegir: [...GENERALES, "Piensa en quién lo va a usar: a quien empieza le sirve un kit completo; a quien ya tiene taller, una máquina suelta o accesorios."],
    bloques: [
      bloque("Regalos de menos de 20 €", { maxEuros: 20, orden: "descuento", buscar: "herramienta|llave|destornillador|nivel|linterna|medidor|juego" }, "Detalles útiles y baratos, ideales para un amigo invisible."),
      bloque("Regalos de menos de 50 €", { maxEuros: 50, orden: "descuento", categoria: "linternas" }, "Linternas y focos recargables: útiles para el taller, el coche y la casa."),
      bloque("Kits y packs para empezar", { categoria: "combos", maxEuros: 150, orden: "descuento" }, "Un pack con varias herramientas suele salir más barato que comprarlas por separado."),
      bloque("Si quieres regalar una máquina", { categoria: "atornilladores", orden: "descuento" }, "Atornilladores y llaves de impacto: la herramienta que más se usa en casa."),
    ],
    preguntas: [ENVIO, AFILIADO, { pregunta: "¿Qué herramienta es el regalo más seguro?", respuesta: "Un atornillador a batería o un kit básico de herramientas: casi cualquiera los usa. Si no conoces su equipo, evita regalar baterías y cargadores, que dependen de la marca que ya tenga." }],
    lecturas: ["/guias/regalos-de-bricolaje-por-menos-de-50-euros", "/guias/que-herramienta-regalar-a-un-padre"],
  },
  {
    slug: "regalos-de-bricolaje-por-menos-de-20-euros",
    publicar: "2026-12-20",
    titulo: "Regalos de bricolaje por menos de 20 euros (amigo invisible)",
    h1: "Regalos de bricolaje por menos de 20 euros",
    descripcion: "Ideas baratas de herramientas y bricolaje para amigo invisible o detalle de Navidad, por menos de 20 euros.",
    resumen: "Herramientas y detalles de bricolaje por menos de 20 € para un amigo invisible.",
    intro: [
      "Para un amigo invisible o un detalle con presupuesto ajustado, hay herramientas muy útiles por menos de 20 euros. Esta selección se calcula con el catálogo de hoy.",
    ],
    tituloLista: "Qué mirar en un regalo barato",
    comoElegir: ["Elige algo que se use a menudo: nivel, linterna, juego de puntas o brocas, medidor.", "Desconfía de los sets enormes baratos: suelen tener muchas piezas que no se usan. Mejor pocas y buenas.", ...GENERALES.slice(0, 1)],
    bloques: [
      bloque("Brocas, puntas y accesorios", { categoria: "accesorios", maxEuros: 20, orden: "descuento" }),
      bloque("Niveles y medición", { categoria: "niveles", maxEuros: 20, orden: "descuento" }),
      bloque("Linternas y focos", { categoria: "linternas", maxEuros: 20, orden: "descuento" }),
      bloque("Cajas y organizadores", { categoria: "cajas", maxEuros: 20, orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-bricolaje-por-menos-de-50-euros", "/guias/regalos-de-herramientas-para-navidad"],
  },
  {
    slug: "regalos-de-bricolaje-por-menos-de-50-euros",
    publicar: "2026-12-21",
    titulo: "Regalos de bricolaje por menos de 50 euros",
    h1: "Regalos de bricolaje por menos de 50 euros",
    descripcion: "Herramientas y bricolaje para regalar por menos de 50 euros: atornilladores, lijadoras, linternas y más, con el precio de hoy.",
    resumen: "Herramientas para regalar por menos de 50 €, con el precio de hoy.",
    intro: ["Con menos de 50 euros ya puedes regalar una herramienta de verdad. Esta selección se actualiza con los precios de cada día."],
    tituloLista: "Cómo elegir por menos de 50 €",
    comoElegir: [...GENERALES, "En este precio lo habitual es la versión «solo cuerpo» o una máquina básica: perfecta si la persona ya tiene baterías de esa marca."],
    bloques: [
      bloque("Atornilladores", { categoria: "atornilladores", maxEuros: 50, orden: "descuento" }),
      bloque("Lijadoras y multiherramientas", { categoria: "lijadoras", maxEuros: 50, orden: "descuento" }),
      bloque("Taladros", { categoria: "taladros", maxEuros: 50, orden: "descuento" }),
      bloque("Medición y niveles láser", { categoria: "niveles", maxEuros: 50, orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-bricolaje-por-menos-de-100-euros", "/guias/regalos-de-herramientas-para-navidad"],
  },
  {
    slug: "regalos-de-bricolaje-por-menos-de-100-euros",
    publicar: "2026-12-22",
    titulo: "Regalos de bricolaje por menos de 100 euros",
    h1: "Regalos de bricolaje por menos de 100 euros",
    descripcion: "Herramientas de batería para regalar por menos de 100 euros: taladros, amoladoras, sierras y kits, con el precio de hoy.",
    resumen: "Máquinas y kits para regalar por menos de 100 €.",
    intro: ["Por menos de 100 euros ya entran taladros, amoladoras, sierras y kits con batería. Estas son las opciones de hoy."],
    tituloLista: "Cómo elegir por menos de 100 €",
    comoElegir: [...GENERALES, "Un kit con batería y cargador es mejor regalo que la máquina suelta si la persona no tiene plataforma."],
    bloques: [
      bloque("Taladros y atornilladores", { categoria: "taladros", maxEuros: 100, orden: "descuento" }),
      bloque("Amoladoras", { categoria: "amoladoras", maxEuros: 100, orden: "descuento" }),
      bloque("Sierras", { categoria: "sierras", maxEuros: 100, orden: "descuento" }),
      bloque("Kits y packs", { categoria: "combos", maxEuros: 100, orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-reyes-para-un-manitas", "/guias/regalos-de-herramientas-para-navidad"],
  },
  {
    slug: "que-herramienta-regalar-a-un-padre",
    publicar: "2026-12-22",
    titulo: "Qué herramienta regalar a un padre que le gusta el bricolaje",
    h1: "Qué herramienta regalar a un padre manitas",
    descripcion: "Ideas de herramientas para regalar a un padre o abuelo que le gusta el bricolaje: máquinas, kits, linternas y accesorios.",
    resumen: "Ideas para regalar a un padre manitas, con el precio de hoy.",
    intro: ["Acertar con un padre que ya tiene de todo es difícil. La clave es regalar lo que se gasta o lo que le falta: accesorios, una linterna buena o una máquina que no tenga."],
    tituloLista: "Antes de comprar, averigua esto",
    comoElegir: ["Mira de qué marca son sus herramientas de batería: así sabrás si regalar «solo cuerpo» (más barato) de su plataforma.", "Si no lo sabes, regala algo sin batería: nivel láser, juego de brocas, linterna recargable o una caja organizadora.", ...GENERALES.slice(0, 1)],
    bloques: [
      bloque("Máquinas que suelen faltar", { categoria: "multiherramientas", orden: "descuento" }),
      bloque("Baterías y cargadores", { categoria: "baterias", orden: "descuento" }, "Solo si sabes la marca y la tensión de las suyas."),
      bloque("Linternas y focos de trabajo", { categoria: "linternas", orden: "descuento" }),
      bloque("Organización del taller", { categoria: "cajas", orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-herramientas-para-navidad", "/guias/regalos-de-reyes-para-un-manitas"],
  },
  {
    slug: "regalos-de-reyes-para-un-manitas",
    publicar: "2026-12-23",
    titulo: "Regalos de Reyes Magos para un manitas: lista de herramientas",
    h1: "Regalos de Reyes para un manitas",
    descripcion: "Lista de herramientas y bricolaje para pedir o regalar en Reyes Magos: máquinas, kits y accesorios, con el precio de hoy.",
    resumen: "La lista de Reyes para quien le gusta el bricolaje.",
    intro: ["Si le escribes una carta a los Reyes con herramientas, o tienes que acertar con un manitas, esta es la lista ordenada por tipo. Los precios son los de hoy en Amazon.es."],
    tituloLista: "Consejos para la carta de Reyes",
    comoElegir: [...GENERALES, "Pide primero una plataforma completa (taladro, batería y cargador) y, en años siguientes, máquinas «solo cuerpo» de la misma marca."],
    bloques: [
      bloque("Taladros y atornilladores", { categoria: "taladros", orden: "descuento" }),
      bloque("Kits y packs", { categoria: "combos", orden: "descuento" }),
      bloque("Amoladoras y sierras", { categoria: "amoladoras", orden: "descuento" }),
      bloque("Compresores y pistolas", { categoria: "compresores", orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-herramientas-para-navidad", "/guias/regalos-de-papa-noel-para-quien-empieza-en-el-bricolaje"],
  },
  {
    slug: "regalos-de-papa-noel-para-quien-empieza-en-el-bricolaje",
    publicar: "2026-12-24",
    titulo: "Regalos de Papá Noel para quien empieza en el bricolaje",
    h1: "Regalos de Papá Noel para quien empieza en el bricolaje",
    descripcion: "Qué herramientas regalar a quien empieza en el bricolaje: kits de iniciación, atornilladores y accesorios básicos, con precio de hoy.",
    resumen: "Kit de inicio y herramientas básicas para regalar a quien empieza.",
    intro: ["A quien empieza no le hace falta un taller entero: con un atornillador, un nivel, un metro y unas brocas cubre las tareas de casa. Esta es la selección de hoy."],
    tituloLista: "Qué necesita quien empieza",
    comoElegir: ["Un atornillador a batería es el primer paso: monta muebles y atornilla en madera.", "Un nivel y un buen metro evitan estantes torcidos.", "Un kit con maletín ordena y protege las herramientas."],
    bloques: [
      bloque("Kits de iniciación", { categoria: "combos", maxEuros: 120, orden: "descuento" }),
      bloque("Atornilladores", { categoria: "atornilladores", maxEuros: 80, orden: "descuento" }),
      bloque("Niveles y medición", { categoria: "niveles", orden: "descuento" }),
      bloque("Cajas y organizadores", { categoria: "cajas", orden: "descuento" }),
    ],
    preguntas: [ENVIO, AFILIADO],
    lecturas: ["/guias/regalos-de-herramientas-para-navidad", "/guias/regalos-de-reyes-para-un-manitas"],
  },
];
void AFILIADO;
