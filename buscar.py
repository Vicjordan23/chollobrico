#!/usr/bin/env python3
"""Rehace catalogo.json con lo que hoy vende Amazon.es (Creators API). Se lanza una vez al dia.

Variables de entorno (secretos de GitHub, nunca en archivos):
  CREATORS_API_CREDENTIAL_ID, CREATORS_API_CREDENTIAL_SECRET
  AMAZON_TAG  etiqueta de afiliado de Chollobrico
"""
import datetime
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

AQUI = Path(__file__).resolve().parent
MARKET = "www.amazon.es"
TOKEN_URLS = ["https://api.amazon.co.uk/auth/o2/token", "https://api.amazon.com/auth/o2/token"]
API = "https://creatorsapi.amazon/catalog/v1/searchItems"
RECURSOS = ["itemInfo.title", "itemInfo.features", "images.primary.large", "images.variants.large", "offersV2.listings.price", "offersV2.listings.availability"]

# plataforma de bateria (la "marca" del catalogo): (lo que tiene que decir el titulo, nombre para buscar)
# 20/12/2026: Chollobrico = ofertas de herramientas por plataforma de bateria. El titulo debe nombrar la marca.
MODELOS = {
    "Makita 18V LXT": (r"makita", "makita 18v"),
    "Bosch Professional 18V": (r"bosch.{0,30}(professional|18 ?v|gsr|gsb|gws|gbh|gks)", "bosch professional 18v"),
    "DeWalt 18V XR": (r"dewalt", "dewalt 18v"),
    "Einhell Power X-Change": (r"einhell", "einhell power x-change 18v"),
    "Ryobi ONE+": (r"ryobi", "ryobi one+ 18v"),
    "Parkside X20V": (r"parkside", "parkside x20v"),
    "Milwaukee M18": (r"milwaukee", "milwaukee m18"),
    "Metabo 18V": (r"metabo", "metabo 18v"),
    "Black+Decker 18V": (r"black.{0,3}decker", "black decker 18v"),
    "Hikoki 18V": (r"hikoki|hitachi", "hikoki 18v"),
    "Worx 20V": (r"worx", "worx 20v"),
    "Stanley FatMax V20": (r"stanley", "stanley fatmax 18v"),
    # 20/12 noche: más marcas con producto de sobra (la web solo muestra las que tienen MINIMO_ACCESORIOS)
    "Dremel": (r"dremel", "dremel"),
    "Skil": (r"\bskil\b", "skil"),
    "Stayer": (r"stayer", "stayer"),
    "Fartools": (r"fartools", "fartools"),
    "Wolfcraft": (r"wolfcraft", "wolfcraft"),
    "Irwin": (r"irwin", "irwin"),
    "Bahco": (r"bahco", "bahco"),
    "Silverline": (r"silverline", "silverline"),
    "Karcher": (r"k[aä]rcher", "karcher"),
}
# tipos de herramienta que se buscan de cada plataforma, como mucho POR_CONSULTA productos de cada uno (variedad)
CONSULTAS_MODELO = ["taladro percutor", "atornillador", "atornillador de impacto", "amoladora", "sierra circular",
                    "sierra de calar", "lijadora", "multiherramienta", "bateria", "cargador", "kit combo",
                    "solo cuerpo", "aspirador", "linterna foco", "caja herramientas", "soplador", "cortasetos"]
POR_CONSULTA = 6


# marcas sin sistema de batería propio: se buscan por tipo de herramienta, no por «solo cuerpo» ni cargador
CONSULTAS_MARCA = ["herramientas", "taladro", "atornillador", "sierra", "amoladora", "lijadora", "juego brocas",
                   "caja herramientas", "llaves", "set"]
SIN_BATERIA = {"Dremel", "Skil", "Stayer", "Fartools", "Wolfcraft", "Irwin", "Bahco", "Silverline", "Karcher"}


def consultas_de_modelo(nombre):
    base = MODELOS[nombre][1]
    return [f"{q} {base}" for q in (CONSULTAS_MARCA if nombre in SIN_BATERIA else CONSULTAS_MODELO)]


