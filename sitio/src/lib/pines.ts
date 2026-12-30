import { AVERIAS, rutaAveria } from "@/lib/averias";
import { MATERIALES } from "@/lib/brocas";
import { COMPATIBLES } from "@/lib/compatibles";
import { GUIAS } from "@/lib/guias";
import { GUIAS_ELEGIR } from "@/lib/guias-elegir";
import { TRABAJOS } from "@/lib/lijas";

/**
 * Lo que se puede poner en un pin de Pinterest (30/12/2026): solo consejos que ya están en la web, sin fotos de Amazon ni precios.
 * Lo lee pines.py, que dibuja las imágenes y prepara los canales. Tableros: baterias, averias, taller y guias.
 */
export interface Pin {
  id: string;
  tablero: "baterias" | "averias" | "taller" | "guias";
  titulo: string;
  /** [parte destacada, explicación]; la destacada puede ir vacía. */
  puntos: [string, string][];
  texto: string;
  ruta: string;
}

const MAXIMO = 5;
/** «Ángulo de oscilación: con más ángulo…» → la primera parte va destacada. */
const sueltos = (lista: string[]): [string, string][] =>
  lista.slice(0, MAXIMO).map((t) => {
    const corte = t.lastIndexOf(": ", 45);
    return corte > 0 ? [t.slice(0, corte), t.slice(corte + 2, corte + 3).toUpperCase() + t.slice(corte + 3)] : ["", t];
  });
const A_MANO = new Set(GUIAS_ELEGIR.map((g) => g.slug));

export function pines(): Pin[] {
  return [
    ...AVERIAS.map((a): Pin => {
      const tabla = a.tablas?.find((t) => t.filas.length >= 3 && t.filas.every((f) => f.length >= 2));
      return {
        id: a.slug,
        tablero: a.grupo === "baterias" ? "baterias" : "averias",
        titulo: a.titulo,
        puntos: tabla
          ? tabla.filas.slice(0, MAXIMO).map((f) => [f[0], f.slice(1, 3).join(". ")])
          : sueltos(a.pasos && a.pasos.lista.length >= 3 ? a.pasos.lista : a.respuesta),
        texto: a.descripcion,
        ruta: rutaAveria(a.slug),
      };
    }),
    ...COMPATIBLES.map((c): Pin => ({
      id: `bateria-${c.id}`,
      tablero: "baterias",
      titulo: `¿Con qué funciona tu batería ${c.nombre}?`,
      puntos: [...c.si.map((t): [string, string] => ["Sí", t]), ...c.no.map((t): [string, string] => ["No", t])].slice(0, MAXIMO),
      texto: `Con qué herramientas funciona una batería ${c.nombre} y con cuáles no, según la marca.`,
      ruta: `/me-vale-mi-bateria/${c.id}`,
    })),
    ...MATERIALES.map((m): Pin => ({
      id: `broca-${m.id}`,
      tablero: "taller",
      titulo: `Qué broca usar en ${m.nombre.toLowerCase()}`,
      puntos: [["Broca", m.broca], ["Percusión", m.percusion === "si" ? "Sí, puesta" : "No, quítala"], ["Consejo", m.consejo]],
      texto: `Qué broca necesitas para taladrar ${m.nombre.toLowerCase()}, si va con percusión y un consejo para que salga bien.`,
      ruta: "/que-broca-necesito",
    })),
    ...TRABAJOS.map((t): Pin => ({
      id: `lija-${t.id}`,
      tablero: "taller",
      titulo: `Qué lija usar: ${t.nombre.toLowerCase()}`,
      puntos: [...t.granos.map((g, i): [string, string] => [`Grano ${g}`, t.para[i]]), ["Consejo", t.consejo]],
      texto: `Los granos de lija para ${t.nombre.toLowerCase()}, por orden, y qué consigues con cada uno.`,
      ruta: "/que-lija-necesito",
    })),
    ...GUIAS.filter((g) => A_MANO.has(g.slug) && g.comoElegir.length >= 3).map((g): Pin => ({
      id: g.slug,
      tablero: "guias",
      titulo: g.h1,
      puntos: sueltos(g.comoElegir),
      texto: g.descripcion,
      ruta: `/guias/${g.slug}`,
    })),
  ];
}
