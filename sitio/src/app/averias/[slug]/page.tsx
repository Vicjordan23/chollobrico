import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { TablaDatos } from "@/components/TablaDatos";
import { TarjetasAveria } from "@/components/TarjetasAveria";
import { TiraChollos } from "@/components/TiraChollos";
import { AVERIA_POR_SLUG, AVERIAS, FECHA_AVERIAS, FECHA_AVERIAS_ISO, productosDe, rutaAveria } from "@/lib/averias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

export const dynamicParams = false;

export function generateStaticParams() {
  return AVERIAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/averias/[slug]">): Promise<Metadata> {
  const a = AVERIA_POR_SLUG.get((await params).slug);
  return a ? metaPagina({ titulo: a.titulo, descripcion: a.descripcion, ruta: rutaAveria(a.slug) }) : {};
}

const ENLACE = "font-medium text-verde-boton hover:underline";

export default async function PaginaAveria({ params }: PageProps<"/averias/[slug]">) {
  const a = AVERIA_POR_SLUG.get((await params).slug);
  if (!a) notFound();
  const productos = productosDe(a);
  const url = `${SITIO}${rutaAveria(a.slug)}`;
  const otras = [...AVERIAS.filter((x) => x.grupo === a.grupo), ...AVERIAS.filter((x) => x.grupo !== a.grupo)].filter((x) => x.slug !== a.slug).slice(0, 6);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Averías y dudas", ruta: "/averias" }, { nombre: a.nombre, ruta: rutaAveria(a.slug) }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.h1,
          description: a.descripcion,
          inLanguage: "es-ES",
          image: `${SITIO}/og.jpg`,
          datePublished: a.fecha?.[1] ?? FECHA_AVERIAS_ISO,
          dateModified: a.fecha?.[1] ?? FECHA_AVERIAS_ISO,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "Chollobrico", url: SITIO },
          publisher: { "@type": "Organization", name: "Chollobrico", url: SITIO },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">{a.h1}</h1>
        <div className="flex flex-col gap-2 rounded-xl border-l-4 border-verde-boton bg-superficie p-4 text-lg">
          {a.respuesta.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {a.tablas?.map((t) => <TablaDatos key={t.titulo} {...t} />)}

      {a.pasos && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">{a.pasos.titulo}</h2>
          <ol className="list-decimal space-y-2 pl-6">
            {a.pasos.lista.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </section>
      )}

      {a.aviso && <p className="ancho-texto rounded-lg border border-current/20 p-3 font-medium">⚠️ {a.aviso}</p>}

      {a.secciones?.map((s) => (
        <section key={s.titulo} className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">{s.titulo}</h2>
          {s.parrafos?.map((p) => <p key={p}>{p}</p>)}
          {s.lista && (
            <ul className="list-disc space-y-1 pl-5">
              {s.lista.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {productos.length >= 2 && <TiraChollos titulo={a.productos.titulo} etiqueta={a.productos.titulo} lista={productos} />}

      <Faq preguntas={a.preguntas} />

      {a.enlaces && (
        <section className="flex ancho-texto flex-col gap-2">
          <h2 className="text-2xl font-semibold">Te puede servir</h2>
          <ul className="list-disc space-y-1 pl-5">
            {a.enlaces.map((e) => (
              <li key={e.ruta}>
                <Link href={e.ruta} className={ENLACE}>{e.texto}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Otras averías y dudas</h2>
        <TarjetasAveria lista={otras} />
        <Link href="/averias" className={`w-fit ${ENLACE}`}>Ver todas →</Link>
      </section>

      <AvisoTelegram pos="averias-detalle" />

      <p className="ancho-texto text-sm text-texto-suave">
        Fuentes, consultadas el {a.fecha?.[0] ?? FECHA_AVERIAS}:{" "}
        {a.fuentes.map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.texto}</a>
          </span>
        ))}
        . Si tu modelo es otro, manda su manual.
      </p>
    </main>
  );
}
