/** Cuentas de las calculadoras de obra (23/12/2026). Solo números: los textos y las fuentes están en cada página. */

/** Descuento por hueco, en m²: puerta de paso de 0,8 x 2,1 m y ventana de 1,2 x 1,2 m, redondeadas. */
export const HUECOS = { puerta: 1.7, ventana: 1.4 };
export const MARGEN_PINTURA = 0.1;
const BOTES = [15, 10, 4];

/** Botes que cubren los litros con la menor sobra y, a igualdad, con menos botes. @param {number} litros */
export function botesDe(litros) {
  let mejor = null;
  const tope = BOTES.map((b) => Math.ceil(litros / b));
  for (let a = 0; a <= tope[0]; a++)
    for (let b = 0; b <= tope[1]; b++)
      for (let c = 0; c <= tope[2]; c++) {
        const total = a * BOTES[0] + b * BOTES[1] + c * BOTES[2];
        const n = a + b + c;
        if (total + 1e-9 >= litros && (!mejor || total < mejor.total || (total === mejor.total && n < mejor.n))) mejor = { total, n, cuantos: [a, b, c] };
      }
  return BOTES.map((l, i) => ({ litros: l, n: mejor?.cuantos[i] ?? 0 })).filter((x) => x.n > 0);
}

/** @param {{largo:number, ancho:number, alto:number, techo:boolean, puertas:number, ventanas:number, manos:number, rendimiento:number}} d */
export function pintura(d) {
  const paredes = Math.max(0, 2 * (d.largo + d.ancho) * d.alto - d.puertas * HUECOS.puerta - d.ventanas * HUECOS.ventana);
  const metros = paredes + (d.techo ? d.largo * d.ancho : 0);
  const litros = (metros * d.manos * (1 + MARGEN_PINTURA)) / d.rendimiento;
  return { metros, litros, botes: botesDe(litros) };
}

/** @param {{largo:number, ancho:number, caja:number, diagonal:boolean, puertas:number, barra:number}} d */
export function tarima(d) {
  const metros = d.largo * d.ancho;
  const conMerma = metros * (d.diagonal ? 1.15 : 1.1);
  const rodapie = Math.max(0, 2 * (d.largo + d.ancho) - d.puertas * 0.8);
  return { metros, conMerma, cajas: Math.ceil(conMerma / d.caja - 1e-9), rodapie, barras: Math.ceil((rodapie * 1.1) / d.barra - 1e-9) };
}

/** Largo mínimo del tornillo: el taco, lo que se cuelga y el grosor del tornillo. @param {number} largoTaco @param {number} pieza @param {number} grosor */
export const largoTornillo = (largoTaco, pieza, grosor) => Math.ceil((largoTaco + pieza + grosor) / 5) * 5;

/** Cajas para los agujeros que hay que hacer, con un 10 % de repuesto. @param {number} agujeros @param {number} porCaja */
export const cajasDeTacos = (agujeros, porCaja) => Math.ceil((agujeros * 1.1) / porCaja - 1e-9);
