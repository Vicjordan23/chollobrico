"use client";

import Link from "@/components/Enlace";
import { useState } from "react";
import { formatoEuros } from "@/core";
import { CAJA, Campo, numero, Opciones, Resultado } from "@/components/CamposObra";
import { urlCestaAmazon } from "@/lib/amazon";
import { TACOS } from "@/lib/brocas";
import { cajasDeTacos, largoTornillo } from "@/lib/obra.mjs";
import { atributosSalida } from "@/lib/salida";

export interface CajaTacos {
  taco: string;
  unidades: number;
  asin: string;
  slug: string;
  titulo: string;
  foto: string;
  precio: number;
}

export function CalculadoraTacos({ cajas }: { cajas: CajaTacos[] }) {
  const [medida, setMedida] = useState("8 x 40");
  const [agujeros, setAgujeros] = useState("4");
  const [pieza, setPieza] = useState("10");
  const t = TACOS.find((x) => x.taco === medida)!;
  const n = numero(agujeros);
  const mm = numero(pieza);
  const vale = n > 0 && n <= 500 && mm >= 0;
  // El grosor mayor del intervalo («4,5 a 5,5 mm»): el largo sale por lo seguro.
  const grosor = Number(t.tornillo.match(/a ([\d,]+)/)![1]!.replace(",", "."));
  const largo = largoTornillo(Number(medida.split(" x ")[1]), mm, grosor);
  const c = cajas.find((x) => x.taco === medida);
  const cuantas = c && vale ? cajasDeTacos(n, c.unidades) : 0;
  return (
    <>
      <section aria-label="Lo que vas a colgar" className={CAJA}>
        <div className="flex flex-col gap-5">
          <Opciones titulo="Medida del taco" opciones={TACOS.map((x) => ({ id: x.taco, nombre: x.taco }))} valor={medida} poner={setMedida} />
          <Campo etiqueta="Agujeros que vas a hacer" valor={agujeros} poner={setAgujeros} ayuda="Cuenta los puntos de fijación que pide el mueble o el soporte." />
          <Campo etiqueta="Grosor de lo que atraviesa el tornillo" unidad="mm" valor={pieza} poner={setPieza} ayuda="La chapa del soporte, el listón o la trasera del mueble." />
        </div>
        <dl aria-live="polite" className="flex flex-col">
          {vale ? (
            <>
              <Resultado que="Tacos" valor={`${Math.ceil(n * 1.1)}`} nota="Con un 10 % de repuesto, por si alguno se rompe." />
              <Resultado que="Broca" valor={`${t.broca} mm`} nota={`Taladra al menos ${t.profundidad} mm de hondo.`} />
              <Resultado que="Tornillo" valor={`${largo} mm de largo o más`} nota={`De ${t.tornillo} de grosor. Es el largo del taco, más la pieza, más el grosor del tornillo.`} />
            </>
          ) : (
            <div className="py-3">Revisa los números: alguno falta o no puede ser.</div>
          )}
        </dl>
      </section>
      {c && vale && (
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Para comprarlo ya</h2>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-tarjeta-borde bg-tarjeta p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.foto} alt="" className="size-24 rounded-lg bg-white object-contain p-1" />
            <div className="flex min-w-52 flex-1 flex-col gap-1">
              <Link href={`/chollo/${c.slug}`} className="font-medium text-verde-boton hover:underline">{c.titulo}</Link>
              <strong className="text-xl">{cuantas} {cuantas === 1 ? "caja" : "cajas"} de {c.unidades}: {formatoEuros(c.precio * cuantas)}</strong>
              <span className="text-sm text-texto-suave">Trae sus tornillos. Mira en la ficha que miden {largo} mm o más; si no, cómpralos aparte.</span>
            </div>
            <a
              href={urlCestaAmazon([c.asin], cuantas)}
              rel="sponsored nofollow noopener"
              target="_blank"
              {...atributosSalida("calculadora-tacos", "Calculadora de tacos", "amazon", true)}
              className="w-full rounded-full border-2 border-black bg-[#FFA41C] px-6 py-3 text-center text-lg font-bold text-black hover:bg-[#FA8900] sm:w-auto"
            >
              Añadir {cuantas === 1 ? "la caja" : `las ${cuantas} cajas`} a la cesta
            </a>
          </div>
        </section>
      )}
    </>
  );
}
