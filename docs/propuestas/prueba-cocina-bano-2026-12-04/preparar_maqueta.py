#!/usr/bin/env python3
"""
Mi Mundo · cocina y baño (D-041) · DIBUJOS DE MAQUETA para probar la distribución y las interacciones en la copia aislada.

NO son arte del juego (D-013 y CLAUDE.md: un borrador no es un recurso definitivo): son formas planas de colores, con la
misma cámara, escala y ventana que el salón aprobado, para poder jugar y revisar la cocina y el baño mientras se generan
las ilustraciones de verdad (ver PROMPTS.md). En la copia se ve la etiqueta «MAQUETA». Cuando llegue cada ilustración, se
procesa como las demás (medidas.js) y su entrada sustituye a la de la maqueta, con el mismo nombre: el juego no cambia.
Nunca van a arte/originales/ ni a la publicación.

Escribe en mimundo/maqueta/: un .webp por pieza y medidas-maqueta.js (tamaño, recorte y punto de apoyo, como medidas.js,
marcados «maqueta»). También mimundo/medidas.js: las medidas del arte aprobado de la copia de cuidar, apuntando a sus
archivos (sin copiarlos).
Uso (desde la raíz): python3 docs/propuestas/prueba-cocina-bano-2026-12-04/preparar_maqueta.py
"""
import json, math
from pathlib import Path
from PIL import Image, ImageDraw

AQUI = Path(__file__).resolve().parent; P = AQUI.parent
CUIDAR = P / 'prueba-cuidar-2026-11-15' / 'mimundo' / 'arte'
OUT = AQUI / 'mimundo' / 'maqueta'; OUT.mkdir(parents=True, exist_ok=True)
TINTA = (138, 106, 90, 255); BLANCO = (255, 255, 255, 255)
M = 400   # píxeles por metro de las piezas (la escala real la pone el juego: altoM / anchoM)
medidas = {}


def rr(d, box, r, fill, w=6, outline=TINTA):
    d.rounded_rectangle(box, r, fill=fill, outline=outline, width=w)


