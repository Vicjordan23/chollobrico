/**
 * Temporadas del año (22/12/2026): qué guía se destaca en la cabecera y en la portada en cada una.
 *
 * Se repite cada año: `desde` y `hasta` son mes y día (MM-DD), los dos incluidos. Las guías están escritas y con fecha en
 * guias-temporada.ts, y salen unas semanas antes para que Google las tenga cuando empiece la búsqueda.
 * Semana Santa cambia de fecha: revisar su ventana cada año (en 2027, del 21 al 28 de marzo).
 * Prime Day no tiene ventana porque Amazon anuncia el día con pocas semanas: cuando lo diga, añadirla aquí.
 */
import { hoy } from "./calendario";
import type { Destacado } from "./destacado";

export interface Temporada extends Destacado {
  desde: string;
  hasta: string;
}

export const TEMPORADAS: Temporada[] = [
  { desde: "12-01", hasta: "12-23", ruta: "/guias/regalos-de-herramientas-para-navidad", titulo: "Regalos de herramientas" },
  { desde: "12-24", hasta: "12-31", ruta: "/guias/regalos-de-reyes-para-un-manitas", titulo: "Regalos de Reyes" },
  { desde: "01-01", hasta: "01-05", ruta: "/guias/regalos-de-reyes-para-un-manitas", titulo: "Regalos de Reyes" },
  { desde: "01-06", hasta: "01-31", ruta: "/guias/rebajas-de-enero-herramientas", titulo: "Rebajas de enero" },
  { desde: "03-01", hasta: "03-19", ruta: "/guias/regalos-dia-del-padre-herramientas", titulo: "Día del Padre" },
  { desde: "03-20", hasta: "04-19", ruta: "/guias/bricolaje-en-semana-santa", titulo: "Bricolaje en Semana Santa" },
  { desde: "04-20", hasta: "06-15", ruta: "/guias/herramientas-de-jardin-para-primavera", titulo: "Jardín en primavera" },
  { desde: "11-01", hasta: "11-30", ruta: "/guias/black-friday-herramientas", titulo: "Black Friday" },
];

/** La guía de la temporada en la que estamos, o null fuera de campaña. */
export function deTemporada(dia = hoy()): Destacado | null {
  const md = dia.slice(5);
  const t = TEMPORADAS.find((x) => x.desde <= md && md <= x.hasta);
  return t ? { ruta: t.ruta, titulo: t.titulo } : null;
}
