import { tipoDeTitulo } from "./clasificar.mjs";

/** Tipos de producto de Chollobrico. Las reglas para reconocerlos en el título están en clasificar.mjs. */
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
  | "jardin"
  | "manuales"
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
  { id: "manuales", nombre: "Herramienta manual" },
  { id: "jardin", nombre: "Jardín y limpieza" },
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
  Tacos: "accesorios",
  Lijas: "accesorios",
  "Brocas hormigón": "accesorios",
  "Brocas metal": "accesorios",
  "Brocas madera": "accesorios",
  "Brocas azulejo": "accesorios",
  Cortacésped: "jardin",
  Desbrozadora: "jardin",
  Cortasetos: "jardin",
  Motosierra: "jardin",
  Soplador: "jardin",
};

/** Tipo de producto a partir del título (y, si hace falta, la descripción). */
export function categoriaDe(titulo: string, descripcion = ""): IdCategoria {
  const porTitulo = tipoDeTitulo(titulo) as IdCategoria;
  return porTitulo === "otros" && descripcion ? (tipoDeTitulo(descripcion) as IdCategoria) : porTitulo;
}

export function nombreCategoria(id: IdCategoria): string {
  return CATEGORIAS.find((c) => c.id === id)?.nombre ?? "Otros";
}
