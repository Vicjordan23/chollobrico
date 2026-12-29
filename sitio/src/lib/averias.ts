import type { PreguntaFrecuente } from "@/core";
import { CHOLLOS, primeros, type CholloOficial } from "@/datos/chollos";
import { AVERIAS_NUEVAS } from "@/lib/averias-nuevas";
import { COMPATIBLE_POR_ID } from "@/lib/compatibles";

/**
 * /averias (24/12/2026): lo que la gente busca en Google cuando una herramienta falla. Cada significado sale del manual
 * enlazado en `fuentes`, del modelo que se dice en la página: otro cargador de la misma marca puede usar otras luces.
 * Lo que no está en un manual no se afirma. No se explica cómo abrir una batería ni un cargador: es peligroso.
 */
export type GrupoAveria = "baterias" | "agua" | "taladros" | "maquinas" | "como";

export interface TablaAveria {
  titulo: string;
  nota?: string;
  cabeceras: string[];
  filas: string[][];
}

export interface Averia {
  slug: string;
  /** Cuándo se consultaron sus fuentes, si no fue en FECHA_AVERIAS: [para leer, ISO]. */
  fecha?: [string, string];
  grupo: GrupoAveria;
  icono: string;
  nombre: string;
  titulo: string;
  h1: string;
  descripcion: string;
  respuesta: string[];
  tablas?: TablaAveria[];
  pasos?: { titulo: string; lista: string[] };
  aviso?: string;
  secciones?: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  preguntas: PreguntaFrecuente[];
  fuentes: { texto: string; url: string }[];
  /** Baterías y cargadores de esta plataforma, o productos cuyo título cumple `buscar`. */
  productos: { titulo: string; plataforma?: string; buscar?: RegExp };
  enlaces?: { ruta: string; texto: string }[];
}

export const FECHA_AVERIAS = "24/12/2026";
export const FECHA_AVERIAS_ISO = "2026-12-24";

const LUCES = ["Luz", "Qué pasa", "Qué hacer"];
const AVISO_BATERIA = "No abras la batería ni intentes revivirla con otro cargador: puede arder. Si está hinchada, golpeada, mojada o huele raro, no la cargues y llévala a un punto limpio.";
const OTRO_CARGADOR = "Prueba otra batería en el mismo cargador. Si la otra carga, el fallo está en la primera; si tampoco carga, mira el cargador.";
const TIRAR = { pregunta: "¿Dónde tiro la batería vieja?", respuesta: "En un punto limpio o en el contenedor de pilas y baterías de una tienda. Nunca a la basura de casa." };
const meVale = (id: string, marca: string) => ({ ruta: `/me-vale-mi-bateria/${id}`, texto: `Qué herramientas funcionan con tu batería ${marca}` });
const ML = "https://manualslib.mx/manual";

