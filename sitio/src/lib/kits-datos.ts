import type { Kit } from "@/lib/kits";

/** Kits de Chollobrico. La lógica común está en kits.ts. */

export const PAGINA_KITS = {
  titulo: "Kits de herramientas para cada trabajo",
  h1: "Kits en un clic",
  descripcion: "Todo lo que necesitas para colgar un mueble, montar muebles, taladrar azulejo o poner pladur, junto en tu cesta de Amazon con un solo botón.",
  intro: "Elige el trabajo y tendrás la lista completa: quita lo que ya tengas y añade el resto a tu cesta de Amazon de una vez.",
};

const BROCA = { ruta: "/que-broca-necesito", texto: "Dime tu pared y tu taco y te digo la broca" };
const TACOS = { ruta: "/calculadora-tacos", texto: "Calcula cuántos tacos y qué tornillo necesitas" };
const TALLER = { ruta: "/mi-taller", texto: "¿Ya tienes baterías? Mira qué taladros puedes comprar sin batería" };

const TALADRO_PERCUTOR = ["B07PRS5CQY", "B01D9WA442", "B076NLFYHH"];
const NIVEL = { nombre: "Niveles", porque: "Para que quede recto.", asins: ["B003TO2MC8"], busca: { categoria: "niveles", titulo: "nivel l[aá]ser.*autonivelante" } };

