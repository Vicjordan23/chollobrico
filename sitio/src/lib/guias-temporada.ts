import type { Guia } from "./guias";
import type { PreguntaFrecuente } from "@/core";

/**
 * Guías de temporada (22/12/2026), escritas con antelación y programadas con `publicar` (calendario.ts). Las direcciones y
 * los textos no llevan año: cada temporada se reutiliza la misma página. Cuándo se destaca cada una: temporadas.ts.
 * Consejos generales verdaderos; los precios los pone el catálogo en cada build.
 */

const AFILIADO: PreguntaFrecuente = {
  pregunta: "¿Los enlaces son de afiliado?",
  respuesta:
    "Sí. Si compras desde uno de nuestros enlaces, Amazon nos paga una pequeña comisión y a ti no te cuesta nada más. Los productos se eligen por el catálogo y el precio, no por la comisión.",
};

export const GUIAS_TEMPORADA: Guia[] = [
  {
    slug: "rebajas-de-enero-herramientas",
    publicar: "2026-12-28",
    titulo: "Rebajas de enero en herramientas: qué ha bajado de verdad",
    h1: "Rebajas de enero en herramientas",
    descripcion: "Herramientas rebajadas en Amazon.es, ordenadas por descuento y con el precio revisado a diario: taladros, amoladoras, kits y baterías.",
    resumen: "Las herramientas con más descuento de hoy y cómo comprar bien en rebajas.",
    tituloLista: "Antes de comprar en rebajas",
    intro: [
      "En rebajas, la herramienta que sale barata es la que encaja con las baterías que ya tienes. Un «solo cuerpo» de tu plataforma suele ser mejor compra que un maletín completo de otra marca.",
      "Los bloques se recalculan con el catálogo y ponen delante lo que más ha bajado.",
    ],
    comoElegir: [
      "En España, cuando una tienda anuncia una rebaja, el precio «antes» debe ser el más bajo de los 30 días anteriores. El «precio recomendado» es otra cosa: no te dice a cuánto se vendía la semana pasada.",
      "Mira qué incluye la caja: «solo cuerpo» quiere decir sin batería ni cargador.",
      "Compara el modelo exacto: una letra distinta en la referencia puede ser otro motor u otro kit.",
      "Las baterías sueltas pocas veces son baratas: si necesitas una, compara con el precio de un kit que ya la traiga.",
      "En cada ficha tienes «Avísame si baja»: dejas tu email o usas Telegram y te escribimos una sola vez, cuando baje el precio.",
    ],
    bloques: [
      { titulo: "Lo que más ha bajado hoy", orden: "descuento" },
      { titulo: "Taladros y martillos", categoria: "taladros", orden: "descuento" },
      { titulo: "Kits y packs", categoria: "combos", orden: "descuento" },
      { titulo: "Amoladoras", categoria: "amoladoras", orden: "descuento" },
      { titulo: "Baterías", categoria: "baterias", orden: "descuento" },
      { titulo: "Por menos de 50 €", maxEuros: 50, orden: "descuento" },
    ],
    lecturas: ["/guias/que-plataforma-de-bateria-elegir", "/guias/herramientas-bateria-calidad-precio", "/guias/herramientas-basicas-para-el-hogar"],
    preguntas: [
      { pregunta: "¿Cuándo empiezan las rebajas de enero?", respuesta: "Cada tienda elige sus fechas. Lo habitual es que empiecen justo después de Reyes y duren varias semanas." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Los revisamos varias veces al día con los datos de Amazon.es. El precio que vale es siempre el que ves en Amazon al pagar." },
      { pregunta: "¿Puedo devolverlo si no acierto?", respuesta: "En una compra por internet tienes por ley 14 días para echarte atrás desde que lo recibes, salvo excepciones. Mira en la ficha de Amazon el plazo y las condiciones de ese vendedor." },
      AFILIADO,
    ],
  },
  {
    slug: "regalos-dia-del-padre-herramientas",
    publicar: "2027-02-18",
    titulo: "Regalos del Día del Padre: herramientas para acertar",
    h1: "Herramientas para regalar el Día del Padre",
    descripcion: "Herramientas para regalar el Día del Padre por presupuesto: detalles de menos de 30 €, niveles láser, multiherramientas y kits, con el precio de hoy.",
    resumen: "Qué herramienta regalar el 19 de marzo según el presupuesto.",
    tituloLista: "Cómo acertar",
    intro: [
      "El Día del Padre es el 19 de marzo. Si ya tiene taller, no intentes adivinar qué máquina le falta: mira la marca de sus baterías o regala algo que no las necesite.",
      "Si está empezando, un kit con maletín es lo más agradecido, porque lleva todo lo necesario desde el primer día.",
    ],
    comoElegir: [
      "Haz una foto a una de sus baterías: marca y voltaje te dicen qué «solo cuerpo» puedes regalar.",
      "Sin batería de por medio: juego de brocas o puntas, nivel láser, linterna de trabajo o caja organizadora.",
      "Para quien vive en un piso, mejor una multiherramienta o un atornillador compacto que una máquina grande.",
      "Añade unas gafas y unos guantes: cuestan poco y casi nadie se los compra.",
    ],
    bloques: [
      { titulo: "Detalles por menos de 30 €", maxEuros: 30, orden: "descuento" },
      { titulo: "Niveles y medición", categoria: "niveles" },
      { titulo: "Multiherramientas", categoria: "multiherramientas", orden: "descuento" },
      { titulo: "Linternas y focos", categoria: "linternas", orden: "descuento" },
      { titulo: "Kits y packs", categoria: "combos", orden: "descuento" },
    ],
    lecturas: ["/guias/que-herramienta-regalar-a-un-padre", "/guias/que-nivel-laser-comprar", "/guias/que-kit-de-herramientas-comprar"],
    preguntas: [
      { pregunta: "¿Llegará a tiempo para el Día del Padre?", respuesta: "Depende del vendedor y de tu código postal. Mira la fecha de entrega que enseña Amazon en la ficha antes de pagar." },
      { pregunta: "¿Y si ya tiene de todo?", respuesta: "Regala lo que se gasta: brocas, discos, hojas de sierra o puntas de buena calidad. Siempre hacen falta y no se repiten." },
      { pregunta: "¿Puedo devolverlo si no acierto?", respuesta: "En una compra por internet tienes por ley 14 días para echarte atrás desde que lo recibes, salvo excepciones. Mira en la ficha de Amazon el plazo y las condiciones de ese vendedor." },
      AFILIADO,
    ],
  },
  {
    slug: "bricolaje-en-semana-santa",
    publicar: "2027-02-24",
    titulo: "Bricolaje en Semana Santa: qué arreglar en casa en 4 días",
    h1: "Bricolaje en Semana Santa: proyectos para un puente",
    descripcion: "Proyectos de bricolaje para Semana Santa que caben en un puente: lijar y barnizar, colgar estantes o poner a punto la terraza, y qué herramienta pide cada uno.",
    resumen: "Proyectos que caben en cuatro días y la herramienta que pide cada uno.",
    tituloLista: "Elige un proyecto que puedas terminar",
    intro: [
      "Cuatro días dan para un proyecto bien hecho, no para tres a medias. Elige uno, compra el material antes, porque muchas tiendas cierran los festivos, y deja el último día para secar y recoger.",
      "Aquí tienes cuatro que caben en un puente y las herramientas que necesitan.",
    ],
    comoElegir: [
      "Renovar un mueble: lija de grano medio a fino, quita bien el polvo y da capas finas de barniz, respetando el secado del bote.",
      "Colgar estantes: usa un detector antes de taladrar para no dar con cables ni tuberías, y el taco adecuado a tu pared.",
      "Terraza de madera: cepilla, lija las astillas y aplica el aceite con tiempo seco y sin sol directo.",
      "Ordenar el trastero: mide primero y monta las baldas de abajo arriba, con lo pesado en la parte baja.",
      "Lija y sierra con gafas y mascarilla para el polvo, y respeta el descanso de los vecinos en festivos.",
    ],
    bloques: [
      { titulo: "Lijadoras", categoria: "lijadoras", orden: "descuento" },
      { titulo: "Taladros para colgar", categoria: "taladros", maxEuros: 120, orden: "descuento" },
      { titulo: "Niveles y medición", categoria: "niveles" },
      { titulo: "Sierras", categoria: "sierras", maxEuros: 120, orden: "descuento" },
      { titulo: "Brocas, discos y lijas", categoria: "accesorios", orden: "descuento" },
      { titulo: "Cajas y organizadores", categoria: "cajas" },
    ],
    lecturas: ["/guias/como-elegir-lijadora-electrica", "/guias/como-elegir-taladro-percutor", "/guias/herramientas-para-montar-muebles"],
    preguntas: [
      { pregunta: "¿Se puede hacer ruido en festivo?", respuesta: "Depende de la ordenanza de tu municipio y de las normas de tu comunidad. Suelen ser más estrictas en domingos y festivos: consúltalas y deja el taladro para el horario permitido." },
      { pregunta: "¿Qué herramienta compro si solo puedo tener una?", respuesta: "Un taladro atornillador percutor a batería: atornilla, taladra madera y metal y hace agujeros en ladrillo." },
      AFILIADO,
    ],
  },
  {
    slug: "herramientas-de-jardin-para-primavera",
    publicar: "2027-03-08",
    titulo: "Herramientas de jardín para primavera: poda, hojas y limpieza",
    h1: "Pon a punto el jardín en primavera: qué herramienta necesitas",
    descripcion: "Qué herramientas de jardín necesitas en primavera: sopladores, hidrolimpiadoras y podadoras, cuándo compensa la batería y precios de hoy.",
    resumen: "Poda, hojas y limpieza: qué herramienta pide cada tarea.",
    tituloLista: "Por dónde empezar",
    intro: [
      "Con el buen tiempo toca limpiar la terraza, recortar y recoger lo que dejó el invierno. Para un jardín pequeño bastan dos o tres herramientas.",
      "Si ya tienes baterías de una marca, mira primero su gama de jardín: muchas comparten batería con el taladro.",
    ],
    comoElegir: [
      "Soplador: a batería es más cómodo y silencioso; con cable no te quedas sin carga.",
      "Hidrolimpiadora: empieza lejos y con poca presión. En madera, juntas y pintura, demasiada presión estropea.",
      "Poda: en invierno y al inicio de la primavera, según la especie. Antes de recortar un seto, comprueba que no haya nidos.",
      "Mira el peso con la batería puesta: lo vas a sostener en alto o durante mucho rato.",
      "Gafas y guantes siempre, y desconecta la batería antes de quitar un atasco.",
    ],
    bloques: [
      { titulo: "Jardín y limpieza", categoria: "jardin" },
      { titulo: "Sopladores", buscar: "soplador" },
      { titulo: "Hidrolimpiadoras", buscar: "hidrolimpiadora" },
      { titulo: "Baterías para tu plataforma", categoria: "baterias", orden: "descuento" },
    ],
    lecturas: ["/guias/que-plataforma-de-bateria-elegir", "/guias/herramientas-bateria-calidad-precio", "/guias/mejores-herramientas-karcher"],
    preguntas: [
      { pregunta: "¿Vale la misma batería para el taladro y el soplador?", respuesta: "Si son de la misma marca, la misma gama y el mismo voltaje, normalmente sí. Compruébalo en la ficha: hay marcas con dos gamas que no son compatibles entre sí." },
      { pregunta: "¿Compensa la batería en el jardín?", respuesta: "En un jardín pequeño, sí, porque te olvidas del cable. Para trabajos largos necesitas una batería de más capacidad o dos." },
      AFILIADO,
    ],
  },
  {
    slug: "prime-day-herramientas",
    publicar: "2027-05-24",
    titulo: "Prime Day en herramientas: cómo prepararse y qué comprar",
    h1: "Prime Day en herramientas: llega con la lista hecha",
    descripcion: "Cómo aprovechar Prime Day para comprar herramientas: qué preparar antes, cómo comprobar si la oferta es real y los precios de hoy.",
    resumen: "Qué preparar antes de Prime Day para comprar herramientas sin equivocarse.",
    tituloLista: "Prepárate antes",
    intro: [
      "En Prime Day hay muchos kits con dos baterías y maletín. Son buena compra si empiezas de cero; si ya tienes plataforma, busca los «solo cuerpo» de tu marca.",
      "Usa los precios de hoy como referencia y compáralos cuando empiecen las ofertas.",
    ],
    comoElegir: [
      "Decide la plataforma de batería antes de ese día: es lo que te ata durante años.",
      "En cada ficha tienes «Avísame si baja»: dejas tu email o usas Telegram y te escribimos una sola vez, cuando baje el precio.",
      "En España, cuando una tienda anuncia una rebaja, el precio «antes» debe ser el más bajo de los 30 días anteriores. El «precio recomendado» es otra cosa: no te dice a cuánto se vendía la semana pasada.",
      "Apunta la referencia completa: en ofertas aparecen versiones parecidas con menos batería o sin maletín.",
      "Fíjate en los amperios hora de las baterías incluidas: es donde más se recorta en los kits baratos.",
    ],
    bloques: [
      { titulo: "Lo que más ha bajado hoy", orden: "descuento" },
      { titulo: "Kits y packs", categoria: "combos", orden: "descuento" },
      { titulo: "Taladros", categoria: "taladros", orden: "descuento" },
      { titulo: "Atornilladores de impacto", categoria: "atornilladores", orden: "descuento" },
      { titulo: "Baterías", categoria: "baterias", orden: "descuento" },
    ],
    lecturas: ["/guias/que-plataforma-de-bateria-elegir", "/guias/makita-vs-bosch", "/guias/herramientas-bateria-calidad-precio"],
    preguntas: [
      { pregunta: "¿Cuándo es Prime Day?", respuesta: "Amazon anuncia las fechas con unas semanas de antelación y cambian de un año a otro: en 2025 fue en julio y en 2026, a finales de junio." },
      { pregunta: "¿Hace falta ser cliente Prime?", respuesta: "Sí, las ofertas de Prime Day son solo para clientes Prime. Amazon suele ofrecer un periodo de prueba gratis a quien no lo ha tenido hace poco; si no quieres seguir, acuérdate de cancelarlo antes de que termine." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Los revisamos varias veces al día con los datos de Amazon.es. El precio que vale es siempre el que ves en Amazon al pagar." },
      AFILIADO,
    ],
  },
  {
    slug: "black-friday-herramientas",
    publicar: "2027-10-18",
    titulo: "Black Friday en herramientas: qué comprar y precios de hoy",
    h1: "Black Friday en herramientas",
    descripcion: "Black Friday en herramientas: taladros, amoladoras, kits y baterías con más descuento, y cómo comprobar que la rebaja es real.",
    resumen: "Qué comprar en Black Friday y cómo comprobar el descuento.",
    tituloLista: "Cómo comprar bien",
    intro: [
      "Black Friday es una de las épocas con más ofertas del año en herramientas, y llega a tiempo para los regalos de Navidad. Los bloques ponen primero lo que más ha bajado hoy.",
      "La mejor compra suele ser la que ya tenías pensada. Llega con dos o tres referencias apuntadas y su precio de octubre.",
    ],
    comoElegir: [
      "En España, cuando una tienda anuncia una rebaja, el precio «antes» debe ser el más bajo de los 30 días anteriores. El «precio recomendado» es otra cosa: no te dice a cuánto se vendía la semana pasada.",
      "Si empiezas, busca un kit con dos baterías: trabajas con una mientras carga la otra.",
      "Si ya tienes plataforma, aprovecha para los «solo cuerpo».",
      "No olvides los consumibles: brocas y discos también bajan y siempre hacen falta.",
      "En cada ficha tienes «Avísame si baja»: dejas tu email o usas Telegram y te escribimos una sola vez, cuando baje el precio.",
    ],
    bloques: [
      { titulo: "Lo que más ha bajado hoy", orden: "descuento" },
      { titulo: "Kits y packs", categoria: "combos", orden: "descuento" },
      { titulo: "Taladros y martillos", categoria: "taladros", orden: "descuento" },
      { titulo: "Amoladoras", categoria: "amoladoras", orden: "descuento" },
      { titulo: "Sierras", categoria: "sierras", orden: "descuento" },
      { titulo: "Brocas, discos y accesorios", categoria: "accesorios", orden: "descuento" },
    ],
    lecturas: ["/guias/que-plataforma-de-bateria-elegir", "/guias/regalos-de-herramientas-para-navidad", "/guias/mejores-herramientas-baratas-por-menos-de-100-euros"],
    preguntas: [
      { pregunta: "¿Cuándo es Black Friday?", respuesta: "El viernes siguiente al cuarto jueves de noviembre. Muchas tiendas empiezan antes y alargan las ofertas hasta el lunes, el Cyber Monday." },
      { pregunta: "¿Cada cuánto se actualizan estos precios?", respuesta: "Los revisamos varias veces al día con los datos de Amazon.es. El precio que vale es siempre el que ves en Amazon al pagar." },
      { pregunta: "¿Puedo devolverlo si no acierto?", respuesta: "En una compra por internet tienes por ley 14 días para echarte atrás desde que lo recibes, salvo excepciones. Mira en la ficha de Amazon el plazo y las condiciones de ese vendedor." },
      AFILIADO,
    ],
  },
];