def guardar(nombre, im, fondo=False, bb=None):
    if not fondo:
        im = im.crop(bb or im.getbbox())
    im.save(OUT / f'{nombre}.webp', 'WEBP', quality=88, method=6)
    e = {'f': f'../maqueta/{nombre}.webp', 'px': list(im.size), 'maqueta': True}
    if not fondo:
        e.update(recorte=[0, 0], base=[im.size[0] // 2, im.size[1] - 1])
    medidas[nombre] = e
    return im


PAR = {}   # estados de una misma pieza: se recortan con el mismo marco (el de todos juntos), para que no salten


def estado(grupo, nombre, im):
    PAR.setdefault(grupo, []).append((nombre, im))


def guardar_estados():
    for grupo, ims in PAR.items():
        bbs = [im.getbbox() for _, im in ims]
        bb = (min(b[0] for b in bbs), min(b[1] for b in bbs), max(b[2] for b in bbs), max(b[3] for b in bbs))
        for nombre, im in ims:
            guardar(nombre, im, bb=bb)


def lienzo(wm, hm):
    return Image.new('RGBA', (int(wm * M) + 20, int(hm * M) + 20), (0, 0, 0, 0))


# ---------------- fondos (1536 × 1024; ventana en el mismo sitio que el salón: 664–1030 × 0–335; suelo desde y ≈ 520) ----
def fondo(nombre, pared, detalle, suelo):
    im = Image.new('RGBA', (1536, 1024), pared); d = ImageDraw.Draw(im)
    detalle(d)
    # zócalo y suelo de madera (tablas con perspectiva suave)
    d.rectangle([0, 505, 1536, 522], fill=(255, 250, 244, 255))
    for i, y in enumerate(range(522, 1024, 1)):
        t = (y - 522) / 502
        c = tuple(int(a + (b - a) * t) for a, b in zip(suelo[0], suelo[1]))
        d.line([0, y, 1536, y], fill=c + (255,))
    y = 522; h = 14
    while y < 1024:
        d.line([0, y, 1536, y], fill=(170, 110, 60, 120), width=2); y += h; h = int(h * 1.12) + 1
    # la ventana, igual que la del salón
    d.rectangle([664, 0, 1030, 335], fill=(255, 250, 240, 255))
    d.rectangle([690, 10, 1004, 300], fill=(170, 220, 250, 255))
    d.ellipse([700, 170, 860, 330], fill=(140, 200, 120, 255)); d.ellipse([820, 150, 1000, 330], fill=(120, 190, 110, 255))
    d.rectangle([690, 10, 1004, 300], outline=BLANCO, width=14); d.line([847, 10, 847, 300], fill=BLANCO, width=12); d.line([690, 150, 1004, 150], fill=BLANCO, width=12)
    d.rectangle([650, 300, 1044, 322], fill=(255, 252, 246, 255), outline=(220, 200, 190, 255), width=3)
    return guardar(nombre, im, fondo=True)


def azulejos(color1, color2, y0, y1):
    def f(d):
        for y in range(y0, y1, 64):
            for x in range(0, 1536, 64):
                d.rectangle([x + 2, y + 2, x + 62, y + 62], fill=color1 if (x // 64 + y // 64) % 2 else color2)
    return f


fondo('fondo-cocina', (253, 244, 222, 255), azulejos((236, 246, 240, 255), (250, 252, 248, 255), 300, 505), ((222, 160, 98), (205, 132, 72)))
fondo('fondo-bano', (225, 240, 250, 255), azulejos((206, 232, 246, 255), (236, 246, 252, 255), 180, 505), ((236, 226, 214), (214, 200, 186)))

# ---------------- cocina ----------------
im = lienzo(2.0, 0.95); d = ImageDraw.Draw(im)   # encimera con fregadero y armarios
rr(d, [10, 40, 810, 390], 18, (214, 236, 246, 255)); rr(d, [0, 20, 820, 60], 12, (250, 250, 250, 255))
for x in (20, 290, 560):
    rr(d, [x, 90, x + 240, 370], 14, (232, 246, 252, 255)); d.ellipse([x + 108, 210, x + 132, 234], fill=TINTA)
rr(d, [470, 26, 660, 54], 10, (200, 210, 220, 255), 4); d.line([565, 26, 565, -10], fill=TINTA, width=10); d.arc([545, -30, 600, 10], 180, 360, fill=TINTA, width=10)
guardar('encimera', im)
im = lienzo(0.65, 0.95); d = ImageDraw.Draw(im)   # fogones y horno
rr(d, [10, 30, 270, 390], 18, (250, 226, 214, 255)); rr(d, [36, 150, 244, 360], 14, (90, 70, 70, 255)); rr(d, [56, 170, 224, 340], 10, (255, 196, 130, 255))
for x in (60, 160):
    d.ellipse([x, 40, x + 60, 70], fill=(80, 80, 90, 255))
for x in (50, 115, 180):
    d.ellipse([x, 100, x + 40, 130], fill=(255, 160, 170, 255), outline=TINTA, width=4)
guardar('horno', im)
for est in ('cerrada', 'abierta'):   # nevera: cerrada y abierta (mismo encuadre: se dibuja igual de ancha)
    im = lienzo(1.25, 1.55); d = ImageDraw.Draw(im)
    rr(d, [10, 10, 290, 630], 30, (232, 244, 255, 255))
    if est == 'cerrada':
        d.line([20, 230, 280, 230], fill=TINTA, width=6); rr(d, [240, 80, 258, 190], 8, (200, 210, 230, 255), 4); rr(d, [240, 270, 258, 420], 8, (200, 210, 230, 255), 4)
    else:
        rr(d, [26, 26, 274, 614], 20, (250, 252, 255, 255), 4)
        for y in (190, 340, 480):
            d.line([30, y, 270, y], fill=(190, 200, 215, 255), width=6)
        d.ellipse([50, 120, 110, 180], fill=(255, 120, 120, 255), outline=TINTA, width=4); d.ellipse([120, 125, 175, 180], fill=(255, 190, 80, 255), outline=TINTA, width=4)
        rr(d, [190, 90, 240, 182], 10, (255, 255, 255, 255), 4); rr(d, [60, 270, 200, 335], 16, (236, 196, 140, 255), 4); d.line([70, 300, 190, 300], fill=(120, 190, 100, 255), width=8)
        rr(d, [70, 410, 150, 475], 20, (250, 236, 200, 255), 4)
        rr(d, [296, 10, 480, 630], 26, (226, 240, 252, 255))   # la puerta abierta, a la derecha
        rr(d, [316, 40, 460, 600], 18, (240, 248, 255, 255), 4)
    estado('nevera', 'nevera-' + est, im)
# comida en tres estados (llena · a medias · terminada), el mismo encuadre
def plato(d):
    d.ellipse([10, 60, 390, 200], fill=(255, 255, 255, 255), outline=TINTA, width=6); d.ellipse([70, 82, 330, 172], outline=(255, 190, 210, 255), width=6)
def fruta(n):
    def f(d):
        plato(d)
        cosas = [((110, 70), (255, 110, 120)), ((170, 60), (255, 180, 80)), ((230, 70), (140, 210, 110)), ((150, 100), (255, 120, 140)), ((210, 100), (255, 200, 90)), ((270, 90), (150, 220, 120))]
        for (x, y), c in cosas[: [6, 3, 0][n]]:
            d.ellipse([x, y, x + 52, y + 46], fill=c + (255,), outline=TINTA, width=4)
        if n == 2:
            for x in (150, 200, 240):
                d.ellipse([x, 120, x + 10, 128], fill=(220, 130, 130, 255))
    return f
def bocadillo(n):
    def f(d):
        plato(d)
        if n < 2:
            w = [220, 110][n]
            rr(d, [90, 70, 90 + w, 140], 26, (238, 196, 130, 255), 5); d.line([100, 105, 80 + w, 105], fill=(130, 200, 100, 255), width=10); d.line([100, 118, 80 + w, 118], fill=(240, 120, 120, 255), width=8)
        else:
            for x in (150, 190, 230):
                d.ellipse([x, 118, x + 12, 126], fill=(210, 170, 110, 255))
    return f
def cereales(n):
    def f(d):
        d.chord([60, 20, 340, 200], 0, 180, fill=(255, 214, 230, 255), outline=TINTA, width=6)
        d.ellipse([60, 50, 340, 130], fill=[(255, 252, 245, 255), (255, 252, 245, 255), (250, 236, 240, 255)][n], outline=TINTA, width=6)
        for i in range([14, 6, 0][n]):
            x = 90 + (i * 37) % 210; y = 66 + (i * 23) % 44
            d.ellipse([x, y, x + 28, y + 20], outline=(230, 150, 60, 255), width=7)
    return f
def leche(n):
    def f(d):
        d.polygon([(40, 10), (160, 10), (145, 230), (55, 230)], fill=(235, 246, 255, 180), outline=TINTA)
        nivel = [30, 130, 226][n]
        if n < 2:
            d.polygon([(40 + (nivel - 10) * 0.07, nivel), (160 - (nivel - 10) * 0.07, nivel), (145, 226), (55, 226)], fill=(255, 255, 255, 255))
        d.line([(40, 10), (55, 230), (145, 230), (160, 10)], fill=TINTA, width=6)
    return f
for nombre, fn, ancho in (('fruta', fruta, 400), ('bocadillo', bocadillo, 400), ('cereales', cereales, 400), ('leche', leche, 200)):
    for n in range(3):
        im = Image.new('RGBA', (ancho, 240), (0, 0, 0, 0)); d = ImageDraw.Draw(im); fn(n)(d)
        estado(nombre, f'{nombre}-{n + 1}', im)
im = Image.new('RGBA', (300, 200), (0, 0, 0, 0)); d = ImageDraw.Draw(im)   # frutero
d.chord([10, 40, 290, 190], 0, 180, fill=(255, 226, 168, 255), outline=TINTA, width=6)
for x, c in ((60, (255, 110, 120)), (120, (255, 190, 80)), (180, (150, 210, 110)), (95, (255, 140, 150)), (150, (255, 210, 90))):
    d.ellipse([x, 50 + (x % 3) * 8, x + 60, 110 + (x % 3) * 8], fill=c + (255,), outline=TINTA, width=4)
guardar('frutero', im)

# ---------------- baño ----------------
for est in ('abierta', 'cerrada'):   # bañera con cortina: abierta (se ve la bañera) y cerrada (bañándose)
    im = lienzo(1.65, 1.95); d = ImageDraw.Draw(im)
    d.line([20, 20, 650, 20], fill=(200, 200, 210, 255), width=12)
    rr(d, [20, 470, 640, 740], 60, (250, 252, 255, 255)); d.rectangle([60, 470, 600, 500], fill=(190, 230, 245, 255))
    for x in (70, 560):
        d.ellipse([x, 720, x + 40, 790], fill=(255, 210, 120, 255), outline=TINTA, width=5)
    if est == 'abierta':
        for i in range(4):
            d.rectangle([24 + i * 26, 24, 44 + i * 26, 440], fill=(255, 205, 225, 255))
        d.rectangle([20, 24, 130, 440], outline=TINTA, width=5)
    else:
        for i in range(24):
            d.rectangle([24 + i * 26, 24, 50 + i * 26, 520], fill=(255, 205, 225, 255) if i % 2 else (255, 225, 238, 255))
        d.rectangle([20, 24, 648, 520], outline=TINTA, width=5)
        for x, y, r in ((160, 120, 30), (300, 80, 22), (470, 140, 34), (380, 200, 18)):
            d.ellipse([x - r, y - r, x + r, y + r], outline=(150, 200, 240, 255), width=5)
    estado('banera', 'banera-' + est, im)
im = lienzo(0.65, 1.45); d = ImageDraw.Draw(im)   # lavabo con espejo y escalón
rr(d, [60, 0, 210, 200], 70, (220, 240, 250, 255)); rr(d, [80, 20, 190, 180], 56, (240, 250, 255, 255), 4)
rr(d, [10, 280, 260, 350], 30, (255, 255, 255, 255)); rr(d, [110, 350, 160, 540], 16, (255, 255, 255, 255)); rr(d, [40, 520, 230, 580], 14, (255, 220, 236, 255))
d.line([135, 282, 135, 250], fill=(180, 190, 200, 255), width=12); rr(d, [200, 262, 236, 284], 8, (255, 214, 120, 255), 4)
guardar('lavabo', im)
for est in ('abierta', 'cerrada'):   # rincón del inodoro con cortina
    im = lienzo(0.95, 1.65); d = ImageDraw.Draw(im)
    d.line([10, 20, 370, 20], fill=(200, 200, 210, 255), width=12)
    rr(d, [150, 380, 280, 520], 24, (255, 255, 255, 255)); d.ellipse([110, 470, 300, 560], fill=(255, 255, 255, 255), outline=TINTA, width=6)
    rr(d, [170, 560, 250, 640], 14, (255, 255, 255, 255))
    if est == 'abierta':
        for i in range(4):
            d.rectangle([14 + i * 22, 24, 34 + i * 22, 600], fill=(200, 236, 214, 255))
        d.rectangle([10, 24, 104, 600], outline=TINTA, width=5)
    else:
        for i in range(14):
            d.rectangle([14 + i * 26, 24, 40 + i * 26, 640], fill=(200, 236, 214, 255) if i % 2 else (222, 246, 230, 255))
        d.rectangle([10, 24, 380, 640], outline=TINTA, width=5)
    estado('inodoro', 'inodoro-' + est, im)
im = lienzo(0.5, 0.9); d = ImageDraw.Draw(im)   # toallero con toalla
d.line([30, 20, 30, 360], fill=(190, 190, 200, 255), width=12); d.line([170, 20, 170, 360], fill=(190, 190, 200, 255), width=12)
d.line([20, 60, 180, 60], fill=(190, 190, 200, 255), width=10); rr(d, [36, 50, 164, 250], 14, (255, 205, 220, 255)); d.line([40, 220, 160, 220], fill=BLANCO, width=6)
guardar('toallero', im)
im = Image.new('RGBA', (240, 220), (0, 0, 0, 0)); d = ImageDraw.Draw(im)   # patito
d.ellipse([20, 90, 220, 210], fill=(255, 214, 70, 255), outline=TINTA, width=6); d.ellipse([110, 20, 200, 110], fill=(255, 214, 70, 255), outline=TINTA, width=6)
d.polygon([(195, 60), (235, 72), (195, 84)], fill=(255, 140, 60, 255), outline=TINTA); d.ellipse([160, 48, 174, 62], fill=TINTA)
guardar('patito', im)
im = Image.new('RGBA', (420, 120), (0, 0, 0, 0)); d = ImageDraw.Draw(im)   # alfombrilla (plana)
d.ellipse([10, 10, 410, 110], fill=(190, 228, 246, 255), outline=(150, 200, 230, 255), width=8)
guardar('alfombrilla', im)

guardar_estados()
# medidas del arte aprobado (copia de cuidar), apuntando a sus archivos, y las de la maqueta
apr = json.loads((CUIDAR / 'medidas.js').read_text(encoding='utf-8').split('=', 1)[1].strip().rstrip(';'))
for k, v in apr.items():
    v['f'] = '../../../prueba-cuidar-2026-11-15/mimundo/arte/' + v['f']
(AQUI / 'mimundo' / 'medidas.js').write_text('/* Medidas del arte APROBADO de Mi Mundo (el de la copia de cuidar, sin copiarlo; generado por preparar_maqueta.py) */\n'
                                             'window.MM_MEDIDAS = ' + json.dumps(apr, ensure_ascii=False) + ';\n', encoding='utf-8')
(OUT / 'medidas-maqueta.js').write_text(
    '/* DIBUJOS DE MAQUETA (no son arte del juego; generado por preparar_maqueta.py): solo se usan las piezas que todavía no\n'
    '   tienen ilustración aprobada; al llegar la de verdad (en medidas.js), la maqueta deja de usarse sola */\n'
    'window.MM_MAQUETA = ' + json.dumps(medidas, ensure_ascii=False) + ';\n'
    'for (const k in MM_MAQUETA) if (!(k in window.MM_MEDIDAS)) MM_MEDIDAS[k] = MM_MAQUETA[k];\n', encoding='utf-8')
print(len(medidas), 'piezas de maqueta')
