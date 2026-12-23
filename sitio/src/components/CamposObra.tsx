"use client";

import { useState } from "react";
import { urlBusquedaAmazon } from "@/lib/amazon";
import { atributosSalida } from "@/lib/salida";

/** Número escrito a la española; NaN si no vale. */
export const numero = (t: string) => (/^\s*\d+([.,]\d+)?\s*$/.test(t) ? Number(t.replace(",", ".")) : NaN);
export const decimales = (n: number, d = 1) => n.toLocaleString("es-ES", { maximumFractionDigits: d });

export function Campo({ etiqueta, unidad, valor, poner, ayuda }: { etiqueta: string; unidad?: string; valor: string; poner: (v: string) => void; ayuda?: string }) {
  const mal = Number.isNaN(numero(valor));
  return (
    <label className="flex flex-col gap-1">
      <span className="font-semibold">{etiqueta}</span>
      <span className="flex items-center gap-2">
        <input
          inputMode="decimal"
          value={valor}
          onChange={(e) => poner(e.target.value)}
          aria-invalid={mal}
          className={`w-full min-w-0 rounded-xl border-2 bg-superficie px-3 py-2.5 text-lg ${mal ? "border-oferta" : "border-borde focus:border-verde-boton"}`}
        />
        {unidad && <span className="shrink-0 text-texto-suave">{unidad}</span>}
      </span>
      {ayuda && <span className="text-sm text-texto-suave">{ayuda}</span>}
    </label>
  );
}

export function Opciones<T extends string | number>({ titulo, opciones, valor, poner }: { titulo: string; opciones: { id: T; nombre: string }[]; valor: T; poner: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{titulo}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={o.id === valor}
            onClick={() => poner(o.id)}
            className={`rounded-xl border-2 px-4 py-2.5 font-semibold ${o.id === valor ? "border-verde-boton bg-verde-boton text-white" : "border-borde bg-superficie hover:border-verde-boton"}`}
          >
            {o.nombre}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Resultado({ que, valor, nota }: { que: string; valor: string; nota?: string }) {
  return (
    <div className="flex flex-col border-b border-borde py-3">
      <dt className="text-sm text-texto-suave">{que}</dt>
      <dd className="text-2xl font-semibold">{valor}</dd>
      {nota && <dd className="text-sm text-texto-suave">{nota}</dd>}
    </div>
  );
}

export interface Compra {
  que: string;
  cuanto: string;
  busca: string;
}

/** Lista de la compra con lo calculado: se copia para llevarla a la tienda o se busca cada cosa en Amazon. */
export function ListaCompra({ slug, titulo, compras }: { slug: string; titulo: string; compras: Compra[] }) {
  const [copiada, setCopiada] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText([titulo, ...compras.map((c) => `- ${c.que}: ${c.cuanto}`)].join("\n"));
      setCopiada(true);
      setTimeout(() => setCopiada(false), 2500);
    } catch {
      /* sin permiso para el portapapeles: la lista sigue a la vista */
    }
  };
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-2">
        {compras.map((c) => (
          <li key={c.que} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-tarjeta-borde bg-tarjeta p-3">
            <span className="flex flex-col">
              <strong>{c.que}</strong>
              <span className="text-sm text-texto-suave">{c.cuanto}</span>
            </span>
            <a
              href={urlBusquedaAmazon(c.busca)}
              rel="sponsored nofollow noopener"
              target="_blank"
              {...atributosSalida(slug, titulo, "amazon")}
              aria-label={`Buscar ${c.que.toLowerCase()} en Amazon`}
              className="rounded-full bg-oferta px-4 py-2 text-sm font-bold text-white hover:bg-oferta-hover"
            >
              Buscar en Amazon
            </a>
          </li>
        ))}
      </ul>
      <button type="button" onClick={copiar} className="w-fit rounded-full border-2 border-borde bg-superficie px-5 py-2.5 font-semibold hover:border-verde-boton">
        <span aria-live="polite">{copiada ? "Lista copiada" : "Copiar la lista"}</span>
      </button>
    </div>
  );
}

export const CAJA = "grid gap-6 rounded-2xl border border-tarjeta-borde bg-tarjeta p-5 lg:grid-cols-2";
