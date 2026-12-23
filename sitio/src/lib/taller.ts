import { fotoConAncho } from "@/core";
import { finalDe } from "@/datos/chollos";
import { COMPATIBLES } from "@/lib/compatibles";

/** Datos de «Mi taller» (/mi-taller): herramientas sin batería de cada sistema y lo que cuesta hoy su juego de batería y cargador. */
export interface Cuerpo {
  asin: string;
  slug: string;
  titulo: string;
  foto: string;
  precio: number;
  tipo: string;
}

export interface SistemaTaller {
  id: string;
  nombre: string;
  cuerpos: Cuerpo[];
  /** Juego original de batería y cargador más barato: lo que no se vuelve a pagar al comprar solo el cuerpo. */
  juego?: { titulo: string; slug: string; precio: number };
}

const POR_TIPO = 6;
/** Trae las dos cosas. Los cargadores sueltos también nombran las baterías, y al revés. */
const JUEGO = /bater[ií]as?\b[^|]{0,45}(\+|\by\b|\bcon\b|,|incluye)[^|]{0,20}\bcargador|kit de principiante[^|]*\|.*cargador|(\+|\by\b) \d? ?bater[ií]as?\b.*cargador|cargador[^|]{0,25}\+ ?\d? ?bater[ií]a/i;
const SUELTO = /^cargador de bater|sin cargador|cargador (r[aá]pido )?(compatible|para)|adaptador|soporte|funda/i;

export const SISTEMAS: SistemaTaller[] = COMPATIBLES.filter((c) => c.total > 0).map((c) => {
  const juego = c.energia.find((x) => {
    const t = x.tituloCompleto ?? x.titulo;
    return JUEGO.test(t) && !SUELTO.test(t);
  });
  return {
    id: c.id,
    nombre: c.nombre,
    cuerpos: c.grupos.flatMap((g) =>
      g.lista.slice(0, POR_TIPO).map((x) => ({ asin: x.id, slug: x.slug, titulo: x.titulo, foto: fotoConAncho(x.foto, 200), precio: finalDe(x), tipo: g.nombre })),
    ),
    juego: juego && { titulo: juego.titulo, slug: juego.slug, precio: finalDe(juego) },
  };
});
