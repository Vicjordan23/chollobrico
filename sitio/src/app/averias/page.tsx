import type { Metadata } from "next";
import { jsonLdColeccion } from "@/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { Seccion } from "@/components/Seccion";
import { TarjetasAveria } from "@/components/TarjetasAveria";
import { AVERIAS, GRUPOS_AVERIA, rutaAveria } from "@/lib/averias";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/averias";
const DESCRIPCION = "La batería no carga, el taladro no gira, el compresor no coge aire o el tornillo no sale: qué significa y qué probar antes de comprar otra.";

export const metadata: Metadata = metaPagina({ titulo: "Averías de herramientas: qué probar primero", descripcion: DESCRIPCION, ruta: RUTA });

export default function PaginaAverias() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Averías y dudas", ruta: RUTA }]} />
      <JsonLd datos={jsonLdColeccion({ url: `${SITIO}${RUTA}`, nombre: "Averías de herramientas", descripcion: DESCRIPCION, elementos: AVERIAS.map((a) => ({ nombre: a.h1, url: `${SITIO}${rutaAveria(a.slug)}` })) })} />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Tu herramienta falla? Prueba esto antes de comprar otra</h1>
        <p className="text-texto-suave">Qué significa cada luz, por qué se para la máquina y cómo hacer los trabajos que más se atascan. Sale de manuales y fichas técnicas, enlazados al final de cada página.</p>
      </section>
      {GRUPOS_AVERIA.map((g) => (
        <Seccion key={g.id} id={g.id} icono={g.icono} titulo={g.titulo} color={g.color}>
          <TarjetasAveria lista={AVERIAS.filter((a) => a.grupo === g.id)} />
        </Seccion>
      ))}
      <AvisoTelegram pos="averias" />
    </main>
  );
}
