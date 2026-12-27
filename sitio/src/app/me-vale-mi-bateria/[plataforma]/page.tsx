import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Migas } from "@/components/Migas";
import { TiraChollos } from "@/components/TiraChollos";
import { primeros, TEXTO_REVISION } from "@/datos/chollos";
import { AVERIAS, rutaAveria } from "@/lib/averias";
import { COMPATIBLE_POR_ID, COMPATIBLES } from "@/lib/compatibles";
import { acortar, metaPagina } from "@/lib/seo";

const RUTA = "/me-vale-mi-bateria";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPATIBLES.map((c) => ({ plataforma: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/me-vale-mi-bateria/[plataforma]">): Promise<Metadata> {
  const { plataforma } = await params;
  const c = COMPATIBLE_POR_ID.get(plataforma);
  if (!c) return {};
  return metaPagina({
    titulo: `Batería ${c.nombre}: con qué herramientas es compatible`,
    descripcion: acortar(`Para qué vale tu batería ${c.nombre} y para qué no, y herramientas que se venden sin batería, con el precio de hoy en Amazon.es.`, 158),
    ruta: `${RUTA}/${plataforma}`,
  });
}

function Lista({ titulo, puntos, signo }: { titulo: string; puntos: string[]; signo: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-borde bg-superficie p-4">
      <h2 className="text-lg font-bold">{titulo}</h2>
      <ul className="flex flex-col gap-2">
        {puntos.map((p) => (
          <li key={p} className="flex gap-2">
            <span aria-hidden>{signo}</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function PaginaPlataforma({ params }: PageProps<"/me-vale-mi-bateria/[plataforma]">) {
  const { plataforma } = await params;
  const c = COMPATIBLE_POR_ID.get(plataforma);
  if (!c) notFound();
  const averia = AVERIAS.find((a) => a.productos.plataforma === c.id);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "¿Me vale mi batería?", ruta: RUTA }, { nombre: c.nombre, ruta: `${RUTA}/${c.id}` }]} />
      <h1 className="text-2xl font-semibold sm:text-3xl">¿Con qué herramientas funciona una batería {c.nombre}?</h1>
      <section aria-label="Compatibilidad" className="grid ancho-texto gap-3 sm:grid-cols-2">
        <Lista titulo="Vale para" puntos={c.si} signo="✅" />
        <Lista titulo="No vale para" puntos={c.no} signo="❌" />
      </section>
      {c.duda && <p className="ancho-texto rounded-xl border border-borde bg-superficie p-4">⚠️ {c.duda}</p>}
      <p className="text-sm text-texto-suave">
        Fuente:{" "}
        <a href={c.fuente.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{c.fuente.texto}</a>.
      </p>

      {c.total > 0 && (
        <section className="flex flex-col gap-5">
          <div className="flex ancho-texto flex-col gap-2">
            <h2 className="text-2xl font-semibold">Herramientas sin batería para aprovechar la tuya</h2>
            <p className="text-texto-suave">
              Son {c.total}, de la más barata a la más cara. Solo salen las que indican tu sistema en el título y que van sin batería. Precios revisados el {TEXTO_REVISION}.
            </p>
          </div>
          {c.grupos.map((g) => (
            <TiraChollos key={g.id} titulo={g.nombre} etiqueta={`${g.nombre} ${c.nombre} sin batería`} lista={primeros(g.lista, 12)} />
          ))}
        </section>
      )}
      <TiraChollos titulo={`Baterías y cargadores ${c.nombre}`} etiqueta={`Baterías y cargadores ${c.nombre}`} lista={primeros(c.energia, 12)} />

      {averia && (
        <Link href={rutaAveria(averia.slug)} className="w-fit font-medium text-verde-boton hover:underline">
          ¿No carga? Qué significan las luces del cargador →
        </Link>
      )}
      <Link href={`/modelo/${c.id}`} className="w-fit font-medium text-verde-boton hover:underline">
        Ver todos los productos {c.nombre}, también los kits con batería →
      </Link>
      <nav aria-label="Otras baterías" className="flex flex-wrap gap-2">
        {COMPATIBLES.filter((x) => x.id !== c.id).map((x) => (
          <Link key={x.id} href={`${RUTA}/${x.id}`} className="rounded-full border border-borde bg-superficie px-4 py-1.5 text-sm hover:border-verde-boton">
            {x.nombre}
          </Link>
        ))}
      </nav>
      <AvisoTelegram pos="me-vale-mi-bateria" />
    </main>
  );
}
