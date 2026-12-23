import type { Kit, PiezaKit } from "@/lib/kits";

/** Kits de Chollobrico. La lógica común está en kits.ts. */

export const META_KITS = {
  titulo: "Kits de herramientas: todo a la cesta en un clic",
  h1: "Kits de herramientas en un clic",
  descripcion: "Lo que hace falta para colgar algo en la pared, montar muebles o equipar tu primera casa, junto y con el total. Quita lo que ya tengas.",
  intro: "Cada kit junta las piezas que se usan a la vez. Desmarca lo que ya tengas, cambia lo que no te convenza y mándalo todo a la cesta de Amazon con un solo botón.",
};

const TALADRO: PiezaKit = {
  nombre: "Taladro percutor",
  texto: "Con percusión, para ladrillo y hormigón. Trae batería y cargador o va con cable.",
  categoria: "taladros",
  buscar: "percu",
  sin: "SDS|solo cuerpo|sin bater|no incluye bater|sin cargador|perforador|demoledor|solo\\b",
  minEuros: 35,
  maxEuros: 110,
};
const TACOS: PiezaKit = {
  nombre: "Tacos con tornillo",
  texto: "Los de nailon de dos componentes valen para ladrillo, hormigón y pladur. Mira en la caja cuánto peso aguantan en tu pared.",
  buscar: "taco.*(tornillo|duopower)|duopower",
  sin: "taladro|broca|gancho",
  maxEuros: 25,
};

export const KITS: Kit[] = [
  {
    id: "colgar-en-la-pared",
    icono: "🖼️",
    titulo: "Kit para colgar en la pared",
    texto: "Para baldas, muebles, cuadros o la tele. La broca va del mismo diámetro que el taco: para un taco de 6 mm, broca de 6 mm.",
    en: ["colgar-en-la-pared"],
    piezas: [
      TALADRO,
      { nombre: "Brocas para pared", texto: "De carburo, para ladrillo y hormigón. Las de metal o madera se queman aquí.", buscar: "broca.*(hormig|mamposter|piedra)", sin: "portabrocas|taladro|SDS|HSS|metal|madera|azulejo", maxEuros: 25 },
      TACOS,
      { nombre: "Nivel", texto: "Para que quede recto. El láser pinta la línea en la pared y deja las dos manos libres.", categoria: "niveles", buscar: "nivel", maxEuros: 45, opcional: true },
    ],
  },
  {
    id: "montar-muebles",
    icono: "🪑",
    titulo: "Kit para montar muebles",
    texto: "Lo que evita acabar con la muñeca rota: un atornillador pequeño y llaves con mango, en lugar de la que viene en la bolsa.",
    en: ["montar-muebles"],
    piezas: [
      { nombre: "Atornillador pequeño", texto: "Con 4 o 5 Nm sobra: más fuerza pasa de rosca el aglomerado.", categoria: "atornilladores", buscar: "atornillador", sin: "impacto|solo\\b|sin bater|neum[aá]tic|cuerpo|adaptador angular|angular de 90", minEuros: 18, maxEuros: 60 },
      { nombre: "Llaves allen", texto: "Casi todos los muebles de kit van con tornillo allen.", categoria: "manuales", buscar: "allen" },
      { nombre: "Destornilladores", texto: "Para la última vuelta a mano y las bisagras.", categoria: "manuales", buscar: "juego de destornilladores", sin: "VDE", maxEuros: 35, opcional: true },
      { ...TACOS, texto: "Para fijar a la pared los muebles altos y que no vuelquen." },
    ],
  },
  {
    id: "primera-casa",
    icono: "🏠",
    titulo: "Kit para la primera casa",
    texto: "Con esto se resuelve casi todo lo que sale en un piso: apretar, colgar, medir y mirar debajo del fregadero.",
    en: ["empezar-en-el-bricolaje"],
    piezas: [
      { nombre: "Caja de herramientas completa", texto: "Con martillo, alicates, llaves y destornilladores.", categoria: "cajas", buscar: "completa", sin: "vac[ií]a|electrico|eléctrico", minEuros: 30, maxEuros: 95 },
      TALADRO,
      { ...TACOS, opcional: true },
      { nombre: "Linterna frontal", texto: "Deja las manos libres si se va la luz o hay que mirar bajo el fregadero.", categoria: "linternas", buscar: "frontal", maxEuros: 35, opcional: true },
    ],
  },
  {
    id: "lijar",
    icono: "🪵",
    titulo: "Kit para lijar sin llenar todo de polvo",
    texto: "Para puertas, mesas o una pared con gotelé. Lija siempre con mascarilla, aunque la lijadora recoja el polvo.",
    en: ["pintar-y-renovar", "trabajar-la-madera"],
    piezas: [
      { nombre: "Lijadora", texto: "La excéntrica (rotorbital) deja menos marcas y sirve para casi todo.", categoria: "lijadoras", buscar: "lijadora", sin: "solo\\b|cuerpo|sin bater|juego de|ajuste|recambio|jirafa", minEuros: 25, maxEuros: 70 },
      { nombre: "Aspirador de taller", texto: "Recoge el polvo fino que una aspiradora de casa no aguanta. Mira si su manguera encaja con la lijadora.", categoria: "aspiradores", buscar: "aspirador.*(seco|agua|polvo)", sin: "bolsa|filtro para|kit de|solo\\b|cuerpo|18 ?V", minEuros: 40, maxEuros: 110 },
    ],
  },
];
