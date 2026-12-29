import { AVERIAS, rutaAveria } from "@/lib/averias";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIAS, jsonLdColeccion, nombreCategoria, type IdCategoria } from "@/core";
import { Faq } from "@/components/Faq";
import { ListaGuias } from "@/components/ListaGuias";
import { Filtros } from "@/components/Filtros";
import { Paginacion } from "@/components/Paginacion";
import { Rejilla } from "@/components/Rejilla";
import { chollosDeCategoria, pagina, primeros, totalPaginas } from "@/datos/chollos";
import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { CONSEJOS_CATEGORIA, HUBS } from "@/lib/contenido";
import { comparativasDeCategoria, hayPaginaDeModelo, mejoresDeCategoria } from "@/lib/enlaces";
import { guiasDeCategoria } from "@/lib/guias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

/** Preguntas propias de cada categoría (las de cada comparativa son otras). */
const PREGUNTAS_CATEGORIA: Partial<Record<IdCategoria, { pregunta: string; respuesta: string }[]>> = {
  taladros: [
    { pregunta: "¿Qué taladro compro para usarlo de vez en cuando?", respuesta: "Un taladro atornillador con percusión de 18 V con una o dos baterías de 2 Ah. Si solo vas a hacer cuatro agujeros al año, uno con cable cuesta menos y siempre está listo." },
    { pregunta: "¿Qué quiere decir «solo cuerpo»?", respuesta: "Que no trae batería ni cargador. Es más barato, pero solo tiene sentido si ya tienes baterías de esa plataforma." },
  ],
  atornilladores: [
    { pregunta: "¿Atornillador de impacto o llave de impacto?", respuesta: "El atornillador lleva punta hexagonal de 1/4 y es para tornillos. La llave lleva cuadradillo, normalmente de 1/2, y es para tuercas." },
  ],
  amoladoras: [
    { pregunta: "¿Trae disco la amoladora?", respuesta: "Muchas no. Mira la ficha y compra a la vez un disco de corte de metal y otro del material que vayas a trabajar." },
  ],
  sierras: [
    { pregunta: "¿Qué hoja trae la sierra?", respuesta: "Lo normal es una de madera de uso general. Para metal, melamina o cortes finos necesitas otra: comprueba el tipo de vástago o el diámetro." },
  ],
  lijadoras: [
    { pregunta: "¿Qué tamaño de lija necesito?", respuesta: "El que indique la ficha: en las excéntricas lo habitual es disco de 125 mm con 8 agujeros, y en las orbitales, hojas rectangulares." },
  ],
  baterias: [
    { pregunta: "¿Vale una batería de otra marca?", respuesta: "No: cada plataforma (Makita LXT, Bosch Professional 18V, DeWalt XR…) tiene su propio anclaje. Comprueba el nombre de la plataforma en la ficha." },
    { pregunta: "¿Original o compatible?", respuesta: "La original tiene la garantía de la marca de tu máquina. La compatible es más barata, pero su capacidad y su protección dependen de quien la fabrica." },
  ],
  cargadores: [
    { pregunta: "¿El cargador rápido sirve para baterías pequeñas?", respuesta: "Sí, si es de la misma plataforma: el sistema ajusta la corriente que admite cada batería." },
  ],
  jardin: [
    { pregunta: "¿Qué hidrolimpiadora elijo para casa?", respuesta: "Para bici, coche y muebles basta una de gama básica. Para terraza grande o fachada, busca más caudal y manguera más larga." },
  ],
  manuales: [
    { pregunta: "¿Compro un juego o piezas sueltas?", respuesta: "Un juego compensa si empiezas de cero. Si te falta una medida concreta, cómprala suelta y de mejor calidad." },
  ],
};

/** Título y descripción para buscadores. */
const TEXTOS_SEO: Partial<Record<IdCategoria, [titulo: string, descripcion: string]>> = {
  taladros: ["Taladros en oferta: percutores, atornilladores y SDS", "percutores, atornilladores y martillos SDS de Bosch, Makita, DeWalt, Einhell y más"],
  atornilladores: ["Atornilladores eléctricos y llaves de impacto en oferta", "atornilladores de impacto, llaves de impacto y modelos ligeros para muebles"],
  amoladoras: ["Amoladoras en oferta: 115 y 125 mm, con cable y batería", "amoladoras angulares de 115, 125 y 230 mm, con cable y de batería"],
  sierras: ["Sierras en oferta: circular, de calar y de sable", "sierras circulares, de calar, de sable e ingletadoras, con cable y de batería"],
  lijadoras: ["Lijadoras en oferta: orbital, excéntrica y de banda", "lijadoras orbitales, excéntricas, de banda y de detalle"],
  multiherramientas: ["Multiherramientas en oferta: oscilantes y tipo Dremel", "multiherramientas oscilantes y rotativas tipo Dremel"],
  baterias: ["Baterías de herramientas de 18 V en oferta: Makita, Bosch…", "baterías originales y compatibles para Makita, Bosch, DeWalt, Einhell, Ryobi y Parkside"],
  cargadores: ["Cargadores de batería para herramientas de 18 V", "cargadores rápidos, dobles y compatibles para las principales plataformas"],
  combos: ["Kits de herramientas a batería en oferta", "kits y combos con taladro, atornillador, baterías y cargador"],
  aspiradores: ["Aspiradores de taller en oferta: agua, polvo y batería", "aspiradores de seco y húmedo, de batería y de mano para taller y coche"],
  linternas: ["Focos LED de trabajo y linternas en oferta", "focos LED recargables y lámparas para baterías de 18 V"],
  cajas: ["Cajas de herramientas y maletines en oferta", "cajas vacías, maletines con herramientas, organizadores y sistemas apilables"],
  accesorios: ["Brocas, discos y puntas en oferta", "juegos de brocas, discos de corte, puntas y accesorios para Dremel"],
  niveles: ["Niveles láser en oferta: autonivelantes y 360 grados", "niveles láser autonivelantes de línea cruzada y de 360 grados"],
  compresores: ["Compresores de aire en oferta: portátiles y de taller", "compresores portátiles para ruedas, compresores con depósito y clavadoras"],
  jardin: ["Hidrolimpiadoras, sopladores y jardín en oferta", "hidrolimpiadoras Kärcher, sopladores, cortasetos y podadoras de batería"],
  otros: ["Más herramientas y accesorios de taller en oferta", "útiles, recambios y máquinas que no entran en otra sección"],
  manuales: ["Herramientas de mano en oferta: llaves, alicates y más", "llaves, vasos, alicates, destornilladores y formones"],
};

