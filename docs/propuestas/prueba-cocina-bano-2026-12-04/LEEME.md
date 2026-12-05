# Mi Mundo · cocina y baño: copia aislada (D-041 · 04/12/2026)

**05/12/2026:** la propietaria aprueba en general el funcionamiento («La prueba de cocina y baño está bien»), sin dar por
revisados todos los casos. Las ilustraciones definitivas quedan pendientes. El paso siguiente es una imagen completa de cada
habitación, para revisarla antes de generar las piezas: [`imagenes-completas/LEEME.md`](imagenes-completas/LEEME.md).

**Copia de pruebas, sin publicar.** No es el juego de Amaia:
- sus datos llevan el prefijo `cob1:`;
- se ve la etiqueta «PRUEBA COCINA».

**Dónde está:**
- en el iPhone o iPad, siempre en la versión de pruebas (`docs/VERSION_DE_PRUEBAS.md`):
  <https://raw.githack.com/LaPiazzaAndorra/mis-juegos/avatar-creador/docs/propuestas/prueba-cocina-bano-2026-12-04/index.html>
- en el ordenador: `python3 -m http.server 8765` desde la raíz, y
  `http://localhost:8765/docs/propuestas/prueba-cocina-bano-2026-12-04/index.html`.

**Qué es:**
- Es lo publicado en `main` (`90f78b8`: Pensar, Mi Mundo y la norma de lectura).
- Solo cambia Mi Mundo: la casa tiene **Salón · Cocina · Baño**.
- La cocina y el baño usan **dibujos de maqueta** (formas planas, con la etiqueta «MAQUETA · DIBUJOS PROVISIONALES»), para
  probar la distribución y las interacciones antes de encargar las ilustraciones.

  Los mensajes para generarlas están en [`PROMPTS.md`](PROMPTS.md).

Esta copia sustituye a la parte programable de la propuesta del 15/11 (`../mimundo-cocina-bano-2026-11-16/`). Con respecto a
ella hay un cambio importante: **ya no hacen falta posturas nuevas de la muñeca** (ver «Higiene»).

## Distribución

La misma cámara que el salón aprobado:
- lienzo de 1536 × 1024;
- el suelo empieza en y ≈ 520;
- la misma ventana en el centro.

| Cocina | Baño |
| --- | --- |
| ![Cocina](capturas/ipad-cocina.png) | ![Baño](capturas/ipad-bano.png) |

En `capturas/` también están las del iPhone apaisado. Posiciones de partida (x, y del pie de cada pieza en el lienzo); la
niña puede moverlo todo, como en el salón.

| Cocina | Sitio | Baño | Sitio |
| --- | --- | --- | --- |
| Encimera con fregadero (frutero encima) | 330, 600 · izquierda, contra la pared | Bañera con cortina | 360, 770 · izquierda |
| Horno | 720, 600 · bajo la ventana | Toallero | 820, 600 · bajo la ventana |
| Nevera | 1300, 620 · derecha | Lavabo con espejo y escalón | 1060, 640 |
| Mesa (la del salón) | 800, 860 · centro | Rincón del váter con cortina | 1340, 650 · derecha |
| Cojines rosa y lila | 575 y 1040, 950 · a los lados de la mesa | Alfombrilla | 820, 900 · centro |
| La muñeca | 1080, 820 | Patito | 600, 930 |

Desde la bandeja también se pueden poner en la cocina:
- platos, tazas, tetera y galletas;
- osito y conejito;
- fruta, bocadillo, cereales y leche.

## Cómo se cambia de habitación

Dentro de 🏠 hay una fila de botones con dibujo: **SALÓN · COCINA · BAÑO**.
- Son botones grandes, de al menos 56 px y en MAYÚSCULAS.
- Están en la bandeja, **fuera de la escena**, para que no tapen nada.

Qué se guarda:
- Cada habitación guarda su distribución en su propia clave: `mm_salon`, `mm_cocina` y `mm_bano`.
- Al volver, se abre la última habitación (`mm_casa`).
- Todas llevan el prefijo `mm_`, así que entran solas en la copia de seguridad.

