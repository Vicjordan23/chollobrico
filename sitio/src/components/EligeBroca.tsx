"use client";

import { useState } from "react";
import { MATERIALES, TACOS, type IdMaterial } from "@/lib/brocas";

const boton = (activo: boolean) =>
  `rounded-xl border-2 px-4 py-3 text-left font-semibold ${activo ? "border-verde-boton bg-verde-boton text-white" : "border-borde bg-superficie hover:border-verde-boton"}`;

/** Material y medida del taco → broca, percusión, profundidad y tornillo. Todo en el navegador. */
export function EligeBroca() {
  const [id, setId] = useState<IdMaterial>("hormigon");
  const [medida, setMedida] = useState("8 x 40");
  const m = MATERIALES.find((x) => x.id === id)!;
  const t = TACOS.find((x) => x.taco === medida)!;
  const datos: [string, string][] = [
    ["Broca", m.taco ? `${m.broca}, de ${t.broca} mm` : m.broca],
    ["Percusión", m.percusion === "si" ? "Sí" : "No, apágala"],
    ...(m.taco ? ([["Profundidad", `Al menos ${t.profundidad} mm`], ["Tornillo", `De ${t.tornillo} de grosor`]] as [string, string][]) : []),
  ];
  return (
    <section aria-label="Elige tu broca" className="grid gap-5 rounded-2xl border border-tarjeta-borde bg-tarjeta p-5 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-semibold">¿Dónde vas a taladrar?</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MATERIALES.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={boton(x.id === id)}>
                {x.nombre}
              </button>
            ))}
          </div>
        </fieldset>
        {m.taco && (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-lg font-semibold">¿Qué taco tienes?</legend>
            <div className="flex flex-wrap gap-2">
              {TACOS.map((x) => (
                <button key={x.taco} type="button" aria-pressed={x.taco === medida} onClick={() => setMedida(x.taco)} className={boton(x.taco === medida)}>
                  {x.taco}
                </button>
              ))}
            </div>
            <p className="text-sm text-texto-suave">Diámetro por largo, en milímetros. Suele venir grabado en el propio taco.</p>
          </fieldset>
        )}
      </div>
      <div aria-live="polite" className="flex flex-col gap-3">
        <dl className="flex flex-col">
          {datos.map(([que, valor]) => (
            <div key={que} className="flex flex-col border-b border-borde py-3">
              <dt className="text-sm text-texto-suave">{que}</dt>
              <dd className="text-xl font-semibold">{valor}</dd>
            </div>
          ))}
        </dl>
        <p>{m.consejo}</p>
      </div>
    </section>
  );
}
