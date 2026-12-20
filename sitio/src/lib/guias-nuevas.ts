import type { PreguntaFrecuente } from "@/core";
import type { Guia } from "./guias";

/**
 * Guías informativas pensadas para búsquedas reales (16/12/2026). Programadas con `publicar` (ver calendario.ts).
 * Solo consejos generales verdaderos para cualquier eléctrico; nada de cifras de un modelo concreto ni precios escritos a mano:
 * los productos y precios de cada bloque salen del catálogo en cada build.
 */

const AFILIADO: PreguntaFrecuente = {
  pregunta: "¿Los enlaces son de afiliado?",
  respuesta:
    "Sí. Si compras desde uno de nuestros enlaces, Amazon nos paga una pequeña comisión y a ti no te cuesta nada más. Los productos se eligen por el catálogo y el precio, no por la comisión.",
};

export const GUIAS_NUEVAS: Guia[] = [];
void AFILIADO;
