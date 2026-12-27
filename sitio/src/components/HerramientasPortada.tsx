import Link from "@/components/Enlace";
import { Seccion } from "@/components/Seccion";

const HERRAMIENTAS = [
  { ruta: "/mi-taller", icono: "🧰", titulo: "Mi taller", texto: "Marca tus baterías y mira qué comprar sin batería." },
  { ruta: "/me-vale-mi-bateria", icono: "🔋", titulo: "¿Me vale mi batería?", texto: "Con qué herramientas funciona la que ya tienes." },
  { ruta: "/que-broca-necesito", icono: "🔩", titulo: "¿Qué broca necesito?", texto: "La broca y el tornillo para tu pared y tu taco." },
  { ruta: "/que-lija-necesito", icono: "🪚", titulo: "¿Qué lija necesito?", texto: "Con qué grano empezar y con cuál terminar." },
  { ruta: "/averias", icono: "🚑", titulo: "¿No carga o no arranca?", texto: "Qué significan las luces y qué probar antes de comprar." },
  { ruta: "/marcas", icono: "🏷️", titulo: "¿Es buena marca?", texto: "Garantía de 10 marcas y para quién es cada una." },
  { ruta: "/calculadora-pintura", icono: "🎨", titulo: "¿Cuánta pintura necesito?", texto: "Litros, botes y lista de la compra." },
  { ruta: "/calculadora-tarima", icono: "🪵", titulo: "¿Cuántas cajas de suelo?", texto: "Cajas, base aislante y rodapié." },
  { ruta: "/calculadora-tacos", icono: "🔨", titulo: "¿Cuántos tacos y qué tornillo?", texto: "Y qué largo tiene que tener." },
];

/** Las herramientas gratis de la web, a la vista en la portada. */
export function HerramientasPortada() {
  return (
    <Seccion id="herramientas" icono="🧮" titulo="Antes de comprar" color="#4a4f57">
      <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
        {HERRAMIENTAS.map((h) => (
          <li key={h.ruta}>
            <Link href={h.ruta} className="tarjeta-viva flex h-full items-start gap-3 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4 hover:border-verde-boton">
              <span aria-hidden className="text-3xl">{h.icono}</span>
              <span className="flex flex-col gap-1">
                <span className="text-lg font-semibold">{h.titulo}</span>
                <span className="text-sm text-texto-suave">{h.texto}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
