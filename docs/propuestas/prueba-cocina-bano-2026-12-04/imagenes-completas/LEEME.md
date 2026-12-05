# Paso 1 · Una imagen completa de la cocina y otra del baño (05/12/2026, D-041)

La propietaria aprobó en general el funcionamiento de la cocina y el baño (05/12), sin dar por revisados todos los casos.
Antes de generar las piezas separadas (`../PROMPTS.md`), se crea **una imagen completa de cada habitación**:
- sirve para revisar y aprobar el estilo, los colores y la distribución de cada habitación de un vistazo;
- después, las piezas separadas se generan **a partir de esa imagen aprobada**, para que todo combine.

Estas dos imágenes **no entran en el juego**: el juego necesita el fondo vacío y cada mueble por separado. Se guardan sin
modificar en `recibidas/` como referencia. Nada se publica.

## Qué adjuntar al pedir cada imagen

| Archivo | Para qué |
| --- | --- |
| `referencia-estilo-salon.jpg` (esta carpeta) | **Estilo, cámara y luz.** Es el salón aprobado montado en el juego con sus piezas de verdad. |
| `../../prueba-mimundo-2026-11-04/mimundo/arte/fondo.webp` | El estilo de la habitación aprobada. |
| `referencia-distribucion-cocina.png` o `referencia-distribucion-bano.png` (esta carpeta) | **Solo la distribución y el tamaño de cada mueble.** Son los dibujos provisionales de la maqueta, con las mismas medidas y sitios que el juego: **no hay que copiar su estilo**. |

## Mensaje para la cocina

> Te adjunto tres imágenes. La primera es nuestro **salón aprobado** y la segunda, nuestra **habitación aprobada**: copia
> exactamente su estilo (ilustración infantil suave y cálida, colores pastel, contornos limpios, texturas delicadas), su
> cámara y su luz. La tercera es **solo un esquema de distribución**: usa sus sitios y tamaños, pero no su estilo.
>
> Dibuja **una cocina infantil acogedora vista igual que el salón**: de frente y un poco desde arriba, formato apaisado
> **1536 × 1024 px**. La unión de la pared y el suelo está a media altura, como en el salón. La **ventana grande con cortinas
> está en el centro de la pared, en el mismo sitio y tamaño que en el salón**. La luz cálida entra por ella y deja reflejos
> suaves en el suelo.
>
> - Pared color crema con azulejos suaves verde menta y blanco en la parte baja, a lo largo de toda la pared; algún detalle
>   sencillo en la pared (un cuadro o una balda con tarros), lejos de los muebles.
> - Suelo de tablas de madera como el del salón.
> - **Izquierda, contra la pared:** una encimera infantil de unos 2 m de largo con fregadero, grifo plateado curvo y tres
>   armarios bajos azul pastel con tiradores redondos. Encima, solo **un frutero de cerámica crema con fruta**, cerca del
>   extremo izquierdo; el resto de la encimera, despejado.
> - **Debajo de la ventana:** una cocinita con horno, color melocotón, con dos fogones, tres mandos de colores y el horno con
>   cristal y luz cálida dentro, **con la puerta cerrada**.
> - **Derecha, contra la pared:** una nevera alta de una puerta, redondeada y amable, azul muy claro, **cerrada**.
> - **En el centro, más adelante:** **la misma mesa redonda baja de madera del salón** y, delante a los lados, **los mismos
>   dos pufs del salón, rosa y lila**.
> - Deja **suelo libre** delante y entre los muebles: ahí jugará la muñeca. La muñeca mide como dos tercios de la altura de
>   la nevera.
>
> Muy importante, porque después cada mueble se separará en una pieza aparte:
> - Ningún mueble tapa a otro: deja un poco de espacio entre ellos.
> - Todos apoyan en el suelo y se ven enteros.
> - Nada de muebles colgados de la pared.
> - Sin personas, sin personajes, sin muñeca y sin animales.
> - Sin texto, sin letras y sin marca de agua.

## Mensaje para el baño

> Te adjunto tres imágenes. La primera es nuestro **salón aprobado** y la segunda, nuestra **habitación aprobada**: copia
> exactamente su estilo (ilustración infantil suave y cálida, colores pastel, contornos limpios, texturas delicadas), su
> cámara y su luz. La tercera es **solo un esquema de distribución**: usa sus sitios y tamaños, pero no su estilo.
>
> Dibuja **un cuarto de baño infantil acogedor visto igual que el salón**: de frente y un poco desde arriba, formato
> apaisado **1536 × 1024 px**. La unión de la pared y el suelo está a media altura, como en el salón. La **ventana grande está
> en el centro de la pared, en el mismo sitio y tamaño que en el salón** (con visillos o un estor ligero). La luz cálida
> entra por ella.
>
> - Pared azul cielo muy clara con azulejos pastel azul y blanco hasta media altura, a lo largo de toda la pared.
> - Suelo de madera clara o baldosas beis cálidas.
> - **Izquierda:** una bañera blanca con patitas doradas, de unos 1,65 m. Encima, una barra con una **cortina rosa pastel
>   recogida a la izquierda**, de modo que se ve la bañera con agua azul y un poco de espuma.
> - **Debajo de la ventana:** un toallero de pie con una toalla rosa.
> - **A su derecha:** un lavabo blanco de pie, con un espejo ovalado unido encima, una pastilla de jabón y un escalón
>   infantil rosa delante. El espejo tiene un brillo suave, sin reflejo dibujado.
> - **Derecha, en el rincón:** un váter infantil sencillo y amable con la tapa bajada. Al lado tiene su propia barra de pie
>   con una **cortina verde menta recogida a la izquierda**.
> - **Delante, en el centro:** una alfombrilla de baño ovalada azul clarito, plana en el suelo, y un patito de goma amarillo
>   en el suelo.
> - Deja **suelo libre** delante: ahí jugará la muñeca. La muñeca mide algo más de la mitad de la altura de la barra de la
>   cortina de la bañera.
>
> Muy importante, porque después cada pieza se separará aparte:
> - Ninguna pieza tapa a otra: deja un poco de espacio entre ellas.
> - Todas apoyan en el suelo y se ven enteras.
> - Nada de muebles colgados de la pared: el espejo va unido al lavabo y las barras de las cortinas, a la bañera y al
>   rincón del váter.
> - Sin personas, sin personajes, sin muñeca y sin animales.
> - Sin texto, sin letras y sin marca de agua.

## Qué revisaremos en cada imagen (antes de pasar a las piezas)

1. **Estilo:** parece de la misma casa que el salón y la habitación (colores, acabado y luz).
2. **Cámara:** de frente y un poco desde arriba. La unión de pared y suelo está a la misma altura que en el salón, y la
   ventana en el mismo sitio, para que el día y la noche funcionen igual.
3. **Tamaños:** coherentes con la muñeca (1,10 m) y con la mesa y los pufs aprobados.
4. **Separables:**
   - ninguna pieza tapa a otra;
   - nada importante queda cortado por el borde;
   - nada pegado a la pared que tenga que moverse.
5. **Sin personajes ni texto.**

Cuando se aprueben, la imagen aprobada se adjunta a cada mensaje de `../PROMPTS.md` («con exactamente el mismo estilo y
colores que esta cocina o este baño»). Así se generan:
- el fondo vacío;
- cada pieza por separado, con fondo transparente;
- los estados (nevera abierta, comida, cortinas cerradas).
