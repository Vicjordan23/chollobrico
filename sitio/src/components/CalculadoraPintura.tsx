"use client";

import { useState } from "react";
import { CAJA, Campo, decimales, ListaCompra, numero, Opciones, Resultado } from "@/components/CamposObra";
import { pintura } from "@/lib/obra.mjs";

export function CalculadoraPintura() {
  const [largo, setLargo] = useState("4");
  const [ancho, setAncho] = useState("3");
  const [alto, setAlto] = useState("2,5");
  const [puertas, setPuertas] = useState("1");
  const [ventanas, setVentanas] = useState("1");
  const [rendimiento, setRendimiento] = useState("10");
  const [techo, setTecho] = useState<"si" | "no">("si");
  const [manos, setManos] = useState(2);
  const n = { largo: numero(largo), ancho: numero(ancho), alto: numero(alto), puertas: numero(puertas), ventanas: numero(ventanas), rendimiento: numero(rendimiento) };
  const vale = Object.values(n).every((x) => !Number.isNaN(x)) && n.largo > 0 && n.ancho > 0 && n.alto > 0 && n.rendimiento > 0 && Math.max(n.largo, n.ancho, n.alto) <= 100 && n.rendimiento >= 1;
  const r = vale ? pintura({ ...n, techo: techo === "si", manos }) : null;
  const botes = r?.botes.map((b) => `${b.n} de ${b.litros} L`).join(" y ") ?? "";
  return (
    <>
      <section aria-label="Tu habitación" className={CAJA}>
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-3 gap-3">
            <Campo etiqueta="Largo" unidad="m" valor={largo} poner={setLargo} />
            <Campo etiqueta="Ancho" unidad="m" valor={ancho} poner={setAncho} />
            <Campo etiqueta="Alto" unidad="m" valor={alto} poner={setAlto} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Campo etiqueta="Puertas" valor={puertas} poner={setPuertas} />
            <Campo etiqueta="Ventanas" valor={ventanas} poner={setVentanas} />
          </div>
          <Opciones titulo="¿Pintas el techo?" opciones={[{ id: "si", nombre: "Sí" }, { id: "no", nombre: "No" }]} valor={techo} poner={setTecho} />
          <Opciones titulo="Manos" opciones={[1, 2, 3].map((id) => ({ id, nombre: String(id) }))} valor={manos} poner={setManos} />
          <Campo etiqueta="Rendimiento de tu pintura" unidad="m²/L" valor={rendimiento} poner={setRendimiento} ayuda="Viene en el bote. Si la pared es rugosa o nunca se ha pintado, pon 8." />
        </div>
        <dl aria-live="polite" className="flex flex-col">
          {r && r.litros > 0 ? (
            <>
              <Resultado que="Superficie que vas a pintar" valor={`${decimales(r.metros)} m²`} nota="Sin puertas ni ventanas." />
              <Resultado que="Pintura" valor={`${decimales(r.litros)} litros`} nota={`Para ${manos === 1 ? "1 mano" : `${manos} manos`}, con un 10 % de margen.`} />
              <Resultado que="Botes" valor={botes} nota="La combinación que menos sobra, con los tamaños más comunes." />
            </>
          ) : (
            <div className="py-3">Revisa las medidas: alguna falta o no puede ser.</div>
          )}
        </dl>
      </section>
      {r && r.litros > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Tu lista de la compra</h2>
          <ListaCompra
            slug="calculadora-pintura"
            titulo="Para pintar la habitación"
            compras={[
              { que: "Pintura plástica de interior", cuanto: `${decimales(r.litros)} litros: ${botes}`, busca: "pintura plástica interior mate paredes" },
              { que: "Rodillo y cubeta", cuanto: "1 juego", busca: "kit rodillo pintura cubeta" },
              { que: "Alargador para el rodillo", cuanto: "1", busca: "alargador telescópico rodillo pintura" },
              { que: "Paletina para esquinas", cuanto: "1", busca: "paletina recortar pintura" },
              { que: "Cinta de carrocero", cuanto: `${decimales(Math.ceil(2 * (n.largo + n.ancho)), 0)} m para el rodapié, más puertas y ventanas`, busca: "cinta de carrocero pintor" },
              { que: "Plástico para el suelo", cuanto: `${decimales(Math.ceil(n.largo * n.ancho), 0)} m²`, busca: "plástico protector pintura suelo" },
              { que: "Masilla para tapar agujeros", cuanto: "1 bote pequeño", busca: "masilla tapagrietas pared" },
            ]}
          />
        </section>
      )}
    </>
  );
}
