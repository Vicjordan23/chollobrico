"use client";

import { useState } from "react";
import { TRABAJOS } from "@/lib/lijas";

/** Trabajo → granos en orden y qué hace cada pasada. Todo en el navegador. */
export function EligeLija() {
  const [id, setId] = useState(TRABAJOS[0]!.id);
  const t = TRABAJOS.find((x) => x.id === id)!;
  return (
    <section aria-label="Elige tu lija" className="grid gap-5 rounded-2xl border border-tarjeta-borde bg-tarjeta p-5 lg:grid-cols-2">
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-lg font-semibold">¿Qué vas a lijar?</legend>
        <div className="grid grid-cols-2 gap-2">
          {TRABAJOS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === id}
              onClick={() => setId(x.id)}
              className={`rounded-xl border-2 px-4 py-3 text-left font-semibold ${x.id === id ? "border-verde-boton bg-verde-boton text-white" : "border-borde bg-superficie hover:border-verde-boton"}`}
            >
              {x.nombre}
            </button>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="flex flex-col gap-4">
        <ol className="flex flex-col">
          {t.granos.map((g, i) => (
            <li key={g} className="flex items-baseline justify-between gap-4 border-b border-borde py-3">
              <strong className="text-xl">Grano {g}</strong>
              <span className="text-right text-texto-suave">{t.para[i]}</span>
            </li>
          ))}
        </ol>
        <p>{t.consejo}</p>
      </div>
    </section>
  );
}