# chollos de cualquier marca (tema = grupo del catalogo = sitio/src/core/categorias.ts CATEGORIA_DE_GRUPO)
GENERALES = {
    "Taladro": (r"taladro|martillo (perforador|percutor)|rotomartillo", "taladro percutor"),
    "Atornillador": (r"atornillador|llave de impacto", "atornillador bateria"),
    "Amoladora": (r"amoladora|radial", "amoladora 125"),
    "Sierra": (r"sierra|caladora|ingletadora", "sierra circular"),
    "Lijadora": (r"lijadora|pulidora", "lijadora orbital"),
    "Multiherramienta": (r"multiherramienta|oscilante", "multiherramienta oscilante"),
    "Batería": (r"bater[ií]a.{0,40}(18|20|12) ?v|\d ?ah", "bateria 18v 5ah"),
    "Cargador": (r"cargador.{0,40}(bater[ií]a|18|20|12) ?v", "cargador bateria 18v"),
    "Kit": (r"\b(kit|pack|combo)\b.{0,50}(taladro|atornillador|amoladora|sierra|herramientas)", "kit herramientas bateria"),
    "Aspirador": (r"aspirador.{0,40}(taller|agua|polvo|bater[ií]a)", "aspirador taller agua polvo"),
    "Linterna": (r"foco.{0,20}(led|trabajo)|linterna|l[aá]mpara de trabajo", "foco led trabajo recargable"),
    "Caja": (r"caja de herramientas|malet[ií]n|cajonera|organizador.{0,20}herramientas", "caja de herramientas"),
    "Accesorios": (r"broca|disco|hoja de sierra|puntas? de atornillar", "juego brocas"),
    "Nivel": (r"nivel|l[aá]ser|medidor", "nivel laser autonivelante"),
    "Compresor": (r"compresor|pistola.{0,15}(aire|clavos|calor|grapas)|clavadora", "compresor aire portatil"),
    # 23/12/2026: jardin (la consulta es corta: Amazon devuelve de todo y la regla deja solo la maquina, no los recambios)
    "Cortacésped": (r"^(?!.*(cuchillas? (de |para )|recambio|repuesto|cable (perimetral|delimitador)|garaje|cubierta)).*(cortac[eé]sped|robot.{0,20}c[eé]sped)", "robot cortacesped"),
    "Desbrozadora": (r"^(?!.*(hilo (de |para )|cabezal (de |para )|recambio|repuesto|arn[eé]s)).*(desbrozadora|cortabordes)", "desbrozadora bateria"),
    "Cortasetos": (r"^(?!.*(recambio|repuesto|funda|aceite)).*cortasetos", "cortasetos bateria"),
    "Motosierra": (r"^(?!.*(cadenas? (de |para )|espada|afilador|recambio|repuesto|aceite)).*motosierra", "motosierra bateria"),
    "Soplador": (r"^(?!.*(recambio|repuesto|bolsa (de |para ))).*soplador(a)?.{0,30}(hojas|bater[ií]a|jard[ií]n|aspirador)", "soplador hojas bateria"),
    # 23/12/2026: consumibles de /que-broca-necesito
    "Brocas hormigón": (r"broca.{0,60}(hormig[oó]n|sds|piedra|mamposter[ií]a)|(hormig[oó]n|sds).{0,40}broca", "juego brocas hormigon"),
    "Brocas metal": (r"broca.{0,60}(metal|hss|cobalto|titanio)|(hss|cobalto).{0,40}broca", "juego brocas metal hss"),
    "Brocas madera": (r"broca.{0,60}madera|madera.{0,40}broca", "juego brocas madera"),
    "Brocas azulejo": (r"(broca|corona).{0,60}(azulejo|vidrio|cristal|porcel[aá]nico|gres|cer[aá]mica)", "brocas azulejo porcelanico"),
    "Tacos": (r"\btacos?\b.{0,60}(pared|tornillo|nylon|nailon|pladur|yeso|fischer|expansi)|fischer.{0,40}\btacos?\b", "tacos pared tornillos fischer"),
    # 24/12/2026: consumibles de /que-lija-necesito
    "Lijas": (r"^(?!.*(lijadora|amoladora)).*(papel(es)? de lija|hojas? de lija|discos? de lija|\blijas\b)", "papel de lija surtido granos"),
}
EXCLUIR = re.compile(r"juguete|ni[ñn]os|infantil|miniatura|lego|peluche|camiseta|replica|r[eé]plica|stickers?|pegatina|funda para|bolso|reloj", re.I)


def modelo_vale(modelo, titulo):
    return not EXCLUIR.search(titulo) and bool(re.search(MODELOS[modelo][0], titulo, re.I))


def general_vale(tema, titulo):
    return not EXCLUIR.search(titulo) and bool(re.search(GENERALES[tema][0], titulo, re.I))


def oferta_de(item):
    """(precio, precio anterior o None) en centimos; None si no hay oferta en stock en euros."""
    ofertas = item.get("offersV2") or {}
    for o in (ofertas.get("listings", []) if isinstance(ofertas, dict) else ofertas):
        if not isinstance(o, dict) or (o.get("availability") or {}).get("type") != "IN_STOCK":
            continue
        precio = o.get("price") or {}
        money = precio.get("money") or {}
        cuanto = money.get("amount")
        if not isinstance(cuanto, (int, float)) or cuanto <= 0 or money.get("currency", "EUR") != "EUR":
            continue
        antes = ((precio.get("savingBasis") or {}).get("money") or {}).get("amount")
        antes = round(antes * 100) if isinstance(antes, (int, float)) and antes > cuanto else None
        return round(cuanto * 100), antes
    return None


def puntos_de(item, maximo=4):
    """Las ventajas que anuncia el vendedor, sin adornos."""
    textos = ((item.get("itemInfo") or {}).get("features") or {}).get("displayValues") or []
    limpios = [re.sub(r"\s+", " ", str(t)).strip(" -•·✅✔★🚗🔥⭐") for t in textos]
    return [t[:300] for t in limpios if len(t) >= 8][:maximo]


