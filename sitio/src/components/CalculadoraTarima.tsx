"use client";

import { useState } from "react";
import { CAJA, Campo, decimales, ListaCompra, numero, Opciones, Resultado } from "@/components/CamposObra";
import { tarima } from "@/lib/obra.mjs";

export function CalculadoraTarima() {
  const [largo, setLargo] = useState("5");
  const [ancho, setAncho] = useState("4");
  const [caja, setCaja] = useState("2,2");
  const [puertas, setPuertas] = useState("1");
  const [barra, setBarra] = useState("2,4");
  const [forma, setForma] = useState<"recta" | "diagonal">("recta");
  const n = { largo: numero(largo), ancho: numero(ancho), caja: numero(caja), puertas: numero(puertas), barra: numero(barra) };
  const vale = Object.values(n).every((x) => !Number.isNaN(x)) && n.largo > 0 && n.ancho > 0 && n.caja > 0 && n.barra > 0;
  const r = vale ? tarima({ ...n, diagonal: forma === "diagonal" }) : null;
  return (
    <>
      <section aria-label="Tu habitación" className={CAJA}>
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-3">
            <Campo etiqueta="Largo" unidad="m" valor={largo} poner={setLargo} />
            <Campo etiqueta="Ancho" unidad="m" valor={ancho} poner={setAncho} />
          </div>
          <Campo etiqueta="Lo que trae cada caja" unidad="m²" valor={caja} poner={setCaja} ayuda="Viene en la etiqueta y cambia mucho de un modelo a otro." />
          <Opciones titulo="¿Cómo la pones?" opciones={[{ id: "recta", nombre: "Recta" }, { id: "diagonal", nombre: "En diagonal" }]} valor={forma} poner={setForma} />
          <div className="grid grid-cols-2 gap-3">
            <Campo etiqueta="Puertas" valor={puertas} poner={setPuertas} />
            <Campo etiqueta="Barra de rodapié" unidad="m" valor={barra} poner={setBarra} />
          </div>
        </div>
        <dl aria-live="polite" className="flex flex-col">
          {r ? (
            <>
              <Resultado que="Cajas de suelo" valor={`${r.cajas} ${r.cajas === 1 ? "caja" : "cajas"}`} nota={`Para ${decimales(r.metros)} m², con un ${forma === "diagonal" ? 15 : 10} % más para cortes: ${decimales(r.conMerma)} m².`} />
              <Resultado que="Base aislante" valor={`${decimales(Math.ceil(r.metros), 0)} m²`} nota="Si tu suelo ya la trae pegada por debajo, no la necesitas." />
              <Resultado que="Rodapié" valor={`${r.barras} ${r.barras === 1 ? "barra" : "barras"}`} nota={`${decimales(r.rodapie)} m de pared, con un 10 % más para los ingletes.`} />
            </>
          ) : (
            <div className="py-3">Revisa las medidas: alguna falta o no puede ser.</div>
          )}
        </dl>
      </section>
      {r && (
        <section className="flex flex-col gap-3">
          <h2 className="text-2xl font-semibold">Tu lista de la compra</h2>
          <ListaCompra
            slug="calculadora-tarima"
            titulo="Para poner el suelo"
            compras={[
              { que: "Suelo laminado o vinílico de clic", cuanto: `${r.cajas} cajas de ${caja} m²`, busca: "suelo laminado clic" },
              { que: "Base aislante", cuanto: `${decimales(Math.ceil(r.metros), 0)} m²`, busca: "base aislante suelo laminado" },
              { que: "Rodapié", cuanto: `${r.barras} barras de ${barra} m`, busca: "rodapié" },
              { que: "Cuñas, taco y tirador", cuanto: "1 juego", busca: "kit instalación suelo laminado cuñas taco tirador" },
              { que: "Caja de ingletes", cuanto: "1, para las esquinas del rodapié", busca: "caja de ingletes rodapié" },
              { que: "Perfil de transición", cuanto: `${decimales(n.puertas, 0)}, uno por puerta`, busca: "perfil transición suelo laminado puerta" },
            ].filter((c) => c.que !== "Perfil de transición" || n.puertas > 0)}
          />
        </section>
      )}
    </>
  );
}
