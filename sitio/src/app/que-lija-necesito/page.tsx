import { AvisoTelegram } from "@/components/AvisoTelegram";
import { EligeLija } from "@/components/EligeLija";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { TablaDatos } from "@/components/TablaDatos";
import { TiraChollos } from "@/components/TiraChollos";
import { CHOLLOS, chollosDeCategoria, primeros } from "@/datos/chollos";
import { FUENTES_LIJAS, GRANOS, TRABAJOS } from "@/lib/lijas";
import { metaPagina } from "@/lib/seo";
import { SITIO } from "@/lib/sitio";

const RUTA = "/que-lija-necesito";

export const metadata = metaPagina({
  titulo: "¿Qué lija necesito? Grano para madera, pared o metal",
  descripcion: "Di qué vas a lijar y te decimos con qué grano empezar y con cuál terminar: madera, barniz, masilla, pladur, gotelé, óxido y entre capas.",
  ruta: RUTA,
});

const PREGUNTAS = [
  { pregunta: "¿Qué lija uso para la pared antes de pintar?", respuesta: "Para la masilla, empieza con grano 100 o 120 y termina con 150 o 180. Si la pared ya está lisa, basta una pasada con el fino." },
  { pregunta: "¿El número más alto es más grueso o más fino?", respuesta: "Más fino. Un 40 arranca mucho y deja rayas; un 240 casi solo alisa." },
  { pregunta: "¿Puedo saltarme los granos intermedios?", respuesta: "Mejor no. Cada grano borra las rayas del anterior, y si saltas de 40 a 180 se quedan marcadas y salen al pintar." },
  { pregunta: "¿Qué lija compro para mi lijadora?", respuesta: "Mira la forma, el diámetro y los agujeros de la base de tu máquina: 125 mm con 8 agujeros es muy habitual en las redondas, pero no es la única medida." },
];

export default function PaginaLija() {
  const maquinas = primeros(chollosDeCategoria("lijadoras"), 6);
  const lijas = primeros(CHOLLOS.filter((c) => /^(?!.*(lijadora|amoladora)).*(papel(es)? de lija|hojas? de lija|discos? de lija|lijas\b)/i.test(c.titulo)), 6);
  return (
    <main className="mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: "¿Qué lija necesito?", ruta: RUTA }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "¿Qué lija necesito?",
          url: `${SITIO}${RUTA}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">¿Qué lija necesito?</h1>
        <p className="text-texto-suave">Elige el trabajo y verás con qué grano empezar, con cuál terminar y para qué sirve cada pasada.</p>
      </section>
      <EligeLija />
      <TablaDatos titulo="Todos los trabajos, de un vistazo" cabeceras={["Trabajo", "Granos, por orden"]} filas={TRABAJOS.map((t) => [t.nombre, t.granos.join(" → ")])} />
      <TablaDatos titulo="Qué significa el número del grano" nota="Cuanto más alto, más fino." cabeceras={["Grano", "Tipo", "Para qué"]} filas={GRANOS} />
      {lijas.length >= 2 && <TiraChollos titulo="Lijas" etiqueta="Lijas" lista={lijas} />}
      <TiraChollos titulo="Lijadoras" etiqueta="Lijadoras" lista={maquinas} />
      <Faq preguntas={PREGUNTAS} />
      <p className="text-sm text-texto-suave">
        Fuentes, consultadas el 24/12/2026:{" "}
        {FUENTES_LIJAS.map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.nombre}</a>
          </span>
        ))}
        . El orden de pasadas es nuestra recomendación a partir de esas franjas.
      </p>
      <AvisoTelegram pos="que-lija-necesito" />
    </main>
  );
}
