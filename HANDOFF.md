# Chollobrico (chollobrico.es): chollos de herramientas y bricolaje

Copia del ecosistema Chollo Voltio / Chollesla hecha el 20/12/2026 (decisión de vic: nicho herramientas y bricolaje, comisión Amazon 5 %).

- Catálogo: `buscar.py` (Creators API de Amazon) → `catalogo.json`. Grupos = plataformas de batería (Makita 18V LXT, Bosch Professional 18V, DeWalt 18V XR, Einhell Power X-Change, Ryobi ONE+, Parkside X20V, Milwaukee M18, Metabo, Black+Decker, Hikoki, Worx, Stanley) y temas generales (taladros, amoladoras, kits…).
- Web: `sitio/` (Next.js + OpenNext en Cloudflare Workers, Worker `chollobrico-web`, D1 `chollobrico-estadisticas`). Categorías en `sitio/src/core/categorias.ts` y `sitio/scripts/importar.mjs` (mantener iguales).
- Idea diferencial: ofertas por plataforma de batería, versión «solo cuerpo».
- Etiquetas de Amazon (hay que crearlas en Amazon Afiliados): `chollobrico-21` (búsqueda), `chollobricoweb-21` (web), `chollobricotg-21` (Telegram).
- Telegram: @chollobrico_es (por crear). Redes: Facebook, Instagram, TikTok; la clave interna de marca en los vídeos es `brico`.
- Hasta el lanzamiento la web NO se indexa (`NEXT_PUBLIC_INDEXAR=si` en Cloudflare para activarlo).
- Pendiente: textos de guías y comparativas propios (ahora solo hay rankings generados y los artículos automáticos de Gemini), fotos de plataformas, hubs escritos a mano.

## 30/12/2026 - Pinterest (pedido de Vic)

- `pines.py` + workflow «Pins de Pinterest» (3 al día): láminas de solo texto con los consejos de averías, baterías, brocas, lijas y guías. Sin fotos de Amazon ni precios.
- Textos: `sitio/src/lib/pines.ts` → `/pines.json`. Canales: `/pinterest/{averias,baterias,taller,guias}.xml` (`sitio/pinterest.mjs`, lee la rama `pines`).
- Vic reclama la web en Pinterest y conecta cada canal a su tablero. Deshacer: apagar el workflow y quitar los canales en Pinterest.

## 29/12/2026 - Títulos y descripciones para Google (pedido de Vic)

- Fichas: el título es el nombre del producto entero, sin precio (`lib/titulo-ficha.ts`). El precio sigue en la descripción.
- `metaPagina` ya no deja títulos de más de 60 caracteres ni descripciones cortadas con «…». Títulos cortos a mano: `lib/titulos-seo.ts` (el H1 no cambia).
- `datos/rutas-con-datos.json`: páginas que Google ya enseñaba el 29/12. Conservan su título de antes.
- Cada ficha enlaza la página de su accesorio y modelo (`/modelo/<modelo>/<categoría>`).
- «Las mejores amoladoras», no «Los mejores» (`FEMENINOS` en `lib/rankings.ts`). Las categorías enlazan sus averías y dudas.
- Medir hacia el 26/1/2027 en Search Console. Deshacer: revertir el PR.

## 23/12/2026 - Recuadro de Amazon Business (pedido de Vic)

- `AvisoEmpresa.tsx`, en los kits y las calculadoras de obra: enlace `amazon.es/descubreab` con nuestra etiqueta, rótulo «Publicidad» y aviso de afiliado. No poner el importe del bonus ni ofrecer nada a cambio de registrarse. Los clics se guardan como `amazon-business`.
- Deshacer: revertir el PR.

## 23/12/2026 - Kits en un clic, «Mi taller» y calculadoras de obra (pedido de Vic)

- `/kits` y `/kits/<slug>`: todo lo necesario para un caso, marcado, y un botón que lo mete junto en la cesta de Amazon con nuestra etiqueta (`CestaKit.tsx`, formulario «Add to Cart» con `ASIN.1`, `ASIN.2`…). Salen en portada, menú, sitemap y llms.txt.
- Kit nuevo o cambio de piezas: `lib/kits-datos.ts` (ASIN elegido a mano y, si falta en el catálogo, búsqueda por título). La lógica, `lib/kits.ts`, es igual en Chollesla, Voltio y Chollobrico: un cambio va en las tres.
- Los clics se guardan como `kit-<slug>`.
- `/mi-taller` (`lib/taller.ts`): marcas tus baterías y salen las herramientas sin batería que valen, y lo que cuesta un juego de batería y cargador.
- `/calculadora-pintura`, `/calculadora-tarima` y `/calculadora-tacos`: cuentas en `lib/obra.mjs` (con prueba) y lista de la compra.
- Deshacer: revertir el PR.

