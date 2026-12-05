# Manual del proyecto — Mi Mundo de Juegos

**Revisado:** 16/10/2026 contra el código de `main` (`4bbf51d`) y de `avatar-creador` (commit `f5689b3`).
**Se actualiza en cada paso relevante** (aprobaciones, pruebas, piezas nuevas): es la guía para seguir el proyecto.
**Propósito:** que el proyecto pueda continuar desde cualquier dispositivo, conversación o asistente.

## 1. Objetivo

Juego infantil creativo e interactivo, en castellano, pensado para iPhone y iPad y fácil de tocar
para una niña pequeña. Prioridades: interacción real, ilustración de calidad y guardado seguro de lo
que crea Amaia, por delante de pantallas solo decorativas.

## 2. Requisitos que no se negocian

- Conservar el diseño de menús aprobado: colores pastel, arcoíris, botones grandes e ilustraciones propias.
- La muñeca y las mascotas definitivas son ilustraciones propias, nunca emojis del sistema. Los
  juegos de pensar y las pegatinas de «Mi Mundo» todavía usan emojis: es el **estado actual**, y
  sustituirlos es un **objetivo futuro**.
- Ilustración de calidad, expresiones amables, pequeñas animaciones y refuerzo positivo; sin
  publicidad ni compras.
- Cambios graduales: comprobar que todo lo anterior sigue funcionando antes de publicar.
- No perder nunca estrellas, dibujos, láminas importadas, personaje, escenas, niveles, monedas ni
  ajustes. Si cambia un formato, se hace una migración probada.
- Los datos pertenecen al navegador del dispositivo. No hay sincronización entre dispositivos.
  Amaia juega desde la **app instalada** en el iPhone, cuyos datos iOS guarda aparte de Safari: la
  herramienta `herramientas/copia-de-seguridad.html` y su marcador **no llegan** a esos datos.
  La copia útil para Amaia es la de los botones «Guardar mi progreso» / «Recuperar mi progreso»
  dentro del juego (en ⚙️ Ajustes; integrados en `avatar-creador`, sin publicar todavía).
- Las pruebas en el iPhone se hacen en la **versión de pruebas** (otro origen, otra app «PRUEBAS» y
  datos ficticios): `docs/VERSION_DE_PRUEBAS.md`. Nunca en la app de Amaia.

## 3. Módulos del juego

| Apartado | Publicado en `main` (`4bbf51d`) | Además en `avatar-creador` (sin publicar) |
| --- | --- | --- |
| **Pintar** | Hoja en blanco (pincel, cubo, sellos, deshacer, borrar), láminas para colorear, importar láminas propias y galería «Mis dibujos». | Sin cambios. |
| **Heladería** | Pedidos de helados, monedas y estrellas. | Sin cambios. |
| **Vestir** | Muñeco sencillo (formas y emojis) guardado en la clave `doll`; foto a la galería. | Nuevo creador de avatar: muñeca vectorial de reserva y motor de muñeca ilustrada por capas PNG (premium, en desarrollo). Guardar y editar después (claves `avatar` y `avatar_draft`), parpadeo, saludo, salto con destellos y foto. |
| **Mi Mundo** | 6 escenarios (casa, parque, playa, mar, castillo, espacio) con pegatinas arrastrables. | Nueva **habitación** interactiva (escenario inicial) con el personaje guardado: caminar, dormir en la cama, pelota, lámpara y día/noche. |
| **Pensar** | Parejas, Contar, ¿Qué sigue?, Sombras y El diferente, con dificultad adaptable y estrellas. | Sin cambios. |
| **Ajustes** | Sonido, voz y tono; app instalable y con funcionamiento sin conexión (caché `mis-juegos-v3`). | «Guardar / Recuperar mi progreso» (copia dentro del juego); caché `mis-juegos-v9` y caché aparte para el arte del avatar. |

El estado detallado (lo probado y lo pendiente) está en `docs/ESTADO_ACTUAL.md`.

## 3 bis. La muñeca nueva: dónde estamos (16/10/2026)

Todo esto está en `avatar-creador`, **en propuestas** (`docs/propuestas/`): **no está en el juego de Amaia** ni en `main`.
El juego sigue usando la muñeca anterior (V2.1). Las decisiones completas están en `docs/DECISIONES.md`.

