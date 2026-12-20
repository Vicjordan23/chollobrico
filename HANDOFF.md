# Chollobrico (chollobrico.es): chollos de herramientas y bricolaje

Copia del ecosistema Chollo Voltio / Chollesla hecha el 20/12/2026 (decisión de vic: nicho herramientas y bricolaje, comisión Amazon 5 %).

- Catálogo: `buscar.py` (Creators API de Amazon) → `catalogo.json`. Grupos = plataformas de batería (Makita 18V LXT, Bosch Professional 18V, DeWalt 18V XR, Einhell Power X-Change, Ryobi ONE+, Parkside X20V, Milwaukee M18, Metabo, Black+Decker, Hikoki, Worx, Stanley) y temas generales (taladros, amoladoras, kits…).
- Web: `sitio/` (Next.js + OpenNext en Cloudflare Workers, Worker `chollobrico-web`, D1 `chollobrico-estadisticas`). Categorías en `sitio/src/core/categorias.ts` y `sitio/scripts/importar.mjs` (mantener iguales).
- Idea diferencial: ofertas por plataforma de batería, versión «solo cuerpo».
- Etiquetas de Amazon (hay que crearlas en Amazon Afiliados): `chollobrico-21` (búsqueda), `chollobricoweb-21` (web), `chollobricotg-21` (Telegram).
- Telegram: @chollobrico_es (por crear). Redes: Facebook, Instagram, TikTok; la clave interna de marca en los vídeos es `brico`.
- Hasta el lanzamiento la web NO se indexa (`NEXT_PUBLIC_INDEXAR=si` en Cloudflare para activarlo).
- Pendiente: textos de guías y comparativas propios (ahora solo hay rankings generados y los artículos automáticos de Gemini), fotos de plataformas, hubs escritos a mano.

## 20/12/2026 puesta en marcha
- Dominio chollobrico.es activo en el Worker chollobrico-web (raiz y www). Indexacion activada (NEXT_PUBLIC_INDEXAR=si, variable de build en Cloudflare). Catalogo inicial 687 productos. ADMIN_CLAVE en variables del Worker; BRICO_ADMIN_CLAVE en el Worker chollesla.
- Pendiente: disparo externo cada 30 min (cron-job.org) para publicar.yml/actualizar.yml, secretos FB_PAGE_TOKEN y BUFFER_API_KEY, cuentas de redes.
