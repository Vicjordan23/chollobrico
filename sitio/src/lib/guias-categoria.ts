import type { PreguntaFrecuente } from "@/core";

/**
 * Guía propia de cada categoría del menú lateral (/comparativas/<id>): qué es, para qué sirve, compatibilidad,
 * instalación, qué mirar al comprar y preguntas frecuentes. Regla: nada de pruebas propias, notas ni cifras inventadas.
 * Lo que depende del fabricante o del manual del coche se dice así.
 */
export interface GuiaCategoria {
  titulo: string;
  descripcion: string;
  queEs: string[];
  paraQue: string[];
  compatibilidad: string;
  /** Orientativo: si se pone sin herramientas, con algo de maña o mejor en taller. */
  dificultad: string;
  pasos: string[];
  /** Advertencia destacada (seguridad, normativa, manual del coche). */
  aviso?: string;
  queMirar: string[];
  preguntas: PreguntaFrecuente[];
  /** Otras categorías relacionadas (ids de comparativas). */
  relacionadas: string[];
  /** Guías relacionadas (slugs de /guias). */
  guias: string[];
  fuentes?: { texto: string; url: string }[];
}

export const GUIAS_CATEGORIA: Record<string, GuiaCategoria> = {};
