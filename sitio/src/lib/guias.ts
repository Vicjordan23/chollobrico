import type { IdCategoria, IdModelo, IdTienda, PreguntaFrecuente } from "@/core";
import type { IdOrden } from "@/datos/chollos";
import { yaPublicado } from "./calendario";
import { GUIAS_TEMPORADA } from "./guias-temporada";
import { GUIAS_NUEVAS } from "./guias-nuevas";
import { GUIAS_ELEGIR } from "./guias-elegir";
import guiasAuto from "@/datos/guias-auto.json";
import guiasBusquedas from "@/datos/guias-busquedas.json";

/**
 * Guías de compra (páginas editoriales). El texto son consejos generales verdaderos para cualquier unidad;
 * los números (productos, precios, fechas) y los productos de cada bloque se calculan en la página con el catálogo real.
 * Sin puntuaciones ni opiniones inventadas: son selecciones con precio, no rankings probados.
 */

export interface BloqueGuia {
  titulo: string;
  /** Texto breve bajo el título (consejo de compra de la categoría, por ejemplo). */
  texto?: string;
  /** Solo productos compatibles con este modelo (incluye los universales). */
  version?: IdModelo;
  categoria?: IdCategoria;
  /** Precio final máximo en euros. */
  maxEuros?: number;
  orden?: IdOrden;
  /** Expresión regular (sin barras, insensible a mayúsculas) que debe cumplir el título del producto. */
  buscar?: string;
  /** Solo productos de esta tienda. */
  tienda?: IdTienda;
}

export interface Guia {
  slug: string;
  /** Título de la página (SEO). */
  titulo: string;
  h1: string;
  descripcion: string;
  /** Frase para la tarjeta del índice de guías. */
  resumen: string;
  intro: string[];
  comoElegir: string[];
  bloques: BloqueGuia[];
  /** Productos concretos comparados o analizados; cada fila es [etiqueta, valor por producto]. */
  comparativa?: { slugs: string[]; nombres: string[]; filas: string[][]; suma?: boolean };
  preguntas: PreguntaFrecuente[];
  /** Modelo al que se refiere la guía, para enlazar a su página. */
  version?: IdModelo;
  /** Título de la lista de `comoElegir` si no es una guía de compra. */
  tituloLista?: string;
  /** Aviso destacado bajo la introducción. */
  aviso?: string;
  /** Enlaces a las fuentes oficiales consultadas. */
  fuentes?: { texto: string; url: string }[];
  /** Otra guía que se enlaza destacada bajo la introducción. */
  destacada?: { slug: string; texto: string };
  /** Día de publicación (AAAA-MM-DD, hora de Madrid). Antes no existe. Ver calendario.ts. */
  publicar?: string;
  /** Rutas internas (/guias/…, /mejores/…) que se enlazan en «Sigue leyendo». Las que aún no existen se omiten. */
  lecturas?: string[];
}

const PREGUNTA_AFILIADO: PreguntaFrecuente = {
  pregunta: "¿Los enlaces son de afiliado?",
  respuesta:
    "Sí. Si compras desde uno de nuestros enlaces, Amazon nos paga una pequeña comisión y a ti no te cuesta nada más. Es lo que mantiene la web gratuita. Los productos se eligen por el catálogo y el precio, no por la comisión.",
};

const GUIAS_DE_SIEMPRE: Guia[] = [];

/** Comparativas y análisis que escribe cada día el workflow «Artículos automáticos» (scripts/articulos-auto.mjs, 17/12/2026). */
const A_MANO = new Set([...GUIAS_ELEGIR, ...GUIAS_NUEVAS, ...GUIAS_TEMPORADA].map((g) => g.slug));
const GUIAS_AUTO = [...GUIAS_ELEGIR, ...(guiasAuto as unknown as Guia[]), ...(guiasBusquedas as unknown as Guia[]).filter((g) => !A_MANO.has(g.slug))];

/** Guías publicadas hoy: las de siempre y las nuevas cuya fecha ha llegado. */
export const GUIAS: Guia[] = [...GUIAS_DE_SIEMPRE, ...GUIAS_NUEVAS, ...GUIAS_TEMPORADA, ...GUIAS_AUTO].filter(yaPublicado);

/** Todas, también las programadas (para el calendario y las pruebas). */
export const TODAS_LAS_GUIAS: Guia[] = [...GUIAS_DE_SIEMPRE, ...GUIAS_NUEVAS, ...GUIAS_TEMPORADA, ...GUIAS_AUTO];

export const GUIA_POR_SLUG = new Map(GUIAS.map((g) => [g.slug, g]));

/**
 * Guías para «Sigue leyendo»: primero las que comparten categorías (y modelo) y, en empate, las siguientes
 * de la lista en orden circular, para que todas reciban enlaces y no solo las primeras.
 */
export function guiasRelacionadas(guia: Guia, cuantas = 4): Guia[] {
  const categorias = (g: Guia) => new Set(g.bloques.flatMap((b) => (b.categoria ? [b.categoria] : [])));
  const suyas = categorias(guia);
  const desde = GUIAS.findIndex((g) => g.slug === guia.slug);
  const parecido = (g: Guia) => {
    const otras = categorias(g);
    const comunes = [...suyas].filter((c) => otras.has(c)).length;
    return comunes / (new Set([...suyas, ...otras]).size || 1);
  };
  const circular = [...GUIAS.slice(desde + 1), ...GUIAS.slice(0, desde)];
  const ordenadas = circular.map((g) => ({ g, n: parecido(g) })).sort((a, b) => b.n - a.n);
  const elegidas = ordenadas.slice(0, cuantas - 1).map((x) => x.g);
  const resto = circular.filter((g) => !elegidas.includes(g));
  return [...elegidas, ...resto.slice(0, 1)];
}

/** Guías de una categoría para enlazarlas desde su página: primero las más centradas en ella. */
export function guiasDeCategoria(categoria: string, cuantas = 5): Guia[] {
  return GUIAS.map((g) => ({ g, peso: g.bloques.filter((b) => b.categoria === categoria).length / (g.bloques.length || 1) }))
    .filter((x) => x.peso > 0)
    .sort((a, b) => b.peso - a.peso)
    .slice(0, cuantas)
    .map((x) => x.g);
}

/** Guías para enlazar desde una ficha: primero la de su modelo y después las de su categoría. */
export function guiasDeProducto(producto: { titulo: string; categoria: string; modelos?: string; slug?: string }, cuantas = 3): Guia[] {
  const delModelo = GUIAS.filter((g) => g.version && producto.modelos && g.h1.includes(producto.modelos));
  const resto = guiasDeCategoria(producto.categoria, cuantas);
  return [...new Set([...delModelo, ...resto])].slice(0, cuantas);
}

/** Guías de selección (todas las que no son de un modelo). */
export function guiasMejores(): Guia[] {
  return GUIAS.filter((g) => !g.version);
}
