import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIAS, jsonLdColeccion, nombreCategoria, type IdCategoria } from "@/core";
import { Faq } from "@/components/Faq";
import { ListaGuias } from "@/components/ListaGuias";
import { Filtros } from "@/components/Filtros";
import { Paginacion } from "@/components/Paginacion";
import { Rejilla } from "@/components/Rejilla";
import { chollosDeCategoria, chollosSoloDeModelo, pagina, primeros, totalPaginas } from "@/datos/chollos";
import Link from "next/link";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { CONSEJOS_CATEGORIA, HUBS } from "@/lib/contenido";
import { guiasDeCategoria } from "@/lib/guias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

/** Preguntas propias de algunas categorías. */
const PREGUNTAS_CATEGORIA: Partial<Record<IdCategoria, { pregunta: string; respuesta: string }[]>> = {
  baterias: [
    { pregunta: "¿Vale una batería de otra marca?", respuesta: "No: cada plataforma (Makita LXT, Bosch 18V, DeWalt XR…) tiene su propio sistema. Comprueba el nombre de la plataforma en la ficha." },
  ],
};

/** Títulos propios para buscadores. */
const TITULOS: Partial<Record<IdCategoria, string>> = {
  taladros: "Taladros y martillos de batería en oferta",
  amoladoras: "Amoladoras de batería y de cable en oferta",
  baterias: "Baterías de herramientas 18 V en oferta",
};

// Solo existen las rutas generadas en el build; el resto da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIAS.filter((c) => chollosDeCategoria(c.id).length > 0).map((c) => ({ categoria: c.id }));
}

function valida(id: string): IdCategoria | null {
  return CATEGORIAS.some((c) => c.id === id) ? (id as IdCategoria) : null;
}

export async function generateMetadata({ params }: PageProps<"/categoria/[categoria]">): Promise<Metadata> {
  const id = valida((await params).categoria);
  if (!id) return {};
  const n = chollosDeCategoria(id).length;
  const titulo = TITULOS[id] ?? `${nombreCategoria(id)} en oferta`;
  const descripcion = `${n.toLocaleString("es-ES")} productos de ${nombreCategoria(id).toLowerCase()} en Amazon.es, con el precio revisado cada día.`;
  return metaPagina({ titulo, descripcion, ruta: `/categoria/${id}` });
}

export default async function PaginaCategoria({ params }: PageProps<"/categoria/[categoria]">) {
  const id = valida((await params).categoria);
  if (!id) notFound();
  const lista = chollosDeCategoria(id);
  const guias = guiasDeCategoria(id);
  return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-5 px-4 py-6">
      <Migas migas={[{ nombre: nombreCategoria(id), ruta: `/categoria/${id}` }]} />
      <JsonLd
        datos={jsonLdColeccion({
          url: `${SITIO}/categoria/${id}`,
          nombre: nombreCategoria(id),
          descripcion: `Chollos de ${nombreCategoria(id).toLowerCase()}.`,
          elementos: primeros(lista, 24).map((c) => ({ nombre: c.titulo, url: `${SITIO}/chollo/${c.slug}` })),
        })}
      />
      <h1 className="text-2xl font-semibold sm:text-3xl">{nombreCategoria(id)}</h1>
      {/* En el móvil el texto va debajo de los productos (max-sm:order), sin cambiar el orden del HTML. */}
      <section className="flex flex-col gap-3 max-sm:order-1">
        <p className="text-texto-suave">
          {lista.length.toLocaleString("es-ES")} productos de {nombreCategoria(id).toLowerCase()} con el precio de Amazon.es revisado cada día.
        </p>
        <p className="max-w-3xl text-texto-suave">{CONSEJOS_CATEGORIA[id]}</p>
        <p className="max-w-3xl text-texto-suave">
          Por modelo:{" "}
          {Object.values(HUBS)
            .filter((h) => chollosSoloDeModelo(h.modelo).filter((c) => c.categoria === id).length >= 3)
            .map((h, i) => (
              <span key={h.modelo}>
                {i > 0 && " · "}
                <Link href={`/modelo/${h.modelo}/${id}`} className="font-medium text-verde-boton hover:underline">
                  {nombreCategoria(id)} para {h.nombre}
                </Link>
              </span>
            ))}
        </p>
      </section>
      <Filtros filtro={{ categoria: id }} />
      <Rejilla chollos={pagina(lista, 1)} prioridad={3} />
      <Paginacion actual={1} total={totalPaginas(lista)} base={`/categoria/${id}`} prefijo={`/categoria/${id}`} />
      <AvisoTelegram />
      <div className="flex flex-col gap-5 max-sm:order-2">
        <ListaGuias titulo="Guías para elegir bien" guias={guias} />
        {PREGUNTAS_CATEGORIA[id] && <Faq preguntas={PREGUNTAS_CATEGORIA[id]!} />}
      </div>
    </main>
  );
}
