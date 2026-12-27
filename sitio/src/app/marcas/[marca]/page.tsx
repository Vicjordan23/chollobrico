import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { formatoEuros } from "@/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { TablaDatos } from "@/components/TablaDatos";
import { TarjetasMarca } from "@/components/TarjetasMarca";
import { TiraChollos } from "@/components/TiraChollos";
import { finalDe, TEXTO_REVISION } from "@/datos/chollos";
import { AVERIAS, rutaAveria } from "@/lib/averias";
import { COMPATIBLE_POR_ID } from "@/lib/compatibles";
import { CABECERAS_GARANTIA, catalogoDe, FECHA_MARCAS, FECHA_MARCAS_ISO, filaGarantia, FUENTE_LEGAL, MARCA_POR_ID, MARCAS_HERRAMIENTA, rutaMarca } from "@/lib/marcas-herramientas";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

export const dynamicParams = false;

export function generateStaticParams() {
  return MARCAS_HERRAMIENTA.map((m) => ({ marca: m.id }));
}

const titulo = (nombre: string) => `¿${nombre} es buena marca? Garantía y para quién es`;

export async function generateMetadata({ params }: PageProps<"/marcas/[marca]">): Promise<Metadata> {
  const m = MARCA_POR_ID.get((await params).marca);
  return m ? metaPagina({ titulo: titulo(m.nombre), descripcion: m.descripcion, ruta: rutaMarca(m.id) }) : {};
}

const ENLACE = "font-medium text-verde-boton hover:underline";

function Lista({ titulo: t, puntos, signo }: { titulo: string; puntos: string[]; signo: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-tarjeta-borde bg-tarjeta p-4">
      <h3 className="text-lg font-semibold">{t}</h3>
      <ul className="flex flex-col gap-2">
        {puntos.map((p) => (
          <li key={p} className="flex gap-2"><span aria-hidden>{signo}</span><span>{p}</span></li>
        ))}
      </ul>
    </div>
  );
}

export default async function PaginaMarca({ params }: PageProps<"/marcas/[marca]">) {
  const m = MARCA_POR_ID.get((await params).marca);
  if (!m) notFound();
  const { total, lista } = catalogoDe(m);
  const sistema = COMPATIBLE_POR_ID.get(m.plataforma);
  const averia = AVERIAS.find((a) => a.productos.plataforma === m.plataforma);
  const url = `${SITIO}${rutaMarca(m.id)}`;
  const desde = lista.length > 0 ? Math.min(...lista.map(finalDe)) : 0;
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Marcas de herramientas", ruta: "/marcas" }, { nombre: m.nombre, ruta: rutaMarca(m.id) }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: titulo(m.nombre),
          description: m.descripcion,
          inLanguage: "es-ES",
          image: `${SITIO}/og.jpg`,
          datePublished: FECHA_MARCAS_ISO,
          dateModified: FECHA_MARCAS_ISO,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "Chollobrico", url: SITIO },
          publisher: { "@type": "Organization", name: "Chollobrico", url: SITIO },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿{m.nombre} es buena marca?</h1>
        <div className="flex flex-col gap-2 rounded-xl border-l-4 border-verde-boton bg-superficie p-4 text-lg">
          {m.respuesta.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="flex ancho-texto flex-col gap-2">
        <h2 className="text-2xl font-semibold">Quién fabrica {m.nombre}</h2>
        <p>{m.quien}</p>
      </section>

      <TablaDatos titulo={`Garantía de ${m.nombre}`} cabeceras={CABECERAS_GARANTIA} filas={[filaGarantia(m)]} />
      <section className="flex ancho-texto flex-col gap-2">
        <ul className="list-disc space-y-1 pl-5">
          {m.garantia.detalle.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <p>
          Es la garantía de la marca. Aparte, si compras como particular, la ley te da 3 años en productos nuevos y se los reclamas a quien te la vendió.{" "}
          <Link href="/marcas" className={ENLACE}>Compara la garantía de {MARCAS_HERRAMIENTA.length} marcas</Link>
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Para quién es</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Lista titulo="Buena opción para…" puntos={m.encaja} signo="✅" />
          <Lista titulo="Mejor otra para…" puntos={m.noEncaja} signo="❌" />
        </div>
      </section>

      {sistema && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">Sus baterías</h2>
          <p>
            Al comprar la primera máquina eliges también sistema de baterías. {total > 1 && `Hoy tenemos ${total} herramientas ${sistema.nombre} que se venden sin batería, desde ${formatoEuros(desde)}. `}
            Precios revisados el {TEXTO_REVISION}.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><Link href={`/me-vale-mi-bateria/${sistema.id}`} className={ENLACE}>Con qué funciona una batería {sistema.nombre} y con qué no</Link></li>
            <li><Link href={`/modelo/${sistema.id}`} className={ENLACE}>Todos los productos {sistema.nombre} con el precio de hoy</Link></li>
            {averia && <li><Link href={rutaAveria(averia.slug)} className={ENLACE}>{averia.h1}</Link></li>}
          </ul>
        </section>
      )}

      {lista.length >= 2 && <TiraChollos titulo={`Lo más barato de ${m.nombre} sin batería, por tipo`} etiqueta={`Herramientas ${m.nombre} sin batería`} lista={lista} />}

      <Faq preguntas={m.preguntas} />

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Otras marcas</h2>
        <TarjetasMarca lista={MARCAS_HERRAMIENTA.filter((o) => o.id !== m.id)} />
      </section>

      <AvisoTelegram pos="marcas-detalle" />

      <p className="ancho-texto text-sm text-texto-suave">
        No hemos probado estas herramientas ni usamos opiniones de compradores. «Para quién es» es nuestra valoración a partir de los datos de la marca. Fuentes, consultadas el {FECHA_MARCAS}:{" "}
        {[...m.fuentes, FUENTE_LEGAL].map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.texto}</a>
          </span>
        ))}
        .
      </p>
    </main>
  );
}
