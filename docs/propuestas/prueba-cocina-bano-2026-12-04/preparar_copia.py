#!/usr/bin/env python3
"""
Copia AISLADA «cocina y baño» de Mi Mundo (04/12/2026, D-041). Parte de la prueba conjunta (../prueba-conjunta-2026-11-16/),
que es exactamente lo publicado en main (90f78b8: Pensar + Mi Mundo + norma de lectura), y solo cambia Mi Mundo: el de
esta carpeta (mimundo/), con la cocina y el baño, que todavía usan DIBUJOS DE MAQUETA (mimundo/maqueta/). No es el juego de
Amaia; datos propios con el prefijo «cob1:». No publica nada.

Genera en esta carpeta: index.html (el de la prueba conjunta con esta carpeta, su título y Mi Mundo nuevo), aislamiento.js
(prefijo «cob1:»), manifest.json, progreso.js y logros.js (copias sin cambios: el prefijo «mm_» ya va en la copia de
seguridad, y con él «mm_cocina», «mm_bano» y «mm_casa»). Comprueba que la página es la de la prueba conjunta salvo eso.
Uso (desde la raíz): python3 docs/propuestas/prueba-cocina-bano-2026-12-04/preparar_copia.py
"""
import json, shutil
from pathlib import Path

AQUI = Path(__file__).resolve().parent; P = AQUI.parent
CNJ = P / 'prueba-conjunta-2026-11-16'; VIEJA, NUEVA = 'prueba-conjunta-2026-11-16/', 'prueba-cocina-bano-2026-12-04/'
MM_VIEJO = ('<link rel="stylesheet" href="docs/propuestas/prueba-cuidar-2026-11-15/mimundo/mimundo.css">\n'
            '<script src="docs/propuestas/prueba-cuidar-2026-11-15/mimundo/catalogo-mimundo.js"></script>\n'
            '<script src="docs/propuestas/prueba-cuidar-2026-11-15/mimundo/arte/medidas.js"></script>\n'
            '<script src="docs/propuestas/prueba-cuidar-2026-11-15/mimundo/mimundo.js"></script>')
D = 'docs/propuestas/' + NUEVA + 'mimundo/'
MM_NUEVO = (f'<link rel="stylesheet" href="{D}mimundo.css">\n<script src="{D}catalogo-mimundo.js"></script>\n'
            f'<script src="{D}medidas.js"></script>\n<script src="{D}maqueta/medidas-maqueta.js"></script>\n<script src="{D}mimundo.js"></script>')


def sustituir(t, a, b, n=1):
    assert t.count(a) == n, f'esperado {n} y encontrado {t.count(a)}: {a[:80]!r}'
    return t.replace(a, b)


if __name__ == '__main__':
    h = (CNJ / 'index.html').read_text(encoding='utf-8')
    h = h.split('\n', 1)[1]
    h = sustituir(h, VIEJA, NUEVA, 4)
    h = sustituir(h, 'PRUEBA CONJUNTA', 'PRUEBA COCINA', 3)
    h = sustituir(h, MM_VIEJO, MM_NUEVO)
    h = ('<!-- COPIA AISLADA: lo publicado (prueba conjunta) + Mi Mundo con la cocina y el baño, con dibujos de maqueta '
         '(generada por preparar_copia.py). No es el juego de Amaia. -->\n') + h
    (AQUI / 'index.html').write_text(h, encoding='utf-8')
    a = (CNJ / 'aislamiento.js').read_text(encoding='utf-8')
    a = a.replace('cnj1', 'cob1').replace('Prueba CONJUNTA', 'Prueba COCINA Y BAÑO')
    (AQUI / 'aislamiento.js').write_text(a, encoding='utf-8')
    for f in ('progreso.js', 'logros.js'):
        shutil.copyfile(CNJ / f, AQUI / f)
    m = json.loads((CNJ / 'manifest.json').read_text(encoding='utf-8'))
    m.update(id='./?version=prueba-cocina', name='PRUEBA COCINA · Mi Mundo de Juegos', short_name='PRUEBA COCINA',
             description='Copia aislada de pruebas de Mi Mundo con la cocina y el baño (dibujos de maqueta; datos propios). No es el juego de Amaia.')
    (AQUI / 'manifest.json').write_text(json.dumps(m, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    # la página es la de la prueba conjunta salvo la carpeta, el título y Mi Mundo
    ref = (CNJ / 'index.html').read_text(encoding='utf-8').split('\n', 1)[1]
    norm = h.split('\n', 1)[1].replace(MM_NUEVO, MM_VIEJO).replace(NUEVA, VIEJA).replace('PRUEBA COCINA', 'PRUEBA CONJUNTA')
    assert norm == ref, 'la copia ya no coincide con la prueba conjunta salvo lo previsto'
    print('index.html, aislamiento.js (cob1:), manifest.json, progreso.js y logros.js generados; igual a la prueba conjunta salvo carpeta, título y Mi Mundo')
