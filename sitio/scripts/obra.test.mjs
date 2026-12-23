import assert from "node:assert/strict";
import test from "node:test";
import { botesDe, cajasDeTacos, largoTornillo, pintura, tarima } from "../src/lib/obra.mjs";

test("pintura: paredes y techo de 4 x 3 x 2,5 con una puerta y una ventana", () => {
  const r = pintura({ largo: 4, ancho: 3, alto: 2.5, techo: true, puertas: 1, ventanas: 1, manos: 2, rendimiento: 10 });
  assert.equal(r.metros.toFixed(1), "43.9"); // 35 - 3,1 + 12
  assert.equal(r.litros.toFixed(2), "9.66");
  assert.deepEqual(r.botes, [{ litros: 10, n: 1 }]);
});

test("pintura: más huecos que pared no da litros negativos", () => {
  assert.deepEqual(pintura({ largo: 1, ancho: 1, alto: 1, techo: false, puertas: 9, ventanas: 0, manos: 2, rendimiento: 10 }).botes, []);
});

test("botes: la menor sobra y, a igualdad, menos botes", () => {
  assert.deepEqual(botesDe(17), [{ litros: 10, n: 1 }, { litros: 4, n: 2 }]);
  assert.deepEqual(botesDe(30), [{ litros: 15, n: 2 }]);
});

test("tarima: cajas enteras, con merma, y barras de rodapié", () => {
  const r = tarima({ largo: 5, ancho: 4, caja: 2.2, diagonal: false, puertas: 1, barra: 2.4 });
  assert.equal(r.cajas, 10); // 22 m² justos
  assert.equal(r.barras, 8); // 17,2 m + 10 % = 18,92
  assert.equal(tarima({ largo: 5, ancho: 4, caja: 2.2, diagonal: true, puertas: 1, barra: 2.4 }).cajas, 11);
});

test("tacos: tornillo y cajas", () => {
  assert.equal(largoTornillo(40, 10, 5), 55); // el ejemplo de «¿Qué broca necesito?»
  assert.equal(cajasDeTacos(8, 25), 1);
  assert.equal(cajasDeTacos(24, 25), 2);
});
