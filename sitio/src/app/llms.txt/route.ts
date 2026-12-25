import { MODELOS } from "@/core";
import { MARCAS_HERRAMIENTA, rutaMarca } from "@/lib/marcas-herramientas";
import { AVERIAS, rutaAveria } from "@/lib/averias";
import { GUIAS } from "@/lib/guias";
import { publicables } from "@/lib/ranking-motor";
import { RANKINGS } from "@/lib/rankings";
import { SECCIONES } from "@/lib/secciones";
import { SITIO } from "@/lib/sitio";
import { TELEGRAM } from "@/lib/telegram";

export const dynamic = "force-static";

/** Resumen para asistentes de IA (formato llms.txt). Google no lo usa; es opcional y solo describe lo que ya es público. */
export function GET() {
  const modelos = MODELOS.map((m) => `- [Herramientas ${m.nombre}](${SITIO}/modelo/${m.id}): máquinas, baterías y accesorios de ${m.nombre}.`).join("\n");
  const guias = GUIAS.map((g) => `- [${g.h1}](${SITIO}/guias/${g.slug}): ${g.resumen}`).join("\n");
  const mejores = publicables(RANKINGS).map((r) => `- [${r.h1}](${SITIO}/mejores/${r.slug}): ${r.resumen}`).join("\n");
  const cuerpo = `# Chollobrico

> Web gratuita en español con chollos en herramientas y bricolaje (Makita, Bosch, DeWalt, Einhell y otros) que se venden en Amazon.es. Cada producto muestra su precio en Amazon, revisado cada día. Solo llamamos chollo a una bajada real de al menos el 10 % y 2 €.

## Páginas principales
- [Chollos de esta semana](${SITIO}/chollos-esta-semana): accesorios con más descuento, con precio revisado en los últimos 7 días.
- [Bajadas de precio](${SITIO}/bajadas-de-precio): productos rebajados en Amazon.es sobre el precio anterior o recomendado que muestra la tienda.
- [Comparativas](${SITIO}/comparativas): taladros, amoladoras, baterías, kits y más, comparados por tipo.
${SECCIONES.map((x) => `- [${x.h1}](${SITIO}/para/${x.slug}): ${x.descripcion}`).join("\n")}
- [Kits en un clic](${SITIO}/kits): listas de productos que se compran juntos, con un botón que los añade todos a la cesta de Amazon.
- [¿Me vale mi batería?](${SITIO}/me-vale-mi-bateria): con qué herramientas funciona la batería de cada marca y con cuáles no, con fuentes.
- [¿Qué broca necesito?](${SITIO}/que-broca-necesito): diámetro de broca, profundidad y tornillo según la pared y el taco, y brocas para roscar.
- [¿Qué lija necesito?](${SITIO}/que-lija-necesito): grano de lija según el trabajo, de la primera pasada a la última.
- [Garantía de herramientas por marca](${SITIO}/marcas): años, plazo para registrarla y si cubre la batería.
${MARCAS_HERRAMIENTA.map((m) => `- [¿${m.nombre} es buena marca?](${SITIO}${rutaMarca(m.id)}): ${m.descripcion}`).join("\n")}
${AVERIAS.map((a) => `- [${a.h1}](${SITIO}${rutaAveria(a.slug)}): ${a.descripcion}`).join("\n")}
- [Mi taller](${SITIO}/mi-taller): herramientas que se venden sin batería para cada sistema de baterías.
- [Calculadora de pintura](${SITIO}/calculadora-pintura): metros, litros y botes para una habitación.
- [Calculadora de tarima](${SITIO}/calculadora-tarima): cajas de suelo, base aislante y rodapié.
- [Calculadora de tacos](${SITIO}/calculadora-tacos): cuántos tacos, qué broca y qué largo de tornillo.
- [Guías](${SITIO}/guias): qué comprar primero, kit de emergencia, regalos y guías por modelo.
- [Los mejores](${SITIO}/mejores): artículos «Los mejores…» con los productos ordenados por lo que anuncia cada ficha y el precio de hoy.
- [Cómo elegimos](${SITIO}/como-elegimos): de dónde salen los precios y qué es un chollo aquí.
${modelos}

## Guías
${guias}

## Los mejores
${mejores}

## Notas
- Los precios se revisan a diario y pueden cambiar; Amazon.es es la fuente final.
- No hay valoraciones ni reseñas inventadas. Chollobrico no es una web oficial de ninguna marca de herramientas.
- Canal de Telegram: ${TELEGRAM}
`;
  return new Response(cuerpo, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