/** Dudas y averías que tocan a cada categoría, para que esas páginas reciban enlaces. */
const AVERIAS_DE: Partial<Record<IdCategoria, RegExp>> = {
  taladros: /taladr|broca|martillo|pladur/,
  atornilladores: /tornillo|apriete/,
  amoladoras: /amoladora/,
  sierras: /sierra/,
  multiherramientas: /starlock/,
  baterias: /bateria/,
  cargadores: /no-carga|cargador/,
  aspiradores: /aspirador/,
  compresores: /compresor/,
  jardin: /hidrolimpiadora/,
};

function dudasDe(id: IdCategoria): { ruta: string; texto: string }[] {
  const lijas = id === "lijadoras" ? [{ ruta: "/que-lija-necesito", texto: "¿Qué lija necesito?" }] : [];
  const re = AVERIAS_DE[id];
  return [...lijas, ...(re ? AVERIAS.filter((a) => re.test(a.slug)).map((a) => ({ ruta: rutaAveria(a.slug), texto: a.nombre })) : [])];
}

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
  const [titulo, que] = TEXTOS_SEO[id] ?? [`${nombreCategoria(id)} en oferta`, nombreCategoria(id).toLowerCase()];
  const descripcion = `${n.toLocaleString("es-ES")} productos con precio de Amazon.es revisado cada día: ${que}. Con guía para elegir.`;
  return metaPagina({ titulo, descripcion, ruta: `/categoria/${id}` });
}

export default async function PaginaCategoria({ params }: PageProps<"/categoria/[categoria]">) {
  const id = valida((await params).categoria);
  if (!id) notFound();
  const lista = chollosDeCategoria(id);
  const dudas = dudasDe(id);
  const guias = guiasDeCategoria(id);
  const comparativas = comparativasDeCategoria(id);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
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
        <p className="ancho-texto text-texto-suave">{CONSEJOS_CATEGORIA[id]}</p>
        <p className="ancho-texto text-texto-suave">
          Por marca:{" "}
          {Object.values(HUBS)
            .filter((h) => hayPaginaDeModelo(h.modelo, id))
            .map((h, i) => (
              <span key={h.modelo}>
                {i > 0 && " · "}
                <Link href={`/modelo/${h.modelo}/${id}`} className="font-medium text-verde-boton hover:underline">
                  {nombreCategoria(id)} {h.nombre}
                </Link>
              </span>
            ))}
        </p>
        {comparativas.length > 0 && (
          <p className="ancho-texto text-texto-suave">
            Cómo elegir:{" "}
            {comparativas.map((c, i) => (
              <span key={c.id}>
                {i > 0 && " · "}
                <Link href={`/comparativas/${c.id}`} className="font-medium text-verde-boton hover:underline">
                  {c.nombre}: guía y comparativa
                </Link>
              </span>
            ))}
            {mejoresDeCategoria(id).map((r) => (
              <span key={r.ruta}>
                {" · "}
                <Link href={r.ruta} className="font-medium text-verde-boton hover:underline">
                  {r.titulo}
                </Link>
              </span>
            ))}
          </p>
        )}
        {dudas.length > 0 && (
          <p className="ancho-texto text-texto-suave">
            Si algo falla o tienes dudas:{" "}
            {dudas.map((d, i) => (
              <span key={d.ruta}>
                {i > 0 && " · "}
                <Link href={d.ruta} className="font-medium text-verde-boton hover:underline">
                  {d.texto}
                </Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <Filtros filtro={{ categoria: id }} />
      <Rejilla chollos={pagina(lista, 1)} prioridad={3} />
      <Paginacion actual={1} total={totalPaginas(lista)} base={`/categoria/${id}`} prefijo={`/categoria/${id}`} />
      <AvisoTelegram pos="categoria" />
      <div className="flex flex-col gap-5 max-sm:order-2">
        <ListaGuias titulo="Guías para elegir bien" guias={guias} />
        {PREGUNTAS_CATEGORIA[id] && <Faq preguntas={PREGUNTAS_CATEGORIA[id]!} />}
      </div>
    </main>
  );
}