Una habitación **solo aparece si su fondo tiene dibujo**. Sin dibujos, Mi Mundo es exactamente el publicado.

## Interacciones

| Tocar | Qué pasa | Sube |
| --- | --- | --- |
| **Nevera** | Va, se abre (dibujo «abierta») y pregunta «¿QUÉ COMEMOS?» con 4 botones con dibujo: FRUTA, BOCADILLO, CEREALES, LECHE. Lo elegido va a la mesa, al sitio de un plato o de una taza; la nevera se cierra y se lo come. | — |
| **Comida** (en la mesa) | Va a la mesa y se la come en **tres bocados**. Pasa por sus tres dibujos: lleno, a medias y terminado. «¡ÑAM!». Si ya está llena (95 o más): «¡ESTOY LLENA!» y no come. Tocar un plato terminado lo recoge. | Hambre: fruta +30, bocadillo +35, cereales +30, leche +15, galletas +15 |
| **Frutero** | «¡FRUTA!»: pone un plato de fruta en la mesa y se lo come. | Hambre +30 |
| **Horno** | «¡GALLETAS AL HORNO!» Al rato salen unas galletas en la mesa (si no había ya). | — (al comerlas, +15) |
| **Encimera** (fregadero) | Burbujas, y se recogen los platos terminados: «¡TODO LIMPIO!». | — |
| **Váter** | Va, **se cierra la cortina** y la muñeca no se ve. Suena la cisterna, se abre y dice «¡YA ESTÁ!». Después propone «¡AHORA, A LAVARSE LAS MANOS!». | Ir al baño +100 |
| **Bañera** | Va, **se cierra la cortina** y salen burbujas por encima: «¡AL AGUA!». Se abre: «¡QUÉ LIMPIA!». Si el patito está en el baño, también se divierte. | Higiene +70 (diversión +10 con el patito) |
| **Lavabo** | De pie delante: agua y burbujas, «¡MANOS LIMPIAS!». | Higiene +30 |
| **Toalla** | «¡SEQUITA!» | Higiene +5 |
| **Patito** | «¡CUA, CUA!» Se puede guardar, como los juguetes. | Diversión +15 |

Si se toca el suelo o se arrastra a la muñeca mientras está detrás de una cortina, sale enseguida y no sube nada: el último
toque gana, como en el resto de Mi Mundo.

### Higiene sin posturas nuevas

La propuesta del 15/11 pedía posturas de «en la bañera» y «lavándose las manos». Esta versión no las necesita:
- **La bañera lleva cortina**, como el váter: mientras se baña, la cortina está cerrada y no se ve a la muñeca. No hace falta
  dibujarla dentro del agua ni cambiarle la ropa.
- **En el lavabo** está de pie delante, como cuando juega con los muebles; las burbujas las pone el juego.

Así **no se toca la muñeca de D-012**. Las posturas quedan como mejora opcional, en `PROMPTS.md`.

## Necesidades (las mismas reglas que sueño y diversión, D-037)

| Necesidad | Icono | Se atiende en | Baja (por segundo jugando) | Aviso |
| --- | --- | --- | --- | --- |
| Hambre | plato de fruta | Cocina | 0,08 | «TENGO HAMBRE» · «¿COMEMOS ALGO?» |
| Higiene | bañera | Baño | 0,06 | «¿ME BAÑAS?» · «QUIERO LAVARME» |
| Ir al baño | váter | Baño | 0,045 (la más lenta) | «NECESITO IR AL BAÑO» |

Las tres necesidades:
- **Se activan solas cuando pueden atenderse**, es decir, cuando su habitación tiene fondo dibujado y hay al menos un objeto
  con dibujo para atenderlas. Sin dibujos están **inactivas**: no bajan, no avisan y no se ven.
- Bajan solo mientras se juega en Mi Mundo y nunca de 15.
- Avisan una vez al bajar de 35, con un máximo de un aviso cada 90 s, y no vuelven a avisar hasta subir de 60.
- Nada castiga ni quita premios.

Si el aviso es de otra habitación (por ejemplo, el hambre estando en el baño), al tocarlo se va a esa habitación y la muñeca
se acerca a lo que la atiende.

