import type { PreguntaFrecuente } from "@/core";
import type { CholloOficial } from "@/datos/chollos";
import { COMPATIBLE_POR_ID } from "@/lib/compatibles";

/**
 * /marcas (25/12/2026): «¿X es buena marca?», «quién fabrica X». Cada dato sale de la web de la marca o de su manual, enlazado
 * en `fuentes`. No hay notas, pruebas propias ni opiniones de compradores: «encaja» y «no encaja» son una valoración nuestra
 * a partir de esos datos, y la página lo dice. Una marca sin garantía oficial comprobada no entra (Worx y Stanley FatMax).
 */
export interface MarcaHerramienta {
  id: string;
  nombre: string;
  /** Sistema de baterías de core/plataformas.mjs: de ahí salen los productos y los precios. */
  plataforma: string;
  corto: string;
  descripcion: string;
  respuesta: [string, string];
  quien: string;
  garantia: { sinRegistro: string; conRegistro: string; plazo: string; baterias: string; detalle: string[] };
  encaja: string[];
  noEncaja: string[];
  preguntas: PreguntaFrecuente[];
  fuentes: { texto: string; url: string }[];
}

export const FECHA_MARCAS = "25/12/2026";
export const FECHA_MARCAS_ISO = "2026-12-25";
export const rutaMarca = (id: string) => `/marcas/${id}`;

const CEC = { texto: "Centro Europeo del Consumidor, garantía legal de 3 años", url: "https://portal-cec.consumo.gob.es/es/comunicacion/noticias/2022/espana-amplia-la-garantia-legal-minima-de-dos-tres-anos" };
const TTI = { texto: "Techtronic Industries, sus marcas (en inglés)", url: "https://www.ttigroup.com/our-brands" };
const METABO_GRUPO = { texto: "Metabo, historia de la empresa (en inglés)", url: "https://www.metabo.com/uk/en/company/about-metabo/history/transformation" };
const BOSCH_PDF = { texto: "Bosch, garantía del fabricante, versión 01.01.2026 (PDF)", url: "https://www.bosch-professional.com/es/media/service_relaunch/garantie/informationen/espaol.pdf" };

