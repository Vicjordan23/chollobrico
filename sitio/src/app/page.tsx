import type { Metadata } from "next";
import Link from "@/components/Enlace";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { ChollosDelDia } from "@/components/ChollosDelDia";
import { SeccionesPortada } from "@/components/SeccionesPortada";
import { GuiasPortada } from "@/components/GuiasPortada";
import { Escaparate } from "@/components/Escaparate";
import { CHOLLOS } from "@/datos/chollos";
import { MODELOS_WEB } from "@/core";
import { FiltroModelo } from "@/components/FiltroModelo";
import { MasClicados } from "@/components/MasClicados";
import { Comparativas } from "@/components/RejillaComparativas";
import { COMPARATIVAS, comparados } from "@/lib/comparativas";
import { popular } from "@/lib/populares";
import { HerramientasPortada } from "@/components/HerramientasPortada";
import { KitsPortada } from "@/components/KitsPortada";
import { SelloPrecio } from "@/components/SelloPrecio";
import { Faq } from "@/components/Faq";
import { LoMasBuscado } from "@/components/LoMasBuscado";
import { masRecientes } from "@/lib/calendario";
import { GUIAS } from "@/lib/guias";
import { portadaDe } from "@/lib/guias-fotos";
import { metaPagina } from "@/lib/seo";

export const metadata: Metadata = metaPagina({
  titulo: "Chollobrico: chollos en herramientas y bricolaje",
  absoluto: true,
  descripcion: `${CHOLLOS.length} herramientas (Makita, Bosch, DeWalt, Einhell, Ryobi, Parkside y más) con su precio en Amazon.es revisado cada día.`,
  ruta: "/",
});

const PREGUNTAS = [
  {
    pregunta: "¿Qué es Chollobrico?",
    respuesta:
      "Una web gratuita que reúne ofertas de herramientas y bricolaje de Amazon.es, con el precio revisado cada día, comparativas por tipo de producto y guías de compra.",
  },
  {
    pregunta: "¿Qué cuenta como chollo?",
    respuesta:
      "Solo marcamos como chollo una rebaja real en Amazon de al menos un 10 % y 2 € sobre el precio anterior que muestra la propia tienda.",
  },
  {
    pregunta: "¿Cómo ganáis dinero?",
    respuesta:
      "Los enlaces son de afiliado: si compras, podemos recibir una comisión sin coste extra para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos.",
  },
  {
    pregunta: "¿Cómo sé si una batería o accesorio vale para mi herramienta?",
    respuesta:
      "Cada producto indica su plataforma de batería o si es universal. Las baterías y cargadores tienen que nombrar tu sistema (Makita LXT, Bosch 18V, DeWalt XR…): confírmalo en Amazon antes de comprar.",
  },
];

/** Mientras no haya clics suficientes: el primer producto de las primeras comparativas. */
const destacados = () => COMPARATIVAS.slice(0, 8).flatMap((c) => comparados(c).slice(0, 1).map((x) => popular(x.chollo)));

export default function Inicio() {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-5 px-4 py-6">
      <div className="flex flex-col gap-3">
        <section className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold">Herramientas y bricolaje, comparados</h1>
          <p className="text-texto-suave">Elige el tipo de accesorio o tu modelo: opciones de Amazon.es con su precio revisado cada día.</p>
        </section>
        <FiltroModelo />
      </div>
      <Escaparate />
      <ChollosDelDia />
      <LoMasBuscado grande />
      <SeccionesPortada />
      <KitsPortada />
      <HerramientasPortada />
      <MasClicados inicial={destacados()} sello={<SelloPrecio />} />
      <GuiasPortada titulo="Guías para elegir" guias={masRecientes(GUIAS).filter((g) => portadaDe(g.slug).length > 0).slice(0, 4)} todas />
      <Comparativas />
      <p>
        <Link href="/buscar" className="font-medium text-verde-boton hover:underline">
          Buscar en todo el catálogo ({CHOLLOS.length.toLocaleString("es-ES")} accesorios) →
        </Link>
      </p>
      <AvisoTelegram pos="portada" />
      <section className="flex ancho-texto flex-col gap-3 text-texto-suave">
        <h2 className="text-2xl font-semibold text-texto">Herramientas y bricolaje, con su precio real</h2>
        <p>
          Chollobrico reúne herramientas y bricolaje que se venden en Amazon.es: lo de cada plataforma de batería y lo
          universal que sirve con cualquier marca. En cada producto ves el <strong>precio de Amazon</strong>, que revisamos cada día.
        </p>
        <p>
          Empieza por tu marca:{" "}
          {MODELOS_WEB.map((m, i) => (
            <span key={m.id}>
              {i > 0 && (i === MODELOS_WEB.length - 1 ? " o " : ", ")}
              <Link href={`/modelo/${m.id}`} className="font-medium text-verde-boton hover:underline">{m.nombre}</Link>
            </span>
          ))}
          . Mira los <Link href="/chollos-esta-semana" className="font-medium text-verde-boton hover:underline">chollos de esta semana</Link>, las{" "}
          <Link href="/comparativas" className="font-medium text-verde-boton hover:underline">comparativas</Link> por tipo de accesorio o ve directo a{" "}
          <Link href="/comparativas/taladros" className="font-medium text-verde-boton hover:underline">taladros</Link> y{" "}
          <Link href="/comparativas/amoladoras" className="font-medium text-verde-boton hover:underline">amoladoras</Link>.
        </p>
      </section>
      <Faq preguntas={PREGUNTAS} />
    </main>
  );
}
