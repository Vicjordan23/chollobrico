import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { notFound } from "next/navigation";
import { CATEGORIAS, formatoEuros, jsonLdColeccion, TIENDAS, type IdCategoria } from "@/core";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { Rejilla } from "@/components/Rejilla";
import { chollosSoloDeModelo, formatoFecha, primeros, resumen, TEXTO_REVISION, ULTIMA_REVISION } from "@/datos/chollos";
import { A_MEDIDA, CONSEJOS_CATEGORIA, HUBS } from "@/lib/contenido";
import { acortar, metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

export const dynamicParams = false;

/** Puerta de calidad: solo se crea la página si hay al menos este número de chollos (evita páginas casi vacías). */
const MINIMO = 3;
/** Máximo de chollos que se enseñan; el resto está en la página de la categoría. */
const MAXIMO = 36;

export function generateStaticParams() {
  return Object.keys(HUBS).flatMap((modelo) =>
    A_MEDIDA.filter((c) => chollosSoloDeModelo(modelo).filter((x) => x.categoria === c).length >= MINIMO).map((c) => ({ modelo, categoria: c })),
  );
}

function resolver(modelo: string, categoria: string) {
  const hub = HUBS[modelo];
  const cat = CATEGORIAS.find((c) => c.id === categoria);
  if (!hub || !cat || !(A_MEDIDA as readonly string[]).includes(cat.id)) return null;
  const lista = chollosSoloDeModelo(hub.modelo).filter((c) => c.categoria === (cat.id as IdCategoria));
  return lista.length >= MINIMO ? { hub, cat, lista } : null;
}

export async function generateMetadata({ params }: PageProps<"/modelo/[modelo]/[categoria]">): Promise<Metadata> {
  const { modelo, categoria } = await params;
  const r = resolver(modelo, categoria);
  if (!r) return {};
  const { hub, cat, lista } = r;
  return metaPagina({
    titulo: `${cat.nombre} ${hub.nombre}: ${lista.length} opciones y precios`,
    descripcion: acortar(`${cat.nombre} ${hub.nombre} desde ${formatoEuros(resumen(lista).minimo)}: ${lista.length} opciones con el precio de Amazon.es revisado cada día. ${CONSEJOS_CATEGORIA[cat.id]}`, 158),
    ruta: `/modelo/${hub.modelo}/${cat.id}`,
  });
}

export default async function PaginaVersionCategoria({ params }: PageProps<"/modelo/[modelo]/[categoria]">) {
  const { modelo, categoria } = await params;
  const r = resolver(modelo, categoria);
  if (!r) notFound();
  const { hub, cat, lista } = r;
  const res = resumen(lista);
  const nombre = cat.nombre.toLowerCase();
  const ruta = `/modelo/${hub.modelo}/${cat.id}`;
  const mostrados = primeros(lista, MAXIMO);
  const preguntas = [
    {
      pregunta: `¿Cuánto cuestan? ${cat.nombre} ${hub.nombre}`,
      respuesta: `En Chollobrico hay ${lista.length} opciones de ${nombre} ${hub.nombre}, desde ${formatoEuros(res.minimo)} hasta ${formatoEuros(res.maximo)} (precio de Amazon.es revisado el ${formatoFecha(ULTIMA_REVISION)}). Pueden cambiar: confirma el importe en Amazon.`,
    },
    {
      pregunta: `¿Dónde se pueden comprar?`,
      respuesta: "Todas las opciones de esta página se venden en Amazon.es. Cada ficha te lleva allí con nuestro enlace de afiliado, sin coste extra para ti.",
    },
    {
      pregunta: `${hub.bateria ? "¿Valen para mi plataforma de batería?" : "¿Qué debo comprobar antes de comprar?"}`,
      respuesta: `${hub.nota}`,
    },
  ];
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas
        migas={[
          { nombre: hub.nombre, ruta: `/modelo/${hub.modelo}` },
          { nombre: cat.nombre, ruta },
        ]}
      />
      <JsonLd
        datos={jsonLdColeccion({
          url: `${SITIO}${ruta}`,
          nombre: `${cat.nombre} ${hub.completo}`,
          descripcion: `${lista.length} ${nombre} ${hub.completo}.`,
          elementos: mostrados.slice(0, 24).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
        })}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          {cat.nombre} {hub.completo}
        </h1>
        <p className="text-texto-suave">{CONSEJOS_CATEGORIA[cat.id]}</p>
        <p className="text-texto-suave">{hub.nota}</p>
        <p>
          Hoy hay <strong>{lista.length}</strong> opciones, desde <strong>{formatoEuros(res.minimo)}</strong> hasta{" "}
          <strong>{formatoEuros(res.maximo)}</strong> según Amazon.es. Precios revisados el {TEXTO_REVISION}.
        </p>
      </section>
      <Rejilla chollos={mostrados} prioridad={3} />
      {lista.length > MAXIMO && (
        <p>
          Hay más: mira todas las{" "}
          <Link href={`/categoria/${cat.id}`} className="font-medium text-verde-boton hover:underline">
            {nombre}
          </Link>{" "}
          o vuelve a <Link href={`/modelo/${hub.modelo}`} className="font-medium text-verde-boton hover:underline">todo lo de {hub.nombre}</Link>.
        </p>
      )}
      <Faq preguntas={preguntas} />
    </main>
  );
}