export const KITS_WEB: Kit[] = [
  {
    slug: "colgar-un-mueble",
    icono: "🖼️",
    nombre: "Colgar un mueble",
    titulo: "Kit para colgar un mueble en la pared",
    descripcion: "Taladro percutor, brocas para pared, tacos con tornillo y nivel para colgar un mueble o una balda, todo junto en tu cesta de Amazon.",
    intro: "Lo que hace falta para colgar un mueble o una balda en ladrillo u hormigón. La broca, el taco y el tornillo encajan entre sí: taco de 8 con broca de 8.",
    ojo: [
      "Mira en la caja del taco el peso que aguanta en tu tipo de pared y no lo superes.",
      "Pasa un detector o evita la vertical de enchufes y grifos: por ahí van cables y tuberías.",
      "Si el ladrillo es hueco, taladra sin percusión.",
    ],
    piezas: [
      { nombre: "Taladro percutor", porque: "A batería y con percusión, para ladrillo y hormigón.", asins: TALADRO_PERCUTOR },
      { nombre: "Brocas para pared", porque: "De 4 a 10 mm, incluida la de 8.", asins: ["B008HRFFJE", "B008HRFFV2", "B0013LEMT0"] },
      { nombre: "Tacos de 8 x 40 con tornillo", porque: "Para el peso del mueble.", asins: ["B07NDRJGTN"], busca: { categoria: "accesorios", titulo: "tacos?\\b.*8 ?x ?40.*tornillo|8 ?x ?40.*tacos?\\b" } },
      { nombre: "Tacos de 6 x 30 con tornillo", porque: "Para lo ligero: cuadros y baldas pequeñas.", asins: ["B07NDYMHRZ"] },
      NIVEL,
    ],
    utiles: [TACOS, BROCA, TALLER],
  },
  {
    slug: "montar-muebles",
    icono: "🪑",
    nombre: "Montar muebles",
    titulo: "Kit para montar muebles sin dejarte la muñeca",
    descripcion: "Atornillador pequeño, puntas, llaves allen y destornilladores para montar muebles de kit, juntos en tu cesta de Amazon con un botón.",
    intro: "Para muebles de kit no hace falta un taladro grande: un atornillador pequeño y las puntas correctas bastan.",
    ojo: ["Empieza con el par más bajo: en aglomerado, demasiada fuerza pasa el tornillo de rosca.", "Fija a la pared los muebles altos para que no vuelquen."],
    piezas: [
      { nombre: "Atornillador a batería", porque: "Ligero y con poca fuerza, justo lo que pide el aglomerado.", asins: ["B0BQYW8LZ4", "B07RGK11RY"] },
      { nombre: "Juego de puntas", porque: "Cien puntas, para no quedarte sin la que toca.", asins: ["B000QB2XDK"] },
      { nombre: "Llaves allen", porque: "Largas y con bola, para llegar en ángulo.", asins: ["B002SHPOZO"] },
      { nombre: "Destornilladores", porque: "Para la última vuelta, a mano.", asins: ["B016QHOMG8", "B016QHZFGE"] },
      { ...NIVEL, opcional: true },
    ],
    utiles: [TALLER],
  },
  {
    slug: "primera-caja-de-herramientas",
    icono: "🏠",
    nombre: "Casa recién estrenada",
    titulo: "Kit de herramientas para una casa recién estrenada",
    descripcion: "Maletín básico, taladro, brocas, tacos y nivel: lo que se usa en los primeros meses en una casa, en tu cesta de Amazon con un botón.",
    intro: "Lámparas, cortinas, cuadros, un grifo que gotea. Con esto resuelves casi todo lo que sale en los primeros meses en una casa.",
    ojo: ["Corta la luz en el cuadro antes de cambiar una lámpara o un enchufe.", "Si ya tienes baterías de una marca, compra el taladro de esa marca sin batería."],
    piezas: [
      { nombre: "Maletín de herramientas", porque: "Martillo, alicates, destornilladores y llaves en una caja.", asins: ["B07V4TFJC9"] },
      { nombre: "Taladro percutor", porque: "A batería: taladra y atornilla.", asins: TALADRO_PERCUTOR },
      { nombre: "Brocas y puntas", porque: "Para madera, pared y metal.", asins: ["B002UHKARY", "B0076VLVXG"] },
      { nombre: "Tacos con tornillo", porque: "De 6 x 30, la medida que más se usa.", asins: ["B07NDYMHRZ", "B01FOKLPOK"] },
      NIVEL,
    ],
    utiles: [TALLER, BROCA],
  },
  {
    slug: "taladrar-azulejo",
    icono: "🚿",
    nombre: "Taladrar azulejo",
    titulo: "Kit para taladrar azulejo en baño y cocina",
    descripcion: "Brocas para azulejo, brocas de pared, tacos y nivel para poner un toallero o un armario de baño sin romper la baldosa.",
    intro: "El azulejo se taladra sin percusión y con su broca. Cuando lo pasas, cambias a la broca de la pared que hay detrás.",
    ojo: ["Pon cinta de carrocero en el punto para que la broca no resbale.", "Si es porcelánico, necesitas una broca de diamante.", "Usa la percusión solo cuando ya hayas pasado la baldosa, y si la pared la pide."],
    piezas: [
      { nombre: "Brocas para azulejo", porque: "Para pasar la baldosa sin romperla.", asins: ["B00754I1Z0", "B07VWRNHYC"] },
      { nombre: "Brocas para pared", porque: "Para lo que hay detrás del azulejo.", asins: ["B008HRFFJE", "B008HRFFV2"] },
      { nombre: "Tacos con tornillo", porque: "De 6 x 30, para toalleros y accesorios.", asins: ["B07NDYMHRZ", "B01FOKLPOK"] },
      NIVEL,
      { nombre: "Taladro", porque: "Si no tienes. Permite apagar la percusión.", asins: TALADRO_PERCUTOR, opcional: true },
    ],
    utiles: [BROCA, TACOS],
  },
  {
    slug: "instalar-pladur",
    icono: "🧱",
    nombre: "Poner pladur",
    titulo: "Kit de herramientas para poner pladur",
    descripcion: "Canteadora, lijador, avellanador y útil para cajas de enchufe: las herramientas de mano para placa de yeso, en tu cesta de Amazon.",
    intro: "Las herramientas de mano que ahorran tiempo con la placa de yeso. No incluye placas, perfiles ni pasta, que se compran mejor en un almacén cercano.",
    ojo: ["Usa mascarilla y gafas al lijar: el polvo de yeso es muy fino.", "Para colgar peso en pladur, atornilla en el montante o usa tacos para placa."],
    piezas: [
      { nombre: "Canteadora", porque: "Bisela el borde para que la junta quede plana.", asins: ["B01K4195NC"] },
      { nombre: "Lijador de placas", porque: "Para dejar lisas las juntas.", asins: ["B002IJHEK0", "B002OHGQWS"] },
      { nombre: "Útil para cajas de enchufe", porque: "Marca y corta el hueco de la caja.", asins: ["B0BY6V932R"] },
      { nombre: "Avellanador de canto", porque: "Deja la caja a ras de la placa.", asins: ["B0BNNH9P3K"] },
      { nombre: "Montaje en techo", porque: "Sujeta la placa mientras atornillas.", asins: ["B0HJ85HMYP"], opcional: true },
    ],
    utiles: [BROCA],
  },
  {
    slug: "empezar-en-carpinteria",
    icono: "🪵",
    nombre: "Empezar con la madera",
    titulo: "Kit para empezar en carpintería",
    descripcion: "Lijadora, brocas para madera, sargentos, formones y útil para espigas: lo básico para tus primeros muebles, en tu cesta de Amazon.",
    intro: "Para hacer una balda, una caja o tu primera mesa: medir y marcar, taladrar limpio, unir con espigas, sujetar y lijar.",
    ojo: ["Haz un agujero más fino que el tornillo para que la madera no se abra.", "Lija siempre a favor de la veta y pasa del grano grueso al fino."],
    piezas: [
      { nombre: "Lijadora", porque: "Excéntrica de 125 mm, la más fácil de llevar.", asins: ["B0FCRW34PF", "B09YR8NFKR", "B0BV25ZGP6"] },
      { nombre: "Brocas para madera", porque: "Con punta de centrar, de 3 a 10 mm.", asins: ["B003TWOSPO", "B0014182VI"] },
      { nombre: "Sargentos de esquina", porque: "Sujetan en ángulo recto mientras seca la cola.", asins: ["B0B7SDH7RM"] },
      { nombre: "Uniones con espigas", porque: "Guía para unir tableros sin tornillos a la vista.", asins: ["B0001P19Q8", "B0001P19PY"] },
      { nombre: "Formones", porque: "Para rebajes y remates.", asins: ["B0001IX6IY"], opcional: true },
      { nombre: "Lápices de carpintero", porque: "Trece y un sacapuntas.", asins: ["B001C0PR2S"] },
    ],
    utiles: [TALLER],
  },
];
