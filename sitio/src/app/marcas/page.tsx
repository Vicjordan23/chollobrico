import type { Metadata } from "next";
import { jsonLdColeccion } from "@/core";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { Seccion } from "@/components/Seccion";
import { TablaDatos } from "@/components/TablaDatos";
import { TarjetasMarca } from "@/components/TarjetasMarca";
import { CABECERAS_GARANTIA, FECHA_MARCAS, filaGarantia, FUENTE_LEGAL, MARCAS_HERRAMIENTA, rutaMarca } from "@/lib/marcas-herramientas";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/marcas";
const DESCRIPCION = "Garantía de Makita, Bosch, DeWalt, Einhell, Ryobi y otras 5 marcas: cuántos años dan, en qué plazo hay que registrarla y si cubre la batería.";

export const metadata: Metadata = metaPagina({ titulo: "Garantía de herramientas por marca: años y plazos", descripcion: DESCRIPCION, ruta: RUTA });

export default function PaginaMarcas() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Marcas de herramientas", ruta: RUTA }]} />
      <JsonLd datos={jsonLdColeccion({ url: `${SITIO}${RUTA}`, nombre: "Marcas de herramientas y su garantía", descripcion: DESCRIPCION, elementos: MARCAS_HERRAMIENTA.map((m) => ({ nombre: `¿${m.nombre} es buena marca?`, url: `${SITIO}${rutaMarca(m.id)}` })) })} />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Marcas de herramientas: garantía de cada una y para quién es</h1>
        <div className="flex flex-col gap-2 rounded-xl border-l-4 border-verde-boton bg-superficie p-4 text-lg">
          <p>Muchas marcas profesionales dan solo 1 año de fábrica y suben a 3 si registras la herramienta. El plazo va de 2 semanas a 30 días: si se pasa, lo pierdes.</p>
          <p>Hazlo el mismo día de la compra y guarda la factura.</p>
        </div>
      </section>
      <TablaDatos titulo="Garantía de la marca, comparada" nota={`Garantía comercial de cada fabricante, mirada en su web de España o en su manual el ${FECHA_MARCAS}. Pueden cambiarla: la fuente está al final de cada página.`} cabeceras={CABECERAS_GARANTIA} filas={MARCAS_HERRAMIENTA.map(filaGarantia)} />
      <section className="flex ancho-texto flex-col gap-2">
        <h2 className="text-2xl font-semibold">La garantía de la marca no es la única que tienes</h2>
        <p>Si compras como particular, la ley te da 3 años en productos nuevos, registres o no la herramienta, y se la reclamas a quien te la vendió. La de la marca va aparte y sirve para tratar directamente con el fabricante.</p>
        <p>Si compras como empresa o autónomo, esos 3 años de consumidor no se aplican: ahí registrar la herramienta importa mucho más.</p>
        <p className="text-sm text-texto-suave">
          Fuente:{" "}
          <a href={FUENTE_LEGAL.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{FUENTE_LEGAL.texto}</a>.
        </p>
      </section>
      <Seccion icono="🏷️" titulo="Marca por marca" color="#1f4e79">
        <TarjetasMarca lista={MARCAS_HERRAMIENTA} />
      </Seccion>
      <AvisoTelegram pos="marcas" />
    </main>
  );
}