## 23/12/2026 - Canal de Telegram más visible (pedido de Vic, las 4 webs)

- `lib/telegram.ts`: frase y regalo del canal (un PDF en el mensaje fijado). `AvisoTelegram` y `BotonTelegram` salen en fichas, guías, categorías y portada; `pos` dice desde dónde se pulsa.
- `AvisoSalida.tsx` (igual en Chollesla, Voltio y Chollobrico): tarjeta pequeña al irse, una vez por visita. En ordenador, cuando el ratón sale por arriba; en móvil, al volver hacia arriba tras 25 s de lectura. No sale con el aviso de cookies abierto, viniendo de Telegram ni a quien ya entró.
- Los clics al canal se guardan como `/telegram/<sitio>` y salen en Tráfico, en campañas, como «Clics hacia Telegram». No cuentan como páginas vistas.
- Fuera los textos que prometían avisar de bajadas de un producto (Amazon Afiliados no permite alertas de precio).
- Deshacer: revertir el PR. Solo la tarjeta de salida: quitar `<AvisoSalida />` de `app/layout.tsx`.

## 20/12/2026 puesta en marcha
- Dominio chollobrico.es activo en el Worker chollobrico-web (raiz y www). Indexacion activada (NEXT_PUBLIC_INDEXAR=si, variable de build en Cloudflare). Catalogo inicial 687 productos. ADMIN_CLAVE en variables del Worker; BRICO_ADMIN_CLAVE en el Worker chollesla.
- Pendiente: disparo externo cada 30 min (cron-job.org) para publicar.yml/actualizar.yml, secretos FB_PAGE_TOKEN y BUFFER_API_KEY, cuentas de redes.

## 22/12/2026 posicionamiento (pedido de vic, «hazlo todo»)
- Clasificación nueva por el primer producto del título (`sitio/src/core/clasificar.mjs`, con pruebas) y dos categorías: Jardín y limpieza y Herramienta manual.
- Guía propia en las 17 comparativas, texto por marca, 17 guías escritas a mano (`lib/guias-elegir.ts`, 22/12 a 5/1). Las guías generadas por plantilla bajan de 60 a 10 (1 al día) para no publicar páginas casi iguales.
- Fichas con título único, marca e imágenes en los datos estructurados; enlaces entre categoría, comparativa y guía (`lib/enlaces.ts`); sin enlaces rotos ni páginas huérfanas.
- `worker.mjs`: http y www redirigen (301) a https://chollobrico.es.
- 22/12/2026: `comprobar_tags.py --vivo` miraba un canal de Telegram ajeno con el mismo nombre (`Chollobrico`); ahora revisa el nuestro, `chollobrico_es` (20 enlaces, 0 con problema).

## 22/12/2026 - Animaciones y dinamismo (pedido de Vic, las 4 webs)

- `app/movimiento.css` + `components/Escaparate.tsx` (iguales en Chollesla, Chollo Voltio y Chollobrico): cinta con los mayores descuentos de hoy en la portada (con botón de pausa; no sale con menos de 6 ofertas), tarjetas que entran con el scroll y se elevan al pasar el ratón, brillo en «Ver en Amazon» y carrito que salta.
- «Ahorras X €» en los chollos del día (antes − ahora, dato real).
- Solo transform/opacity y animaciones ligadas al scroll por CSS, sin JavaScript nuevo. Con «reducir movimiento» no se anima nada.
- El brillo de `.btn-reclamo` movía `left`; ahora usa transform.
- Clases: `tarjeta-viva` (tarjeta), `brillo` (botón), `brillo-fijo` (brillo cada 5 s).

## 22/12/2026 - Retirado «Avísame si baja» en las tres webs (decisión de Vic)

