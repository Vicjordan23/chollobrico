import Image from "next/image";
import { urlFoto } from "@/core";
import { portadaDe } from "@/lib/guias-fotos";

/** Cabecera con fotos reales de productos de la guía, sobre fondo blanco. */
export function PortadaGuia({ slug, className = "h-40", prioridad = false }: { slug: string; className?: string; prioridad?: boolean }) {
  const fotos = portadaDe(slug).flatMap((c) => {
    const src = urlFoto(c.foto);
    return src ? [{ src, id: c.id }] : [];
  });
  // Guías sin productos en el catálogo: recuadro neutro, que no promete ningún artículo.
  if (fotos.length === 0) return <span className={`block w-full rounded-lg bg-white ${className}`} aria-hidden />;
  return (
    <span className={`grid w-full gap-1 overflow-hidden rounded-lg bg-white p-2 ${className}`} style={{ gridTemplateColumns: `repeat(${fotos.length}, minmax(0, 1fr))` }}>
      {fotos.map((f) => (
        <span key={f.id} className="relative block h-full">
          <Image src={f.src} alt="" fill priority={prioridad} sizes="(max-width: 640px) 33vw, 140px" className="object-contain" />
        </span>
      ))}
    </span>
  );
}
