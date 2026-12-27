import Link from "@/components/Enlace";
import type { ReactNode } from "react";
import { AvisoEmpresa } from "@/components/AvisoEmpresa";
import { AvisoTelegram } from "@/components/AvisoTelegram";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { SITIO } from "@/lib/sitio";

const TODAS = [
  { ruta: "/calculadora-pintura", texto: "Cuánta pintura necesito" },
  { ruta: "/calculadora-tarima", texto: "Cuántas cajas de suelo necesito" },
  { ruta: "/calculadora-tacos", texto: "Cuántos tacos y qué tornillo necesito" },
  { ruta: "/que-broca-necesito", texto: "Qué broca necesito" },
];

interface Datos {
  ruta: string;
  h1: string;
  intro: string;
  fuentes: { nombre: string; url: string }[];
  preguntas: { pregunta: string; respuesta: string }[];
  children: ReactNode;
}

/** Lo que comparten las calculadoras de obra: cabecera, fuentes, enlaces entre ellas y preguntas. */
export function PaginaCalculadora({ ruta, h1, intro, fuentes, preguntas, children }: Datos) {
  return (
    <main className="mx-auto flex w-full ancho-web flex-1 flex-col gap-6 px-4 py-6">
      <Migas migas={[{ nombre: h1, ruta }]} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: h1,
          url: `${SITIO}${ruta}`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web",
          inLanguage: "es-ES",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        }}
      />
      <section className="flex ancho-texto flex-col gap-3">
        <h1 className="text-2xl font-semibold sm:text-3xl">{h1}</h1>
        <p className="text-texto-suave">{intro}</p>
      </section>
      {children}
      <p className="text-sm text-texto-suave">
        Fuentes, consultadas el 23/12/2026:{" "}
        {fuentes.map((f, i) => (
          <span key={f.url}>
            {i > 0 && " · "}
            <a href={f.url} target="_blank" rel="noopener" className="text-verde-boton hover:underline">{f.nombre}</a>
          </span>
        ))}
      </p>
      <AvisoEmpresa />
      <nav aria-label="Otras calculadoras" className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">Otras calculadoras</h2>
        {TODAS.filter((t) => t.ruta !== ruta).map((t) => (
          <Link key={t.ruta} href={t.ruta} className="w-fit font-medium text-verde-boton hover:underline">{t.texto} →</Link>
        ))}
      </nav>
      <Faq preguntas={preguntas} />
      <AvisoTelegram pos={ruta.slice(1)} />
    </main>
  );
}
