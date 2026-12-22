import { deTemporada } from "./temporadas";

/** Página que se destaca en la cabecera y en la portada. Cambia sola con la temporada (temporadas.ts); fuera de campaña, la de aquí. */
export interface Destacado {
  ruta: string;
  titulo: string;
}

export const DESTACADO: Destacado = deTemporada() ?? { ruta: "/guias/herramientas-basicas-para-el-hogar", titulo: "Herramientas básicas para casa" };