- Motivo: las políticas de Amazon Afiliados, apartado (y), no permiten seguimiento ni alertas de precio sin acuerdo con Amazon (https://afiliados.amazon.es/help/operating/policies). Vic eligió quitarlo sin pedir permiso. No volver a ponerlo.
- Los datos y el borrado siguen en teslachollos (ver su HANDOFF.md).

## 22/12/2026 - «Bajadas de precio» solo con datos de Amazon (decisión de Vic)

- Amazon Afiliados prohíbe el seguimiento de precios (requisitos de participación, 6 y). Aquí los datos ya eran de Amazon (`savingBasis`); se corrigen los textos y etiquetas, que hablaban de una revisión propia y de la fecha del cambio.

## 23/12/2026 - «¿Me vale mi batería?» y sección de jardín

- `/me-vale-mi-bateria` y una página por sistema (12). Qué vale y qué no, con fuente (`lib/compatibles.ts`), y las herramientas del catálogo que van sin batería. Reglas estrictas en `core/plataformas.mjs` (con pruebas): fuera otros voltajes, máquinas «compatibles con…» de otras marcas, con cable y la serie G de Makita. Ante la duda, un producto no sale.
- Lo que no se pudo confirmar se dice en la página (Bosch azul y verde, Stanley con DeWalt, Black+Decker de níquel). No cambiarlo sin fuente.
- `buscar.py`: grupos de cortacésped, desbrozadora, cortasetos, motosierra y soplador; soplador y cortasetos también por marca. Las motosierras pasan de «Sierras» a «Jardín y limpieza».
- Guías programadas: robot cortacésped (22/2), desbrozadora o cortabordes (1/3) y cortasetos (15/3).
- Arreglado: «← Volver atrás» salía con el texto blanco sobre blanco (globals.css miraba cualquier clase que contuviera `bg-verde-boton`, también la de `hover:`).

## 23/12/2026 (segunda tanda)
- Hora junto a los precios (la pide Amazon Afiliados, licencia 2.i): `buscar.py` guarda `h` en `catalogo.json`, `SelloPrecio.tsx` la pinta y la declaración completa está en el pie (`#aviso-precios`).
- `/que-broca-necesito`: datos con fuentes en `sitio/src/lib/brocas.ts`. Grupos nuevos en `buscar.py`: brocas por material y tacos.
- La banda de las fichas decía «varias veces al día» y el catálogo se consulta una vez: corregido.

## 23/12/2026 - Bot de Telegram «¿me vale?»
- `sitio/bot/`: responde de accesorios de freidora, baterías, carga de coche eléctrico y Tesla. Lo atiende `worker.mjs` antes que Next. Sin IA, sin guardar mensajes y solo con enlaces a nuestras webs (Amazon no permite enlaces con etiqueta en grupos ajenos).
- Bot propio, distinto del que publica en los canales. Secreto de Cloudflare `MEVALE_BOT_TOKEN` en el Worker chollobrico-web; sin él la ruta da 404. Después se abre una vez `https://chollobrico.es/api/mevale/activar`.
- Los textos de las baterías han pasado de `lib/compatibles.ts` a `core/sistemas.mjs` (los usan la página y el bot). `bot/coches.mjs` es copia de `lib/carga.ts` de chollovoltio: si cambia allí, cambiarlo aquí.
- Quitarlo: borrar el secreto o revertir el PR.

## 23/12/2026 - Aviso automático a Bing (IndexNow)
- `indexnow.py` (igual en Chollesla, Chollo Voltio y Chollobrico) y el flujo «Avisar a los buscadores»: una vez al día manda a IndexNow las páginas nuevas y retiradas del sitemap. La primera vez las manda todas. Google no usa IndexNow.
- La clave es pública: el archivo `.txt` con nombre de 32 letras y números en la carpeta `public`. No borrarlo.
- Deshacer: borrar el flujo.

## 24/12/2026 - Averías y «¿Qué lija necesito?»
- `/averias` y 17 páginas (`lib/averias.ts`): batería que no carga (Parkside, Makita, DeWalt, Bosch, Einhell; desde el 26/12, Milwaukee, Ryobi, Worx, Black+Decker, Metabo, HiKOKI, Stanley FatMax y Bosch verde), hidrolimpiadora sin presión (Kärcher, Parkside) y dudas del taladro. Cada luz sale del manual enlazado y vale para ese cargador: no añadir una marca sin su manual.
- `/que-lija-necesito` (`lib/lijas.ts`) y grupo «Lijas» en `buscar.py` (categoría accesorios).
- Bot «¿me vale?»: Volkswagen ID.4 Pure, 58 kWh útiles (ponía 52), igual que en chollovoltio.
- Deshacer: revertir el PR.

## 24/12/2026 - La web a todo el ancho en ordenador
- `app/ancho.css` (igual en Chollesla, Chollo Voltio y Chollobrico): desde 1500 px el contenido ocupa todo el ancho. `ancho-web` es el marco de cada página, `ancho-texto` los bloques de lectura (de dos en dos), `rejilla-ancha` las tarjetas. En el móvil no cambia nada; en portátil, comparativas y fichas llegan a 1250 px.
- Página nueva: usar `ancho-web` en el `main` en vez de `max-w-[1250px]`.
- Deshacer: revertir el PR.

## 24/12/2026 - Tope de 1900 px en monitores grandes (pedido de Vic)
- A todo el ancho se quedaba demasiado abierto en su pantalla de 2560 px. Desde 1950 px, menú y contenido se centran en 1900 px, los lados van en gris azulado y los párrafos no pasan de 56rem (`app/ancho.css`, igual en las tres webs). Por debajo de 1950 px no cambia nada.
- Deshacer: revertir el PR.

## 25/12/2026 - Marcas y garantías
- `/marcas` (tabla de garantía de 10 marcas) y `/marcas/<marca>` (`lib/marcas-herramientas.ts`): «¿X es buena marca?», quién la fabrica, plazo para registrarla y para quién es. Cada dato sale de la web de la marca o de su manual. Worx y Stanley FatMax no están porque no hemos encontrado su garantía oficial en España.
- Enlazadas desde la portada, el menú, el sitemap y llms.txt. Repasar las garantías cada pocos meses.
- `/mejores/mejores-brocas,` llevaba una coma en la dirección y daba 404; ahora es `/mejores/mejores-brocas`.
- Deshacer: revertir el PR.

## 27/12/2026 - Baterías Festool, Kärcher y Skil que no cargan

- Tres páginas nuevas en `/averias` (`sitio/src/lib/averias.ts`), preparadas por los agentes de Muse de Vic y revisadas aquí.
- Contrastado en su fuente: manual del cargador Kärcher BC DUAL 18 V, garantía de Festool España y temperaturas del manual Skil 3281. El manual del Festool SCA 8 no abre desde aquí: lo comprobaron los agentes.
- Deshacer: revertir el PR.

## 27/12/2026 - Copia de las páginas en Cloudflare para no agotar la CPU
- El plan gratis corta a los 10 ms de CPU y algunas visitas recibían el error 1102 (503), también en páginas fijas. `cache-paginas.mjs` guarda un día cada página ya generada en el centro de datos de Cloudflare, atada a la versión desplegada (`VERSION` en `wrangler.jsonc`): con cada despliegue se empieza de cero. No entran panel, api ni navegación interna. Una respuesta que sale de la copia lleva `x-copia: si`.
- Deshacer: revertir el PR.

## 27/12/2026 - Menos peticiones a Cloudflare
- Cada página vista hacía entre 50 y 75 peticiones: Next pedía por adelantado los datos de todos los enlaces visibles. Los enlaces usan ahora `components/Enlace.tsx`, que solo los pide al pulsar. No importar `next/link` directamente.
- El registro de Cloudflare guarda una de cada 20 visitas (`head_sampling_rate` en `wrangler.jsonc`): con todas se agotaba el cupo gratis del día. No afecta a las visitas ni a las estadísticas del panel.
- Deshacer: revertir el PR.

## 29/12/2026 - Todas las fichas abiertas a Google y /favicon.ico

- Decisión de vic: las fichas de producto dejan de llevar `noindex` y entran todas en el sitemap (`TODAS_ABIERTAS` en `datos/textos.ts`). La puerta de calidad de antes se llama ahora `fichaConTexto` y solo ordena las fotos de las guías.
- `/favicon.ico` daba 404: ahora está en `public/`.
- Medir hacia el 26/1: páginas indexadas y «Rastreada, actualmente sin indexar». Si bajan las guías, poner `TODAS_ABIERTAS` en `false`.

## 02/01/2027 - Páginas como archivos fijos: casi cero consumo en Cloudflare
- `paginas-fijas.mjs` (igual en Chollesla, Chollo Voltio y Chollobrico) se ejecuta al final de `cf:build` y copia cada página generada a los archivos fijos. Cloudflare los sirve gratis, sin límite y sin CPU. Solo pasan por el Worker `/api`, `/ir`, `/buscar`, `/pinterest`, las redirecciones y las páginas que no existen.
- `components/Enlace.tsx` es ahora un enlace normal. No importar `next/link`: pediría cada página dos veces.
- `/api/populares` y `/api/destacado` se copian una hora. Las direcciones típicas de robots (`.php`, `/wp-…`, `/.env`) se contestan con 404 sin gastar CPU.
- La redirección de www la hace ahora el Worker `chollos-www` (`scripts/www` del repo teslachollos).
- Se publica desde GitHub («Publicar las webs», repo teslachollos), cada hora si hay cambios o a mano.
- Deshacer: quitar `&& node paginas-fijas.mjs` de `cf:build` y lanzar «Publicar las webs».
- 02/01/2027: el buscador instantáneo abre la ficha con una carga normal (antes la pedía dos veces).
