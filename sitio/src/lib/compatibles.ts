import { CATEGORIAS, MODELOS_WEB } from "@/core";
import { PLATAFORMAS, traeBateria, valeParaPlataforma } from "@/core/plataformas.mjs";
import { CHOLLOS, finalDe, type CholloOficial } from "@/datos/chollos";

/**
 * «¿Me vale mi batería?» (23/12/2026). Lo que se afirma sale de la fuente enlazada o de la ficha del fabricante; lo que no
 * se ha podido confirmar va en `duda` y se dice así. Los productos se eligen con las reglas estrictas de
 * core/plataformas.mjs: ante la duda, no salen.
 */
interface Datos {
  si: string[];
  no: string[];
  duda?: string;
  fuente: { texto: string; url: string };
}

const DATOS: Record<string, Datos> = {
  "makita-18v-lxt": {
    si: ["Herramientas Makita LXT de 18 V.", "Máquinas LXT de 36 V que llevan dos baterías de 18 V a la vez."],
    no: ["Makita XGT de 40 V: es otro sistema, con otro conector.", "Makita de la serie G: también son de 18 V, pero la ficha avisa de que no admiten baterías LXT.", "Makita CXT de 12 V."],
    duda: "Existe un adaptador de Makita (ADP10) para cargar baterías LXT en el cargador XGT. Solo sirve para cargar.",
    fuente: { texto: "ToolGuyd, sobre la incompatibilidad entre LXT y XGT (en inglés)", url: "https://toolguyd.com/makita-18v-40v-xgt-cordless-tool-incompatibility/" },
  },
  "bosch-professional-18v": {
    si: ["Herramientas azules Bosch Professional de 18 V.", "Máquinas de otras marcas con el logotipo AMPShare, la alianza que comparte esta batería."],
    no: ["Bosch Professional de 12 V."],
    duda: "Bosch verde, la de hogar y jardín, tiene su propio sistema (Power for All). No des por hecho que se puedan mezclar: compruébalo en la ficha.",
    fuente: { texto: "AMPShare, web oficial de la alianza", url: "https://www.ampshare.com/es/es/" },
  },
  "dewalt-18v-xr": {
    si: ["Herramientas DeWalt XR de 18 V.", "Las baterías FLEXVOLT de 54 V también funcionan en herramientas XR de 18 V: cambian solas de voltaje."],
    no: ["DeWalt de 12 V."],
    duda: "Al revés es distinto: para una máquina FLEXVOLT de 54 V busca una batería FLEXVOLT, no una XR normal.",
    fuente: { texto: "DeWalt, ficha de la batería FLEXVOLT (en inglés)", url: "https://www.dewalt.com.au/product/dcb546-xe/dewalt-xr-flexvolt-battery-pack-60-amp-hour-fuel-guage" },
  },
  "einhell-power-x-change": {
    si: ["Herramientas Einhell con el logotipo Power X-Change (PXC) de 18 V, de taller y de jardín.", "Máquinas PXC de 36 V que usan dos baterías de 18 V a la vez."],
    no: ["Herramientas Einhell que no lleven el logotipo Power X-Change."],
    fuente: { texto: "Einhell, sistema Power X-Change", url: "https://www.einhell.es/power-x-change/" },
  },
  "ryobi-one": {
    si: ["Todas las herramientas Ryobi ONE+ de 18 V, según la marca."],
    no: ["Ryobi MAX POWER de 36 V: la batería y el conector son otros.", "Herramientas pequeñas de la gama USB Lithium."],
    fuente: { texto: "Ryobi, ficha de una máquina ONE+", url: "https://www.ryobitools.com/es-us/products/33287206063" },
  },
  "parkside-x20v": {
    si: ["Todos los aparatos Parkside de la familia X 20 V Team, según Lidl."],
    no: ["Parkside X 12 V Team: es otra familia, con sus propias baterías."],
    duda: "Muchas Parkside antiguas o sencillas llevan la batería fija. Busca el logotipo X 20 V Team en la máquina.",
    fuente: { texto: "Lidl, compatibilidad de baterías Parkside (en alemán)", url: "https://www.lidl.de/c/akku-kompatibilitaet/s10005551" },
  },
  "milwaukee-m18": {
    si: ["Todas las herramientas Milwaukee M18, también las M18 FUEL."],
    no: ["Milwaukee M12: cada sistema usa su batería."],
    fuente: { texto: "Acme Tools, guía de baterías M12 y M18 (en inglés)", url: "https://www.acmetools.com/tool-crib/ac606311/milwaukee-m12-and-m18-batteries/" },
  },
  "metabo-18v": {
    si: ["Herramientas Metabo de 18 V.", "Máquinas de 18 V de otras marcas con el logotipo CAS (Cordless Alliance System)."],
    no: ["Metabo HPT: a pesar del nombre, es la marca con la que HiKOKI vende en Estados Unidos.", "Metabo de 12 V."],
    fuente: { texto: "Rothenberger, socio del sistema CAS (en inglés)", url: "https://rothenberger.com/ae-en/service/cas-battery-platform" },
  },
  "black-decker-18v": {
    si: ["Herramientas Black+Decker de 18 V del sistema POWERCONNECT, también aspiradores y jardín."],
    no: ["Black+Decker de 12 V y de 36 V."],
    duda: "Si tu herramienta es de las antiguas, con batería de níquel, no hemos encontrado confirmación de que valga la de litio actual. Mira la referencia de tu batería.",
    fuente: { texto: "Black+Decker, sistema de 18 V (en inglés)", url: "https://blackanddecker.co.uk/products/product-stories/18v" },
  },
  "hikoki-18v": {
    si: ["Herramientas HiKOKI de 18 V con batería de carril.", "Las baterías Multi Volt (BSL36…) funcionan en máquinas de 18 V y en las Multi Volt de 36 V."],
    no: ["Una batería normal de 18 V no sirve para una máquina Multi Volt de 36 V.", "Las máquinas HiKOKI de 36 V anteriores a Multi Volt."],
    fuente: { texto: "HiKOKI, sistema Multi Volt", url: "https://www.hikoki-powertools.es/es/multi-volt" },
  },
  "worx-20v": {
    si: ["Herramientas Worx PowerShare de 20 V.", "Máquinas Worx de 40 V que usan dos baterías de 20 V a la vez."],
    no: ["Aparatos Worx con cable o con batería fija."],
    fuente: { texto: "Worx, batería PowerShare (en inglés)", url: "https://www.worx.com/en-us/20v-powershare-pro-4ah-battery-kit" },
  },
  "stanley-fatmax-v20": {
    si: ["Herramientas Stanley FatMax marcadas V20."],
    no: ["Herramientas Stanley FatMax de 18 V anteriores a V20, salvo con el adaptador de la marca."],
    duda: "Stanley, DeWalt y Black+Decker son del mismo grupo, pero no hemos encontrado ninguna fuente que diga que sus baterías se puedan intercambiar.",
    fuente: { texto: "Bricomarché, ficha del adaptador V20 (en francés)", url: "https://www.bricomarche.com/p/v20-adaptateur-de-batterie-v20-sur-outils-18v-gamme-2019-stanleyr/5035048729045" },
  },
};

