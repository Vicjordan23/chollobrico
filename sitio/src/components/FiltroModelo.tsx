"use client";

import Link from "@/components/Enlace";
import { useState } from "react";
import { MARCAS_WEB } from "@/core";

/** Cuenta el clic sin cookies ni datos de la persona (lo ve el panel de administración). */
const contar = (id: string) => {
  try {
    navigator.sendBeacon("/api/modelo", id);
  } catch {
    /* sin recuento, la navegación sigue */
  }
};

/**
 * Filtro de la portada: primero las marcas y, al pulsar una, sus modelos. Solo salen modelos con accesorios a medida
 * suficientes (MINIMO_ACCESORIOS) y marcas con alguno de ellos.
 */
export function FiltroModelo() {
  const [abierta, setAbierta] = useState<string | null>(null);
  const marca = MARCAS_WEB.find((m) => m.marca === abierta);
  return (
    <nav id="tu-marca" aria-label="Filtrar por tu marca" className="flex w-full shrink-0 flex-col gap-3 rounded-2xl border border-borde bg-superficie p-3">
      <span className="text-sm font-semibold">¿Qué marca de herramientas tienes?</span>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
        {MARCAS_WEB.map((m) => {
          const activa = m.marca === abierta;
          const clase = `flex h-full w-full flex-col items-center justify-center rounded-xl border-2 px-2 py-2 text-center transition ${
            activa ? "border-verde-boton bg-verde-claro text-texto" : "border-borde text-texto hover:border-verde-boton"
          }`;
          // Una marca con un solo modelo lleva directa a sus productos; con varios, los despliega.
          if (m.modelos.length === 1) {
            const unico = m.modelos[0]!;
            return (
              <li key={m.marca}>
                <Link href={`/modelo/${unico.id}`} onClick={() => contar(unico.id)} className={clase}>
                  <span className="text-sm font-bold leading-tight">{m.marca}</span>
                </Link>
              </li>
            );
          }
          return (
            <li key={m.marca}>
              <button
                type="button"
                aria-expanded={activa}
                aria-controls="modelos-de-marca"
                onClick={() => setAbierta(activa ? null : m.marca)}
                className={clase}
              >
                <span className="text-sm font-bold leading-tight">{m.marca}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="modelos-de-marca" aria-live="polite">
        {marca && (
          <div className="flex flex-col gap-2 border-t border-borde pt-3">
            <span className="text-sm font-semibold">Modelos de {marca.marca}</span>
            <ul className="flex flex-col gap-2">
              {marca.modelos.map((m) => (
                <li key={m.id}>
                  <Link
                    href={`/modelo/${m.id}`}
                    onClick={() => contar(m.id)}
                    className="flex items-center justify-between rounded-xl border-2 border-borde bg-fondo px-3 py-2 font-bold transition hover:border-verde-boton"
                  >
                    <span>{m.nombre}</span>
                    <span className="text-sm font-medium text-texto-suave">{m.n} accesorios →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
