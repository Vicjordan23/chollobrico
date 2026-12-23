/**
 * «¿Me vale mi batería?» (23/12/2026): qué productos del catálogo usan de verdad la batería de cada plataforma.
 * Estar en el grupo «Makita 18V LXT» no basta: ahí también salen máquinas con cable, de 12 V, de 40 V, de la serie G y
 * baterías de otras marcas. Ante la duda, el producto se queda fuera: es peor recomendar uno que no encaja.
 */
import { normalizar } from "./clasificar.mjs";

/** `marca` y `voltios`: lo que tiene que decir el título. `otra`: señales de otro sistema de la misma marca. */
export const PLATAFORMAS = [
  { id: "makita-18v-lxt", nombre: "Makita LXT 18 V", marca: /makita/, voltios: /\b18(,0)? ?v|bl ?18v|\bd[a-z]{2}\d{3}/, otra: /\bxgt\b|40 ?v|\bcxt\b|\b(hp|df|td|hr|ga|jv)\d{3}d|\bbl18\d\dg\b/ },
  { id: "bosch-professional-18v", nombre: "Bosch Professional 18 V (azul)", marca: /bosch (professional|pro)\b/, voltios: /\b18 ?v/, otra: /\b12 ?v/ },
  { id: "dewalt-18v-xr", nombre: "DeWalt XR 18 V", marca: /dewalt/, voltios: /\b18 ?v|\bxr\b/, otra: /\b54 ?v|\b12 ?v/ },
  { id: "einhell-power-x-change", nombre: "Einhell Power X-Change", marca: /einhell/, voltios: /\b18 ?v|\bpxc\b|power x.?change/, otra: /\b36 ?v|2 ?x ?18/ },
  { id: "ryobi-one", nombre: "Ryobi ONE+ 18 V", marca: /ryobi/, voltios: /\b18 ?v|one ?\+/, otra: /\b36 ?v|\b4 ?v/ },
  { id: "parkside-x20v", nombre: "Parkside X 20 V Team", marca: /parkside|pside/, voltios: /\b20 ?v|x ?20 ?v|\b20-li/, otra: /\b12 ?v|\b4 ?v|\b40 ?v/ },
  { id: "milwaukee-m18", nombre: "Milwaukee M18", marca: /milwaukee/, voltios: /\bm ?18/, otra: /\bm ?12\b/ },
  { id: "metabo-18v", nombre: "Metabo 18 V", marca: /metabo/, voltios: /\b18 ?v|\b18 (lt|bl)/, otra: /\bhpt\b|\b12 ?v|\b36 ?v/ },
  { id: "black-decker-18v", nombre: "Black+Decker 18 V", marca: /black ?\+ ?decker/, voltios: /\b18 ?v/, otra: /\b36 ?v|\b12 ?v/ },
  { id: "hikoki-18v", nombre: "HiKOKI 18 V", marca: /hikoki/, voltios: /\b18 ?v/, otra: /\b36 ?v|multi ?volt/ },
  { id: "worx-20v", nombre: "Worx PowerShare 20 V", marca: /worx/, voltios: /\b20 ?v/, otra: /\b40 ?v|2 ?x ?20/ },
  { id: "stanley-fatmax-v20", nombre: "Stanley FatMax V20", marca: /stanley/, voltios: /\bv20\b/, otra: /\b12 ?v/ },
];

/** Piezas y máquinas de otros fabricantes: nombran la marca, pero siempre detrás de «para…» o «compatible con…». */
const DE_OTRO = /\b(para|compatibles?|reemplazo|repuesto|recambio|adaptador|headnmore)\b/;
const CON_CABLE = /\b(con cable|230 ?v|220 ?v|corriente alterna)\b/;
/** Lo que avisa el fabricante en las ventajas: la serie G de Makita es de 18 V y no admite baterías LXT. */
const AVISA_QUE_NO = /serie g\b|no (es |son )?compatibles? con (las )?(baterias )?(lxt|18 ?v)/;

/** @param {string} titulo @param {string} plataforma @param {string[]} [puntos] */
export function valeParaPlataforma(titulo, plataforma, puntos = []) {
  const p = PLATAFORMAS.find((x) => x.id === plataforma);
  if (!p) return false;
  const t = normalizar(titulo);
  const marca = t.search(p.marca);
  if (marca < 0 || marca > 60 || DE_OTRO.test(t.slice(0, marca)) || !p.voltios.test(t) || p.otra.test(t) || CON_CABLE.test(t)) return false;
  return !AVISA_QUE_NO.test(normalizar(puntos.join(" ")));
}

/** «solo» = la ficha dice que va sin batería; «con» = que la trae; "" = no queda claro en el título. */
export function traeBateria(titulo) {
  const t = normalizar(titulo);
  if (/starter|kit de (inicio|principiante)/.test(t)) return "con";
  if (/sin (la )?bateria|sin cargador|solo (el )?cuerpo|cuerpo solo|solo herramienta|herramienta desnuda|bateria.{0,25}no inclu|no incluye.{0,20}bateria|li-solo|\bsolo\b/.test(t)) return "solo";
  if (/(\b\d ?x ?|\bcon |incl[a-z.]* .{0,25}|\b\d )baterias?\b|\b\d ?x ?\d([.,]\d)? ?ah/.test(t)) return "con";
  return "";
}