| Paso | Decisión | Estado |
| --- | --- | --- |
| Norma visual: nenita de 5–6 años con la cara elegida | D-012, D-013 | Permanente (`docs/NORMA_VISUAL_MUNECA.md`). |
| Base nueva aprobada (948 × 1659) | D-014 | Aprobada; copia con la transparencia corregida. |
| Ojos abiertos v3 (color experimental) y ojos cerrados V2.1 para el parpadeo | — | Candidatas en uso en el visor y en la prueba. |
| Pelo B, con «mechones completos» delante de los hombros | D-016 | Aprobado visualmente. |
| Vestido rosa de princesa (opción B, con las axilas completadas) | D-015, D-016 | Diseño y conjunto aprobados visualmente. |
| Zapatos rosa | D-017 | Diseño y encaje aprobados visualmente. |
| Corona dorada | D-018 | Diseño, encaje y conjunto completo aprobados visualmente. |
| **Prueba aislada del juego en el iPhone** (`docs/propuestas/prueba-juego-d016/`) | D-019 | **Aprobada por la propietaria en su iPhone.** Congelada como referencia (commit `22d96e9`). |
| Ojos azul, verde y lila de fantasía (solo cambia el color de los iris) | D-020 | **Variantes aprobadas visualmente**; marrones por defecto; integración en una copia nueva del juego. |
| Pintacaras «Estrellas y brillo» (capa aparte, solo los adornos) | D-021 | **Diseño y encaje aprobados visualmente**; se pone y se quita («Sin pintacaras» por defecto en el visor). |
| Pelo castaño chocolate, rubio miel, castaño oscuro y pelirrojo jengibre (solo cambia el color de nuestras capas) | D-022 | **Variantes aprobadas visualmente**; castaño original por defecto. Cejas a juego **aprobadas visualmente** (por defecto en el visor; se conservan las originales). |
| Piel claro (original), dorado, moreno y profundo (solo cambia la piel de nuestras piezas) | D-023 | **Tonos aprobados visualmente** (tras corregir el profundo); claro por defecto. |
| Pijama, con el gorrito de dormir B | D-028 | **Diseño aprobado** (22/10): azul con lunas y estrellas, puños rosas y zapatillas crema (referencia en `docs/propuestas/pijama-2026-10-22/referencias/`); camiseta, pantalón y zapatillas extraídos sobre nuestra base el 22/10 (`…/integrar/capas/`): **encaje aprobado** (`75e2cb5`); con los cuatro tonos de piel y los cinco colores de pelo (`…/integrar/pieles/`, candidatos) y la camiseta con el borde limpio (`…/integrar/capas-b/`): **aprobados visualmente** (22/10; no probados uno a uno en el iPhone). |
| Conjunto de hada (vestido, alas, varita y zapatos, por separado) | D-029 | **Diseño aprobado** (22/10; referencia en `docs/propuestas/hada-2026-10-22/referencias/`); vestido, bailarinas, alas y varita extraídos y montados el 22/10 (`…/hada-2026-10-22/integrar/`, candidatos; en el visor, «Hada (candidato)», con opciones para alas y varita); varita con mano de agarre (`…/integrar/agarre/`); **agarre y conjunto en piel clara aprobados** (22/10, alas del diseño); tonos de piel, colores de pelo y peinados **aprobados visualmente** (22/10, `1d9d410`; `…/integrar/pieles/`), sin probar uno a uno en el iPhone. |
| Conjunto de aventura (camiseta con hoja, chaleco arena, pantalón verde, calcetines, botas y mochila) | D-027 | **Diseño aprobado**; piezas candidatas sobre nuestra base en `docs/propuestas/conjunto-aventura-2026-10-18/` y en el visor (fila «Ropa», con y sin mochila; piel clara, castaño y melena); faltan zonas que completar en ChatGPT: rodillas por la opción A (copia de la base, `…/piernas/`; integradas desde la imagen de ChatGPT el 18/10: **B aprobada** el 19/10, en `…/integrar/piernas-b/`, fila «Rodillas» del visor; máscara y guía para el rosa que asoma en `…/piernas/para-chatgpt/rosa/`; restos corregidos con piel contigua en `…/integrar/piernas-b2/`: **B2 aprobada** (19/10), por defecto con el conjunto), camiseta y chaleco a nuestra medida y mochila completa (guías separadas en `…/guia-chatgpt/`; integración en `…/integrar/`; camiseta y chaleco de la guía 1 integrados el 19/10 en `…/integrar/ropa/`, con los filos de mangas y cadera retocados en `…/integrar/ropa-b/` y los últimos restos en `…/integrar/ropa-c/` y `…/integrar/piernas-b2c/`: conjunto limpio, sin mochila por defecto, candidato; hoja `…/integrar/conjunto-limpio.png`; no aprobado el 19/10; pantalón en cintura y caderas, calcetines y botas ajustados en `…/integrar/ropa-d/` (`f857193`), con antes y después sin pelo: **conjunto sin mochila aprobado visualmente** (20/10); cuerpo nuevo de la mochila, sin tiras, el 20/10: candidatas A y B en `…/integrar/mochila-b/`, con la melena, la coleta y las dos coletas; **A elegida** el 20/10; guía de las tiras sobre A preparada y tiras nuevas integradas el 20/10 (`…/integrar/mochila-b/tiras.png`) y **aprobadas con la mochila A** el 21/10, por defecto con el conjunto; con los 4 tonos de piel y los 5 colores de pelo el 21/10 (`…/integrar/pieles/`, con su pelo limpio en `base-aprobada-d013-2026-10-14/pelo-sin-restos/conjunto/`): **aprobadas visualmente por la propietaria (22/10), sin dar por probadas una a una las 60 combinaciones en su iPhone**; siguiente: pijama y ropa de hada; pelo de la coleta y las dos coletas sin restos en `base-aprobada-d013-2026-10-14/pelo-sin-restos/`); limpieza reutilizable del pelo de la melena en `base-aprobada-d013-2026-10-14/pelo-sin-restos/`. |
| Peinado nuevo: dos coletas rizadas bajas con coleteros verdes y sombrero de aventura | D-026 | **Peinado aprobado**; encaje candidato en el visor (piel clara y castaño); dos coletas completas con y sin sombrero y sus variantes de color y piel **aprobadas visualmente**; en la copia `prueba-juego-d026` (sin probar en el iPhone). |
| Peinado nuevo: coleta alta rizada con cinta deportiva lila (la melena suelta se conserva) | D-025 | **Peinado, encaje con cinta y coleta sin cinta aprobados visualmente** (se conservan las dos); melena por defecto; con y sin cinta en los 5 colores de pelo y los 4 tonos de piel, con cejas a juego, **aprobados visualmente** (17/10) en el visor; sin probar en el iPhone. |
| Accesorios de pelo (segunda colección: lazo, flores, mariposa, diadema, cinta, gorra, sombrero, gorrito) | D-024 | **Diseño aprobado**; lazo, flores y mariposa **aprobados visualmente** en el visor («Sin accesorio» por defecto); diadema **aprobada visualmente** en el visor; gorrito de dormir de frente: **diseño aprobado**, **encaje del B (8 % más grande) aprobado visualmente**, bien con los 5 colores de pelo y los 4 tonos de piel (A, alternativa anterior); con la coleta necesita otra adaptación; lazo en la base de la coleta (con y sin cinta): **aprobado** (18/10, `…/lazo-coleta/`); flores, mariposa, diadema, corona y dos lazos pequeños para la coleta y las dos coletas: **aprobados visualmente** (18/10) en el visor (18/10, `…/peinados/`), donde lo que no es compatible con un peinado se avisa y no se pone; gorra de frente: **diseño y encaje aprobados**, bien con los 5 colores de pelo y los 4 tonos de piel (con la coleta, más adelante); cinta y sombrero: guía para pedirlos de frente en ChatGPT. |
| **Publicación (22/10): la prueba completa en `main`, con juego sin conexión** | D-032 | **Publicado** en <https://lapiazzaandorra.github.io/mis-juegos/> (`031ce07`); versión anterior en la rama `version-anterior-2026-10-11`. 17/17 en simulación; sin probar en el iPhone ni en el iPad reales. Se vuelve a generar con `herramientas/publicar/preparar_publicacion.py`. |
| **Publicación (05/11): Contar y Memoria + la habitación de Mi Mundo** | D-035 | **Publicado** en <https://lapiazzaandorra.github.io/mis-juegos/> (`main` `021c67e`, versión `5889ab82ca5d`, visible en Ajustes); anterior en la rama `version-anterior-2026-11-05`. 22/22 en simulación; sin probar en el iPhone ni en el iPad reales. |
| **Publicación en main** de la prueba conjunta (Pensar + Mi Mundo + norma de lectura) | D-039 | **Publicado** (16/11): `main` = `bd8dcbb`, versión `08d0743115d0` (en Ajustes), en <https://lapiazzaandorra.github.io/mis-juegos/>; versión anterior: rama `version-anterior-2026-11-16`. 23/23 en la prueba de actualización; sin probar en el iPhone real. |
| **La app comprueba cada archivo** (Pensar antiguo con la versión `08d0743115d0`) | D-040 | **Publicado** (16/11): `main` = `90f78b8`, versión `386dd1333d57`; en Ajustes: «Versión del juego: 386dd1333d57 · 70 de 70 archivos comprobados ✓». Reproducido y corregido en simulación (`prueba-copias-viejas.js`); sin probar en el iPhone real. |
| **Prueba conjunta** (juegos de Pensar + Mi Mundo + norma de lectura) | D-038 | **Preparada** (16/11) en la rama `prueba-conjunta-2026-11-16` (copia `docs/propuestas/prueba-conjunta-2026-11-16/`, datos `cnj1:`), sin publicar; probada junta en Chromium y WebKit; pendiente de la prueba de la propietaria. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/prueba-conjunta-2026-11-16/docs/propuestas/prueba-conjunta-2026-11-16/index.html>. |
| **Norma de lectura** (MAYÚSCULAS, letra grande, frases breves, dibujo y voz; nada cortado en el iPhone) | D-038 | **Norma** en `docs/NORMA_TEXTOS_INFANTILES.md` para todas las ramas; capa común `docs/propuestas/lectura-2026-11-17/` cargada en la copia de cuidar (15/11); 16/16 en Chromium; pendiente de revisión. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-cuidar-2026-11-15/index.html>. |
| Mi Mundo: cocina y baño (hambre, higiene e ir al baño) | D-041 | **Copia aislada** (04/12, `docs/propuestas/prueba-cocina-bano-2026-12-04/`, datos `cob1:`): SALÓN · COCINA · BAÑO, comer en tres bocados, nevera, frutero, horno, fregadero, váter y bañera con cortina, lavabo y toalla; sin posturas nuevas; las necesidades se activan solo cuando hay dibujos para atenderlas. **Dibujos de maqueta** provisionales; mensajes de las 27 ilustraciones en su `PROMPTS.md`. 22/22, 14/14 y 16/16 en Chromium y comprobado en WebKit. **05/12: funcionamiento aprobado en general** (sin dar por revisados todos los casos). Siguiente: una imagen completa de la cocina y otra del baño para revisar (`imagenes-completas/LEEME.md`), después las piezas; no publicada. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-cocina-bano-2026-12-04/index.html>. |
| Mi Mundo: cuidar a la muñeca (cámara, día y noche, necesidades, juegos, rutinas y ropa) | D-037 | **1.ª entrega en una copia aislada** (15/11, `docs/propuestas/prueba-cuidar-2026-11-15/`, datos `cui1:`): cámara libre, ventana de día y noche, sueño y diversión, juegos y la rutina del pijama; 35/35, 31/31 (salón) y 9/9 sin conexión en Chromium; **pendiente de la prueba en el iPhone y de la aprobación**. 16/11 (tras la prueba real): el salón responde a todos los toques (motor corregido; prueba táctil y en WebKit). 15/11: para dormir hace falta el pijama («Ponerse el pijama» o «Seguir jugando»). **Propuesta de cocina y baño** (hambre, higiene y baño, inactivas hasta que se puedan atender): `docs/propuestas/mimundo-cocina-bano-2026-11-16/`. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-cuidar-2026-11-15/index.html>. Hambre, higiene y baño pendientes de espacios y arte (lista en su `LEEME.md`). |
| Mi Mundo: el salón (sofá, mesa, estantería, cojines, merienda) y después el parque | D-034 | **Aprobado en general** (15/11; no todos los casos en el iPhone; no publicado). **Montado en una copia aislada** (07/11, `docs/propuestas/prueba-salon-2026-11-07/`, datos `sal1:`): habitación y salón, cosas encima de los muebles, juego libre y la misión «Merienda para tres»; 31/31 y 8/8 sin conexión en Chromium; **pendiente de la prueba en el iPhone y de la aprobación**. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-salon-2026-11-07/index.html>. Propuesta y piezas: `docs/propuestas/mimundo-salon-2026-11-04/`. Después, el parque. |
| **Mi Mundo jugable: habitación, catálogo ilustrado y misiones** (`docs/propuestas/prueba-mimundo-2026-11-04/`) | D-033 | **Aprobada en general** (04/11; no todos los casos en el iPhone). Copia aislada (datos `mmu1:`); las cinco ilustraciones integradas (04/11) y la misión «Guardar los juguetes» jugable; 22/22 y 7/7 sin conexión en Chromium; sin probar en el iPhone. Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-mimundo-2026-11-04/index.html>. Coordinación: `docs/COORDINACION_RAMAS.md`. |
| Mi Mundo: primera habitación ilustrada (cama, mesa y silla, objetos que se mueven) — retomada en D-033 | D-031 | Propuesta de distribución (`docs/propuestas/mi-mundo-habitacion-2026-10-22/`); **nuevo estilo elegido** (22/10); fondo y cama propuestos, revisados y montados en la copia aislada `docs/propuestas/prueba-habitacion-2026-10-22/` (datos `hab1:`, 18/18 en Chromium, sin probar en el iPhone): <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-habitacion-2026-10-22/index.html>. |
| **Prueba completa: muñeca con conjuntos y adornos + Pintar, Heladería y logros** (`docs/propuestas/prueba-completa-2026-10-22/`) | D-030 | Probada en Chromium (23/23 y 37/37) y **aprobada en general en el iPhone** (22/10; no todas las combinaciones). Datos propios (`com1:`). Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-completa-2026-10-22/index.html> |
| **Prueba aislada nueva: tres peinados y accesorios aprobados** (`docs/propuestas/prueba-juego-d026/`) | D-026 | Preparada y probada en Chromium (20/20); **pendiente de probar en el iPhone**. Datos propios (`d026:`). Enlace: <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-juego-d026/index.html> |
| **Prueba aislada nueva: piel, pelo, cejas, ojos y pintacaras** (`docs/propuestas/prueba-juego-d023/`) | D-023 | Preparada y probada en Chromium (18/18); **pendiente de probar en el iPhone**. Datos propios (`d023:`). |
| **Prueba aislada nueva: 4 colores de ojos + pintacaras** (`docs/propuestas/prueba-juego-d021/`) | D-021 | Preparada y probada en Chromium (19/19); **pendiente de probar en el iPhone**. Datos propios (`d021:`). |

