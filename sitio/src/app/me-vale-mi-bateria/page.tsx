import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { COMPATIBLES } from "@/lib/compatibles";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/me-vale-mi-bateria";

export const metadata = metaPagina({
  titulo: "¿Me vale mi batería? Compatibilidad de herramientas",
  descripcion: "Elige tu batería (Makita, Bosch, DeWalt, Parkside, Einhell…) y mira con qué herramientas funciona, con cuáles no y qué cuerpos solos hay hoy.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Puedo usar una batería de 20 V en una herramienta de 18 V?",
    respuesta: "18 V y 20 V suelen ser la misma batería contada de dos formas: 20 V es el máximo recién cargada y 18 V el valor nominal. Lo que decide es la marca y el sistema, no ese número.",
  },
  {
    pregunta: "¿Una batería de más amperios hora estropea la herramienta?",
    respuesta: "No, si es del mismo sistema y voltaje. Dura más y pesa más. En herramientas pequeñas se nota en la muñeca.",
  },
  {
    pregunta: "¿Y los adaptadores entre marcas?",
    respuesta: "Existen, pero no son de los fabricantes. Pueden saltarse la protección contra descarga o calor de la batería, y si algo falla la garantía puede no cubrirlo. No los recomendamos.",
  },
  {
    pregunta: "¿Qué significa «solo cuerpo»?",
    respuesta: "Que la caja trae la herramienta sin batería ni cargador. Sale más barata si ya tienes los de ese sistema. Makita suele poner una Z en la referencia y DeWalt una N.",
  },
];

export default function PaginaMeVale() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "¿Me vale mi batería?", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Compatibilidad de baterías de herramientas por marca",
          itemListElement: COMPATIBLES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.nombre, url: `${SITIO}${RUTA}/${c.id}` })),
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Me vale mi batería?</h1>
        <p className="text-texto-suave">
          Si ya tienes una batería, la siguiente herramienta te sale más barata comprando solo el cuerpo. Elige la tuya y verás con qué funciona, con qué no y qué hay hoy en Amazon.es sin batería.
        </p>
      </section>
      <nav aria-label="Elige tu batería">
        <ul className="grid gap-3 rejilla-ancha sm:grid-cols-2 lg:grid-cols-3">
          {COMPATIBLES.map((c) => (
            <li key={c.id}>
              <Link href={`${RUTA}/${c.id}`} className="tarjeta-viva flex h-full flex-col gap-1 rounded-xl border border-tarjeta-borde bg-tarjeta p-4 hover:border-verde-boton">
                <span className="text-lg font-bold">🔋 {c.nombre}</span>
                <span className="text-sm text-texto-suave">{c.total > 0 ? `${c.total} ${c.total === 1 ? "herramienta" : "herramientas"} sin batería en el catálogo` : "Qué vale y qué no"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="flex flex-col gap-3">
        <h2 className="text-2xl font-semibold">Resumen por marca</h2>
        <div className="overflow-x-auto rounded-xl border border-borde">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-superficie">
              <tr>
                <th scope="col" className="p-3">Tu batería</th>
                <th scope="col" className="p-3">Vale para</th>
                <th scope="col" className="p-3">No vale para</th>
              </tr>
            </thead>
            <tbody>
              {COMPATIBLES.map((c) => (
                <tr key={c.id} className="border-t border-borde align-top">
                  <th scope="row" className="p-3 font-semibold">
                    <Link href={`${RUTA}/${c.id}`} className="text-verde-boton hover:underline">{c.nombre}</Link>
                  </th>
                  <td className="p-3">{c.si.join(" ")}</td>
                  <td className="p-3">{c.no.join(" ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-texto-suave">Cada marca enlaza su fuente. Antes de pagar, comprueba que la ficha nombre tu sistema.</p>
      </section>
      <AvisoTelegram pos="me-vale-mi-bateria" />
      <Faq preguntas={PREGUNTAS} />
    </main>
  );
}