def fotos_de(item, primera):
    otras = [((v.get("large") or {}).get("url", "")) for v in (item.get("images") or {}).get("variants") or []]
    return [primera] + [u for u in otras if u and u != primera][:5]


def producto_de(item, grupo, general, hoy, hora=None):
    titulo = ((item.get("itemInfo") or {}).get("title") or {}).get("displayValue", "")
    foto = (((item.get("images") or {}).get("primary") or {}).get("large") or {}).get("url", "")
    asin, oferta = item.get("asin", ""), oferta_de(item)
    vale = general_vale if general else modelo_vale
    if not re.fullmatch(r"[A-Z0-9]{10}", asin) or not foto or not oferta or not vale(grupo, titulo):
        return None
    return {"asin": asin, "titulo": titulo, "grupo": grupo, "general": general,
            "p": oferta[0], "antes": oferta[1], "foto": foto, "f": hoy, "fotos": fotos_de(item, foto), "puntos": puntos_de(item),
            **({"h": hora} if hora else {})}


def hoy_madrid():
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("Europe/Madrid")).date().isoformat()
    except ImportError:  # Python antiguo en el PC: la hora del equipo
        return datetime.date.today().isoformat()


def hora_madrid():
    """Hora H:MM que la web enseña junto al precio (la pide Amazon). Sin zona horaria no se inventa: None."""
    try:
        from zoneinfo import ZoneInfo
        d = datetime.datetime.now(ZoneInfo("Europe/Madrid"))
        return f"{d.hour}:{d.minute:02d}"
    except ImportError:
        return None


def post_json(url, cuerpo, cabeceras):
    req = urllib.request.Request(url, data=json.dumps(cuerpo).encode(), method="POST",
                                 headers={"Content-Type": "application/json", **cabeceras})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


def obtener_token():
    cid = os.environ.get("CREATORS_API_CREDENTIAL_ID")
    sec = os.environ.get("CREATORS_API_CREDENTIAL_SECRET")
    if not cid or not sec:
        sys.exit("Faltan los secretos CREATORS_API_CREDENTIAL_ID / CREATORS_API_CREDENTIAL_SECRET")
    for url in TOKEN_URLS:
        try:
            r = post_json(url, {"grant_type": "client_credentials", "client_id": cid,
                                "client_secret": sec, "scope": "creatorsapi::default"}, {})
            if r.get("access_token"):
                return r["access_token"]
        except urllib.error.HTTPError as e:
            print(f"Token: HTTP {e.code} en {url}")
    sys.exit("No se pudo obtener el token de la Creators API")


def buscar(token, tag, consulta, general):
    cuerpo = {"partnerTag": tag, "marketplace": MARKET, "keywords": consulta, "searchIndex": "All",
              "itemCount": 10, "languagesOfPreference": ["es_ES"], "resources": RECURSOS}
    if general:
        cuerpo["minReviewsRating"] = 4  # los accesorios de modelos nuevos aun no tienen opiniones
    for intento in range(3):
        try:
            r = post_json(API, cuerpo, {"Authorization": f"Bearer {token}", "x-marketplace": MARKET})
            time.sleep(1.2)
            return (r.get("searchResult") or {}).get("items") or []
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                sys.exit(f"Sin acceso a la API (HTTP {e.code})")
            print(f"  {consulta}: HTTP {e.code}")
            time.sleep(5 * (intento + 1))
    return []


def main():
    tag = os.environ.get("AMAZON_TAG")
    if not tag:
        sys.exit("Falta AMAZON_TAG (etiqueta de afiliado de Chollobrico)")
    hoy, hora = hoy_madrid(), hora_madrid()  # la hora de inicio: ningún precio es más viejo que ella
    token = obtener_token()
    catalogo = {}
    consultas = [(m, False, q) for m in MODELOS for q in consultas_de_modelo(m)]
    consultas += [(t, True, q) for t, (_, q) in GENERALES.items()]
    for grupo, general, consulta in consultas:
        nuevos = 0
        for item in buscar(token, tag, consulta, general):
            if not general and nuevos >= POR_CONSULTA:
                break  # variedad: el resto de tipos de accesorio del coche cuenta mas que el quinto juego de alfombrillas
            p = producto_de(item, grupo, general, hoy, hora)
            if p and p["asin"] not in catalogo:
                catalogo[p["asin"]] = p
                nuevos += 1
    for grupo in [*MODELOS, *GENERALES]:
        print(f"{grupo}: {sum(p['grupo'] == grupo for p in catalogo.values())}")
    if not catalogo:
        sys.exit("La busqueda no ha devuelto nada: se conserva el catalogo anterior")
    (AQUI / "catalogo.json").write_text(json.dumps(list(catalogo.values()), ensure_ascii=False, indent=1),
                                        encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
