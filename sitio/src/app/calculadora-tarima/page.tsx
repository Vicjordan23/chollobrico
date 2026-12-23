import { CalculadoraTarima } from "@/components/CalculadoraTarima";
import { PaginaCalculadora } from "@/components/PaginaCalculadora";
import { metaPagina } from "@/lib/seo";

const RUTA = "/calculadora-tarima";

export const metadata = metaPagina({
  titulo: "Calculadora de tarima: cuántas cajas de suelo comprar",
  descripcion: "Di las medidas de la habitación y lo que trae cada caja: te damos las cajas de suelo, la base aislante, las barras de rodapié y la lista de la compra.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Cuánto suelo de más hay que comprar?",
    respuesta: "Lo habitual es un 10 % si lo pones recto y un 15 % en diagonal, porque los cortes se desperdician más. Guarda alguna lama por si un día se estropea una.",
  },
  {
    pregunta: "¿Qué separación dejo con la pared?",
    respuesta: "Quick-Step pide de 8 a 10 mm en todos los lados para sus laminados, porque el suelo se dilata. El rodapié tapa el hueco. Manda lo que digan las instrucciones de tu suelo.",
  },
  {
    pregunta: "¿Necesito base aislante?",
    respuesta: "En casi todos los suelos de clic, sí: amortigua el ruido y las pequeñas irregularidades. Algunos ya la traen pegada y entonces no se pone otra.",
  },
];

export default function PaginaTarima() {
  return (
    <PaginaCalculadora
      ruta={RUTA}
      h1="¿Cuántas cajas de suelo necesito?"
      intro="Para tarima flotante, laminado o vinílico de clic. Si la habitación tiene forma de L, calcula cada rectángulo por separado y suma los metros."
      fuentes={[{ nombre: "Quick-Step, instrucciones de instalación de laminados", url: "https://pavimentosarquiservi.com/images/pdf/PDF%20QUICKSTEP/Instalacion/instalacionquickstep.pdf" }]}
      preguntas={PREGUNTAS}
    >
      <CalculadoraTarima />
    </PaginaCalculadora>
  );
}
