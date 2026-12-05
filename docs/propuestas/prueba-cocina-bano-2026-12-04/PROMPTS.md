# Mi Mundo · cocina y baño: mensajes para generar las ilustraciones (D-041 · 04/12/2026)

> **05/12/2026: primero, las dos imágenes completas.** Antes de generar estas piezas separadas se crea una imagen completa de
> la cocina y otra del baño, y se revisan con la propietaria: [`imagenes-completas/LEEME.md`](imagenes-completas/LEEME.md).
> Cuando estén aprobadas, se adjuntan a cada mensaje de esta página («con exactamente el mismo estilo y colores que esta
> cocina o este baño»).

Son **27 imágenes**: 2 fondos y 25 piezas. Cada una sustituye, **con el mismo nombre**, al dibujo provisional de maqueta que
se ve en la copia aislada (`mimundo/maqueta/`). La copia ya funciona entera con la maqueta. Al llegar las ilustraciones de
verdad solo cambian los dibujos: ni la distribución ni las interacciones.

Ninguna imagen es definitiva hasta pasar:
- el comprobador de capas;
- la revisión con la propietaria.

Hasta entonces **no entra en `arte/originales/`** (CLAUDE.md, D-013).

## Antes de empezar: adjuntar siempre estas referencias

1. **El fondo del salón aprobado** (`docs/propuestas/prueba-salon-2026-11-07/recibidas/01-fondo.png`): estilo, cámara, luz y
   la ventana.
2. **El osito aprobado** (`…/prueba-mimundo-2026-11-04/mimundo/arte/osito.webp`) y **la mesa del salón**
   (`…/prueba-salon-2026-11-07/recibidas/06-mesa.png`): acabado de los objetos.
3. Para la comida: **el plato** (`…/recibidas/10-plato.png`) y **la taza** (`…/recibidas/11-taza.png`). La comida va
   **sobre ese mismo plato** o en un vaso que encaja en el sitio de la taza.
4. La captura de maqueta de la pieza (en `capturas/` o en la copia), para el tamaño y el sitio.

## Reglas comunes (se pegan al principio de cada mensaje)

> Dibuja, en el **mismo estilo, cámara y luz** que este salón y este osito (ilustración infantil suave, colores pastel
> cálidos, contornos limpios, texturas delicadas), **[LA PIEZA]**. Vista de frente y un poco desde arriba, como el salón;
> luz cálida que entra desde una ventana grande en el centro.
>
> Para piezas sueltas:
> - **PNG con el fondo transparente**;
> - la pieza **sola y entera**, apoyada en el suelo;
> - interior **opaco**, sin motitas sueltas;
> - **sin sombra en el suelo, sin resplandor alrededor**;
> - **sin texto, sin personas ni personajes**.
>
> Tamaño: unos **1200 px** de lado mayor (mínimo 800).

**Piezas con varios estados** (nevera, comida, bañera, váter):
- se generan **juntas o a partir de la primera**;
- tienen el **mismo encuadre, el mismo tamaño de lienzo y la pieza en el mismo sitio**;
- solo cambia lo que se indica.

Si un estado sale más grande o desplazado, la pieza «salta» al cambiar en el juego.

## Fondos (1536 × 1024, sin transparencia)

La cámara es **idéntica a la del salón** para que la muñeca y las piezas aprobadas sirvan sin reescalar:
- la pared llega hasta y ≈ 505 y el **zócalo y el suelo empiezan en y ≈ 520**;
- **la ventana está en el mismo sitio** (x 664–1030, y 0–335, con su repisa), para que el día y la noche funcionen igual en
  toda la casa;
- la habitación está **vacía**: sin muebles, sin objetos y sin personajes (los muebles son piezas sueltas que la niña mueve).

| Archivo | Mensaje (tras las reglas comunes, adaptadas al fondo) |
| --- | --- |
| `fondo-cocina.png` | **Una cocina infantil vacía**, con la misma cámara, encuadre, suelo de madera y ventana grande en el centro que este salón (adjunto). Pared color crema; detrás de donde irá la encimera (a la izquierda), una franja de azulejos suaves verde menta y blanco que llega a la altura de la repisa de la ventana. Zócalo claro, suelo de tablas de madera como el del salón. Nada más: sin muebles, sin electrodomésticos, sin cuadros, sin texto. 1536 × 1024 px. |
| `fondo-bano.png` | **Un cuarto de baño infantil vacío**, con la misma cámara, encuadre y ventana grande en el centro que este salón (adjunto). Pared azul cielo muy clara con azulejos pastel azul y blanco hasta media altura. Zócalo blanco, suelo de madera clara o baldosas beis cálidas. Nada más: sin bañera, sin lavabo, sin váter, sin cuadros, sin texto. 1536 × 1024 px. |

## Cocina

Las medidas son reales, para la escala: la muñeca mide 1,10 m.