**Siempre pendiente** hasta que se diga lo contrario:
- la resolución real de 2000 × 3500;
- pasar la muñeca nueva al juego principal (catálogo, `arte/originales/`, `optimizar.py`, versión de `sw.js`);
- variantes de la base (piel, peinados, ropa).

### Dónde revisar

- **Visor** (en Safari): <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/base-aprobada-d013-2026-10-14/visor/index.html>.
  Muestra el conjunto elegido por defecto y deja cambiar ropa, zapatos, corona, accesorio de pelo, peinado, pelo, color de pelo, cejas, piel, color de ojos y pintacaras, y probar el
  parpadeo y los encuadres.
- **Prueba del juego aprobada (D-019, fija):** <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/22d96e912412942abdb4733cff314250fd901f4a/docs/propuestas/prueba-juego-d016/index.html>.
  Tiene datos propios (`d016:`) y no toca las partidas.
- **Prueba nueva con los colores de ojos y el pintacaras (D-021):** <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-juego-d021/index.html>.
  Datos propios (`d021:`), aparte de las partidas y de la prueba D-019.
- **Prueba completa (D-030): muñeca con todos sus conjuntos y adornos + Pintar, Heladería y logros:** <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-completa-2026-10-22/index.html>.
  Datos propios (`com1:`), aparte de las partidas y de las demás pruebas.
