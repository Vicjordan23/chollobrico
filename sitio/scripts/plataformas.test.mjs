import { test } from "node:test";
import assert from "node:assert/strict";
import { traeBateria, valeParaPlataforma } from "../src/core/plataformas.mjs";

test("solo entra lo que usa de verdad la batería de esa plataforma", () => {
  const si = [
    ["Makita DTM51Z Multiherramienta LXT de 18V", "makita-18v-lxt"],
    ["Amoladora compacta de 18 V LXT 76 mm (producto solo) - MAKITA DMC300Z", "makita-18v-lxt"],
    ["Bosch Professional 18V System amoladora GWS 18V-10", "bosch-professional-18v"],
    ["Einhell Taladro percutor TE-CD 18/44 Li-i Power X-Change (18V)", "einhell-power-x-change"],
  ];
  const no = [
    ["Makita HS004G sierra circular 40V XGT", "makita-18v-lxt"],
    ["LIROPAU Martillo perforador compatible con Makita 18V", "makita-18v-lxt"],
    ["Sierra circular inalámbrica para batería de 18 V de Makita", "makita-18v-lxt"],
    ["Bosch Professional 12V System foco GLI 12V-300", "bosch-professional-18v"],
    ["RYOBI - Amoladora Angular 18V ONE+ 220V, 2000W", "ryobi-one"],
    ["Einhell GE-CL 36 Li E Solo Power X-Change 2x18V 36 V", "einhell-power-x-change"],
    ["Milwaukee sierra circular M12 Fuel", "milwaukee-m18"],
  ];
  for (const [t, p] of si) assert.equal(valeParaPlataforma(t, p), true, t);
  for (const [t, p] of no) assert.equal(valeParaPlataforma(t, p), false, t);
  assert.equal(valeParaPlataforma("Taladro 18 V - MAKITA DHP488", "makita-18v-lxt", ["Alimentado por la batería de la serie G, no compatible con baterías LXT"]), false);
});

test("distingue si la caja trae batería", () => {
  assert.equal(traeBateria("DEWALT Sierra de calar XR 18V, sin Cargador/Batería"), "solo");
  assert.equal(traeBateria("Einhell Lijadora TP-RS 18/32 Li BL-Solo"), "solo");
  assert.equal(traeBateria("RYOBI Taladro 18V ONE+ con 2 Baterías 1.5Ah"), "con");
  assert.equal(traeBateria("Makita DGA452Z amoladora de 18 V"), "");
});
