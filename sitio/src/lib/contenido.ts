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
  parrafos: string[];
  preguntas: PreguntaFrecuente[];
  /** Párrafo de compatibilidad para las páginas de categoría de la plataforma. */
  nota: string;
}

/** Tipos que se enseñan por plataforma: en su página se ven solo los productos de esa plataforma. */
export const A_MEDIDA = ["taladros", "atornilladores", "amoladoras", "sierras", "lijadoras", "multiherramientas", "baterias", "cargadores", "combos"] as const;

const PRECIO_FINAL: PreguntaFrecuente = {
  pregunta: "¿El precio que veo es el final?",
  respuesta: "Es el precio de Amazon.es en la última revisión; se actualiza cada día. Confirma el importe en Amazon antes de pagar.",
};

const UNIVERSALES =
  "Además de lo propio de la plataforma, aquí también aparecen los accesorios que sirven con cualquier marca: brocas, discos, niveles láser, cajas de herramientas y aspiradores de taller.";

/** Página de una plataforma: solo datos ciertos (lo que hay en el catálogo). */
function hubGenerico(m: { id: IdModelo; nombre: string }): HubModelo {
  return {
    modelo: m.id,
    nombre: m.nombre,
    completo: m.nombre,
    parrafos: [
      `Aquí reunimos las ofertas de Amazon.es de la plataforma ${m.nombre}: taladros, atornilladores, amoladoras, sierras, baterías y kits. Si ya tienes baterías de esta marca, busca las máquinas «solo cuerpo»: son las más baratas.`,
      UNIVERSALES,
    ],
    preguntas: [
      { pregunta: `¿Valen las baterías ${m.nombre} en todas las máquinas de la marca?`, respuesta: "Dentro de la misma plataforma y tensión, sí. Las baterías de 18 V de una marca no encajan en las de otra, así que comprueba siempre el nombre de la plataforma en la ficha." },
      { pregunta: "¿Qué significa «solo cuerpo»?", respuesta: "Que la máquina se vende sin batería ni cargador. Es la forma más barata de ampliar tu juego si ya tienes baterías compatibles." },
      PRECIO_FINAL,
    ],
    nota: `Para la plataforma ${m.nombre}, comprueba que la ficha nombre la tensión y el sistema de batería.`,
  };
}

/** Páginas de plataforma: solo las que la web ofrece (con productos suficientes). */
export const HUBS: Record<string, HubModelo> = Object.fromEntries(MODELOS_WEB.map((m) => [m.id, hubGenerico(m)]));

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
  otros: "Productos variados que no encajan en las demás categorías: revisa en cada ficha para qué plataforma y tensión están pensados.",
};
