import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { EligeBroca } from "@/components/EligeBroca";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { TiraChollos } from "@/components/TiraChollos";
import { chollosDeCategoria } from "@/datos/chollos";
import { FUENTES_BROCAS, MATERIALES, ROSCAS, TACOS } from "@/lib/brocas";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/que-broca-necesito";

export const metadata = metaPagina({
  titulo: "¿Qué broca necesito? Taco, tornillo y material",
  descripcion: "Di si vas a taladrar hormigón, ladrillo, azulejo, pladur, madera o metal y qué taco tienes: te decimos la broca, la profundidad y el tornillo.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Qué broca uso para un taco del 8?",
    respuesta: "Una de 8 mm. En los tacos de pared el número es el diámetro del agujero. Para uno de 8 x 40 taladra al menos 50 mm de hondo y usa un tornillo de 4,5 a 5,5 mm.",
  },
  {
    pregunta: "¿Por qué hay que taladrar más hondo que el taco?",
    respuesta: "Porque el polvo se queda en el fondo y la punta del tornillo asoma por detrás del taco. Marca la profundidad en la broca con un trozo de cinta.",
  },
  {
    pregunta: "¿Cómo de largo tiene que ser el tornillo?",
    respuesta: "Suma el largo del taco, el grosor de lo que cuelgas y el grosor del tornillo. Para un taco de 40 mm, una pieza de 10 mm y un tornillo de 5 mm, necesitas uno de 55 mm o más.",
  },
  {
    pregunta: "¿Cómo evito dar con un cable o una tubería?",
    respuesta: "Pasa un detector antes de empezar y no taladres en vertical ni en horizontal desde enchufes, interruptores y grifos, porque por ahí suelen ir. Si dudas, corta la luz y el agua.",
  },
];

const limpio = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function PaginaBroca() {
  const accesorios = chollosDeCategoria("accesorios").map((c) => ({ c, t: limpio(c.tituloCompleto ?? c.titulo) }));
  const vistos = new Set<string>();
  // Cada producto sale una sola vez, en el primer material que nombra.
  const tiras = MATERIALES.map((m) => {
    const lista = accesorios.filter(({ c, t }) => !vistos.has(c.id) && /\bbrocas?\b|\bcoronas?\b/.test(t) && !/dremel|rotativa/.test(t) && m.busca.test(t)).slice(0, 6).map(({ c }) => c);
    lista.forEach((c) => vistos.add(c.id));
    return { m, lista };
  }).filter((x) => x.lista.length >= 2);
  const tacos = accesorios.filter(({ t }) => /\btacos?\b/.test(t) && !/\bbrocas?\b/.test(t)).slice(0, 6).map(({ c }) => c);
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "¿Qué broca necesito?", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "¿Qué broca necesito?",
          url: `${SITIO}${RUTA}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Qué broca necesito?</h1>
        <p className="text-texto-suave">Elige la pared y el taco. Verás qué broca poner, si va con percusión, cuánto taladrar y qué tornillo entra.</p>
      </section>
      <EligeBroca />
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Taco, broca y tornillo</h2>
          <div className="overflow-x-auto rounded-xl border border-borde">
            <table className="w-full text-left text-sm">
              <thead className="bg-superficie">
                <tr>
                  <th scope="col" className="p-3">Taco</th>
                  <th scope="col" className="p-3">Broca</th>
                  <th scope="col" className="p-3">Profundidad</th>
                  <th scope="col" className="p-3">Tornillo</th>
                </tr>
              </thead>
              <tbody>
                {TACOS.map((t) => (
                  <tr key={t.taco} className="border-t border-borde">
                    <th scope="row" className="p-3 font-semibold">{t.taco}</th>
                    <td className="p-3">{t.broca} mm</td>
                    <td className="p-3">{t.profundidad} mm</td>
                    <td className="p-3">{t.tornillo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-texto-suave">Datos del fischer SX Plus. Otras marcas cambian poco, pero manda lo que diga la caja del tuyo, también para el peso que aguanta.</p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Broca para hacer rosca en metal</h2>
          <div className="overflow-x-auto rounded-xl border border-borde">
            <table className="w-full text-left text-sm">
              <thead className="bg-superficie">
                <tr>
                  <th scope="col" className="p-3">Rosca</th>
                  <th scope="col" className="p-3">Broca</th>
                </tr>
              </thead>
              <tbody>
                {ROSCAS.map(([rosca, mm]) => (
                  <tr key={rosca} className="border-t border-borde">
                    <th scope="row" className="p-3 font-semibold">{rosca}</th>
                    <td className="p-3">{mm.toLocaleString("es-ES")} mm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-texto-suave">Para rosca métrica de paso normal. Con paso fino la broca es otra.</p>
        </div>
      </section>
      <p className="text-sm text-texto-suave">
        Fuentes, consultadas el 23/12/2026:{" "}
        {FUENTES_BROCAS.map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.nombre}</a>
          </span>
        ))}
      </p>
      {tacos.length >= 2 && <TiraChollos titulo="Tacos y tornillos" etiqueta="Tacos y tornillos" lista={tacos} />}
      {tiras.map(({ m, lista }) => (
        <TiraChollos key={m.id} titulo={`Brocas para ${m.nombre.toLowerCase()}`} etiqueta={`Brocas para ${m.nombre.toLowerCase()}`} lista={lista} />
      ))}
      <p>
        <Link href="/comparativas/brocas-discos" className="font-medium text-verde-boton hover:underline">Ver todas las brocas y accesorios comparados →</Link>
      </p>
      <Faq preguntas={PREGUNTAS} />
      <AvisoTelegram pos="que-broca-necesito" />
    </main>
  );
}
