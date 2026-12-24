import type { PreguntaFrecuente } from "@/core";
import { CHOLLOS, primeros, type CholloOficial } from "@/datos/chollos";
import { COMPATIBLE_POR_ID } from "@/lib/compatibles";

/**
 * /averias (24/12/2026): lo que la gente busca en Google cuando una herramienta falla. Cada significado sale del manual
 * enlazado en `fuentes`, del modelo que se dice en la página: otro cargador de la misma marca puede usar otras luces.
 * Lo que no está en un manual no se afirma. No se explica cómo abrir una batería ni un cargador: es peligroso.
 */
export type GrupoAveria = "baterias" | "agua" | "taladros";

export interface TablaAveria {
  titulo: string;
  nota?: string;
  cabeceras: string[];
  filas: string[][];
}

export interface Averia {
  slug: string;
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
];

export const AVERIA_POR_SLUG = new Map(AVERIAS.map((a) => [a.slug, a]));
export const rutaAveria = (slug: string) => `/averias/${slug}`;

export const GRUPOS_AVERIA: { id: GrupoAveria; icono: string; titulo: string; color: string }[] = [
  { id: "baterias", icono: "🔋", titulo: "La batería no carga", color: "#1f4e79" },
  { id: "agua", icono: "💦", titulo: "La hidrolimpiadora falla", color: "#0f6b63" },
  { id: "taladros", icono: "🔨", titulo: "Dudas del taladro", color: "#8a4b08" },
];

export function productosDe(a: Averia, cuantos = 6): CholloOficial[] {
  const { plataforma, buscar } = a.productos;
  const lista = plataforma ? (COMPATIBLE_POR_ID.get(plataforma)?.energia ?? []) : CHOLLOS.filter((c) => buscar!.test(c.titulo));
  return primeros(lista, cuantos);
}
