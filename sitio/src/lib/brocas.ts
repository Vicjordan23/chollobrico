/**
 * Datos de «¿Qué broca necesito?» (23/12/2026).
 * Tacos: ficha técnica del fischer SX Plus, de 5x25 a 12x60 (broca, profundidad mínima y tornillo).
 * Roscas: brocas de los juegos de macho y broca de Hoffmann para métrica de paso normal.
 */
export type IdMaterial = "hormigon" | "ladrillo" | "azulejo" | "pladur" | "madera" | "metal";

export interface Material {
  id: IdMaterial;
  nombre: string;
  broca: string;
  percusion: "si" | "no";
  consejo: string;
  /** Lleva taco de expansión normal: se pide la medida del taco. */
  taco: boolean;
  /** Lo que tiene que decir el título del producto (sin acentos y en minúsculas). */
  busca: RegExp;
}

export const MATERIALES: Material[] = [
  {
    id: "hormigon", nombre: "Hormigón", broca: "Broca de widia para hormigón, o SDS-Plus si tienes martillo", percusion: "si", taco: true,
    consejo: "Con un taladro normal irás despacio. Para varios agujeros, un martillo perforador con broca SDS-Plus ahorra mucho esfuerzo.",
    busca: /hormigon|sds|piedra|mamposteria/,
  },
  {
    id: "ladrillo", nombre: "Ladrillo", broca: "Broca de widia para pared", percusion: "si", taco: true,
    consejo: "Si el ladrillo es hueco, quita la percusión: rompe los tabiques de dentro y el taco se queda bailando. Usa un taco largo o uno para hueco.",
    busca: /hormigon|piedra|mamposteria|ladrillo/,
  },
  {
    id: "azulejo", nombre: "Azulejo", broca: "Broca de punta de lanza, o corona de diamante si es porcelánico", percusion: "no", taco: true,
    consejo: "Pon cinta de carrocero para que no resbale y empieza despacio. Al pasar el azulejo, cambia a la broca de la pared que haya detrás.",
    busca: /azulejo|vidrio|cristal|porcelanico|gres|ceramica/,
  },
  {
    id: "pladur", nombre: "Pladur", broca: "Broca para madera o metal, de la medida que diga el taco", percusion: "no", taco: false,
    consejo: "El taco de pared normal no agarra aquí. Usa uno para pladur, autorroscante o de tipo paraguas, y si pesa mucho atornilla en el montante metálico.",
    busca: /pladur|yeso/,
  },
  {
    id: "madera", nombre: "Madera", broca: "Broca para madera, con punta de centrar", percusion: "no", taco: false,
    consejo: "No necesitas taco. Haz antes un agujero más fino que el tornillo para que la madera no se abra.",
    busca: /madera/,
  },
  {
    id: "metal", nombre: "Metal", broca: "Broca HSS, o de cobalto si es acero inoxidable", percusion: "no", taco: false,
    consejo: "Marca el punto con un granete, ve a pocas vueltas y echa una gota de aceite. Para hacer rosca, mira la tabla de abajo.",
    busca: /metal|hss|cobalto|titanio/,
  },
];

export interface Taco {
  taco: string;
  broca: number;
  profundidad: number;
  tornillo: string;
}

export const TACOS: Taco[] = [
  { taco: "5 x 25", broca: 5, profundidad: 35, tornillo: "3 a 4 mm" },
  { taco: "6 x 30", broca: 6, profundidad: 40, tornillo: "4 a 5 mm" },
  { taco: "8 x 40", broca: 8, profundidad: 50, tornillo: "4,5 a 5,5 mm" },
  { taco: "10 x 50", broca: 10, profundidad: 70, tornillo: "6 a 8 mm" },
  { taco: "12 x 60", broca: 12, profundidad: 80, tornillo: "8 a 10 mm" },
];

/** Rosca métrica de paso normal → broca para hacer el agujero antes del macho, en mm. */
export const ROSCAS: [string, number][] = [["M3", 2.5], ["M4", 3.3], ["M5", 4.2], ["M6", 5], ["M8", 6.8], ["M10", 8.5], ["M12", 10.2]];

export const FUENTES_BROCAS = [
  { nombre: "fischer, ficha del taco SX Plus", url: "https://media.adeo.com/media/4534301/media.pdf" },
  { nombre: "Hoffmann, juegos de machos y brocas M3 a M12", url: "https://www.hoffmann-group.com/ES/es/hoe/p/146350-M3-12" },
];
