import { CalculadoraPintura } from "@/components/CalculadoraPintura";
import { PaginaCalculadora } from "@/components/PaginaCalculadora";
import { metaPagina } from "@/lib/seo";

const RUTA = "/calculadora-pintura";

export const metadata = metaPagina({
  titulo: "Calculadora de pintura: cuántos litros necesito",
  descripcion: "Pon las medidas de la habitación y te decimos los metros, los litros, los botes y la lista de la compra para pintar paredes y techo.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Cuántos litros hacen falta para una habitación de 12 m²?",
    respuesta: "Una de 4 x 3 metros y 2,5 de alto, con una puerta y una ventana, tiene unos 44 m² entre paredes y techo. A dos manos y con una pintura de 10 m² por litro son casi 10 litros.",
  },
  {
    pregunta: "¿Cuánto cunde un litro de pintura?",
    respuesta: "En plástica de interior, entre 8 y 12 m² por litro y mano, según el fabricante y la pared. Las rugosas y las que nunca se han pintado se beben más.",
  },
  {
    pregunta: "¿Una mano o dos?",
    respuesta: "Dos es lo normal. Una puede bastar para repasar el mismo color. Si pasas de un color oscuro a uno claro, cuenta con tres.",
  },
];

export default function PaginaPintura() {
  return (
    <PaginaCalculadora
      ruta={RUTA}
      h1="¿Cuánta pintura necesito?"
      intro="Pon las medidas de la habitación. Verás los litros, los botes y todo lo demás que hace falta para pintarla."
      fuentes={[{ nombre: "Tollens, ficha de pintura para paredes y techos de interior", url: "https://cdn.shopify.com/s/files/1/0578/2297/0011/files/4810-PAREDES-Y-TECHOS-INTERIOR.pdf" }]}
      preguntas={PREGUNTAS}
    >
      <CalculadoraPintura />
    </PaginaCalculadora>
  );
}
