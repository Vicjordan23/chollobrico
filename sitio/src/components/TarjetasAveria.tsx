import Link from "@/components/Enlace";
import { rutaAveria, type Averia } from "@/lib/averias";

export function TarjetasAveria({ lista }: { lista: Averia[] }) {
  return (
    <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
      {lista.map((a) => (
        <li key={a.slug}>
          <Link href={rutaAveria(a.slug)} className="tarjeta-viva flex h-full items-center gap-3 rounded-xl border border-tarjeta-borde bg-tarjeta p-3 hover:border-verde-boton">
            <span aria-hidden className="text-2xl">{a.icono}</span>
            <span className="font-semibold leading-snug">{a.nombre}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
