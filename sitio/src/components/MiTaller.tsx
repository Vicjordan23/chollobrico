"use client";

import Link from "@/components/Enlace";
import { useEffect, useState } from "react";
import { formatoEuros } from "@/core";
import { urlCestaAmazon } from "@/lib/amazon";
import { atributosSalida } from "@/lib/salida";
import type { SistemaTaller } from "@/lib/taller";

const CLAVE = "chollobrico-mi-taller";
const boton = (activo: boolean) =>
  `rounded-xl border-2 px-4 py-3 text-left font-semibold ${activo ? "border-verde-boton bg-verde-boton text-white" : "border-borde bg-superficie hover:border-verde-boton"}`;
const alternar = (lista: string[], x: string) => (lista.includes(x) ? lista.filter((y) => y !== x) : [...lista, x]);

/** Baterías que se tienen → herramientas sin batería que les valen. Las baterías se recuerdan solo en este navegador. */
export function MiTaller({ sistemas }: { sistemas: SistemaTaller[] }) {
  const [mias, setMias] = useState<string[]>([]);
  const [tipo, setTipo] = useState("");
  const [lista, setLista] = useState<string[]>([]);

  useEffect(() => {
    try {
      const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
      if (Array.isArray(guardado)) setMias(guardado.filter((x) => sistemas.some((s) => s.id === x)));
    } catch {
      /* sin almacenamiento: se elige de nuevo */
    }
  }, [sistemas]);

  const elegir = (id: string) => {
    const nuevas = alternar(mias, id);
    setMias(nuevas);
    setTipo("");
    setLista((l) => l.filter((a) => sistemas.some((s) => nuevas.includes(s.id) && s.cuerpos.some((c) => c.asin === a))));
    try {
      localStorage.setItem(CLAVE, JSON.stringify(nuevas));
    } catch {
      /* sin almacenamiento: vale para esta visita */
    }
  };

  const suyos = sistemas.filter((s) => mias.includes(s.id));
  const tipos = [...new Set(suyos.flatMap((s) => s.cuerpos.map((c) => c.tipo)))];
  const puestos = suyos.flatMap((s) => s.cuerpos).filter((c) => lista.includes(c.asin));

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="rounded-2xl border border-tarjeta-borde bg-tarjeta p-5">
        <legend className="sr-only">Tus baterías</legend>
        <h2 className="mb-3 text-xl font-semibold">¿Qué baterías tienes?</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {sistemas.map((s) => (
            <button key={s.id} type="button" aria-pressed={mias.includes(s.id)} onClick={() => elegir(s.id)} className={boton(mias.includes(s.id))}>
              {s.nombre}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-texto-suave">Puedes marcar varias. Se guardan solo en este navegador.</p>
      </fieldset>

      {suyos.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-xl font-semibold">¿Qué te falta?</legend>
          <div className="flex flex-wrap gap-2">
            {["", ...tipos].map((t) => (
              <button key={t || "todo"} type="button" aria-pressed={t === tipo} onClick={() => setTipo(t)} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold ${t === tipo ? "border-verde-boton bg-verde-boton text-white" : "border-borde bg-superficie hover:border-verde-boton"}`}>
                {t || "Todo"}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {suyos.map((s) => {
        const ver = s.cuerpos.filter((c) => !tipo || c.tipo === tipo);
        return (
          <section key={s.id} aria-label={s.nombre} className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold">Para tu batería {s.nombre}</h2>
            {s.juego && (
              <p className="rounded-xl border-l-4 border-verde-boton bg-superficie p-3">
                Al comprar solo el cuerpo no vuelves a pagar batería y cargador. El juego original más barato que tenemos de este sistema cuesta{" "}
                <Link href={`/chollo/${s.juego.slug}`} className="font-bold text-verde-boton hover:underline">{formatoEuros(s.juego.precio)}</Link>.
              </p>
            )}
            {ver.length === 0 ? (
              <p className="text-texto-suave">Hoy no hay ninguna de este tipo sin batería.</p>
            ) : (
              <ul className="rejilla-compra">
                {ver.map((c) => {
                  const puesto = lista.includes(c.asin);
                  return (
                    <li key={c.asin} className={`flex flex-col gap-2 rounded-xl border bg-tarjeta p-2.5 ${puesto ? "border-verde-boton" : "border-tarjeta-borde"}`}>
                      <Link href={`/chollo/${c.slug}`} className="flex flex-1 flex-col gap-2 hover:underline">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.foto} alt="" loading="lazy" className="aspect-square w-full rounded-lg bg-white object-contain p-2" />
                        <span className="line-clamp-2 text-sm font-medium">{c.titulo}</span>
                      </Link>
                      <strong className="text-lg">{formatoEuros(c.precio)}</strong>
                      <button type="button" aria-pressed={puesto} aria-label={`${puesto ? "Quitar" : "Elegir"} ${c.titulo}`} onClick={() => setLista((l) => alternar(l, c.asin))} className={`rounded-full border-2 px-2 py-2 text-sm font-bold ${puesto ? "border-verde-boton bg-verde-boton text-white" : "border-borde hover:border-verde-boton"}`}>
                        {puesto ? "✓ Elegida" : "Elegir"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            <Link href={`/me-vale-mi-bateria/${s.id}`} className="w-fit font-medium text-verde-boton hover:underline">Todo lo que funciona con {s.nombre} →</Link>
          </section>
        );
      })}

      {puestos.length > 0 && (
        <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-borde bg-superficie p-4 shadow-xl">
          <p aria-live="polite">
            <span className="block text-sm text-texto-suave">{puestos.length} {puestos.length === 1 ? "herramienta" : "herramientas"}</span>
            <strong className="text-2xl">{formatoEuros(puestos.reduce((t, c) => t + c.precio, 0))}</strong>
          </p>
          <a
            href={urlCestaAmazon(puestos.map((c) => c.asin))}
            rel="sponsored nofollow noopener"
            target="_blank"
            {...atributosSalida("mi-taller", "Mi taller", "amazon", true)}
            className="w-full rounded-full border-2 border-black bg-[#FFA41C] px-6 py-3 text-center text-lg font-bold text-black hover:bg-[#FA8900] sm:w-auto"
          >
            Añadir a la cesta de Amazon
          </a>
        </div>
      )}
    </div>
  );
}