export interface Compatible extends Datos {
  id: string;
  nombre: string;
  /** Herramientas que se venden sin batería, por tipo; son las que interesan a quien ya tiene la suya. */
  grupos: { id: string; nombre: string; lista: CholloOficial[] }[];
  energia: CholloOficial[];
  total: number;
}

const ENERGIA = new Set(["baterias", "cargadores"]);
const porPrecio = (a: CholloOficial, b: CholloOficial) => finalDe(a) - finalDe(b);

export const COMPATIBLES: Compatible[] = PLATAFORMAS.filter((p) => DATOS[p.id] && MODELOS_WEB.some((m) => m.id === p.id)).map((p) => {
  const suyos = CHOLLOS.filter((c) => valeParaPlataforma(c.tituloCompleto ?? c.titulo, p.id, c.puntos)).sort(porPrecio);
  const cuerpos = suyos.filter((c) => !ENERGIA.has(c.categoria) && traeBateria(c.tituloCompleto ?? c.titulo) === "solo");
  const grupos = CATEGORIAS.map((c) => ({ id: c.id, nombre: c.id === "otros" ? "Otras herramientas" : c.nombre, lista: cuerpos.filter((x) => x.categoria === c.id) })).filter((g) => g.lista.length > 0);
  return { ...DATOS[p.id], id: p.id, nombre: p.nombre, grupos, energia: suyos.filter((c) => ENERGIA.has(c.categoria)), total: cuerpos.length };
});

export const COMPATIBLE_POR_ID = new Map(COMPATIBLES.map((c) => [c.id, c]));
