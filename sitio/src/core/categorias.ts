/** Tipos de producto de Chollobrico. El orden de REGLAS importa: gana la primera que encaja. */
export type IdCategoria =
  | "taladros"
  | "atornilladores"
  | "amoladoras"
  | "sierras"
  | "lijadoras"
  | "multiherramientas"
  | "baterias"
  | "cargadores"
  | "combos"
  | "aspiradores"
  | "linternas"
  | "cajas"
  | "accesorios"
  | "niveles"
  | "compresores"
  | "otros";

export interface Categoria {
  id: IdCategoria;
  nombre: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: "taladros", nombre: "Taladros y martillos" },
  { id: "atornilladores", nombre: "Atornilladores e impacto" },
  { id: "amoladoras", nombre: "Amoladoras" },
  { id: "sierras", nombre: "Sierras" },
  { id: "lijadoras", nombre: "Lijadoras" },
  { id: "multiherramientas", nombre: "Multiherramientas" },
  { id: "baterias", nombre: "Baterías" },
  { id: "cargadores", nombre: "Cargadores de batería" },
  { id: "combos", nombre: "Kits y packs" },
  { id: "aspiradores", nombre: "Aspiradores de taller" },
  { id: "linternas", nombre: "Linternas y focos" },
  { id: "cajas", nombre: "Cajas y organizadores" },
  { id: "accesorios", nombre: "Brocas, discos y accesorios" },
  { id: "niveles", nombre: "Niveles y medición" },
  { id: "compresores", nombre: "Compresores y pistolas" },
  { id: "otros", nombre: "Otros" },
];

/** Grupo general del catálogo (buscar.txt) → tipo de producto. */
export const CATEGORIA_DE_GRUPO: Record<string, IdCategoria> = {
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

const REGLAS: [IdCategoria, RegExp][] = [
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

function normalizar(texto: string): string {
  return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/** Tipo de producto a partir del título (y, si hace falta, la descripción). */
export function categoriaDe(titulo: string, descripcion = ""): IdCategoria {
  for (const texto of [titulo, descripcion]) {
    const t = normalizar(texto);
    for (const [id, regla] of REGLAS) if (regla.test(t)) return id;
  }
  return "otros";
}

export function nombreCategoria(id: IdCategoria): string {
  return CATEGORIAS.find((c) => c.id === id)?.nombre ?? "Otros";
}
