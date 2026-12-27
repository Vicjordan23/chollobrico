import Link from "@/components/Enlace";
import { rutaMarca, type MarcaHerramienta } from "@/lib/marcas-herramientas";

export function TarjetasMarca({ lista }: { lista: MarcaHerramienta[] }) {
  return (
    <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
      {lista.map((m) => (
        <li key={m.id}>
          <Link href={rutaMarca(m.id)} className="tarjeta-viva flex h-full flex-col gap-1 rounded-xl border border-tarjeta-borde bg-tarjeta p-4 hover:border-verde-boton">
            <span className="text-lg font-semibold">¿{m.nombre} es buena marca?</span>
            <span className="text-sm text-texto-suave">{m.corto}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
