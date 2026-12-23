import Link from "next/link";
import { Seccion } from "@/components/Seccion";

const HERRAMIENTAS = [
  { ruta: "/kits", icono: "🧺", titulo: "Kits en un clic", texto: "Para colgar, montar muebles o tu primera casa, todo a la cesta de una vez." },
  { ruta: "/me-vale-mi-bateria", icono: "🔋", titulo: "¿Me vale mi batería?", texto: "Con qué herramientas funciona la que ya tienes." },
  { ruta: "/que-broca-necesito", icono: "🔩", titulo: "¿Qué broca necesito?", texto: "La broca y el tornillo para tu pared y tu taco." },
];

/** Las herramientas gratis de la web, a la vista en la portada. */
export function HerramientasPortada() {
  return (
    <Seccion id="herramientas" icono="🧮" titulo="Antes de comprar" color="#4a4f57">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