export const MARCAS_HERRAMIENTA: MarcaHerramienta[] = [
  {
    id: "parkside",
    nombre: "Parkside",
    plataforma: "parkside-x20v",
    corto: "La marca de Lidl",
    descripcion: "Parkside es la marca de herramientas de Lidl. Quién la fabrica, qué garantía tiene, qué baterías usa y para quién merece la pena.",
    respuesta: [
      "Sí para casa y trabajos sueltos: 3 años de garantía sin tener que registrar nada y una sola batería para toda la familia X 20 V Team.",
      "No es la más cómoda si necesitas una herramienta concreta hoy: Lidl la vende sobre todo por campañas, y cuando se agota toca esperar o pagar más a un revendedor.",
    ],
    quien: "Es una marca propia de Lidl, no un fabricante. Cada aparato lo hace un proveedor distinto: el nombre está en el manual y en la placa. Por eso dos Parkside pueden no parecerse en nada por dentro.",
    garantia: { sinRegistro: "3 años", conRegistro: "No hace falta", plazo: "Sin plazo", baterias: "3 años en el manual consultado", detalle: ["El manual consultado da 3 años desde la compra, batería incluida. Mira la hoja de garantía del tuyo: puede cambiar de un modelo a otro.", "Guarda el tique y el número IAN, que viene en la placa y en el manual: te lo pedirán."] },
    encaja: ["Trabajos de fin de semana y montar muebles.", "Quien ya tiene baterías X 20 V Team.", "Herramientas que vas a usar dos o tres veces al año."],
    noEncaja: ["Uso diario en obra.", "Quien quiere comprar la máquina o el repuesto en cualquier tienda y en cualquier momento."],
    preguntas: [
      { pregunta: "¿Quién fabrica Parkside?", respuesta: "Varios proveedores que trabajan para Lidl. No hay uno solo: mira la empresa que figura en la placa o en la última página de tu manual." },
      { pregunta: "¿Es lo mismo Parkside que Parkside Performance?", respuesta: "Performance es la gama alta de la marca. Si es de 20 V y lleva el logotipo X 20 V Team, usa las mismas baterías." },
      { pregunta: "¿Se puede comprar Parkside en Amazon?", respuesta: "Hay productos, pero suelen venderlos otras tiendas, no Lidl. Compara el precio y mira quién lo vende: la reclamación va a ese vendedor." },
    ],
    fuentes: [
      { texto: "Parkside, manual con las condiciones de garantía, página 19", url: "https://manualslib.es/manual/917796/Parkside-Pasl-4000-B3.html?page=19" },
      { texto: "Lidl, compatibilidad de baterías Parkside (en alemán)", url: "https://www.lidl.de/c/akku-kompatibilitaet/s10005551" },
    ],
  },
  {
    id: "einhell",
    nombre: "Einhell",
    plataforma: "einhell-power-x-change",
    corto: "Una batería para taller y jardín",
    descripcion: "Qué garantía da Einhell en España, por qué hay que registrar también la batería, qué sistema usa y para quién es buena marca.",
    respuesta: [
      "Sí para casa, y sobre todo si también tienes jardín: la misma batería Power X-Change de 18 V vale para más de 350 aparatos, según la marca.",
      "El punto a vigilar es la garantía: para llegar a 3 años tienes que registrar la máquina y la batería en los 30 días siguientes a la compra.",
    ],
    quien: "Einhell es una empresa alemana con filial en España, Comercial Einhell S.A. Vende con su propio nombre y no es la marca de ninguna tienda.",
    garantia: { sinRegistro: "La que marca la ley", conRegistro: "3 años", plazo: "30 días", baterias: "3 años si la registras", detalle: ["Registra la máquina y la batería: puedes hacerlo a la vez, en el mismo formulario.", "El motor sin escobillas (Brushless) llega a 10 años.", "Lo comprado de segunda mano o a un particular queda fuera."] },
    encaja: ["Casa y jardín con una sola batería.", "Quien quiere una marca con recambios y servicio técnico sin pagar precio profesional."],
    noEncaja: ["Uso diario en obra con las gamas Classic y Expert: su garantía excluye el uso comercial. Para eso está Einhell Professional."],
    preguntas: [
      { pregunta: "¿Einhell es alemana?", respuesta: "Sí, la empresa es alemana. Eso no dice dónde se fabrica cada herramienta: míralo en la placa de la máquina." },
      { pregunta: "¿Es mejor Einhell o Parkside?", respuesta: "Einhell se vende todo el año y con recambios; Parkside suele costar menos, pero depende de las campañas de Lidl. Sus baterías no son intercambiables." },
      { pregunta: "¿Qué pasa si no registro la batería?", respuesta: "Pierdes la ampliación a 3 años de la marca. La garantía legal de quien te la vendió la tienes igual." },
    ],
    fuentes: [
      { texto: "Einhell España, garantía de producto", url: "https://www.einhell.es/servicio/garantias/garantia-del-producto/" },
      { texto: "Einhell España, garantía de la batería", url: "https://www.einhell.es/servicio/garantias/garantia-de-la-bateria/" },
      { texto: "Einhell España, resumen de garantías", url: "https://www.einhell.es/servicio/garantias/" },
    ],
  },
  {
    id: "ryobi",
    nombre: "Ryobi",
    plataforma: "ryobi-one",
    corto: "Del mismo grupo que Milwaukee",
    descripcion: "Quién fabrica Ryobi, cuántos años de garantía tiene, cómo conseguir el tercero y si es buena marca para casa o para trabajar.",
    respuesta: [
      "Sí para bricolaje en serio: 2 años de garantía de la marca, 3 si la registras a tiempo, y una batería ONE+ de 18 V que vale para toda su gama ONE+.",
      "Si trabajas de esto, cuidado: la garantía para consumidores solo cubre el uso privado.",
    ],
    quien: "Las herramientas Ryobi que se venden en Europa las hace Techtronic Industries (TTI), el grupo de Milwaukee y AEG. El nombre pertenece a la japonesa Ryobi Limited y TTI lo usa con licencia.",
    garantia: { sinRegistro: "2 años", conRegistro: "3 años", plazo: "30 días", baterias: "Mira la caja: no todo se puede ampliar", detalle: ["El producto tiene que ser de los que admiten ampliación: lo pone en la caja.", "Vale solo para uso privado. Los profesionales y las empresas de alquiler quedan fuera de estas condiciones."] },
    encaja: ["Quien hace reformas en su casa y usa la herramienta a menudo.", "Quien quiere taller y jardín con la misma batería de 18 V."],
    noEncaja: ["Uso profesional: la garantía de consumidor no lo cubre.", "Quien tiene ya máquinas Ryobi MAX POWER de 36 V: esa batería es otra."],
    preguntas: [
      { pregunta: "¿Ryobi y Milwaukee son la misma marca?", respuesta: "No, pero son del mismo grupo, TTI. Ryobi va dirigida al bricolaje y Milwaukee, a profesionales. Sus baterías no se pueden mezclar." },
      { pregunta: "¿Dónde se registra la garantía de Ryobi?", respuesta: "En la web de Ryobi España, en los 30 días naturales siguientes a la compra y con la factura." },
      { pregunta: "¿La he comprado en otra tienda, puedo registrarla?", respuesta: "Sí. Ryobi dice que puedes registrarla para el tercer año aunque no la compraras en su web." },
    ],
    fuentes: [
      { texto: "Ryobi, condiciones de garantía", url: "https://warranty.ryobitools.eu/es-es/warranty-conditions" },
      { texto: "Ryobi España, preguntas frecuentes", url: "https://es.ryobitools.eu/header/consultas-y-ayuda/consultas-y-ayuda/" },
      TTI,
    ],
  },
  {
    id: "black-decker",
    nombre: "Black+Decker",
    plataforma: "black-decker-18v",
    corto: "Para casa, con 2 años de serie",
    descripcion: "Black+Decker es del grupo de DeWalt y Stanley. Qué garantía tiene en España, qué modelos llegan a 5 años y para quién es buena marca.",
    respuesta: [
      "Sí para usarla en casa de vez en cuando: 2 años de garantía de la marca sin registrar nada, y algunos modelos sin escobillas llegan a 5.",
      "No para trabajar con ella: su garantía excluye el uso profesional, comercial y de alquiler.",
    ],
    quien: "Pertenece a Stanley Black & Decker, el mismo grupo que DeWalt y Stanley. Dentro del grupo es la gama de hogar.",
    garantia: { sinRegistro: "2 años", conRegistro: "5 años en algunos modelos", plazo: "4 semanas", baterias: "2 años", detalle: ["Los 5 años son solo para una lista de herramientas concretas, casi todas de 18 V sin escobillas. Comprueba la referencia antes de contar con ellos.", "El uso profesional queda fuera."] },
    encaja: ["Montar muebles, colgar cuadros y arreglos sueltos.", "Quien quiere usar la batería también en aspiradores y jardín del sistema de 18 V."],
    noEncaja: ["Uso diario o profesional.", "Hormigón a menudo: busca un martillo SDS."],
    preguntas: [
      { pregunta: "¿Es mejor Black+Decker o DeWalt?", respuesta: "Son del mismo grupo y para usos distintos: Black+Decker, hogar; DeWalt, profesional. Para montar muebles no necesitas una DeWalt." },
      { pregunta: "¿Valen las baterías de DeWalt en Black+Decker?", respuesta: "No lo des por hecho. No hemos encontrado ninguna fuente que diga que se puedan intercambiar." },
      { pregunta: "¿Qué modelos tienen 5 años?", respuesta: "Los que figuran en la página de garantía de la marca, enlazada abajo. La lista cambia, así que mírala antes de comprar." },
    ],
    fuentes: [{ texto: "Black+Decker España, garantía", url: "https://www.blackanddecker.es/soporte/garantia" }],
  },
  {
    id: "bosch",
    nombre: "Bosch",
    plataforma: "bosch-professional-18v",
    corto: "Verde para casa, azul para trabajar",
    descripcion: "Diferencia entre Bosch verde y Bosch Professional azul, qué garantía tiene cada una, el plazo para registrarla y cuál te conviene.",
    respuesta: [
      "Sí, y lo que decide es el color: verde para bricolaje y jardín, azul (Professional) para trabajar con ella.",
      "Las dos llegan a 3 años de garantía de la marca si las registras en las 4 semanas siguientes a la compra. En la azul, la ampliación incluye baterías y cargadores.",
    ],
    quien: "Las hace Robert Bosch Power Tools GmbH, la división de herramientas del grupo alemán Bosch. Verde y azul son dos gamas de la misma empresa.",
    garantia: { sinRegistro: "2 años (1 en uso profesional)", conRegistro: "3 años (5 en EXPERT)", plazo: "4 semanas", baterias: "En la verde, fuera; en la azul, se amplían", detalle: ["La verde se registra en MyBosch y la azul, en PRO360. Son dos webs distintas.", "Las herramientas manuales llegan a 10 años en la verde y a 20 en la azul."] },
    encaja: ["Verde: casa y jardín.", "Azul: quien la usa cada semana o vive de ello.", "Quien quiere usar la batería azul en otras marcas de la alianza AMPShare."],
    noEncaja: ["Quien piensa mezclar verde y azul: son sistemas de batería distintos."],
    preguntas: [
      { pregunta: "¿Qué diferencia hay entre Bosch verde y azul?", respuesta: "La verde es para bricolaje y jardín; la azul, para uso profesional. Cambian la gama, la batería y la web donde se registra la garantía." },
      { pregunta: "¿Merece la pena la azul para casa?", respuesta: "Si la vas a usar pocas veces al año, la verde suele bastar. La azul tiene sentido si trabajas a menudo o ya tienes sus baterías." },
      { pregunta: "¿Se puede usar la batería verde en la azul?", respuesta: "No des por hecho que sí: son dos sistemas. Compruébalo en la ficha de tu batería." },
    ],
    fuentes: [
      { texto: "Bosch bricolaje y jardín, garantía", url: "https://www.bosch-diy.com/es/es/service/garantia" },
      { texto: "Bosch Professional, garantía adicional", url: "https://www.bosch-professional.com/es/es/servicios/servicios-digitales-para-herramientas/garantia-adicional/" },
      BOSCH_PDF,
    ],
  },
  {
    id: "makita",
    nombre: "Makita",
    plataforma: "makita-18v-lxt",
    corto: "3 años solo si la registras",
    descripcion: "Makita da 1 año de garantía de fábrica y 3 si la registras en 30 días. Qué queda fuera, qué baterías usa y para quién es buena marca.",
    respuesta: [
      "Sí, para quien la usa a menudo: es una marca de herramienta profesional con una gama LXT de 18 V muy amplia.",
      "Ojo con la garantía: de fábrica es 1 año. Sube a 3 si la registras en los 30 días siguientes a la compra, y aun así deja fuera baterías y cargadores.",
    ],
    quien: "Makita es una empresa japonesa que vende con su propio nombre. En España tiene filial y servicio técnico propios.",
    garantia: { sinRegistro: "1 año", conRegistro: "3 años", plazo: "30 días", baterias: "Fuera de la ampliación", detalle: ["También quedan fuera de la ampliación lámparas, compresores, máquinas de gasolina y accesorios.", "Se pierde si la repara un taller que no sea oficial.", "La ampliación vale en la Península y Baleares."] },
    encaja: ["Trabajo diario o reformas largas.", "Quien ya tiene baterías LXT de 18 V."],
    noEncaja: ["Montar un mueble al año: pagas algo que no vas a aprovechar.", "Quien compra un kit de la serie G pensando que valdrá para LXT: esa batería es distinta."],
    preguntas: [
      { pregunta: "¿Es mejor Makita o DeWalt?", respuesta: "Las dos son de gama profesional y las dos pasan de 1 a 3 años de garantía si las registras. Elige por la batería que ya tengas y por el precio de la máquina que necesitas." },
      { pregunta: "¿Cómo registro una Makita?", respuesta: "En la web de Makita España, con el modelo, el número de serie y la fecha de compra. Descarga el certificado: te lo pedirán con el recibo." },
      { pregunta: "¿Las baterías Makita tienen 3 años?", respuesta: "No con esta ampliación: Makita las excluye. Te queda la garantía legal de quien te la vendió." },
    ],
    fuentes: [{ texto: "Makita España, 3 años de garantía", url: "https://www.makita.es/3-year-warranty.html" }],
  },
  {
    id: "dewalt",
    nombre: "DeWalt",
    plataforma: "dewalt-18v-xr",
    corto: "Profesional, con registro en 4 semanas",
    descripcion: "DeWalt es del grupo Stanley Black & Decker. Garantía de 1 a 3 años si la registras en 4 semanas, qué queda fuera y para quién es buena marca.",
    respuesta: [
      "Sí, para uso intensivo: es la gama profesional del grupo Stanley Black & Decker.",
      "De fábrica tiene 1 año de garantía. Pasa a 3 si la registras en 4 semanas, y si has comprado un kit tienes que registrar cada herramienta por separado.",
    ],
    quien: "Pertenece a Stanley Black & Decker, igual que Black+Decker y Stanley. Algunos productos con el nombre DeWalt los hacen otras empresas con licencia y tienen su propia garantía.",
    garantia: { sinRegistro: "1 año", conRegistro: "3 años", plazo: "4 semanas", baterias: "Fuera, salvo POWERSTACK", detalle: ["Los cargadores tampoco entran en la ampliación.", "No es transferible: si la compras de segunda mano, no la tienes.", "Hace falta haberla comprado a un distribuidor europeo autorizado."] },
    encaja: ["Obra y uso diario.", "Quien ya tiene baterías XR o FLEXVOLT."],
    noEncaja: ["Uso ocasional en casa: Black+Decker, del mismo grupo, cuesta menos.", "Compras de segunda mano contando con la garantía de la marca."],
    preguntas: [
      { pregunta: "¿DeWalt y Black+Decker son lo mismo?", respuesta: "Son del mismo grupo, pero no la misma gama: DeWalt es profesional y Black+Decker, de hogar." },
      { pregunta: "¿He comprado un kit, lo registro entero?", respuesta: "No. DeWalt excluye los kits del registro: hay que registrar cada herramienta por separado." },
      { pregunta: "¿Tienen 3 años las baterías DeWalt?", respuesta: "Solo las POWERSTACK entran en la ampliación. El resto de baterías y los cargadores quedan fuera." },
    ],
    fuentes: [{ texto: "DeWalt España, política de garantía", url: "https://www.dewalt.es/es-es/informacion-de-soporte/garantia" }],
  },
  {
    id: "milwaukee",
    nombre: "Milwaukee",
    plataforma: "milwaukee-m18",
    corto: "Hecha para profesionales",
    descripcion: "Quién fabrica Milwaukee, qué garantía da en España, por qué el registro en 30 días cambia tanto y para quién merece la pena.",
    respuesta: [
      "Sí, si vives de la herramienta: la propia marca se define como una marca para profesionales.",
      "Para casa casi siempre es más de lo que necesitas. Y si la compras, regístrala en 30 días: sin registro, la garantía de la marca es de 1 año.",
    ],
    quien: "Es una marca de Techtronic Industries (TTI), el grupo que también hace Ryobi y AEG.",
    garantia: { sinRegistro: "1 año", conRegistro: "3 años", plazo: "30 días", baterias: "Fuera de la ampliación", detalle: ["Los cargadores tampoco entran en la ampliación.", "La garantía europea cubre solo herramientas compradas en Europa: cuidado con las importadas.", "Las piezas de desgaste, como escobillas y filtros, quedan fuera."] },
    encaja: ["Electricistas, fontaneros, mecánicos y obra.", "Quien ya tiene baterías M18 o M12."],
    noEncaja: ["Bricolaje ocasional.", "Quien piensa usar la batería M18 en una máquina M12: son dos sistemas."],
    preguntas: [
      { pregunta: "¿Quién fabrica Milwaukee?", respuesta: "Techtronic Industries (TTI), el mismo grupo de Ryobi." },
      { pregunta: "¿Vale una Milwaukee comprada fuera de Europa?", respuesta: "Funcionar, puede, pero la garantía europea no la cubre. Mira dónde está el vendedor antes de pagar." },
      { pregunta: "¿Milwaukee o Makita?", respuesta: "Las dos dan 1 año de fábrica y 3 con registro en 30 días, y las dos dejan fuera las baterías. Elige por la máquina que necesitas y las baterías que ya tengas." },
    ],
    fuentes: [{ texto: "Milwaukee España, garantía y registro", url: "https://es.milwaukeetool.eu/header/service/warrenty-registration/" }, TTI],
  },
  {
    id: "metabo",
    nombre: "Metabo",
    plataforma: "metabo-18v",
    corto: "Una batería para muchas marcas",
    descripcion: "De quién es Metabo, qué es su garantía XXL de 3 años, el plazo de 4 semanas para registrarla y con qué marcas comparte batería.",
    respuesta: [
      "Sí, para taller y obra, y con una ventaja propia: su batería de 18 V funciona en máquinas de otras marcas de la alianza CAS.",
      "La garantía XXL de 3 años vale para uso privado y profesional, pero hay que registrar la máquina en 4 semanas.",
    ],
    quien: "Es una marca alemana, de Nürtingen, que desde 2016 pertenece al mismo grupo que HiKOKI, hoy llamado Koki Holdings.",
    garantia: { sinRegistro: "2 años (1 en uso comercial)", conRegistro: "3 años", plazo: "4 semanas", baterias: "3 años sin registrar, según la marca", detalle: ["La garantía XXL cubre todas las máquinas registradas a tiempo, también si trabajas con ellas.", "El desgaste normal y la sobrecarga quedan fuera."] },
    encaja: ["Metal, amoladoras y trabajo de taller.", "Quien usa máquinas de varias marcas con el logotipo CAS."],
    noEncaja: ["Quien busca lo más barato para usar dos veces al año."],
    preguntas: [
      { pregunta: "¿Metabo y HiKOKI son la misma marca?", respuesta: "Son del mismo grupo, Koki Holdings, pero cada una tiene su gama y su batería." },
      { pregunta: "¿Metabo HPT es Metabo?", respuesta: "No. Metabo HPT es el nombre con el que HiKOKI vende en Estados Unidos." },
      { pregunta: "¿Qué cubre la garantía XXL?", respuesta: "Los defectos de material o de fabricación durante 3 años desde la compra. El desgaste, no." },
    ],
    fuentes: [
      { texto: "Metabo España, garantía XXL", url: "https://www.metabo.com/es/es/productos/servicio-tecnico/servicios-de-metabo/xxl" },
      { texto: "Metabo España, servicios y garantía de baterías", url: "https://www.metabo.com/es/es/productos/servicio-tecnico/servicios-de-metabo" },
      METABO_GRUPO,
    ],
  },
  {
    id: "hikoki",
    nombre: "HiKOKI",
    plataforma: "hikoki-18v",
    corto: "La antigua Hitachi",
    descripcion: "HiKOKI es el nuevo nombre de las herramientas Hitachi. Garantía de 1 a 3 años si la registras en solo 2 semanas y para quién es buena marca.",
    respuesta: [
      "Sí, para uso frecuente: es el nombre actual de las herramientas eléctricas Hitachi.",
      "Tiene el plazo más corto de las marcas que hemos mirado: 2 semanas para registrarla y pasar de 1 a 3 años de garantía.",
    ],
    quien: "Es la marca de Koki Holdings, antes Hitachi Koki. El grupo también es dueño de Metabo. En España la lleva KOKI Iberia.",
    garantia: { sinRegistro: "1 año", conRegistro: "3 años", plazo: "2 semanas", baterias: "3 años en las de litio de carril", detalle: ["Si la compras por internet, la garantía se tramita siempre a través del vendedor y puede tener otras condiciones.", "Los cargadores y los accesorios no entran en los 3 años de las baterías.", "Lo comprado de segunda mano queda fuera."] },
    encaja: ["Obra y taller.", "Quien quiere pasar de 18 a 36 V sin cambiar de baterías, con Multi Volt."],
    noEncaja: ["Quien compra en internet y quiere tratar directamente con la marca: tendrá que pasar por el vendedor."],
    preguntas: [
      { pregunta: "¿HiKOKI es Hitachi?", respuesta: "Es la continuación de Hitachi Power Tools con otro nombre. La empresa se llama Koki Holdings." },
      { pregunta: "¿Valen mis baterías Hitachi en HiKOKI?", respuesta: "Depende de la batería. Las de carril de 18 V son las que usa el sistema actual; las de tipo presión, no. Compara la referencia." },
      { pregunta: "¿Cuánto tiempo tengo para registrarla?", respuesta: "2 semanas desde la compra, según las condiciones de KOKI Iberia. Se hace en la web de HiKOKI." },
    ],
    fuentes: [{ texto: "HiKOKI España, condiciones de garantía", url: "https://hikoki-powertools.eu/es/es/garantia/" }, METABO_GRUPO],
  },
];

export const MARCA_POR_ID = new Map(MARCAS_HERRAMIENTA.map((m) => [m.id, m]));
export const FUENTE_LEGAL = CEC;

/** Lo que el catálogo dice hoy de la marca: cuántas máquinas sin batería hay y desde qué precio. */
export function catalogoDe(m: MarcaHerramienta): { total: number; lista: CholloOficial[] } {
  const c = COMPATIBLE_POR_ID.get(m.plataforma);
  const grupos = c?.grupos ?? [];
  // Una de cada tipo de herramienta, la más barata: enseña la gama mejor que seis taladros.
  return { total: c?.total ?? 0, lista: grupos.flatMap((g) => g.lista.slice(0, 1)).slice(0, 6) };
}

export const CABECERAS_GARANTIA = ["Marca", "Sin registrar", "Si la registras", "Plazo para registrar", "Baterías"];
export const filaGarantia = (m: MarcaHerramienta) => [m.nombre, m.garantia.sinRegistro, m.garantia.conRegistro, m.garantia.plazo, m.garantia.baterias];