Todos los textos para la niña siguen D-038:
- en MAYÚSCULAS (la capa de lectura común), cortos, con dibujo y voz;
- los botones, de al menos 56 px y con letra de 16 px o más.

## Cómo está hecho (piezas nuevas del motor)

En `mimundo/`, copiados de la copia de cuidar y ampliados:

**`catalogo-mimundo.js`**
- Los escenarios `cocina` y `bano`, sus objetos y las tres necesidades.
- Pieza **`estados`**: varios dibujos con el mismo encuadre; el estado se guarda en `it.estado`.
- Pieza **`como`**: la comida ocupa el sitio de un plato o de una taza en la mesa.
- Pieza **`comida`**: cuánto sube y sus frases.
- Pieza **`en`**: lo que empieza encima de un mueble, como el frutero en la encimera.

**`mimundo.js`**
- Las habitaciones de la casa (`mm_casa`).
- Las acciones por tipo (`ACCIONES`): nevera, frutero, horno, fregar, lavabo, bañera, váter y toalla.
- Comer, la cortina y las burbujas.
- La etiqueta de maqueta.
- Funciones de prueba: `MM.salas()`, `MM.cambiarSala()`, `MM.avisar()` y `MM.maqueta()`.

**`mimundo.css`**
- Los botones de habitación.
- El panel de comida.
- Las burbujas.
- La etiqueta de maqueta.

**`medidas.js`** apunta al arte aprobado de la copia de cuidar, sin copiarlo.

**`maqueta/`**
- Los 27 dibujos provisionales y su `medidas-maqueta.js`, que solo rellena lo que no tiene dibujo aprobado.
- Los genera `preparar_maqueta.py`.
- **Nunca se publican** ni entran en `arte/originales/`.

**`preparar_copia.py`** genera:
- `index.html`;
- `aislamiento.js` (`cob1:`);
- `manifest.json`, `progreso.js` y `logros.js`.

Comprueba también que la página es igual a la prueba conjunta salvo la carpeta, el título y Mi Mundo.

## Pruebas hechas (04/12/2026, en el entorno de Claude)

Las pruebas usan Chromium con toques de dedo reales (CDP) y WebKit (el motor de Safari) en Linux.
- `node docs/propuestas/prueba-cocina-bano-2026-12-04/prueba-cocina-bano.js` → **22/22**:
  - sin dibujos: solo el salón, sin botones y las necesidades nuevas inactivas;
  - con dibujos: tres habitaciones y cinco necesidades;
  - el salón no cambia;
  - los botones;
  - la nevera, comer en tres bocados, el plato recogido, «¡ESTOY LLENA!» y el horno;
  - el váter y la bañera con cortina, el lavabo, y el toque que interrumpe;
  - el aviso que lleva a la cocina;
  - recargar conserva cada habitación;
  - el aislamiento `cob1:`;
  - la habitación, sin botones;
  - ningún error.
- Prueba táctil general sobre la copia: **14/14**.
- `prueba-lectura.js`: **16/16**.
- WebKit:
  - todos los muebles del salón se mueven y responden;
  - frutero (hambre 40 → 69), váter (→ 100) y bañera (→ 100), con todas las imágenes cargadas y sin errores.

**No se ha probado en un iPhone o iPad real ni en la app instalada.** Queda pendiente, en la versión de pruebas (nunca en la
app de Amaia).

## Qué falta

1. ~~Que la propietaria revise la distribución y las interacciones con la maqueta~~: **aprobado en general** el 05/12, sin
   dar por revisados todos los casos.
2. Generar y revisar una imagen completa de la cocina y otra del baño (`imagenes-completas/LEEME.md`).
3. Con esas imágenes aprobadas, generar las 27 piezas (`PROMPTS.md`) y prepararlas: recorte común para los estados,
   comprobador y revisión visual.
4. Probar con el arte de verdad: iPhone, guardar y reabrir, copia de seguridad, sin conexión.
5. Solo entonces, con aprobación expresa, integrarlo en el juego publicado.

   Habrá que:
   - añadir los archivos a `sw.js` y subir su versión;
   - quitar la maqueta.
