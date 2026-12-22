/**
 * Marca del producto para los datos estructurados (22/12/2026). Solo marcas conocidas y solo si el título de la tienda
 * empieza por ella: así no se confunde con «compatible con Makita». Si no está clara, no se dice ninguna.
 */
const MARCAS = [
  "Bosch", "Einhell", "WORX", "wolfcraft", "DEWALT", "Makita", "STANLEY", "BLACK+DECKER", "RYOBI", "metabo", "HiKOKI", "Milwaukee", "Fartools", "Silverline", "Skil", "IRWIN", "Dremel", "Kärcher", "Parkside", "Bahco", "Enventor", "ASUNCELL", "Powarobor", "HYCHIKA", "DongCheng", "Waitley", "Cecotec", "DCA", "Nilfisk", "OHAYORI", "QUPERR", "LabTEC", "AstroAI", "Goodyear", "Vacmaster", "Brennenstuhl", "Lepro", "fischer", "KEATFE", "Energup", "Tecmana", "DEKOPRO", "WORKPRO", "Huepar", "SOARFLY", "VOBOR", "Nikotek", "NATPOW", "Stayer", "Hi-Spec",
];

const POR_NOMBRE = new Map(MARCAS.map((m) => [m.toLowerCase(), m]));

export function marcaDe(titulo: string): string | null {
  const primera = titulo.trim().split(/[\s,;:®™]+/)[0] ?? "";
  return POR_NOMBRE.get(primera.toLowerCase().replace("karcher", "kärcher")) ?? null;
}
