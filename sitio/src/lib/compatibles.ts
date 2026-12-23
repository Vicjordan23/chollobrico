import { CATEGORIAS, MODELOS_WEB } from "@/core";
import { PLATAFORMAS, traeBateria, valeParaPlataforma } from "@/core/plataformas.mjs";
import { SISTEMAS } from "@/core/sistemas.mjs";
import { CHOLLOS, finalDe, type CholloOficial } from "@/datos/chollos";

/**
 * «¿Me vale mi batería?» (23/12/2026). Lo que se afirma sale de la fuente enlazada o de la ficha del fabricante; lo que no
 * se ha podido confirmar va en `duda` y se dice así. Los productos se eligen con las reglas estrictas de
 * core/plataformas.mjs: ante la duda, no salen. Los textos y las fuentes están en core/sistemas.mjs.
 */
interface Datos {
  si: string[];
  no: string[];
  duda?: string;
  fuente: { texto: string; url: string };
}

export interface Compatible extends Datos {
  id: string;
  nombre: string;
  /** Herramientas que se venden sin batería, por tipo; son las que interesan a quien ya tiene la suya. */
  grupos: { id: string; nombre: string; lista: CholloOficial[] }[];
  energia: CholloOficial[];
  total: number;
}

const ENERGIA = new Set(["baterias", "cargadores"]);
const porPrecio = (a: CholloOficial, b: CholloOficial) => finalDe(a) - finalDe(b);

export const COMPATIBLES: Compatible[] = PLATAFORMAS.filter((p) => SISTEMAS[p.id] && MODELOS_WEB.some((m) => m.id === p.id)).map((p) => {
  const suyos = CHOLLOS.filter((c) => valeParaPlataforma(c.tituloCompleto ?? c.titulo, p.id, c.puntos)).sort(porPrecio);
  const cuerpos = suyos.filter((c) => !ENERGIA.has(c.categoria) && traeBateria(c.tituloCompleto ?? c.titulo) === "solo");
  const grupos = CATEGORIAS.map((c) => ({ id: c.id, nombre: c.id === "otros" ? "Otras herramientas" : c.nombre, lista: cuerpos.filter((x) => x.categoria === c.id) })).filter((g) => g.lista.length > 0);
  return { ...SISTEMAS[p.id], id: p.id, nombre: p.nombre, grupos, energia: suyos.filter((c) => ENERGIA.has(c.categoria)), total: cuerpos.length };
});

export const COMPATIBLE_POR_ID = new Map(COMPATIBLES.map((c) => [c.id, c]));