export const AVERIAS: Averia[] = [
  {
    slug: "bateria-parkside-no-carga",
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Parkside",
    titulo: "Batería Parkside no carga: qué significan las luces",
    h1: "La batería Parkside no carga: qué dicen las luces del cargador",
    descripcion: "Luz roja fija, roja parpadeando o roja y verde a la vez en el cargador Parkside de 20 V: qué significa cada una y qué probar.",
    respuesta: [
      "Si parpadea solo la roja, la batería está demasiado caliente: déjala enfriar y vuelve a probar.",
      "Si parpadean la roja y la verde a la vez, el manual la da por defectuosa. Limpia los contactos, prueba otra vez y, si sigue igual, toca cambiarla.",
    ],
    tablas: [{ titulo: "Luces del cargador Parkside PLG 20 C3", nota: "Del manual de ese cargador. Otros modelos, como los Smart, pueden usar otras luces.", cabeceras: LUCES, filas: [["Verde, sin batería puesta", "Cargador listo", "Mete la batería"], ["Roja fija", "Está cargando", "Espera"], ["Verde fija", "Batería cargada", "Ya puedes sacarla"], ["Roja parpadeando", "Batería sobrecalentada", "Déjala enfriar fuera del cargador"], ["Roja y verde parpadeando", "Batería defectuosa", "No insistas: cámbiala"]] }],
    pasos: { titulo: "Qué probar, por orden", lista: ["Saca la batería y espera a que esté a temperatura ambiente.", "Desenchufa el cargador y limpia los contactos con un paño seco.", "Mete la batería hasta el fondo.", "Cambia de enchufe, sin regleta.", OTRO_CARGADOR] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["Busca el tique o la compra en tu cuenta de Lidl. Una batería es una pieza de desgaste, así que pregunta antes qué cubre la garantía de tu modelo."] }],
    preguntas: [
      { pregunta: "¿Qué significa la luz roja del cargador Parkside?", respuesta: "Si está fija, que está cargando. Si parpadea, que la batería está demasiado caliente. Es lo que indica el manual del PLG 20 C3." },
      { pregunta: "¿Vale un cargador Parkside de 12 V para una batería de 20 V?", respuesta: "No. Son dos sistemas distintos: la de 20 V necesita un cargador de la serie X 20 V Team." },
      TIRAR,
    ],
    fuentes: [{ texto: "Parkside, manual del cargador PLG 20 C3, página 86", url: `${ML}/917119/Parkside-Plg-20-C3.html?page=86` }],
    productos: { titulo: "Baterías y cargadores Parkside X 20 V", plataforma: "parkside-x20v" },
    enlaces: [meVale("parkside-x20v", "Parkside")],
  },
  {
    slug: "bateria-makita-no-carga",
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Makita",
    titulo: "Batería Makita no carga: luces del cargador",
    h1: "La batería Makita no carga: qué dicen las luces del cargador",
    descripcion: "Luz roja parpadeando, verde y roja alternas o amarilla en el cargador Makita de 18 V: qué pasa y qué probar antes de comprar otra.",
    respuesta: [
      "Roja parpadeando: la batería está muy caliente o muy fría. Empezará a cargar cuando se temple.",
      "Verde y roja alternándose: no puede cargar. O hay polvo en los contactos, o la batería está gastada o dañada. Limpia primero.",
    ],
    tablas: [
      { titulo: "Luces de los cargadores Makita DC18RA y DC18RE", nota: "De sus manuales.", cabeceras: LUCES, filas: [["Verde parpadeando", "Enchufado y sin batería", "Mete la batería"], ["Roja fija", "Cargando", "Espera"], ["Roja y verde fijas", "Alrededor del 80 % o más", "Ya puedes usarla"], ["Verde fija", "Carga completa", "Sácala"], ["Roja parpadeando", "Batería muy caliente o muy fría", "Espera a que se temple"], ["Verde y roja alternas", "Carga imposible: contactos sucios o batería gastada", "Limpia los contactos y prueba otra"], ["Amarilla parpadeando", "Falla el ventilador o no enfría bien", "Limpia las rejillas; carga, pero más lento"]] },
      { titulo: "Si tienes el cargador lento DC18WB", nota: "Solo tiene la luz roja como aviso.", cabeceras: LUCES, filas: [["Roja parpadeando", "Batería muy caliente o muy fría", "Espera a que se temple"], ["Dos parpadeos rojos seguidos, y repite", "Carga imposible", "Limpia los contactos y prueba otra"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Deja la batería media hora en un sitio templado.", "Con el cargador desenchufado, quita el polvo de los contactos de los dos lados.", "Escucha el ventilador del cargador y limpia sus rejillas.", OTRO_CARGADOR] },
    aviso: AVISO_BATERIA,
    preguntas: [
      { pregunta: "¿Por qué suena un ventilador al cargar?", respuesta: "Es normal en los cargadores rápidos: enfría la batería para que cargue bien." },
      { pregunta: "¿Una batería Makita LXT vale en una herramienta de la serie G?", respuesta: "No. Las dos son de 18 V, pero el sistema es distinto y tampoco comparten cargador." },
      TIRAR,
    ],
    fuentes: [
      { texto: "Makita, manual del DC18RA", url: `${ML}/209997/Makita-Dc18Ra.html?page=7` },
      { texto: "Makita, manual del DC18RE", url: `${ML}/212998/Makita-Dc18Re.html?page=3` },
      { texto: "Makita, manual del DC18WB", url: `${ML}/684039/Makita-Dc18Wb.html?page=5` },
    ],
    productos: { titulo: "Baterías y cargadores Makita LXT", plataforma: "makita-18v-lxt" },
    enlaces: [meVale("makita-18v-lxt", "Makita LXT")],
  },
  {
    slug: "bateria-dewalt-no-carga",
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería DeWalt",
    titulo: "Batería DeWalt no carga o el cargador parpadea",
    h1: "La batería DeWalt no carga o el cargador parpadea en rojo",
    descripcion: "En el cargador DeWalt DCB115 la roja parpadeando es normal. Qué pasa si se enciende la amarilla o si no se enciende ninguna.",
    respuesta: [
      "En el DCB115, la luz roja parpadeando significa que está cargando. Cuando se queda fija, ha terminado.",
      "Si además se enciende la amarilla, la batería está muy fría o muy caliente y el cargador espera. Si no se enciende ninguna, la batería o el cargador fallan.",
    ],
    tablas: [{ titulo: "Luces del cargador DeWalt DCB115", nota: "Del manual de ese cargador.", cabeceras: LUCES, filas: [["Roja parpadeando", "Cargando", "Espera"], ["Roja fija", "Carga completa", "Ya puedes sacarla"], ["Roja parpadeando y amarilla encendida", "Batería muy fría o muy caliente", "Espera: sigue sola cuando se templa"], ["Ninguna", "Batería defectuosa o problema del cargador", "Prueba otro enchufe y otra batería"]] }],
    pasos: { titulo: "Qué probar, por orden", lista: ["Enchufa una lámpara en esa toma para saber si tiene corriente.", "Mete la batería hasta el fondo.", "Cárgala entre 18 y 24 grados, que es lo que recomienda DeWalt. Nunca por debajo de 4,5 ni por encima de 40.", OTRO_CARGADOR, "Si sigue igual, lleva batería y cargador juntos a un servicio técnico."] },
    aviso: AVISO_BATERIA,
    preguntas: [
      { pregunta: "¿Es malo que el cargador DeWalt parpadee en rojo?", respuesta: "No. En el DCB115 es la señal normal de que está cargando." },
      { pregunta: "¿Por qué tarda tanto en invierno?", respuesta: "Una batería fría se carga más despacio durante toda la carga, aunque luego se caliente. Métela en casa un rato antes." },
      { pregunta: "¿Puedo dejarla puesta en el cargador?", respuesta: "Sí, el manual del DCB115 dice que puede quedarse en el cargador cuando termina." },
      TIRAR,
    ],
    fuentes: [
      { texto: "DeWalt, manual del DCB115 en español", url: "https://media.adeo.com/media/2578306/media.pdf" },
      { texto: "DeWalt, manual del DCB115, página 2", url: `${ML}/67417/Dewalt-Dcb115.html?page=2` },
    ],
    productos: { titulo: "Baterías y cargadores DeWalt XR", plataforma: "dewalt-18v-xr" },
    enlaces: [meVale("dewalt-18v-xr", "DeWalt XR")],
  },
  {
    slug: "bateria-bosch-professional-no-carga",
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Bosch Professional",
    titulo: "Batería Bosch 18 V no carga: luz roja y verde",
    h1: "La batería Bosch Professional no carga: qué dicen las luces",
    descripcion: "Luz roja fija, roja parpadeando o verde parpadeando en el cargador Bosch GAL18V-40-2: causa y solución según su manual.",
    respuesta: [
      "Roja fija: la batería está fuera de su temperatura de carga, entre 0 y 45 grados. Espera y empezará sola.",
      "Roja parpadeando: el cargador ha encontrado un fallo. Mete bien la batería, desenchufa y vuelve a enchufar; si repite, al servicio técnico.",
    ],
    tablas: [{ titulo: "Luces del cargador Bosch GAL18V-40-2", nota: "Del manual oficial de Bosch.", cabeceras: LUCES, filas: [["Verde, parpadeo rápido", "Carga rápida", "Puedes sacarla cuando quieras"], ["Verde, parpadeo lento", "Ha llegado a un 80 %, más o menos", "Ya puedes usarla"], ["Verde fija", "Carga completa, o cargador listo si no hay batería", "Sácala"], ["Roja fija", "Batería por debajo de 0 o por encima de 45 grados", "Espera a que se temple"], ["Roja parpadeando", "Avería interna o batería mal metida", "Recoloca la batería y el enchufe"], ["Ninguna", "Enchufe, cable o cargador", "Prueba otra toma"]] }],
    pasos: { titulo: "Qué probar, por orden", lista: ["Limpia los contactos de la batería y el hueco del cargador.", "Mete la batería hasta que haga tope.", "Desenchufa el cargador, espera un poco y vuelve a enchufarlo.", OTRO_CARGADOR] },
    aviso: AVISO_BATERIA,
    preguntas: [
      { pregunta: "¿La batería dura muy poco aunque cargue bien?", respuesta: "Si aguanta mucho menos después de cada carga, Bosch dice que está agotada y hay que cambiarla." },
      { pregunta: "¿Es normal que el cargador se caliente?", respuesta: "Sí, sobre todo si cargas varias baterías seguidas. Bosch dice que no es un defecto." },
      TIRAR,
    ],
    fuentes: [{ texto: "Bosch, manual del cargador GAL18V-40-2 en español (PDF)", url: "https://www.bosch-pt.com.tw/manuals/professional/tw/zh/online-manual/200654597/Resources/pdf/GAL18V-40-2__es.pdf" }],
    productos: { titulo: "Baterías y cargadores Bosch Professional 18 V", plataforma: "bosch-professional-18v" },
    enlaces: [meVale("bosch-professional-18v", "Bosch Professional")],
  },
  {
    slug: "bateria-einhell-no-carga",
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Einhell",
    titulo: "Batería Einhell no carga: qué dice el cargador",
    h1: "La batería Einhell Power X-Change no carga: qué dice el cargador",
    descripcion: "Los avisos del cargador Einhell Power X-Change: fallo, temperatura y carga lenta. Qué significa cada combinación de luces.",
    respuesta: [
      "Si parpadean la roja y la verde a la vez, la batería está defectuosa y no hay que volver a cargarla.",
      "Si se quedan fijas las dos, está muy caliente o por debajo de 0 grados. Einhell pide dejarla un día a unos 20 grados.",
    ],
    tablas: [{ titulo: "Luces del Power X-Boostcharger 6 A", nota: "Del manual de ese cargador, que además tiene una luz azul para la carga rápida.", cabeceras: ["Roja", "Verde", "Qué pasa", "Qué hacer"], filas: [["Apagada", "Parpadeando", "Listo, sin batería", "Mete la batería"], ["Fija", "Apagada", "Cargando", "Espera"], ["Apagada", "Fija", "Cargada", "Déjala unos 15 minutos más si la quieres al 100 %"], ["Parpadeando", "Apagada", "Carga lenta de protección", "Déjala terminar"], ["Parpadeando", "Parpadeando", "Batería defectuosa", "Sácala y no la cargues más"], ["Fija", "Fija", "Demasiado caliente o demasiado fría", "Un día a unos 20 grados"]] }],
    pasos: { titulo: "Qué probar, por orden", lista: ["Deja la batería dentro de casa, sin sol, hasta el día siguiente.", "Limpia los contactos con un paño seco.", "Comprueba que el enchufe tiene corriente.", OTRO_CARGADOR] },
    aviso: AVISO_BATERIA,
    preguntas: [
      { pregunta: "¿Por qué carga tan despacio?", respuesta: "El cargador va lento a propósito si la batería lleva mucho sin usarse, se descargó del todo o no está a buena temperatura. Puedes dejarla terminar." },
      { pregunta: "¿Todas las baterías Power X-Change usan el mismo cargador?", respuesta: "Las de 18 V de Power X-Change comparten sistema. Un cargador con más amperios solo la carga antes." },
      TIRAR,
    ],
    fuentes: [
      { texto: "Einhell, manual del Power X-Boostcharger 6 A, página 17", url: `${ML}/582988/Einhell-Power-X-Boostcharger-6A.html?page=17` },
      { texto: "Einhell, manual del cargador Power X, página 11", url: `${ML}/301964/Einhell-Power-X.html?page=11` },
    ],
    productos: { titulo: "Baterías y cargadores Einhell Power X-Change", plataforma: "einhell-power-x-change" },
    enlaces: [meVale("einhell-power-x-change", "Einhell")],
  },
  {
    slug: "bateria-milwaukee-no-carga",
    fecha: ["26/12/2026", "2026-12-26"],
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Milwaukee",
    titulo: "Batería Milwaukee no carga: luces del cargador",
    h1: "La batería Milwaukee no carga: qué dicen las luces del cargador",
    descripcion: "Rojo fijo, rojo parpadeante rápido o rojo y verde a la vez en los cargadores Milwaukee M12-18 FC, M12-18 C y M12 C4: qué significa cada luz y qué probar.",
    respuesta: [
      "Rojo parpadeante rápido: la batería está demasiado caliente o fría. Empezará a cargar sola cuando se temple.",
      "Rojo y verde alternando: fallo o mal encaje. Comprueba el encaje, reinserta y prueba otra batería.",
    ],
    tablas: [
      { titulo: "Luces del cargador Milwaukee M12-18 FC", nota: "Del manual oficial conjunto del M12-18 FC y el M12-18 AC. Carga con ambiente de 4,4 °C a 40,5 °C.", cabeceras: LUCES, filas: [["Rojo fijo", "Cargando", "Espera"], ["Rojo con parpadeo lento", "En espera de turno", "Espera a que termine la primera batería"], ["Rojo parpadeante rápido", "Batería demasiado caliente o fría", "Déjala a temperatura ambiente; carga al templarse"], ["Verde fijo", "Carga completa", "Sácala"], ["Rojo y verde parpadeando", "Batería dañada, mal encaje o batería mojada", "Comprueba el encaje, saca y reinserta"], ["Ninguna luz", "No está cargando", "Revisa el encaje y reinicia desenchufando 2 minutos"]] },
      { titulo: "Luces del cargador Milwaukee M12-18 C", nota: "Del manual oficial del M12-18 C. Ambiente de +5 °C a +40 °C y batería de 0 °C a 65 °C.", cabeceras: LUCES, filas: [["Rojo fijo", "Cargando", "Espera"], ["Rojo con parpadeo lento en la segunda batería", "En espera de turno", "Espera a que termine la primera"], ["Rojo parpadeante", "Batería caliente o fría", "Déjala a temperatura ambiente; carga al templarse"], ["Verde fijo", "Carga completa", "Sácala"], ["Rojo y verde alternando", "Mal encaje o fallo", "Saca y reinserta; si sigue, reinicia 2 minutos y, si persiste, servicio Milwaukee"]] },
      { titulo: "Luces del cargador Milwaukee M12 C4", nota: "Del manual oficial del M12 C4. Ambiente de +5 °C a +40 °C y batería de 0 °C a 60 °C.", cabeceras: LUCES, filas: [["Rojo fijo", "Cargando", "Espera"], ["Rojo con parpadeo lento", "En espera de turno", "Espera o usa el botón de salto"], ["Rojo parpadeante al insertarla", "Batería caliente o fría", "Déjala a temperatura ambiente; carga al templarse"], ["Verde fijo", "Batería cargada", "Sácala"], ["Rojo y verde alternando", "Mal encaje o fallo", "Deja de usarlos y ve a servicio Milwaukee"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Compara modelo y luz con su tabla. Si la batería está hinchada, dañada, mojada o con fuga, no la cargues.", "Sácala y vuelve a insertarla hasta el fondo.", "Déjala a temperatura ambiente, en sitio seco y ventilado, y reintenta.", "Revisa que los contactos visibles estén limpios y secos.", OTRO_CARGADOR, "Si persiste el rojo y verde, contacta con un servicio Milwaukee."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["La garantía voluntaria de Milwaukee para baterías es de 1 año, ampliable a 2 años (1+1) en las REDLITHIUM idóneas registrándolas en 30 días tras comprarlas a un distribuidor autorizado, para defectos de material o fabricación como usuario final. La reparación o sustitución es gratuita y no reinicia el plazo."] }],
    preguntas: [
      { pregunta: "Parpadea el rojo rápido, ¿está muerta?", respuesta: "No: es espera por temperatura y la carga arranca sola cuando la batería se templa." },
      { pregunta: "¿Y el rojo con parpadeo lento?", respuesta: "Esa batería espera su turno porque otra carga antes; en el M12 C4 el botón de salto cambia el orden." },
      { pregunta: "Parpadean rojo y verde, ¿qué hago?", respuesta: "Revisa el encaje, reinserta y prueba otra batería compatible. Si se repite, servicio Milwaukee." },
    ],
    fuentes: [
      { texto: "Milwaukee, manual oficial conjunto M12-18 FC/AC", url: "https://dev.milwaukeetool.com.au/on/demandware.static/-/Sites/en_AU/ProductResources/Powertools/Battery%20&%20Chargers/M12-18AC_FC_Product_Manual.pdf" },
      { texto: "Milwaukee, manual oficial del M12-18 C", url: "http://webservice.ttigroup.eu/local/uploaded/catalog/4100414677-M1218C-EN.pdf" },
      { texto: "Milwaukee, manual oficial del M12 C4", url: "http://webservice.ttigroup.eu/local/uploaded/catalog/4931414608-M12C4-IN.pdf" },
      { texto: "Milwaukee, condiciones de garantía en España", url: "https://contact.milwaukeetool.eu/es-es/warranty-conditions" },
    ],
    productos: { titulo: "Herramientas Milwaukee", buscar: /milwaukee/i },
    enlaces: [meVale("milwaukee-m18", "Milwaukee M18")],
  },
  {
    slug: "bateria-ryobi-no-carga",
    fecha: ["26/12/2026", "2026-12-26"],
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Ryobi",
    titulo: "Batería Ryobi no carga: luces del cargador RC18120",
    h1: "La batería Ryobi no carga: qué dicen las luces del RC18120",
    descripcion: "Rojo parpadeante, rojo y verde a la vez o verde fijo en el cargador Ryobi ONE+ RC18120: qué significa cada combinación y qué probar.",
    respuesta: [
      "Rojo parpadeante con verde apagado: la batería está caliente, fría o muy descargada. El cargador espera y la carga rápida empieza sola.",
      "Rojo y verde parpadeando a la vez: batería o cargador defectuoso. Saca la batería, vuelve a insertarla y prueba otra compatible.",
    ],
    tablas: [
      { titulo: "Luces del cargador Ryobi RC18120", nota: "Del manual oficial europeo del RC18120. No apliques esta tabla a otro modelo, ni siquiera al RC18120A.", cabeceras: LUCES, filas: [["Rojo fijo, verde apagado, sin batería", "Cargador enchufado y listo", "Mete la batería"], ["Rojo parpadeante, verde apagado", "Espera: batería caliente, fría o muy descargada", "Déjala templarse; la carga empieza sola"], ["Rojo fijo, verde parpadeante", "Carga rápida en curso", "Espera"], ["Rojo apagado, verde fijo", "Carga completa", "Sácala"], ["Rojo y verde parpadeantes", "Batería o cargador defectuoso", "Reinserta una segunda vez y prueba otra batería"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Si la batería está dañada, mojada o con fuga, no la cargues. Si es NiCd, no la cargues en este cargador.", "Comprueba que batería y cargador sean ONE+ 18V; los sistemas 36V y 4V no son intercambiables.", "Déjala templarse en una habitación seca, entre 10 °C y 38 °C, y reintenta. Si viene caliente de trabajar, espera unos 30 minutos.", "Desenchufa, limpia los contactos con un paño limpio y vuelve a encajar la batería hasta que enganche.", "Si marca defectuoso, saca la batería y vuelve a insertarla una segunda vez.", OTRO_CARGADOR, "Si en condiciones normales sigue sin cargar, lleva batería y cargador a un servicio autorizado Ryobi."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["Comprando en la tienda oficial española, baterías y cargadores Ryobi tienen 3 años de garantía sin registro. La garantía voluntaria europea estándar es de 24 meses para consumidores, ampliable registrándote en línea en 30 días si el producto es elegible. Aparte, la garantía legal de conformidad en España es de 3 años desde la entrega para productos comprados desde el 1 de enero de 2022, sin registro y reclamando al vendedor, y cubre defectos de material o fabricación existentes en la compra. Guarda la factura para reclamar."] }],
    preguntas: [
      { pregunta: "Parpadea el rojo y no carga, ¿está rota?", respuesta: "No necesariamente: es espera por batería caliente, fría o muy descargada. Déjala templarse y la carga rápida empezará sola." },
      { pregunta: "Parpadean rojo y verde a la vez, ¿qué hago?", respuesta: "Saca la batería y vuelve a insertarla una segunda vez. Si se repite, prueba otra batería compatible para saber si falla la batería o el cargador." },
      { pregunta: "¿Puedo usar la tabla del RC18120 para mi RC18120A?", respuesta: "No. Son modelos distintos y cada cargador tiene su tabla; busca el manual de tu modelo exacto por su referencia." },
    ],
    fuentes: [
      { texto: "Ryobi, manual oficial europeo del RC18120", url: "https://webservice.ttigroup.eu/catalog/961152722-05-RC18120-UM-EN-v5-print.pdf" },
      { texto: "Ryobi España, baterías y cargadores ONE+ y garantía de la tienda oficial", url: "https://es.ryobitools.eu/baterias-y-cargadores/baterias-de-18v-y-cargadores-one/" },
      { texto: "Ryobi, condiciones oficiales europeas de garantía", url: "https://contact.ryobitools.eu/es-es/warranty-conditions" },
    ],
    productos: { titulo: "Baterías y cargadores Ryobi ONE+", plataforma: "ryobi-one" },
    enlaces: [meVale("ryobi-one", "Ryobi ONE+")],
  },
  {
    slug: "bateria-worx-no-carga",
    fecha: ["26/12/2026", "2026-12-26"],
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Worx",
    titulo: "Batería Worx no carga: luces del cargador WA3880",
    h1: "La batería Worx no carga: qué dicen las luces del WA3880",
    descripcion: "Verde parpadeante, rojo parpadeante o rojo fijo en el cargador Worx PowerShare WA3880: qué significa cada luz y qué probar antes de cambiar la batería.",
    respuesta: [
      "Verde parpadeante: cargando. Verde fijo: carga completa.",
      "Rojo parpadeante: protección por temperatura. La carga está en pausa y se reanuda sola cuando la batería se templa.",
      "Rojo fijo: batería defectuosa. Prueba otra batería para confirmar si el fallo está en la batería o en el cargador.",
    ],
    tablas: [
      { titulo: "Luces del cargador Worx WA3880", nota: "Del manual oficial del WA3880. Carga mejor con el aire entre 18 °C y 24 °C.", cabeceras: LUCES, filas: [["Verde parpadeante", "Cargando, o intento de reparación de unos 30 minutos", "Espera; si pasa a rojo fijo, la batería está muerta"], ["Verde fijo", "Carga completa, con corriente de mantenimiento", "Sácala"], ["Rojo parpadeante", "Protección por temperatura: batería a menos de 0 °C o a más de 45 °C", "Espera a que se temple; se reanuda sola"], ["Rojo fijo", "Batería defectuosa", "Prueba otra batería y lleva la defectuosa a reciclar"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Compara la luz con la tabla de tu modelo. Si la batería está dañada, mojada o con fuga, no la cargues.", "Comprueba el enchufe probando otro aparato en la misma toma.", "Desenchufa y vuelve a enchufar el cargador.", "Revisa el encaje: la batería solo entra en una dirección y debe quedar bien asentada.", "Mira los contactos sin meter objetos metálicos; desenchufa antes de limpiar y usa solo un paño seco.", "Si está en rojo parpadeante, lleva batería y cargador a un sitio templado y espera a que pase solo a verde parpadeante.", OTRO_CARGADOR, "Si sigue igual, lleva herramienta, batería y cargador a un servicio técnico autorizado."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["La batería PowerShare tiene 3 años de garantía en España. La PowerShare Pro y el cargador también, y suben a 5 si los registras en internet en los 30 días siguientes a la compra. Cubre defectos de materiales o fabricación del comprador original, sin cubrir mal uso, desgaste natural ni uso comercial o en alquiler. Guarda el justificante de compra y el registro para reclamar en el servicio técnico de tu zona."] }],
    preguntas: [
      { pregunta: "El verde parpadea mucho rato, ¿está cargando o está mal?", respuesta: "Puede ser las dos cosas: carga en curso o el intento de reparación de unos 30 minutos. Si después pasa a rojo fijo, la batería está muerta." },
      { pregunta: "Está en rojo parpadeante, ¿desenchufo?", respuesta: "No hace falta: la carga está en pausa por temperatura y arranca sola cuando la batería se templa." },
      { pregunta: "Rojo fijo nada más ponerla, ¿es la batería?", respuesta: "El manual lo marca como batería defectuosa. Confírmalo con otra batería: si la otra carga, era la batería; si no, revisa el cargador en un servicio autorizado." },
    ],
    fuentes: [
      { texto: "Worx, manual oficial del cargador WA3880", url: "https://storage.onpage.it/49a69da0b45a76ad5b07951a8e39cb8981a3ee01/WA3880_INSTRUCTIONMANUAL.pdf?download=1" },
      { texto: "Worx España, sistema PowerShare", url: "https://eu.worx.com/es-es/sistema-powershare/" },
      { texto: "Worx España, declaración de garantía", url: "https://eu.worx.com/es-es/declaracion-de-garantia/" },
    ],
    productos: { titulo: "Herramientas Worx", buscar: /worx/i },
    enlaces: [meVale("worx-20v", "Worx")],
  },
  {
    slug: "bateria-black-decker-no-carga",
    fecha: ["26/12/2026", "2026-12-26"],
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Black+Decker",
    titulo: "Batería Black+Decker no carga: luces del cargador",
    h1: "La batería Black+Decker no carga: qué dicen las luces",
    descripcion: "Indicador parpadeante, fijo o rojo rápido en cargadores Black+Decker de 18V y 36V: qué significa cada luz y qué probar antes de cambiar la batería.",
    respuesta: [
      "En el BDC1A de 18V, parpadeante es cargando y fijo es carga completa; si no se enciende, comprueba enchufe, encaje y temperatura.",
      "En los de 36V con diagnóstico, rojo rápido es batería débil o dañada y rojo alterno es espera por temperatura.",
    ],
    tablas: [
      { titulo: "Luces del cargador Black+Decker BDC1A 18V", nota: "Del manual del BDC1A. No cargar por debajo de 10 °C ni por encima de 40 °C.", cabeceras: LUCES, filas: [["Parpadeante", "Cargando", "Espera"], ["Fija", "Carga completa", "Puedes sacarla o dejarla puesta"], ["Apagada con la batería puesta", "Comprobación, no señal del manual: revisa corriente y encaje", "Comprueba enchufe y encaje y deja que se temple"]] },
      { titulo: "Luces de cargadores Black+Decker 36V con diagnóstico", nota: "Del manual del GLC3630L. Temperatura recomendada de carga: unos 24 °C.", cabeceras: LUCES, filas: [["Verde parpadeante lento", "Cargando", "Espera"], ["Verde fijo", "Carga completa", "Puedes dejarla puesta"], ["Rojo rápido", "Batería débil o dañada", "Reinsértala y prueba otra batería"], ["Rojo rápido y lento alternando", "Batería demasiado fría o caliente", "Espera a que se temple; arranca sola"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Compara la luz con la tabla de tu modelo. Si la batería está dañada, mojada o con fuga, no la cargues.", "Comprueba el enchufe probando otro aparato en la misma toma.", "Revisa el encaje: la batería solo entra en una dirección y debe quedar bien asentada, sin forzar.", "Lleva batería y cargador a un sitio templado, entre 10 °C y 40 °C, y espera a que arranque solo.", "Desenchufa antes de limpiar las rejillas con cepillo suave o paño seco.", OTRO_CARGADOR, "Si sigue igual, lleva herramienta, batería y cargador a un centro de servicio autorizado Black+Decker."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["La garantía del fabricante Black+Decker en España cubre herramientas, baterías y cargadores durante 24 meses desde la compra por defectos de materiales o fabricación, con reparación o sustitución sin coste y sin que el plazo se extienda al reparar. Aparte, como consumidor tienes la garantía legal de conformidad mínima de tres años frente al vendedor. Para las herramientas eléctricas listadas hay además extensión de garantía de fabricación a 5 años registrándolas en las 4 semanas tras la compra; esa extensión es de herramientas, no de baterías ni cargadores. Guarda la prueba de compra para reclamar al distribuidor o a un agente de reparación autorizado."] }],
    preguntas: [
      { pregunta: "El indicador del BDC1A no se enciende, ¿está roto?", respuesta: "Comprueba primero la toma y el encaje, y deja la batería puesta en un sitio templado: fuera de 10-40 °C el cargador espera y no carga." },
      { pregunta: "Rojo rápido en el de 36V, ¿es la batería o el cargador?", respuesta: "Vuelve a insertarla y prueba otra batería: si la otra carga, era la batería; si repite la señal, revisa el cargador en un servicio autorizado." },
      { pregunta: "¿Puedo dejar la batería puesta en el cargador?", respuesta: "Sí: al terminar puede quedar conectada y el cargador completa la carga de vez en cuando. Lo que no conviene es guardarla descargada." },
    ],
    fuentes: [
      { texto: "Black+Decker, manual del cargador BDC1A", url: "https://www.manualslib.es/manual/822686/Black-And-Decker-Bdc1A.html?page=7" },
      { texto: "Black+Decker, manual GLC3630L, diagnóstico del cargador", url: "https://www.manualslib.es/manual/491081/Blackplusdecker-Glc3630L.html?page=48" },
      { texto: "Black+Decker España, baterías y cargadores", url: "https://www.blackanddecker.es/productos/accesorios/baterias-cargadores" },
      { texto: "Black+Decker España, garantía", url: "https://www.blackanddecker.es/soporte/garantia" },
    ],
    productos: { titulo: "Baterías y cargadores Black+Decker", plataforma: "black-decker-18v" },
    enlaces: [meVale("black-decker-18v", "Black+Decker de 18 V")],
  },
  {
    slug: "bateria-metabo-no-carga",
    fecha: ["26/12/2026", "2026-12-26"],
    grupo: "baterias",
    icono: "🔋",
    nombre: "Batería Metabo",
    titulo: "Batería Metabo no carga: indicadores del ASC 55",
    h1: "La batería Metabo no carga: qué dicen los indicadores del ASC 55",
    descripcion: "Indicador de aviso fijo o parpadeante en el cargador Metabo ASC 55: espera por temperatura, batería defectuosa o mal colocada, y qué probar por orden.",
    respuesta: [
      "Aviso fijo: no carga por temperatura. Entre 0 °C y 50 °C de batería la carga empieza sola.",
      "Aviso parpadeante: batería defectuosa o mal empujada en el asiento. Sácala, empújala hasta el tope y, si repite, retírala.",
    ],
    tablas: [
      { titulo: "Indicadores del cargador Metabo ASC 55", nota: "Del manual del ASC 55. Temperatura ambiente recomendada al cargar: 0 °C a 40 °C.", cabeceras: LUCES, filas: [["Funcionamiento parpadeante", "Cargando", "Espera"], ["Funcionamiento fijo", "Carga terminada, en conservación", "Puedes dejarla puesta"], ["Aviso fijo", "No carga: temperatura excesiva o insuficiente", "Espera a que se temple; arranca sola"], ["Aviso parpadeante", "Batería defectuosa o mal empujada", "Reempújala hasta el tope y, si repite, retírala"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Compara los indicadores con la tabla. Como consejo general de seguridad, si la batería está dañada, mojada o con fuga, no la cargues.", "Comprueba que la tensión de red coincide con la placa del cargador y prueba la toma con otro aparato.", "Saca la batería y empújala hasta el tope en el asiento deslizante.", "Deja las rejillas libres, con al menos 5 cm hasta otros objetos, y lleva el conjunto a un sitio entre 0 °C y 40 °C.", "Si el aviso está fijo, espera a que la batería se temple y la carga arranque sola.", OTRO_CARGADOR, "Si el aviso parpadea con la batería bien colocada, retírala de inmediato y lleva batería y cargador al servicio Metabo."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "ASC 290: dos señales más", parrafos: ["En el ASC 290, aviso fijo con el indicador de estado parpadeando es cargador caliente y carga con potencia reducida, y aviso fijo con el estado apagado es cargador demasiado caliente y batería sin cargar. Déjalo enfriar con las rejillas libres."] }, { titulo: "¿Está en garantía?", parrafos: ["Desde enero de 2022, las baterías y cargadores Metabo tienen garantía del fabricante de 3 años desde la venta al usuario final, sin limitación de ciclos de carga, y para reclamar basta presentar la factura de compra. Es independiente de la garantía XXL de las máquinas, que se registra en línea en las cuatro semanas tras la compra. Para reclamar adjunta el recibo de venta original con la fecha; en la garantía XXL, además, el certificado XXL y el aparato identificable por su número de serie. Tus derechos legales como consumidor quedan intactos."] }],
    preguntas: [
      { pregunta: "El aviso está fijo y no carga, ¿está roto?", respuesta: "Normalmente es temperatura: entre 0 °C y 50 °C de batería la carga empieza sola. Llévalo a un sitio templado y espera." },
      { pregunta: "El aviso parpadea, ¿qué hago?", respuesta: "Saca la batería y empújala hasta el tope. Si repite con la batería bien colocada, el manual la marca defectuosa: retírala y acude al servicio Metabo." },
      { pregunta: "¿Puedo dejar la batería en el cargador?", respuesta: "Sí: al terminar pasa a carga de conservación con el indicador fijo y la batería queda lista para usar." },
    ],
    fuentes: [
      { texto: "Metabo, manual del cargador ASC 55", url: "https://www.manualslib.mx/manual/793304/Metabo-Asc-55-Se.html?page=8" },
      { texto: "Metabo, condiciones generales de garantía", url: "https://portal.metabo-service.com/fileadmin/user_upload/bedingungen/ES-es_Metabo_Condiciones_generales_de_garant%C3%ADa_2022.pdf" },
    ],
    productos: { titulo: "Herramientas Metabo", buscar: /metabo/i },
    enlaces: [meVale("metabo-18v", "Metabo de 18 V")],
  },
  {
    slug: "bateria-hikoki-no-carga",
    grupo: "baterias",
    fecha: ["26/12/2026", "2026-12-26"],
    icono: "🔋",
    nombre: "Batería HiKOKI",
    titulo: "Batería HiKOKI no carga: luces del UC18YSL3",
    h1: "La batería HiKOKI no carga: qué dicen las luces del UC18YSL3",
    descripcion: "Rojo a 0,5 o 0,3 segundos, azul, verde o morado en el cargador HiKOKI UC18YSL3: qué significa cada parpadeo y qué probar por orden.",
    respuesta: [
      "Rojo a intervalos de 0,3 segundos: espera por recalentamiento. Sácala y déjala enfriar a la sombra en sitio ventilado.",
      "Morado a intervalos de 0,1 segundos con pitido: carga imposible. Introdúcela del todo y revisa materia extraña en montura y terminales.",
    ],
    tablas: [
      { titulo: "Luces del cargador HiKOKI UC18YSL3", nota: "Del manual con UC18YSL3. La batería puede cargarse entre 0 °C y 50 °C.", cabeceras: LUCES, filas: [["Rojo, 0,5 s encendido y 0,5 s apagado", "Antes de la carga", "Comprueba que está introducida del todo"], ["Azul parpadeante", "Cargando, por tramos hasta el 80 %", "Espera"], ["Azul fijo", "Carga superior al 80 %", "Espera"], ["Verde fijo", "Carga completa", "Sácala"], ["Rojo, intervalos de 0,3 s", "Espera por recalentamiento", "Déjala enfriar a la sombra ventilada"], ["Morado, intervalos de 0,1 s con pitido", "Carga imposible: fallo de batería o cargador", "Revisa encaje y materia extraña; si sigue, servicio autorizado"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Cronometra el parpadeo y compáralo con la tabla de tu modelo. Si la batería está dañada, mojada o con fuga, no la cargues.", "Introduce la batería con firmeza hasta el fondo.", "Revisa que no haya materia extraña en la montura ni en los terminales.", "Si es rojo rápido de recalentamiento, sácala y déjala enfriar a la sombra en sitio ventilado.", OTRO_CARGADOR, "Si sigue en morado, lleva batería y cargador a un centro de servicio técnico autorizado HiKOKI."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "UC18YFSL: solo luz roja", parrafos: ["En el UC18YFSL las señales cambian: rojo fijo es cargando, parpadeo de 0,5 segundos encendido y 0,5 apagado es carga completa o antes de cargar, encendido un segundo y apagado medio es espera por recalentamiento, y destellos de 0,1 segundos es carga imposible. Comprueba el modelo en la carcasa antes de aplicar una tabla u otra, y tras usar ese cargador deja pasar quince minutos hasta la siguiente carga; en el UC18YSL3, cinco.", "Si sacas la batería del UC18YFSL para volver a meterla, espera al menos tres segundos. Y si su lámpara no parpadea en rojo ni con el cable conectado, puede haberse activado la protección: desconéctalo y reconéctalo pasados unos 30 segundos; si sigue sin parpadear, servicio técnico autorizado."] }, { titulo: "¿Está en garantía?", parrafos: ["En España y Portugal, las baterías deslizantes de litio de 12V, 18V y Multi Volt compradas desde el 1 de enero de 2021 tienen garantía de 36 meses; quedan excluidos accesorios, cargadores y baterías de presión o de otra tecnología. Los equipos tienen 12 meses, ampliables a 36 registrándolos en las dos semanas siguientes a la compra, y esa ampliación excluye baterías, cargadores y accesorios.", "Esas condiciones valen para puntos de venta físicos de KOKI Iberia en España y Portugal; compra fuera o electrónica se tramita obligatoriamente por el vendedor y puede tener condiciones distintas. Al reclamar, entrega al vendedor o a un servicio técnico el equipo, el recibo original con fecha y denominación y, si hay extensión, copia del registro web."] }],
    preguntas: [
      { pregunta: "Parpadea en rojo y no carga, ¿qué es?", respuesta: "Cronométralo: 0,5 segundos es antes de cargar, revisa el encaje; 0,3 segundos es recalentamiento, déjala enfriar a la sombra." },
      { pregunta: "Titila en morado con pitido, ¿está muerta?", respuesta: "Es carga imposible: introdúcela del todo y revisa materia extraña. Si no hay nada, batería o cargador fallan y toca servicio autorizado." },
      { pregunta: "¿Cuánto espero entre cargas seguidas?", respuesta: "Cinco minutos en el UC18YSL3 y quince en el UC18YFSL, porque el uso continuo calienta el cargador y puede averiarlo." },
    ],
    fuentes: [
      { texto: "HiKOKI, manual con cargador UC18YSL3", url: "https://www.libble.eu/hikoki-c1806dum/online-manual-1056302/?page=0077" },
      { texto: "HiKOKI, manual con cargador UC18YFSL", url: "https://www.libble.eu/hikoki-whp-18dbl/online-manual-942800/?page=0069" },
      { texto: "HiKOKI, garantía KOKI Iberia", url: "https://hikoki-powertools.eu/es/es/garantia/" },
    ],
    productos: { titulo: "Baterías y cargadores HiKOKI", buscar: /hikoki/i },
    enlaces: [meVale("hikoki-18v", "HiKOKI de 18 V")],
  },
  {
    slug: "bateria-stanley-fatmax-no-carga",
    grupo: "baterias",
    fecha: ["26/12/2026", "2026-12-26"],
    icono: "🔋",
    nombre: "Batería Stanley FatMax",
    titulo: "Batería Stanley FatMax V20 no carga: luces del cargador",
    h1: "La batería Stanley FatMax V20 no carga: qué dicen las luces",
    descripcion: "Verde intermitente, verde fijo, rojo fijo o sin luz en el cargador Stanley FatMax V20: qué significa cada señal y qué probar por orden.",
    respuesta: [
      "Verde intermitente con rojo fijo: retardo por batería fría o caliente. Déjala en el cargador a temperatura ambiente y empezará sola al templarse.",
      "Sin luz con la batería puesta: batería defectuosa o problema del cargador. Prueba otra batería V20 para separar el fallo.",
    ],
    tablas: [
      { titulo: "Luces del cargador Stanley FatMax V20", nota: "Del manual V20, para cargadores excepto SFMCB10, que tiene sus propios indicadores de carga, carga completa y retardo por batería fría o caliente. No cargues por debajo de 10 °C ni por encima de 40 °C.", cabeceras: LUCES, filas: [["Verde intermitente", "Cargando", "Espera"], ["Verde fijo", "Carga completa", "Sácala o déjala en el cargador"], ["Verde intermitente y rojo fijo", "Retardo por batería fría o caliente", "Déjala puesta hasta que alcance la temperatura adecuada"], ["Sin luz con la batería puesta", "Batería defectuosa o problema del cargador", "Prueba otra batería; si sigue, servicio autorizado"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Mira el LED y compáralo con la tabla. Si la batería está dañada, mojada o con fuga, no la cargues.", "Sácala y vuelve a introducirla hasta que quede bien colocada, con el cargador ya conectado.", "Si hay rojo fijo con verde intermitente, es temperatura: déjala en el cargador en habitación templada y espera a que arranque sola.", OTRO_CARGADOR, "Si no enciende con ninguna batería, lleva batería y cargador a un centro de reparación autorizado."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "¿Está en garantía?", parrafos: ["Las herramientas eléctricas Stanley FatMax tienen garantía estándar de 1 año por defectos de material o fabricación. La mayor parte de las herramientas puede ampliarla a 3 años registrando la herramienta en las 4 semanas siguientes a la compra, pero las baterías y los cargadores están excluidos de esa extensión a 3 años: para la batería no cuentes con el plazo extendido de la herramienta. Esta garantía es adicional y no perjudica tus derechos legales como usuario privado no profesional. Reclama al vendedor, distribuidor autorizado o agente reparador autorizado, con prueba de compra válida y el producto completo con sus accesorios originales; las baterías aceptadas en garantía deben presentarse con el conjunto original de herramienta, cargador y baterías."] }],
    preguntas: [
      { pregunta: "Se queda el rojo fijo y no carga, ¿está rota?", respuesta: "No necesariamente: rojo fijo con verde intermitente es retardo por batería fría o caliente. Déjala en el cargador a temperatura ambiente y empezará sola." },
      { pregunta: "El cargador no enciende ninguna luz, ¿qué es?", respuesta: "No carga baterías defectuosas y lo indica no encendiéndose, pero también puede fallar el cargador. Prueba otra batería V20." },
      { pregunta: "¿Puedo dejar la batería siempre en el cargador?", respuesta: "Sí, pueden quedar conectados con el LED encendido y la mantiene cargada. No la guardes descargada: cárgala en una semana." },
    ],
    fuentes: [
      { texto: "Stanley, manual FatMax V20, modos LED del cargador", url: "https://www.manualslib.com/manual/3791175/Stanley-Fatmax-V20-Sfmcht855.html?page=63" },
      { texto: "Stanley, guía de garantía STANLEYTOOLS.eu", url: "https://manuals.plus/m/3aed8272cd2a624bf452a843203fb6a9f507155fd491476bc9857a33fa63eee8.pdf" },
    ],
    productos: { titulo: "Baterías y cargadores Stanley FatMax", buscar: /stanley/i },
    enlaces: [meVale("stanley-fatmax-v20", "Stanley FatMax V20")],
  },
  {
    slug: "bateria-bosch-verde-no-carga",
    grupo: "baterias",
    fecha: ["26/12/2026", "2026-12-26"],
    icono: "🔋",
    nombre: "Batería Bosch verde",
    titulo: "Batería Bosch verde no carga: luces AL 1830 CV y AL 18V-20",
    h1: "La batería Bosch verde no carga: qué dicen las luces",
    descripcion: "Rojo fijo o parpadeante en el AL 1830 CV y verde fijo en el AL 18V-20 de Bosch Power for ALL 18V: qué significa cada luz y qué probar por orden.",
    respuesta: [
      "AL 1830 CV con rojo fijo: temperatura de la batería fuera de los 0 a 45 °C. Déjala templar y pasará solo a carga rápida.",
      "Rojo parpadeante con verde fijo: carga no posible. Revisa encaje y contactos; si sigue, batería defectuosa.",
      "AL 18V-20 con verde fijo y sin cargar: batería fría o caliente, o mal encajada. Este cargador no tiene luz roja.",
    ],
    tablas: [
      { titulo: "Luces del cargador Bosch AL 1830 CV", nota: "Del manual del AL 1830 CV. La batería solo carga entre 0 °C y 45 °C.", cabeceras: LUCES, filas: [["Verde parpadeante rápido", "Carga rápida", "Espera"], ["Verde parpadeante lento", "Carga en torno al 80 %", "Puedes sacarla y usarla"], ["Verde fijo", "Carga completa, o listo si no hay batería", "Sácala o mete la batería"], ["Rojo fijo", "Temperatura fuera del rango de carga", "Espera a que se temple"], ["Rojo parpadeante y verde fijo", "Carga no posible: encaje, contactos o batería defectuosa", "Revisa encaje y contactos; si sigue, sustituye la batería"]] },
      { titulo: "Luces del cargador Bosch AL 18V-20", nota: "Del manual del AL 18V-20: solo luz verde. La batería solo carga entre 0 °C y 45 °C.", cabeceras: LUCES, filas: [["Verde parpadeante", "Cargando", "Espera"], ["Verde fijo, con batería", "Carga completa o temperatura fuera de 0 a 45 °C", "Si no ha cargado, déjala templar; al entrar en rango arranca sola"], ["Verde fijo, sin batería", "Cargador enchufado y listo", "Mete la batería"]] },
    ],
    pasos: { titulo: "Qué probar, por orden", lista: ["Confirma que es Power for ALL verde y el modelo del cargador. Si la batería está dañada, mojada o con fuga, no la cargues.", "Mete la batería completamente, con compartimiento y contactos sin suciedad gruesa.", "Déjala templar dentro de casa: fuera de 0 a 45 °C no carga y al entrar en rango arranca sola.", "Limpia los contactos metiendo y sacando la batería varias veces.", "Desenchufa y vuelve a enchufar el cargador.", OTRO_CARGADOR, "Si sigue sin cargar, batería defectuosa o cargador a revisar en servicio autorizado Bosch."] },
    aviso: AVISO_BATERIA,
    secciones: [{ titulo: "AL 18V-20: solo luz verde", parrafos: ["En el AL 18V-20 no hay luz roja: verde parpadeante es cargando y verde fijo con la batería puesta es carga completa o temperatura fuera de los 0 a 45 °C, con arranque al entrar en rango. Si no carga y el verde está fijo, el manual apunta a error interno, temperatura, mal encaje, contactos sucios o batería defectuosa: reinsertar del todo, desenchufar y volver a enchufar, y si el error se repite, servicio autorizado."] }, { titulo: "¿Está en garantía?", parrafos: ["La garantía del fabricante Bosch es de dos años para defectos de fabricación o materiales, doce meses en uso industrial o profesional. Registrar la herramienta en las cuatro semanas tras la compra la amplía a tres años, pero esa ampliación excluye los paquetes de acumuladores y los cargadores de bricolaje: para tu batería y tu cargador el plazo es el de dos años. Reclama en plazo al vendedor o a un servicio posventa con copia del justificante con fecha y denominación del producto, sin que esto limite tus derechos legales frente al vendedor."] }],
    preguntas: [
      { pregunta: "Rojo fijo en el AL 1830 CV, ¿está muerta?", respuesta: "No: es temperatura fuera de rango. Déjala templar y pasará solo a carga rápida." },
      { pregunta: "Verde fijo en el AL 18V-20 y no ha cargado, ¿qué es?", respuesta: "Temperatura fuera de 0 a 45 °C, mal encaje, contactos sucios, error interno o batería defectuosa. Prueba en ese orden." },
      { pregunta: "¿La ampliación a tres años cubre mi batería?", respuesta: "No: excluye paquetes de acumuladores y cargadores de bricolaje; quedan los dos años del fabricante." },
    ],
    fuentes: [
      { texto: "Bosch, manual AL 1830 CV / AL 1880 CV", url: "https://www.bosch-diy.com/storage/diy/zip-manuals/oplader-al-1880-cv-100044738-zip-396116/es-ES/1223052929112542937739.html" },
      { texto: "Bosch, indicadores AL 1830 CV (copia del manual)", url: "https://www.manualslib.es/manual/299287/Bosch-Al-1830-Cv.html?page=9" },
      { texto: "Bosch, indicadores AL 18V-20 (copia del manual)", url: "https://www.manualslib.es/manual/742050/Bosch-Al-1810-Cv.html?page=9" },
      { texto: "Bosch, sistema Power for ALL 18V", url: "https://www.bosch-diy.com/es/es/landing/power-for-all/power-for-all" },
      { texto: "Bosch, garantía del fabricante", url: "https://www.bosch-pt.com/ptlegalpages/de/ptde/es/oneux/guarantee" },
    ],
    productos: { titulo: "Baterías y cargadores Bosch Power for ALL", buscar: /power for all|\bPBA\b|AL 18(30|80|10|V)/i },
  },
  {
    slug: "hidrolimpiadora-karcher-sin-presion",
    grupo: "agua",
    icono: "💦",
    nombre: "Kärcher sin presión o no arranca",
    titulo: "Hidrolimpiadora Kärcher sin presión o no arranca",
    h1: "Hidrolimpiadora Kärcher sin presión o que no arranca: qué mirar",
    descripcion: "Sale agua pero sin fuerza, la presión va a tirones o el motor zumba: qué revisar en una Kärcher K2 y parecidas, por orden.",
    respuesta: [
      "Sin presión, casi siempre es el agua: abre el grifo del todo, limpia el filtro de la entrada y saca el aire de la máquina.",
      "Si no arranca, aprieta el gatillo de la pistola: el motor solo se pone en marcha con el gatillo apretado.",
    ],
    pasos: { titulo: "Cómo sacar el aire (purgar)", lista: ["Quita la manguera de alta presión y deja puesta la del grifo.", "Abre el agua y enciende la máquina, como mucho 2 minutos.", "Cuando salga el agua sin burbujas, apágala.", "Vuelve a poner la manguera de alta presión."] },
    tablas: [{ titulo: "Según lo que le pase", nota: "De los manuales de la K2 Entry y la K 2.55.", cabeceras: ["Qué hace", "Causa probable", "Qué hacer"], filas: [["No arranca", "Gatillo sin apretar, enchufe o cable", "Aprieta la pistola, prueba otra toma y mira el cable"], ["El motor zumba y no arranca", "Llega poca corriente, a menudo por un alargador", "Aprieta el gatillo antes de encender y quita el alargador"], ["Poca presión", "Poca agua, filtro sucio o aire dentro", "Abre el grifo, limpia el filtro y purga"], ["Presión a tirones", "Boquilla atascada o poca agua", "Limpia el agujero con una aguja y enjuágalo desde delante"], ["Poca presión con todo limpio", "Lanza regulable en baja presión", "Gírala hacia alta presión"], ["Gotea un poco", "Es normal", "Si pierde mucho, servicio técnico"]] }],
    aviso: "Apágala, desenchúfala y suelta la presión con el gatillo antes de tocar nada.",
    secciones: [{ titulo: "Guárdala bien en invierno", parrafos: ["El agua que queda dentro puede helarse y romper la bomba. Vacía la máquina y las mangueras, y guárdala donde no hiele."] }],
    preguntas: [
      { pregunta: "¿Dónde está el filtro del agua?", respuesta: "En la conexión donde enroscas la manguera del grifo. Se saca tirando y se limpia bajo el agua." },
      { pregunta: "¿Por qué se para el motor al soltar la pistola?", respuesta: "Es su funcionamiento normal: arranca al apretar el gatillo y se para al soltarlo." },
      { pregunta: "¿Puedo usar un alargador?", respuesta: "Mejor enchúfala directa. Si no hay más remedio, uno de exterior, corto, grueso y desenrollado del todo." },
    ],
    fuentes: [
      { texto: "Kärcher, manual de la K2 Entry, página 16", url: `${ML}/859600/K%C3%A4rcher-K2-Entry.html?page=16` },
      { texto: "Kärcher, manual de la K 2.55, página 13", url: `${ML}/697182/K%C3%A4rcher-K-2-55.html?page=13` },
    ],
    productos: { titulo: "Hidrolimpiadoras y accesorios Kärcher", buscar: /hidrolimpiadora|t-racer|boquilla de espuma/i },
    enlaces: [{ ruta: "/guias/mejores-herramientas-karcher", texto: "Las mejores herramientas Kärcher" }],
  },
  {
    slug: "hidrolimpiadora-parkside-sin-presion",
    grupo: "agua",
    icono: "💦",
    nombre: "Parkside sin presión o no arranca",
    titulo: "Hidrolimpiadora Parkside sin presión: qué revisar",
    h1: "Hidrolimpiadora Parkside sin presión, sin agua o que no arranca",
    descripcion: "No arranca, no sale agua o va a tirones: qué revisar en las hidrolimpiadoras Parkside PHD 135 y PHD 150, según sus manuales.",
    respuesta: [
      "Lo más habitual es que tenga aire dentro. Enciéndela con el agua abierta y el gatillo apretado hasta que salga un chorro sin burbujas.",
      "Si la presión sube y baja, limpia la boquilla con agua y una aguja.",
    ],
    tablas: [{ titulo: "Según lo que le pase", nota: "De los manuales de la PHD 135 D3 y la PHD 150 A1.", cabeceras: ["Qué hace", "Causa probable", "Qué hacer"], filas: [["No arranca", "Interruptor, enchufe, cable o fusible", "Revísalos por ese orden"], ["No sale agua o no hay presión", "Aire en la máquina", "Púrgala hasta que no salgan burbujas"], ["Poca presión", "Llega poca agua del grifo", "Ábrelo del todo y mira que la manguera no esté doblada"], ["Presión a tirones", "Boquilla sucia o atascada", "Enjuágala y pasa una aguja por el agujero"], ["Pierde agua", "Conexión floja o junta gastada", "Desenchufa, vuelve a montar la conexión y mira la junta"]] }],
    pasos: { titulo: "Cómo limpiar el filtro de la entrada", lista: ["Cierra el grifo, apaga y desenchufa.", "Desenrosca el conector rápido y saca la junta.", "Saca el filtro y límpialo bajo el agua.", "Móntalo todo al revés."] },
    aviso: "Desenchúfala antes de tocar nada. Si el cable está dañado, no la uses: tiene que cambiarlo un profesional.",
    preguntas: [
      { pregunta: "¿Valen los accesorios Kärcher en una Parkside?", respuesta: "No lo des por hecho: el enganche cambia de una marca a otra. Hay adaptadores, pero tienen que decir los dos modelos." },
      { pregunta: "¿Dónde encuentro recambios?", respuesta: "En el manual tienes la referencia de cada pieza y el contacto del servicio técnico de tu modelo, con el número IAN de la etiqueta." },
    ],
    fuentes: [
      { texto: "Parkside, manual de la PHD 135 D3, página 57", url: `${ML}/308802/Parkside-Phd-135-D3.html?page=57` },
      { texto: "Parkside, manual de la PHD 150 A1, página 42", url: `${ML}/254649/Parkside-Phd-150-A1.html?page=42` },
    ],
    productos: { titulo: "Si toca cambiarla: hidrolimpiadoras", buscar: /hidrolimpiadora/i },
  },
  {
    slug: "simbolos-del-taladro",
    grupo: "taladros",
    icono: "🔨",
    nombre: "Símbolos del taladro",
    titulo: "Símbolos del taladro: martillo, broca y números",
    h1: "Qué significan los símbolos y números del taladro",
    descripcion: "El martillo, la broca, los números del anillo, el 1 y el 2, y las letras de la placa: qué son y cuál usar para cada pared.",
    respuesta: [
      "El martillo es percusión: para hormigón, ladrillo y piedra. La broca es solo giro: para madera, metal, pladur y azulejo.",
      "Los números del anillo son la fuerza con la que aprieta antes de saltar: empieza por uno bajo y sube.",
    ],
    tablas: [
      { titulo: "Los símbolos", cabeceras: ["Símbolo", "Qué es", "Cuándo se usa"], filas: [["Martillo", "Giro con percusión", "Hormigón, ladrillo y piedra, con broca de widia"], ["Broca", "Solo giro, con toda la fuerza", "Madera, metal, pladur y azulejo"], ["Tornillo o números 1, 2, 3…", "Atornillar con límite de fuerza", "Número bajo para tornillos pequeños o madera blanda"], ["1 y 2 (selector de arriba)", "Velocidad", "1, lenta y con fuerza, para atornillar; 2, rápida, para taladrar"], ["Flechas", "Sentido de giro", "Derecha para apretar y taladrar; izquierda para aflojar"]] },
      { titulo: "Las letras de la placa", cabeceras: ["Letra", "Qué mide"], filas: [["V", "Voltios de la batería o del enchufe"], ["Ah", "Capacidad de la batería: más Ah, más rato"], ["Nm", "Par de apriete: la fuerza al atornillar"], ["W", "Potencia, en los que van con cable"], ["min⁻¹ o r/min", "Vueltas por minuto"], ["ipm o golpes/min", "Golpes por minuto en percusión"], ["Un cuadrado dentro de otro", "Doble aislamiento: no necesita toma de tierra"]] },
    ],
    aviso: "Cambia de modo o de sentido solo con el taladro parado del todo: si lo haces en marcha o lo dejas a medias, puedes romperlo.",
    preguntas: [
      { pregunta: "¿Qué pasa si taladro azulejo con percusión?", respuesta: "Lo más fácil es que se raje. Quita la percusión hasta atravesarlo." },
      { pregunta: "¿Por qué el gatillo no se deja apretar?", respuesta: "Mira el botón del sentido de giro: si se queda en el medio, bloquea el gatillo." },
      { pregunta: "¿Por qué hace clac, clac y no aprieta más?", respuesta: "Ha llegado a la fuerza del número que has puesto. Sube el número si el tornillo aún no ha entrado del todo." },
    ],
    fuentes: [{ texto: "Makita, manual del HP1640 y HP1641 (PDF, en español desde la página 19)", url: "https://shop.torvigo.es/area_descargas/ManualesMakita/HP1641.pdf" }],
    productos: { titulo: "Taladros percutores", buscar: /taladro.{0,30}percu/i },
    enlaces: [{ ruta: "/que-broca-necesito", texto: "¿Qué broca necesito?" }, { ruta: "/guias/como-elegir-taladro-percutor", texto: "Cómo elegir un taladro percutor" }],
  },
  {
    slug: "como-cambiar-la-broca-del-taladro",
    grupo: "taladros",
    icono: "🔩",
    nombre: "Cambiar la broca",
    titulo: "Cómo cambiar la broca del taladro, con o sin llave",
    h1: "Cómo cambiar la broca del taladro, con llave o sin ella",
    descripcion: "Poner y quitar la broca en un portabrocas automático y en uno de llave, y qué hacer si se ha quedado atascada.",
    respuesta: [
      "Sin llave: sujeta el anillo de atrás y gira el manguito hacia la izquierda para soltar la broca, o hacia la derecha para apretarla.",
      "Con llave: métela en un agujero y gira a la izquierda para soltar. Para apretar, hazlo en los tres agujeros.",
    ],
    pasos: { titulo: "Paso a paso, sin llave", lista: ["Desenchufa el taladro o quita la batería.", "Sujeta el anillo y gira el manguito a la izquierda hasta que se abran las mordazas.", "Saca la broca vieja y mete la nueva hasta el fondo.", "Comprueba que queda centrada entre las tres mordazas.", "Sujeta el anillo y aprieta a la derecha con fuerza.", "Dale un toque corto al gatillo: si la broca baila, suéltala y repite."] },
    secciones: [
      { titulo: "Con portabrocas de llave", lista: ["Mete la broca hasta el fondo y aprieta primero a mano.", "Aprieta con la llave en los tres agujeros por igual, para que quede centrada.", "Quita la llave antes de encender."] },
      { titulo: "Si la broca está atascada en la pared", parrafos: ["Pon el giro al revés y sácala poco a poco, con el taladro bien agarrado porque puede dar un tirón."] },
    ],
    aviso: "La broca sale muy caliente después de taladrar. Espera o usa guantes, y pon los dedos siempre con el taladro parado.",
    preguntas: [
      { pregunta: "¿Se pueden usar brocas SDS en un taladro normal?", respuesta: "No. Las SDS llevan ranuras y encajan solo en martillos con ese sistema." },
      { pregunta: "¿Por qué se me cae la broca?", respuesta: "Suele estar mal apretada o metida solo entre dos mordazas. Si es muy fina, comprueba el mínimo que admite tu portabrocas." },
      { pregunta: "¿Qué broca pongo?", respuesta: "Depende de la pared y del taco. Dinos cuáles son en «¿Qué broca necesito?» y te damos la medida." },
    ],
    fuentes: [{ texto: "Makita, manual del HP1640 y HP1641 (PDF, en español desde la página 19)", url: "https://shop.torvigo.es/area_descargas/ManualesMakita/HP1641.pdf" }],
    productos: { titulo: "Juegos de brocas", buscar: /(juego|set|estuche).{0,25}brocas/i },
    enlaces: [{ ruta: "/que-broca-necesito", texto: "¿Qué broca necesito?" }, { ruta: "/guias/mejor-juego-de-brocas", texto: "Qué juego de brocas comprar" }],
  },
  {
    descripcion: "LED rojo fijo o parpadeando en un cargador Festool SCA 8: temperatura fuera de límite o error general, qué probar y garantía de batería de 36 meses.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual Festool SCA 8, indicador de estado de carga",
        url: "https://www.libble.eu/festool-sca-8/online-manual-996798/?page=0016"
      },
      {
        texto: "Festool España, condiciones garantía all-inclusive 2026",
        url: "https://www.festool.es/-/media/tts/fcp/festool/legal/wai/2026/festool_wai_es-es_20260101.pdf"
      }
    ],
    grupo: "baterias",
    h1: "Batería Festool no carga: qué dice el LED del SCA 8",
    icono: "🔋",
    nombre: "Batería Festool no carga",
    preguntas: [
      {
        pregunta: "¿Qué significa el LED rojo fijo en el SCA 8?",
        respuesta: "Temperatura de la batería fuera del valor límite permitido. Al alcanzar la temperatura permitida, el cargador conmuta automáticamente al modo de carga."
      },
      {
        pregunta: "¿Y el LED rojo parpadeando?",
        respuesta: "Error general, por ejemplo sin contacto, cortocircuito o batería defectuosa. Revisa contacto y conexiones limpias y, si persiste, pide servicio."
      },
      {
        pregunta: "¿Verde fijo significa carga completa en el SCA 8?",
        respuesta: "Significa READY, carga mayor del 80 % y lista para usar, pero la batería sigue cargándose hasta el 100 %."
      },
      {
        pregunta: "¿La batería Festool tiene 36 meses de garantía?",
        respuesta: "Las condiciones all-inclusive de Festool España incluyen baterías de iones de litio y cargadores, con 36 meses desde el tique original y sin registro por separado, adjuntando prueba de compra."
      }
    ],
    productos: {
      buscar: /festool bateria 18v/i,
      titulo: "Baterías Festool 18 V"
    },
    respuesta: [
      "Si tu batería Festool no carga en un SCA 8, mira el LED: rojo fijo es temperatura fuera del valor límite permitido y, al alcanzar la temperatura permitida, el cargador conmuta automáticamente al modo de carga. Rojo parpadeando es error general, por ejemplo sin contacto, cortocircuito o batería defectuosa.",
      "Esta tabla es solo del SCA 8. No la mezcles con otros cargadores Festool, porque los umbrales y luces pueden variar por modelo."
    ],
    secciones: [
      {
        parrafos: [
          "Con rojo fijo no hay que forzar nada: la temperatura de la batería está fuera del valor límite permitido. Déjala en un sitio templado y, en cuanto alcance la temperatura permitida, el SCA 8 conmuta automáticamente al modo de carga.",
          "El SCA 8 tiene ventilador para refrigerar la batería BP 18 Li-AS. Mantén descubiertas sus ranuras de ventilación y limpios los puntos de conexión del cargador, como pide su manual.",
          "Que el cargador se caliente en ciclos de carga continuos o consecutivos no indica por sí solo un fallo técnico, según ese manual."
        ],
        titulo: "Rojo fijo: espera a que temple"
      },
      {
        parrafos: [
          "El parpadeo rojo es indicador de error general: el manual pone como ejemplos que no exista contacto, cortocircuito o batería defectuosa. Saca la batería, revisa que entra bien y que los puntos de conexión están limpios, y vuelve a introducirla.",
          "Si otra batería compatible carga bien en el mismo SCA 8, la sospechosa es la primera. Si ninguna carga y el rojo parpadea, lleva cargador y batería a servicio. No uses baterías no originales ni cargadores de otros fabricantes para salir del paso."
        ],
        titulo: "Rojo parpadeando: contacto o batería"
      },
      {
        parrafos: [
          "Las condiciones all-inclusive de Festool España se aplican también a paquetes de baterías de iones de litio y cargadores. El periodo de garantía es de 36 meses desde la fecha del tique de compra original.",
          "Baterías y cargadores no requieren registro por separado: hay que adjuntar la prueba de compra original para hacer valer las condiciones. Guarda la factura."
        ],
        titulo: "Garantía de la batería en España"
      }
    ],
    slug: "bateria-festool-no-carga",
    tablas: [
      {
        cabeceras: [
          "LED",
          "Significado en el SCA 8",
          "Qué hacer"
        ],
        filas: [
          [
            "Amarillo fijo",
            "Cargador listo para su uso",
            "Introduce la batería"
          ],
          [
            "Verde parpadeando",
            "La batería se está cargando",
            "Espera"
          ],
          [
            "Verde fijo READY",
            "Carga mayor del 80 % y sigue hasta el 100 %",
            "Puedes usarla o esperar al completo"
          ],
          [
            "Rojo parpadeando",
            "Error general: sin contacto, cortocircuito, batería defectuosa, etc.",
            "Revisa contacto y conexiones; si persiste, servicio"
          ],
          [
            "Rojo fijo",
            "Temperatura fuera del valor límite permitido",
            "Templa la batería; conmuta solo a carga"
          ]
        ],
        titulo: "LED del cargador Festool SCA 8"
      }
    ],
    titulo: "Batería Festool no carga: LED del SCA 8"
  },
  {
    descripcion: "Pantalla apagada, símbolo de temperatura o piloto apagado en una Kärcher Battery Power 18 V: qué esperar, qué templar y cuándo dejar de usarla.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual oficial Kärcher BC DUAL 18 V 2,5 A",
        url: "https://s1.kaercher-media.com/documents/manuals/html/BTA-5896010-000-01/ES.html"
      },
      {
        texto: "Kärcher España, plataforma Battery Power",
        url: "https://www.kaercher.com/es/plataforma-baterias-home-garden.html"
      },
      {
        texto: "Kärcher, modo de almacenamiento Battery Power",
        url: "https://www.kaercher.com/co/inside-kaercher/sustainability/que-hace-que-nuestros-productos-sean-sostenibles.html"
      },
      {
        texto: "Kärcher España, preguntas frecuentes y garantía",
        url: "https://www.kaercher.com/es/servicios/faqs.html"
      }
    ],
    grupo: "baterias",
    h1: "Batería Kärcher no carga: qué dicen la pantalla y el piloto",
    icono: "🔋",
    nombre: "Batería Kärcher no carga",
    preguntas: [
      {
        pregunta: "¿Cuánto espero si la pantalla está apagada?",
        respuesta: "2 minutos desde que empieza la carga. Si entonces muestra el tiempo restante, puede usarse con normalidad; si sigue apagada, el manual la da por defectuosa."
      },
      {
        pregunta: "¿Qué significa el símbolo de temperatura?",
        respuesta: "Que la temperatura de la batería es demasiado baja o elevada. Llévala a un sitio templado y espera: la carga comienza automáticamente al volver al rango normal."
      },
      {
        pregunta: "¿Y si el piloto del cargador está apagado?",
        respuesta: "En el manual BC DUAL 18 V, no cargar con el indicador apagado señala el cargador como defectuoso. Si los pilotos se apagan durante la carga, puede ser sobrecalentamiento con fallo del ventilador interno: déjalo enfriar y, si persiste, sustitúyelo."
      },
      {
        pregunta: "¿Por qué se queda en el 70 % guardada?",
        respuesta: "Por el modo de almacenamiento automático: por encima del 70 % y más de 21 días sin uso, baja parcialmente al 70 %. Al cargarla debería volver a subir."
      }
    ],
    productos: {
      buscar: /karcher bateria/i,
      titulo: "Baterías Kärcher Battery Power"
    },
    respuesta: [
      "Si tu batería Kärcher Battery Power no carga, mira la pantalla de la batería y el piloto del cargador. Con símbolo de temperatura, llévala a un sitio templado y espera: la carga arranca sola al volver a su rango normal.",
      "Si la pantalla sigue apagada tras 2 minutos en el cargador, el manual del cargador BC DUAL 18 V dice que la batería está defectuosa: desconéctala, no la uses más y deséchala según la normativa. Si el piloto del cargador está apagado y no carga, ese manual señala el cargador como defectuoso."
    ],
    secciones: [
      {
        parrafos: [
          "Comprueba que batería y cargador son del mismo voltaje: el manual advierte de cargar solo baterías del sistema Battery Power o Battery Power+ y con el mismo tipo de voltaje, 18 V o 36 V. La información de voltaje está en el equipo, en la batería y en la placa de características.",
          "Revisa contactos de carga: el manual pide comprobar su suciedad en intervalos regulares y limpiarlos si están sucios, además de limpiar la rejilla de ventilación si hace falta. No metas en el cargador una batería mojada o sucia, ni uses un cargador mojado o sucio.",
          "Una batería muy descargada puede tardar en mostrar algo: la pantalla enseña el tiempo restante en cuanto se ha cargado lo suficiente. Por eso la espera de 2 minutos importa antes de decidir."
        ],
        titulo: "Antes de darla por muerta"
      },
      {
        parrafos: [
          "Con el símbolo de temperatura no fuerces nada: lleva la batería a un entorno con temperaturas moderadas y espera a que vuelva al rango normal; el proceso de carga comienza automáticamente.",
          "Si marca alrededor del 70 % tras semanas guardada, puede ser el modo de almacenamiento automático de las Battery Power: Kärcher explica que si se guarda por encima del 70 % y no se usa durante más de 21 días, se descarga parcialmente hasta el 70 % para cuidar las celdas. Eso no es que no cargue: al ponerla a cargar debería subir.",
          "La pantalla LCD muestra en el cargador cuánto tiempo queda para cargarse, hasta el minuto exacto, según Kärcher. Si ese tiempo no aparece tras la espera, vuelve a la tabla."
        ],
        titulo: "Temperatura y almacenamiento"
      },
      {
        parrafos: [
          "El manual del cargador dice que en cada país se aplican las condiciones de garantía de la compañía distribuidora autorizada, que los fallos de fabricación o material se subsanan gratis dentro del plazo de garantía y que hay que contactar con el distribuidor o el servicio posventa autorizado presentando la factura de compra.",
          "Kärcher España indica en sus preguntas frecuentes una garantía de dos años contra fallos de fabricación o del material para sus equipos, con contacto con un servicio técnico oficial y justificante de compra. No lo tomes como un plazo específico distinto para la batería sola: confirma tu caso con el servicio oficial y tu factura."
        ],
        titulo: "Garantía: qué se puede afirmar"
      }
    ],
    slug: "bateria-karcher-no-carga",
    tablas: [
      {
        cabeceras: [
          "Lo que ves",
          "Qué pasa",
          "Qué hacer"
        ],
        filas: [
          [
            "Piloto verde parpadeando",
            "Está cargando; la pantalla indica el tiempo restante",
            "Espera"
          ],
          [
            "Pantalla al 100 % y piloto verde fijo",
            "Carga completa",
            "Retírala; desenchufa el cargador"
          ],
          [
            "Pantalla sin nada al empezar",
            "Capacidad agotada o muy baja",
            "Espera 2 minutos a que muestre el tiempo restante"
          ],
          [
            "Pantalla apagada tras 2 minutos",
            "Batería defectuosa según el manual",
            "Desconéctala, no la uses y deséchala según la normativa"
          ],
          [
            "Símbolo de temperatura",
            "Temperatura demasiado baja o elevada",
            "Sitio templado; la carga comienza automáticamente"
          ],
          [
            "Piloto del cargador apagado y no carga",
            "Cargador defectuoso según el manual",
            "Sustituye el cargador o pide servicio"
          ],
          [
            "Pilotos se apagan durante la carga",
            "Cargador sobrecalentado y ventilador interno fallado",
            "Déjalo enfriar; si persiste, sustitúyelo"
          ]
        ],
        titulo: "Pantalla y piloto según el manual oficial BC DUAL 18 V"
      }
    ],
    titulo: "Batería Kärcher no carga: pantalla y piloto"
  },
  {
    descripcion: "Batería Skil PWRCORE 20 europea que no carga: cargador y batería correctos, temperatura de carga de 4 a 40 °C y garantía fuera de EE. UU. y Canadá.",
    fecha: [
      "26/12/2026",
      "2026-12-26"
    ],
    fuentes: [
      {
        texto: "Manual Skil 3281 PWRCORE 20 europeo, accesorios y temperaturas",
        url: "https://www.manualslib.mx/manual/847525/Skil-3281.html?page=37"
      },
      {
        texto: "Skil, garantía limitada EE. UU. y Canadá y otros países",
        url: "https://www.skil.com/es/pages/garantia"
      }
    ],
    grupo: "baterias",
    h1: "Batería Skil no carga: comprobaciones PWRCORE 20",
    icono: "🔋",
    nombre: "Batería Skil no carga",
    preguntas: [
      {
        pregunta: "¿A qué temperatura puede cargar una Skil PWRCORE 20 europea?",
        respuesta: "En el manual europeo de la 3281, la temperatura ambiente permitida durante la carga es de 4 a 40 °C. Mira tu manual concreto si tu modelo es otro."
      },
      {
        pregunta: "¿Sirven las luces de un manual Skil antiguo?",
        respuesta: "No para diagnosticar una PWRCORE 20 europea si el manual es de otro modelo. Usa el manual de tu cargador y tu herramienta."
      },
      {
        pregunta: "¿La garantía de batería es de 2 años en España?",
        respuesta: "Los 2 años de baterías y cargadores de la página de Skil son para Estados Unidos y Canadá. Para otros países, Skil remite al distribuidor local o importador."
      },
      {
        pregunta: "¿Cómo sé si falla la batería o el cargador?",
        respuesta: "Prueba otra batería compatible en el mismo cargador, o tu batería en otro cargador compatible especificado. Lo que falle en ambas pruebas es lo que hay que llevar a servicio."
      }
    ],
    productos: {
      buscar: /skil pwrcore 20 bateria/i,
      titulo: "Baterías Skil PWRCORE 20"
    },
    respuesta: [
      "Si tu batería Skil PWRCORE 20 europea no carga, comprueba primero que batería y cargador son los de esa herramienta y que estás cargando entre 4 y 40 °C. El manual europeo de una herramienta PWRCORE 20, la 3281, indica batería SKIL BR1*31 y cargador SKIL CR1*31, y temperatura ambiente permitida durante la carga de 4 a 40 °C.",
      "No te guíes por las luces de manuales antiguos de otros modelos: pueden no corresponder a tu cargador. Si con el cargador correcto y a temperatura templada sigue sin cargar, separa batería y cargador probando con otro conjunto compatible si lo tienes, y si no, pide servicio con el justificante de compra."
    ],
    secciones: [
      {
        parrafos: [
          "Recarga solo con el cargador especificado por el fabricante: un cargador adecuado para un tipo de batería puede crear riesgo de incendio con otro. Esa advertencia aparece en los manuales PWRCORE 20 y es la primera criba cuando una batería no acepta carga.",
          "Mira los códigos de tu batería y tu cargador y compáralos con el manual de tu herramienta concreta, no con el de un modelo antiguo. En la 3281 europea son BR1*31 y CR1*31; en otra herramienta PWRCORE 20 pueden variar, así que manda tu manual.",
          "Si tienes otra batería compatible que sí carga en ese cargador, el problema está en la primera batería. Si ninguna carga, sospecha del cargador o de la toma. Esa separación evita cambiar la pieza equivocada."
        ],
        titulo: "Cargador y batería correctos"
      },
      {
        parrafos: [
          "El rango de carga del manual europeo citado es de 4 a 40 °C. No lo confundas con rangos de manuales antiguos ni con el rango de uso o almacenamiento, que en ese manual es de -20 a +50 °C.",
          "Si la batería viene de un garaje frío o de trabajar al sol, déjala templarse en interior y vuelve a intentarlo dentro del rango de carga. Sigue las instrucciones de carga y no cargues fuera del rango especificado en tu manual.",
          "Guarda herramienta, cargador y batería donde no se superen los 50 °C, como indica ese manual."
        ],
        titulo: "Temperatura: el rango correcto"
      },
      {
        parrafos: [
          "La página de garantía de Skil que da 2 años para baterías y cargadores es la garantía limitada para Estados Unidos y Canadá, para el comprador original allí. Ese plazo no vale para España.",
          "Esa misma página dice que para cobertura en otros países hay que contactar al distribuidor local o importador de Skil. En España, pregunta a tu distribuidor o importador con el justificante de compra y los códigos de batería y cargador."
        ],
        titulo: "Garantía en España"
      }
    ],
    slug: "bateria-skil-no-carga",
    tablas: [
      {
        cabeceras: [
          "Comprobación",
          "Qué debe cumplirse",
          "Si no se cumple"
        ],
        filas: [
          [
            "Batería",
            "SKIL BR1*31 para la herramienta 3281",
            "No la fuerces en otro cargador"
          ],
          [
            "Cargador",
            "SKIL CR1*31 para la herramienta 3281",
            "Usa el cargador especificado"
          ],
          [
            "Temperatura al cargar",
            "4 a 40 °C",
            "Templa batería y cargador y reintenta"
          ],
          [
            "Temperatura de uso",
            "-20 a +50 °C según ese manual",
            "Deja de usarla fuera de rango"
          ],
          [
            "Almacenamiento",
            "-20 a +50 °C según ese manual",
            "Guárdala en sitio templado y seco"
          ]
        ],
        titulo: "Comprobaciones según el manual europeo PWRCORE 20"
      }
    ],
    titulo: "Batería Skil no carga: PWRCORE 20 europeo"
  },
  ...AVERIAS_NUEVAS,
];

export const AVERIA_POR_SLUG = new Map(AVERIAS.map((a) => [a.slug, a]));
export const rutaAveria = (slug: string) => `/averias/${slug}`;

export const GRUPOS_AVERIA: { id: GrupoAveria; icono: string; titulo: string; color: string }[] = [
  { id: "baterias", icono: "🔋", titulo: "Baterías y cargadores", color: "#1f4e79" },
  { id: "agua", icono: "💦", titulo: "La hidrolimpiadora falla", color: "#0f6b63" },
  { id: "taladros", icono: "🔨", titulo: "El taladro y sus brocas", color: "#8a4b08" },
  { id: "maquinas", icono: "🛠️", titulo: "Otras máquinas que fallan", color: "#7a2e2e" },
  { id: "como", icono: "📐", titulo: "Cómo se hace", color: "#4a3f7a" },
];

export function productosDe(a: Averia, cuantos = 6): CholloOficial[] {
  const { plataforma, buscar } = a.productos;
  const lista = plataforma ? (COMPATIBLE_POR_ID.get(plataforma)?.energia ?? []) : CHOLLOS.filter((c) => buscar!.test(c.titulo));
  return primeros(lista, cuantos);
}