- **Prueba nueva con los tres peinados y los accesorios (D-026):** <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-juego-d026/index.html>.
- **Prueba nueva con piel, pelo, cejas, ojos y pintacaras (D-023):** <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-juego-d023/index.html>.
  Datos propios (`d023:`), aparte de las partidas y de las pruebas D-016 y D-021.

### Cómo se trabaja con el arte (lo aprendido)

1. **Diseño y encaje se aprueban por separado.** Una imagen generada sirve como **referencia del diseño**; la pieza se
   aprueba después, sobre nuestra muñeca.
2. **Nunca se regenera ni se deforma la muñeca:** de una imagen generada se extrae solo la pieza (zapato, corona,
   mechón…) y se coloca sin escalar si es posible. Cualquier ajuste se documenta.
3. **Originales intactos:** cada imagen recibida se guarda tal cual, y cada cambio va en una copia con su programa
   reproducible y su `comprobaciones.json`.
4. **Retoques con ChatGPT:** se le da un recorte 2:3 con una máscara. Solo se integra la zona marcada, tras comprobar
   la alineación y que no queda fondo blanco. Si ChatGPT redibuja la zona de otra forma, se toma la pieza completa y se
   une por sombras naturales.
5. **Primero el visor, después el juego.** Las pruebas del juego van en **copias aisladas** con datos propios. Una
   prueba aprobada queda congelada, y cualquier cambio va en otra copia.
