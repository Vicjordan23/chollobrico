import { nombreDeClic as nombreDeKit } from "@/lib/kits";

/** Botones de Amazon que no son de un producto suelto: nombre con el que salen en el recuento propio. */
const HERRAMIENTAS: Record<string, string> = {
  "mi-taller": "Mi taller",
  "calculadora-pintura": "Calculadora de pintura",
  "calculadora-tarima": "Calculadora de tarima",
  "calculadora-tacos": "Calculadora de tacos",
  "amazon-business": "Amazon Business",
};

export function nombreDeClic(slug: string): string | undefined {
  const kit = nombreDeKit(slug);
  return kit ? `Kit: ${kit}` : HERRAMIENTAS[slug];
}
