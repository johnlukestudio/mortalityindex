#!/usr/bin/env python3
"""
Spanish (/es/) Open Graph share cards for MortalityIndex — same paper
aesthetic as make-og-images.py, translated copy. Output -> Website/og/ as
og-<slug>-es.png. Usage: python3 scripts/make-og-images-es.py [slug ...]
"""
import os, sys, subprocess

ROOT = "/Users/johnluke/Documents/Claude/Projects/MortalityIndex/Website"
OUT  = os.path.join(ROOT, "og")
SRC  = "/tmp/og_src_es"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

os.makedirs(OUT, exist_ok=True)
os.makedirs(SRC, exist_ok=True)
LOGO = open(os.path.join(ROOT, "mi-logo.svg"), encoding="utf-8").read()

# slug, kicker, headline (with <span class="m">accent</span>), subtitle — Spanish (LatAm)
CARDS = [
  ("default", "MortalityIndex",
   'Tememos a las cosas <span class="m">equivocadas</span>.',
   "Cada causa de muerte, medida de tres formas: por financiamiento de investigación, por las vidas que se cobra, por la cobertura mediática."),
  ("home", "Lo que de verdad acaba con las vidas",
   'Lo que tememos vs lo que nos <span class="m">mata</span>.',
   "Un conteo en vivo, un globo que gira, y la brecha entre la atención y la muerte."),
  ("about", "El manifiesto",
   'Tememos a las cosas equivocadas. Y eso <span class="m">cuesta vidas</span>.',
   "Por qué existe MortalityIndex, y cómo cuenta. Cada cifra citada."),
  ("funding-deaths-news", "La vista insignia",
   'Financiamiento &middot; Muertes &middot; <span class="m">Cobertura mediática</span>.',
   "Lo que financiamos, lo que nos mata y lo que muestran los medios, en un gráfico."),
  ("anomalies", "Las anomalías",
   'La clasificación que <span class="m">nadie ve</span>.',
   "Cada causa de muerte, ordenada por la brecha entre cobertura y muertes."),
  ("death-vs-news", "Muerte vs Cobertura mediática",
   'Lo que muestran los medios vs lo que te <span class="m">mata</span>.',
   "La proporción de muertes frente a la proporción de cobertura, causa por causa."),
  ("death-vs-funding", "Muerte vs Financiamiento",
   'Dólares de investigación por <span class="m">vida perdida</span>.',
   "Adónde va el dinero, frente a dónde están realmente las muertes."),
  ("atlas", "El atlas",
   'Siete capas globales. <span class="m">Un mapa</span>.',
   "Cómo la tasa de mortalidad se mueve con los factores que la moldean."),
  ("dangerous-countries", "El mundo &middot; Peligro",
   'Los lugares más peligrosos para estar <span class="m">vivo</span>.',
   "Homicidios y muertes de tránsito, por país. UNODC y WHO."),
  ("causes-by-country", "El mundo &middot; Causa de muerte",
   'El lugar donde naces decide qué te <span class="m">mata</span>.',
   "Las principales causas de muerte, por nivel de ingreso del país. WHO."),
  ("death-vs-country", "Muerte vs País",
   'Una <span class="m">brecha de 30 años</span> entre países.',
   "La esperanza de vida al nacer, cada país en un mapa. Japón ~85, Nigeria ~55."),
  ("death-vs-county", "Muerte vs Condado",
   'Una <span class="m">brecha de 20 años</span> dentro de un país.',
   "La esperanza de vida en EE. UU., de los picos de Colorado a las reservas de Dakota."),
  ("leading-causes", "Principal causa de muerte",
   'La enfermedad del corazón predomina <span class="m">casi</span> en todas partes.',
   "La causa n.º 1 de muerte en cada estado de EE. UU. El cáncer lidera en diez."),
  ("suicide", "Enfermedad, a fondo &middot; Suicidio",
   'Un mapa del Oeste Montañoso, y una <span class="m">historia de armas</span>.',
   "49 000 muertes al año en EE. UU. Dónde, y por qué."),
  ("firearm-deaths", "Muertes por armas de fuego",
   'Por qué EE. UU. es el <span class="m">caso atípico</span>.',
   "47 000 muertes al año: homicidio, suicidio y accidentes."),
  ("heart-disease", "Enfermedad, a fondo &middot; Corazón",
   'El asesino n.º 1 en <span class="m">41 estados</span>.',
   "702 000 muertes al año en EE. UU., mapeadas estado por estado."),
  ("cancer", "Enfermedad, a fondo &middot; Cáncer",
   '<span class="m">609 000</span> muertes, mapeadas.',
   "El segundo mayor asesino de EE. UU., concentrado en Apalachia y el Sur."),
  ("drug-overdose", "Enfermedad, a fondo &middot; Sobredosis",
   '<span class="m">105 000</span>. La era del fentanilo.',
   "El mapa de sobredosis de EE. UU., por tipo de droga y por estado."),
  ("death-vs-infant", "Muerte vs Infantil",
   'El doble del <span class="m">promedio de la OCDE</span>.',
   "La mortalidad infantil en EE. UU.: 5,6 muertes por cada 1000 nacidos vivos."),
  ("homicide", "Crimen &middot; Homicidio",
   'EE. UU. a <span class="m">4&ndash;8&times;</span> sus pares.',
   "19 800 homicidios al año en EE. UU., frente a democracias comparables."),
  ("death-vs", "Las comparaciones",
   'Muerte vs <span class="m">todo</span>.',
   "Cada causa de muerte frente al financiamiento, las noticias, el dinero y el tiempo."),
  ("diseases", "Las enfermedades",
   'Cada causa, <span class="m">mapeada</span>.',
   "Mapas de mortalidad por causa, estado por estado y en todo el mundo."),
  ("crime", "La sección de crimen",
   'La violencia, en <span class="m">cifras</span>.',
   "Homicidio, agresión, robo y más, mapeados y ordenados."),
  ("deep-dives", "Análisis a fondo",
   'Análisis <span class="m">transversales</span>.',
   "Disecciones por subtipo, anomalías y los mapas que lo enmarcan todo."),
]

