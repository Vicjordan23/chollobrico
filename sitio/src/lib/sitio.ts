/** URL pública de la web (sin barra final). Se puede cambiar con NEXT_PUBLIC_SITIO o SITIO. */
export const SITIO = (process.env.NEXT_PUBLIC_SITIO ?? process.env.SITIO ?? "https://chollobrico.es").replace(/\/+$/, "");

/** Rama que construye Cloudflare (Workers Builds). Las vistas previas de otras ramas no se indexan. */
const RAMA = process.env.WORKERS_CI_BRANCH ?? process.env.CF_PAGES_BRANCH ?? "main";

/** Se indexa solo si NEXT_PUBLIC_INDEXAR=si (hasta el lanzamiento no se indexa nada). */
export const INDEXAR = process.env.NEXT_PUBLIC_INDEXAR ? process.env.NEXT_PUBLIC_INDEXAR === "si" : false; // 20/12/2026: no indexar hasta lanzar (poner NEXT_PUBLIC_INDEXAR=si en Cloudflare cuando haya catálogo)
