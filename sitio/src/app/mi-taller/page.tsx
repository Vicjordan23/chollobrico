import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { MiTaller } from "@/components/MiTaller";
import { SelloPrecio } from "@/components/SelloPrecio";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";
import { SISTEMAS } from "@/lib/taller";

const RUTA = "/mi-taller";

export const metadata = metaPagina({
  titulo: "Mi taller: herramientas sin batería para la que ya tienes",
  descripcion: "Marca tus baterías (Makita, Bosch, DeWalt, Einhell, Ryobi, Parkside…) y mira qué herramientas puedes comprar solo con el cuerpo, sin pagar otra batería.",
  ruta: RUTA,
});

const PREGUNTAS = [
  {
    pregunta: "¿Siempre sale más barato el cuerpo solo?",
    respuesta: "Casi siempre, si ya tienes batería y cargador del mismo sistema. A veces un kit en oferta cuesta casi lo mismo: compara antes de pagar.",
  },
  {
    pregunta: "¿Mi batería pequeña mueve cualquier herramienta?",
    respuesta: "Encaja en todas las de su sistema, pero una amoladora o una sierra circular piden mucha corriente. Con una de 2 Ah irán justas y durarán poco: mejor 4 Ah o más.",
  },
  {
    pregunta: "¿Guardáis lo que marco?",
    respuesta: "Solo en tu navegador, para que no tengas que volver a elegir. A nosotros no nos llega.",
  },
];

export default function PaginaTaller() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "Mi taller", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Mi taller",
          url: `${SITIO}${RUTA}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">Mi taller</h1>
        <p className="text-texto-suave">Marca las baterías que ya tienes y verás qué herramientas puedes comprar sin pagar otra batería. Elige las que quieras y van juntas a tu cesta de Amazon.</p>
        <SelloPrecio />
      </section>
      <MiTaller sistemas={SISTEMAS} />
      <p>
        <Link href="/me-vale-mi-bateria" className="font-medium text-verde-boton hover:underline">¿Dudas con una herramienta concreta? Mira con qué funciona cada batería →</Link>
      </p>
      <Faq preguntas={PREGUNTAS} />
      <AvisoTelegram pos="mi-taller" />
    </main>
  );
}