TEMPLATE = """<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://use.typekit.net/kdx4ebb.css">
<style>
  * {{ margin:0; padding:0; box-sizing:border-box; }}
  html, body {{ width:1200px; height:630px; }}
  .card {{
    width:1200px; height:630px; background:#EDE8DE;
    padding:70px 80px; display:flex; flex-direction:column;
    font-family:'Inter',-apple-system,'Helvetica Neue',sans-serif;
    overflow:hidden; position:relative;
  }}
  .logo {{ height:34px; width:auto; display:block; }}
  .kicker {{
    font-size:19px; letter-spacing:0.22em; text-transform:uppercase; font-weight:600;
    color:#8C8478; margin-top:46px; display:flex; align-items:center; gap:15px;
  }}
  .kicker::before {{ content:""; width:38px; height:2px; background:#C33A34; display:inline-block; }}
  .headline {{
    font-family:'corsario-variable','Fraunces','Georgia',serif; font-weight:600;
    font-size:{fs}px; line-height:1.03; letter-spacing:-0.02em; color:#1E1B18;
    margin-top:26px; max-width:17ch;
  }}
  .headline .m {{ color:#C33A34; }}
  .spacer {{ flex:1; }}
  .sub {{ font-size:26px; line-height:1.42; color:#6A6459; max-width:42ch; font-weight:400; }}
  .foot {{
    display:flex; justify-content:space-between; align-items:center;
    margin-top:30px; padding-top:26px; border-top:1px solid #C6BEAF;
  }}
  .url {{ font-size:23px; font-weight:600; color:#1E1B18; letter-spacing:0.005em; }}
  .studio {{ font-size:17px; color:#8C8478; font-weight:500; }}
</style></head>
<body><div class="card">
  {logo}
  <div class="kicker">{kicker}</div>
  <h1 class="headline">{headline}</h1>
  <div class="spacer"></div>
  <div class="sub">{sub}</div>
  <div class="foot"><span class="url">mortalityindex.com/es</span><span class="studio">Un proyecto de John Luke Studio</span></div>
</div></body></html>"""

def render(slug, kicker, headline, sub):
    plain = headline.replace('<span class="m">','').replace('</span>','')
    fs = 82 if len(plain) <= 26 else 74 if len(plain) <= 40 else 66
    doc = TEMPLATE.format(logo=LOGO, kicker=kicker, headline=headline, sub=sub, fs=fs)
    src = os.path.join(SRC, f"{slug}.html")
    out = os.path.join(OUT, f"og-{slug}-es.png")
    open(src, "w", encoding="utf-8").write(doc)
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--no-sandbox", "--window-size=1200,630",
        "--virtual-time-budget=7000",
        f"--screenshot={out}", f"file://{src}"
    ], check=True, capture_output=True)
    return out, os.path.getsize(out)

want = set(sys.argv[1:])
made = 0
for slug, kicker, headline, sub in CARDS:
    if want and slug not in want:
        continue
    out, size = render(slug, kicker, headline, sub)
    print(f"  og-{slug}-es.png  ({size//1024} KB)")
    made += 1
print(f"\nRendered {made} Spanish OG cards -> {OUT}")