| N.º | Archivo | Medida | Mensaje (tras las reglas comunes) |
| --- | --- | --- | --- |
| 1 | `encimera.png` | 2,00 × 0,95 m | **Una encimera de cocina infantil con fregadero y tres armarios bajos**, de frente, con la **superficie de arriba visible y despejada** (encima se pone el frutero). Armarios azul pastel con tiradores redondos, grifo plateado curvo. |
| 2 | `horno.png` | 0,65 × 0,95 m | **Una cocinita con horno**: dos fogones arriba, tres mandos de colores y el horno con ventana de cristal y luz cálida dentro (vacío). Color melocotón claro. |
| 3 | `nevera-cerrada.png` y `nevera-abierta.png` | 0,70 × 1,55 m (abierta, con la puerta: 1,25 m) | **Una nevera alta de una puerta, redondeada y amable**, color azul muy claro. **Dos imágenes con el MISMO lienzo** (el ancho de la nevera abierta). La nevera ocupa el mismo sitio a la izquierda en las dos. Cerrada: la puerta cerrada y a la derecha nada (transparente). Abierta: la puerta abierta hacia la derecha y dentro, ordenado en tres baldas, **fruta (manzana, naranja), un cartón de leche, un bocadillo y un cuenco de cereales**. |
| 4 | `frutero.png` | 0,30 m de ancho | **Un frutero de cerámica crema con fruta variada** (manzanas, naranja, plátano, uvas). Se ve sobre la encimera. |
| 5 | `fruta-1.png`, `fruta-2.png`, `fruta-3.png` | 0,22 m (el plato) | **El mismo plato que este (adjunto) con fruta troceada**. Las tres imágenes iguales salvo la fruta: 1 = el plato lleno; 2 = a medias; 3 = el plato vacío con unas migas. |
| 6 | `bocadillo-1…3.png` | 0,22 m (el plato) | **El mismo plato con un bocadillo** de pan, lechuga, tomate y queso. 1 = entero; 2 = medio bocadillo con un mordisco; 3 = el plato vacío con migas. |
| 7 | `cereales-1…3.png` | 0,18 m | **Un cuenco de cereales con leche**, a juego con el plato (blanco con borde rosa). 1 = lleno; 2 = a medias; 3 = vacío con unas gotas. |
| 8 | `leche-1…3.png` | 0,08 m de ancho | **Un vaso de leche** de cristal, a juego con la taza. 1 = lleno; 2 = a medias; 3 = vacío. |

En la cocina ya se usan, sin dibujos nuevos:
- **la mesa, los cojines rosa y lila, los platos, las tazas y la tetera** del salón;
- **las galletas**, que ahora también se comen;
- **el osito y el conejito**.

## Baño

| N.º | Archivo | Medida | Mensaje (tras las reglas comunes) |
| --- | --- | --- | --- |
| 1 | `banera-abierta.png` y `banera-cerrada.png` | 1,65 × 1,95 m (con la barra de la cortina) | **Una bañera blanca con patitas doradas y una barra de cortina encima, con una cortina rosa pastel**. **Dos imágenes con el MISMO lienzo y la bañera en el mismo sitio.** Abierta: la cortina recogida a la izquierda y se ve la bañera **vacía de personas**, con agua azul y un poco de espuma. Cerrada: la cortina **corrida tapando toda la bañera**, con burbujas de jabón flotando por encima (mientras la muñeca se baña detrás; **no se dibuja a nadie**). |
| 2 | `lavabo.png` | 0,65 × 1,45 m | **Un lavabo blanco de pie con un espejo ovalado encima, una pastilla de jabón y un escalón infantil rosa delante**. Espejo con brillo suave, **sin reflejo dibujado**. |
| 3 | `inodoro-abierta.png` y `inodoro-cerrada.png` | 0,95 × 1,65 m (el rincón con su cortina) | **Un rincón con un váter infantil sencillo y amable (tapa bajada) y una barra con cortina verde menta**. **Dos imágenes con el MISMO lienzo.** Abierta: la cortina recogida a la izquierda y se ve el váter. Cerrada: la cortina corrida tapa todo el rincón (**no se dibuja a nadie**). |
| 4 | `toallero.png` | 0,50 × 0,90 m | **Un toallero de pie con una toalla rosa** doblada. |
| 5 | `patito.png` | 0,14 m de alto | **Un patito de goma amarillo**, de lado, mirando a la derecha. |
| 6 | `alfombrilla.png` | 1,00 m | **Una alfombrilla de baño ovalada azul clarito, plana en el suelo**, con la perspectiva del suelo del salón (como la alfombra aprobada). |

**No hacen falta dibujos** para:
- las burbujas del lavabo: las pone el juego;
- la espuma y el agua: ya están en la bañera.

## Posturas de la muñeca: no hacen falta para esta versión

Esta versión atiende las tres necesidades **sin posturas nuevas**. Así no se toca la muñeca de D-012:
- **comer:** de pie junto a la mesa, la comida pasa por sus tres estados;
- **bañarse e ir al baño:** detrás de la cortina;
- **lavarse las manos:** de pie en el lavabo, con burbujas.

Más adelante, si se aprueban, cada postura seguiría `docs/NORMA_VISUAL_MUNECA.md`: la misma cara y sus capas de ropa y
peinado, sin deformarla.

| Postura (futura, opcional) | Para |
| --- | --- |
| Sentada de frente (en un cojín) | Comer sentada a la mesa |
| Comiendo (sentada, una mano a la boca) | Hambre, más realista |
| En la bañera (cabeza, hombros y brazos fuera del agua, con espuma) | Ver el baño sin cortina |
| Lavándose las manos (de frente, manos juntas con espuma) | Lavabo, más realista |

## Cómo entran las ilustraciones (para quien programe)

1. Guardar las imágenes recibidas, sin modificar, en `recibidas/` de una copia nueva.
2. Prepararlas como el salón (`../prueba-salon-2026-11-07/preparar_piezas.py`):
   - transparencia y bordes limpios;
   - recorte y `mimundo/arte/medidas.js`.

   Para las piezas con estados hay que **recortar todos los estados con el mismo recuadro**, como hace aquí
   `guardar_estados()` en `preparar_maqueta.py`.
3. Con el mismo nombre en `medidas.js`, la pieza de verdad sustituye sola a la de maqueta.

   Cuando ya no quede ninguna pieza de maqueta:
   - se quita `maqueta/medidas-maqueta.js` de la página;
   - y la etiqueta «MAQUETA · DIBUJOS PROVISIONALES» desaparece.
4. Revisar con la lista de `docs/NORMA_VISUAL_MUNECA.md` y con la propietaria.