6. **Se registra solo lo que la propietaria confirma** (por ejemplo, D-019 no da por comprobados pasos que no detalló).

## 4. Arquitectura en pocas palabras

Aplicación web instalable (PWA) sin servidor propio: `index.html` contiene la interfaz y casi toda
la lógica; `avatar/` compone la muñeca; `manifest.json` la hace instalable y `sw.js` la deja
funcionar sin conexión. El arte original de la muñeca está en `arte/originales/` y
`herramientas/optimizar.py` lo convierte en las imágenes del juego (`avatar/arte/`). Los datos se
guardan en `localStorage` y las láminas importadas en IndexedDB. Detalle completo en
`docs/ARQUITECTURA_Y_DATOS.md`.

## 5. Cómo añadir una función

1. Anotarla en `docs/HOJA_DE_RUTA.md` como **Propuesta**, con criterios de aceptación.
2. Identificar los datos, archivos y funciones afectados, y escribir qué no puede romperse.
3. Trabajar en una rama; `main` solo cambia con aprobación.
4. Implementar solo lo acordado; si hay arte, por capas y validado.
5. Probar el flujo entero, incluida la persistencia tras recargar (`node pruebas/prueba-juego.js` más
   pruebas manuales en iPhone y iPad).
6. Enseñar el resultado a la propietaria y obtener su aprobación antes de activarlo por defecto.
7. Actualizar `docs/ESTADO_ACTUAL.md` y `docs/REGISTRO_CAMBIOS.md` **en el mismo commit**.
8. Solo con aprobación: pull request a `main`, comprobación de documentación, copia de seguridad de
   los datos de Amaia y prueba de la app instalada tras publicar.

## 6. Quién decide qué

- **Propietaria del proyecto:** estética, funciones, aceptación visual y publicación.
- **Asistente de código:** implementa, prueba, mantiene la compatibilidad, documenta y avisa de los límites.
- **Ilustración:** prepara el arte en alta resolución con las plantillas; una capa no es definitiva
  hasta pasar el validador y la aprobación visual.

## 7. Regla para no perder el hilo

En una conversación nueva no basta con decir «continúa». Hay que pedir: *«Abre `CLAUDE.md` y la
carpeta `docs/` de `LaPiazzaAndorra/mis-juegos`, confirma el último commit real y resume el estado
antes de cambiar archivos.»*
