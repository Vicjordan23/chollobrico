import { CalculadoraTacos, type CajaTacos } from "@/components/CalculadoraTacos";
import { PaginaCalculadora } from "@/components/PaginaCalculadora";
import { SelloPrecio } from "@/components/SelloPrecio";
import { fotoConAncho } from "@/core";
import { CHOLLOS, finalDe } from "@/datos/chollos";
import { FUENTES_BROCAS } from "@/lib/brocas";
import { metaPagina } from "@/lib/seo";

const RUTA = "/calculadora-tacos";

export const metadata = metaPagina({
  titulo: "Calculadora de tacos: cuántos, qué broca y qué tornillo",
  descripcion: "Di qué taco usas, cuántos agujeros vas a hacer y el grosor de lo que cuelgas: te damos la broca, la profundidad y el largo del tornillo.",
  ruta: RUTA,
});

/** Cajas con taco y tornillo cuyas unidades dice el título de Amazon. */
const CAJAS = [
  { taco: "6 x 30", unidades: 30, asin: "B07NDYMHRZ" },
  { taco: "8 x 40", unidades: 25, asin: "B07NDRJGTN" },
];

const PREGUNTAS = [
  {
    pregunta: "¿Qué taco pongo para un mueble de cocina?",
    respuesta: "El que pida el fabricante del mueble. En ladrillo u hormigón lo normal es de 8 o de 10. Mira en la caja del taco el peso que aguanta en tu pared y reparte la carga entre varios.",
  },
  {
    pregunta: "¿Qué pasa si el tornillo es corto?",
    respuesta: "No abre el taco hasta el final y aguanta mucho menos. La punta tiene que asomar un poco por detrás del taco.",
  },
  {
    pregunta: "¿Vale para pladur?",
    respuesta: "No. Esta cuenta es para pared maciza. En pladur usa tacos para placa, con la broca que diga su caja.",
  },
];

export default function PaginaTacos() {
  const cajas: CajaTacos[] = CAJAS.flatMap((x) => {
    const c = CHOLLOS.find((y) => y.id === x.asin);
    return c ? [{ ...x, slug: c.slug, titulo: c.titulo, foto: fotoConAncho(c.foto, 200), precio: finalDe(c) }] : [];
  });
  return (
    <PaginaCalculadora
      ruta={RUTA}
      h1="¿Cuántos tacos y qué tornillo necesito?"
      intro="Para colgar en ladrillo u hormigón. Elige el taco y di cuántos agujeros vas a hacer."
      fuentes={FUENTES_BROCAS.slice(0, 1)}
      preguntas={PREGUNTAS}
    >
      <CalculadoraTacos cajas={cajas} />
      {cajas.length > 0 && <SelloPrecio />}
    </PaginaCalculadora>
  );
}
