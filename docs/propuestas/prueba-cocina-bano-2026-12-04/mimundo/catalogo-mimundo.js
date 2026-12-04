/* =====================================================================
   Mi Mundo · escenarios, catálogo y misiones (datos)
   ---------------------------------------------------------------------
   Escenarios: la habitación (D-033, aprobada en general) y el salón (D-034).
   «escena»: la escena del juego que ocupan (🛏️ habitación, 🏠 casa); «bg»: el color de los bordes;
   «sitioNuevo»: dónde aparece lo que se pone desde la bandeja; «saludo»: lo que dice la muñeca al tocarla.
   Cada uno con su fondo, la profundidad de su suelo (dónde mide la muñeca
   250 px), su zona de suelo, sus objetos del catálogo, sus misiones, lo que
   hay al empezar y su clave de datos.
   Cada objeto: id, nombre y su tamaño real para la escala, sin deformar
   (altoM o anchoM en metros; la muñeca mide 1,10 m) o una escala fija (la
   cama); su arte (arte/<id>.webp, con tamaño, recorte y punto de apoyo en
   arte/medidas.js). Un objeto SIN arte no aparece: no hay dibujos de relleno.
     · unico: solo uno; max: cuántos como mucho
     · contenedor / guardable: guardar cosas dentro (la cesta)
     · acostar: ancla para acostar a la muñeca (la cama)
     · plano: va siempre debajo de todo (la alfombra)
     · encima: sitios donde se ponen otras cosas, en píxeles de la imagen
       recibida, por tipo: «mesa» (la merienda), «peluche» (sentados),
       «cojin» (cojines de sofá). Lo que está encima se mueve con el mueble.
     · va: qué sitio busca al soltarlo encima de un mueble («mesa»,
       «peluche», «cojin»)
     · gratis (por defecto) o desbloqueo: { logros: n } (se propondrán aparte)
   Misiones: solo se ofrecen si todos sus objetos tienen arte y son gratis.
   Tipos: «meter» (guardar en un contenedor) y «poner» (cosas encima de un
   mueble y peluches sentados); más adelante, «encontrar» (pistas, parque).
   ===================================================================== */
/* Cocina y baño (D-041, 04/12/2026): dos habitaciones más de la casa 🏠 (Salón · Cocina · Baño, con su fila de botones),
   para atender el hambre, la higiene y las ganas de ir al baño. Sus piezas nuevas todavía no tienen ilustración: en la
   copia aislada se ven con DIBUJOS DE MAQUETA (maqueta/), con el mismo nombre que tendrá cada ilustración (PROMPTS.md).
   «estados»: la misma pieza con varios dibujos del mismo encuadre (nevera cerrada/abierta, cortina abierta/cerrada,
   comida llena / a medias / terminada); «como»: ocupa los sitios de otra pieza en la mesa (la comida, los de los platos;
   la leche, los de las tazas); «comida»: se come (sube el hambre «mas»); «accion»: lo que hace al tocarlo. */
/* Copia del salón (D-034, 07/11/2026): habitación (aprobada) + salón (pendiente de la prueba y la aprobación de la
   propietaria). En el juego, el salón ocupa la escena 🏠 «casa» de Mi Mundo. */
window.MM_CATALOGO = {
  escenarios: {
    habitacion: { nombre: 'Habitación', escena: 'habitacion', fondo: 'fondo', suelo0: 560, suelo: { x0: 90, x1: 1450, y0: 585, y1: 1005 }, clave: 'mm_habitacion2',
      bg: 'linear-gradient(#f6dcd0 0 55%,#d9924f 55%)', sitioNuevo: [760, 820], ventana: [692, 0, 1036, 330], saludo: '¡Qué bonita es mi habitación!',
      muneca: [1000, 860], objetos: ['cama', 'cesta', 'osito', 'pelota', 'cubos', 'cuento'], misiones: ['guardar-juguetes'],
      inicial: [{ id: 'cama', x: 416, y: 979 }] },
    salon: { nombre: 'Salón', escena: 'casa', sala: 'sofa', fondo: 'fondo-salon', suelo0: 520, suelo: { x0: 90, x1: 1450, y0: 545, y1: 1005 }, clave: 'mm_salon',
      bg: 'linear-gradient(#fbc89b 0 50%,#d9894a 50%)', sitioNuevo: [1050, 900], ventana: [664, 0, 1030, 335], saludo: '¡Qué bonito es el salón!',
      muneca: [1150, 800], objetos: ['sofa', 'mesa', 'estanteria', 'lampara', 'alfombra', 'cojin-rosa', 'cojin-lila', 'cojin-corazon', 'cojin-estrella',
        'plato', 'taza', 'tetera', 'galletas', 'conejito', 'osito'], misiones: ['merienda'],
      inicial: [{ id: 'alfombra', x: 805, y: 965 }, { id: 'sofa', x: 520, y: 640 }, { id: 'estanteria', x: 1300, y: 615 }, { id: 'lampara', x: 140, y: 650 },
        { id: 'mesa', x: 800, y: 860 }, { id: 'cojin-rosa', x: 575, y: 950 }, { id: 'cojin-lila', x: 1040, y: 950 }] },
    // la cocina y el baño (D-041): misma cámara que el salón (lienzo 1536 × 1024, suelo desde y ≈ 520) y la ventana en el centro
    cocina: { nombre: 'Cocina', escena: 'casa', sala: 'nevera-cerrada', fondo: 'fondo-cocina', suelo0: 520, suelo: { x0: 90, x1: 1450, y0: 545, y1: 1005 }, clave: 'mm_cocina',
      bg: 'linear-gradient(#fdf4de 0 50%,#d69a5e 50%)', sitioNuevo: [1050, 900], ventana: [664, 0, 1030, 335], saludo: '¡Qué bien huele!',
      muneca: [1080, 820], objetos: ['nevera', 'encimera', 'horno', 'frutero', 'mesa', 'cojin-rosa', 'cojin-lila', 'fruta', 'bocadillo', 'cereales', 'leche',
        'galletas', 'plato', 'taza', 'osito', 'conejito'], misiones: [],
      inicial: [{ id: 'encimera', x: 330, y: 600 }, { id: 'horno', x: 720, y: 600 }, { id: 'nevera', x: 1300, y: 620 }, { id: 'frutero', x: 0, y: 0, en: 'encimera' },
        { id: 'mesa', x: 800, y: 860 }, { id: 'cojin-rosa', x: 575, y: 950 }, { id: 'cojin-lila', x: 1040, y: 950 }] },
    bano: { nombre: 'Baño', escena: 'casa', sala: 'banera-abierta', fondo: 'fondo-bano', suelo0: 520, suelo: { x0: 90, x1: 1450, y0: 545, y1: 1005 }, clave: 'mm_bano',
      bg: 'linear-gradient(#e1f0fa 0 50%,#d8cabb 50%)', sitioNuevo: [700, 900], ventana: [664, 0, 1030, 335], saludo: '¡Qué limpio está!',
      muneca: [900, 830], objetos: ['banera', 'lavabo', 'inodoro', 'toallero', 'alfombrilla', 'patito', 'cesta'], misiones: [],
      inicial: [{ id: 'alfombrilla', x: 820, y: 900 }, { id: 'banera', x: 360, y: 770 }, { id: 'toallero', x: 820, y: 600 }, { id: 'lavabo', x: 1060, y: 640 },
        { id: 'inodoro', x: 1340, y: 650 }, { id: 'patito', x: 600, y: 930 }] },
  },
  objetos: [
    // ---------------- habitación ----------------
    { id: 'cama', nombre: 'Cama', unico: true, escala: 0.62, yRef: 979,
      capas: { detras: 'cama-detras', delante: 'cama-delante' }, acostar: { cx: 385, cy: 525, giro: -25, alto: 560 } },
    { id: 'cesta', nombre: 'Cesta', unico: true, contenedor: true, altoM: 0.40, capas: { detras: 'cesta' } },
    { id: 'osito', nombre: 'Osito', unico: true, guardable: true, va: 'peluche', altoM: 0.34, capas: { detras: 'osito' }, juego: { tipo: 'peluche', mas: 15, frases: ['¡Hola, osito!', '¡Te quiero, osito!'] } },
    { id: 'pelota', nombre: 'Pelota', unico: true, guardable: true, altoM: 0.26, capas: { detras: 'pelota' }, juego: { tipo: 'pelota', mas: 25, frases: ['¡A jugar!', '¡Bota, bota!', '¡Qué divertido!'] } },
    { id: 'cubos', nombre: 'Cubos', unico: true, guardable: true, altoM: 0.24, capas: { detras: 'cubos' }, juego: { tipo: 'cubos', mas: 20, frases: ['¡Qué colores!', '¡Rojo, azul y amarillo!'] } },
    { id: 'cuento', nombre: 'Cuento', unico: true, guardable: true, altoM: 0.20, capas: { detras: 'cuento' }, juego: { tipo: 'cuento', mas: 20, frases: [['Había una vez… 📖', 'Había una vez un osito que quería ver las estrellas…'], ['Había una vez… 📖', 'Érase una vez una casita llena de flores…'], ['Había una vez… 📖', 'Había una vez un conejito muy dormilón…']] } },
    // ---------------- salón ----------------
    { id: 'sofa', nombre: 'Sofá', unico: true, anchoM: 1.90, capas: { detras: 'sofa' }, juego: { tipo: 'cojin', necesidad: 'sueno', mas: 8, frases: ['¡Qué blandito!', '¡Qué sofá tan cómodo!'] },
      encima: { peluche: [[430, 545], [887, 545], [1345, 545]], cojin: [[300, 520], [1475, 520]] } },
    { id: 'mesa', nombre: 'Mesa', unico: true, anchoM: 0.85, capas: { detras: 'mesa' }, juego: { tipo: 'mesa', mas: 0, mision: 'merienda', frases: ['¿Ponemos la mesa?'] },
      // el tablero (elipse de centro 753,318 y radios 560 × 190); 3 platos delante, 3 tazas, la tetera y las galletas
      encima: { mesa: { plato: [[409, 390], [753, 436], [1097, 390]], taza: [[316, 286], [1190, 286], [809, 352]], tetera: [[613, 262]], galletas: [[932, 266]] } } },
    { id: 'estanteria', nombre: 'Estantería', unico: true, altoM: 1.00, capas: { detras: 'estanteria' }, juego: { tipo: 'cubos', mas: 10, frases: ['¡Cuántos libros!', '¡Qué casita tan bonita!'] } },
    { id: 'lampara', nombre: 'Lámpara', unico: true, altoM: 1.50, capas: { detras: 'lampara' },
      interruptor: true, luz: [512, 230, 650] },   // tocarla la enciende o la apaga (luz cálida, sobre todo de noche)
    { id: 'alfombra', nombre: 'Alfombra', unico: true, plano: true, anchoM: 2.00, capas: { detras: 'alfombra' } },
    { id: 'cojin-rosa', nombre: 'Cojín rosa', unico: true, anchoM: 0.50, capas: { detras: 'cojin-rosa' }, juego: { tipo: 'cojin', mas: 5, frases: ['¡Blandito!', '¡Qué suave!'] }, encima: { peluche: [[767, 440]] } },
    { id: 'cojin-lila', nombre: 'Cojín lila', unico: true, anchoM: 0.50, capas: { detras: 'cojin-lila' }, juego: { tipo: 'cojin', mas: 5, frases: ['¡Blandito!', '¡Qué suave!'] }, encima: { peluche: [[755, 460]] } },
    { id: 'cojin-corazon', nombre: 'Cojín corazón', unico: true, va: 'cojin', anchoM: 0.42, capas: { detras: 'cojin-corazon' }, juego: { tipo: 'cojin', mas: 5, frases: ['¡Un corazón!', '¡Qué suave!'] } },
    { id: 'cojin-estrella', nombre: 'Cojín estrella', unico: true, va: 'cojin', anchoM: 0.42, capas: { detras: 'cojin-estrella' }, juego: { tipo: 'cojin', mas: 5, frases: ['¡Una estrella!', '¡Qué suave!'] } },
    { id: 'plato', nombre: 'Plato', max: 6, va: 'mesa', anchoM: 0.22, capas: { detras: 'plato' }, juego: { tipo: 'peluche', mas: 3, frases: ['¡Un plato!', '¡Qué bonito!'] } },
    { id: 'taza', nombre: 'Taza', max: 6, va: 'mesa', anchoM: 0.16, capas: { detras: 'taza' }, juego: { tipo: 'peluche', mas: 3, frases: ['¡Una taza!', '¡Qué bonita!'] } },
    { id: 'tetera', nombre: 'Tetera', unico: true, va: 'mesa', anchoM: 0.26, capas: { detras: 'tetera' }, juego: { tipo: 'peluche', mas: 3, frases: ['¡La tetera!', '¡Qué bonita!'] } },
    { id: 'galletas', nombre: 'Galletas', unico: true, va: 'mesa', anchoM: 0.24, capas: { detras: 'galletas' }, juego: { tipo: 'peluche', mas: 3, frases: ['¡Qué rico!', '¡Mmm, galletas!'] },
      comida: { mas: 15 } },   // (D-041) se pueden comer: sube el hambre (en la merienda del salón, sin misión en marcha, también)
    { id: 'conejito', nombre: 'Conejito', unico: true, va: 'peluche', altoM: 0.36, capas: { detras: 'conejito' }, juego: { tipo: 'peluche', mas: 15, frases: ['¡Hola, conejito!', '¡Qué orejas!'] } },
    // ---------------- cocina (D-041) ----------------
    { id: 'nevera', nombre: 'Nevera', unico: true, anchoM: 1.25, estados: ['nevera-cerrada', 'nevera-abierta'], juego: { tipo: 'nevera', frases: ['¿Qué comemos?'] } },
    { id: 'encimera', nombre: 'Encimera', unico: true, anchoM: 2.00, capas: { detras: 'encimera' }, juego: { tipo: 'fregar', frases: ['¡A fregar!', '¡Todo limpio!'] },
      encima: { encimera: [[110, 40], [700, 40]] } },
    { id: 'horno', nombre: 'Horno', unico: true, anchoM: 0.65, capas: { detras: 'horno' }, juego: { tipo: 'horno', frases: ['¡Galletas al horno!'] } },
    { id: 'frutero', nombre: 'Frutero', unico: true, va: 'encimera', anchoM: 0.30, capas: { detras: 'frutero' }, juego: { tipo: 'frutero', frases: ['¡Fruta!'] } },
    { id: 'fruta', nombre: 'Fruta', max: 3, va: 'mesa', como: 'plato', anchoM: 0.22, estados: ['fruta-1', 'fruta-2', 'fruta-3'], comida: { mas: 30, frases: ['¡Ñam!', '¡Qué rica la fruta!'] } },
    { id: 'bocadillo', nombre: 'Bocadillo', max: 3, va: 'mesa', como: 'plato', anchoM: 0.22, estados: ['bocadillo-1', 'bocadillo-2', 'bocadillo-3'], comida: { mas: 35, frases: ['¡Ñam!', '¡Qué bocadillo tan rico!'] } },
    { id: 'cereales', nombre: 'Cereales', max: 3, va: 'mesa', como: 'plato', anchoM: 0.18, estados: ['cereales-1', 'cereales-2', 'cereales-3'], comida: { mas: 30, frases: ['¡Ñam!', '¡Crujientes!'] } },
    { id: 'leche', nombre: 'Leche', max: 3, va: 'mesa', como: 'taza', anchoM: 0.08, estados: ['leche-1', 'leche-2', 'leche-3'], comida: { mas: 15, frases: ['¡Glu, glu!', '¡Qué fresquita!'] } },
    // ---------------- baño (D-041): sin posturas nuevas (la cortina se cierra mientras se baña o va al baño) ----------------
    { id: 'banera', nombre: 'Bañera', unico: true, anchoM: 1.65, estados: ['banera-abierta', 'banera-cerrada'], juego: { tipo: 'banera', necesidad: 'higiene', mas: 70, frases: ['¡Qué limpia!', '¡Qué bien huelo!'] } },
    { id: 'lavabo', nombre: 'Lavabo', unico: true, anchoM: 0.65, capas: { detras: 'lavabo' }, juego: { tipo: 'lavabo', necesidad: 'higiene', mas: 30, frases: ['¡Manos limpias!', '¡Agua fresquita!'] } },
    { id: 'inodoro', nombre: 'Váter', unico: true, anchoM: 0.95, estados: ['inodoro-abierta', 'inodoro-cerrada'], juego: { tipo: 'inodoro', necesidad: 'bano', mas: 100, frases: ['¡Ya está!'] } },
    { id: 'toallero', nombre: 'Toalla', unico: true, anchoM: 0.50, capas: { detras: 'toallero' }, juego: { tipo: 'toalla', necesidad: 'higiene', mas: 5, frases: ['¡Sequita!', '¡Qué suave!'] } },
    { id: 'alfombrilla', nombre: 'Alfombrilla', unico: true, plano: true, anchoM: 1.00, capas: { detras: 'alfombrilla' } },
    { id: 'patito', nombre: 'Patito', unico: true, guardable: true, altoM: 0.14, capas: { detras: 'patito' }, juego: { tipo: 'peluche', mas: 15, frases: ['¡Cua, cua!', '¡Hola, patito!'] } },
  ],
  // Necesidades (D-037): solo se activan si hay un objeto ilustrado para atenderlas (y no son «pendiente»). Bajan despacio y solo mientras se
  // juega en Mi Mundo (por segundo: «baja»; de noche, ×«noche»), nunca por debajo de «minimo»; avisan una vez al bajar de
  // «umbral» y no vuelven a avisar hasta subir de «rearme». «icono»: la pieza ilustrada que se ve en el aviso.
  necesidades: [
    { id: 'sueno', nombre: 'Sueño', icono: 'cama-detras', objetos: ['cama'], baja: 0.067, noche: 2, recupera: 2.5, minimo: 15, umbral: 35, rearme: 60,
      avisos: ['Tengo sueño'], noche_aviso: '¡A dormir!',
      bien: 'No tengo sueño', regular: 'Tengo un poco de sueño', donde: 'La cama está en la habitación 🛏️' },
    { id: 'diversion', nombre: 'Diversión', icono: 'pelota', objetos: ['pelota', 'cubos', 'cuento', 'osito', 'conejito'], baja: 0.1, minimo: 15, umbral: 35, rearme: 60,
      avisos: ['¿Jugamos?', 'Quiero jugar'],
      bien: '¡Me lo paso genial!', regular: 'Quiero jugar un poco', donde: 'Los juguetes están abajo 👇' },
    // (D-041) hambre, higiene y ganas de ir al baño: se activan solas cuando su habitación («escenario») y algún objeto para
    // atenderlas tienen dibujo; mientras no, siguen inactivas (en el juego publicado, hasta que lleguen las ilustraciones).
    // Las ganas de ir al baño bajan más despacio, y su aviso es amable.
    { id: 'hambre', nombre: 'Hambre', escenario: 'cocina', icono: 'fruta-1', objetos: ['nevera', 'frutero', 'fruta', 'bocadillo', 'cereales', 'leche', 'galletas'],
      baja: 0.08, minimo: 15, umbral: 35, rearme: 60, avisos: ['Tengo hambre', '¿Comemos algo?'],
      bien: '¡Estoy llena!', regular: 'Tengo un poco de hambre', donde: 'La comida está en la cocina' },
    { id: 'higiene', nombre: 'Higiene', escenario: 'bano', icono: 'banera-abierta', objetos: ['banera', 'lavabo'],
      baja: 0.06, minimo: 15, umbral: 35, rearme: 60, avisos: ['¿Me bañas?', 'Quiero lavarme'],
      bien: '¡Estoy limpia!', regular: 'Me lavo un poco', donde: 'La bañera está en el baño' },
    { id: 'bano', nombre: 'Ir al baño', escenario: 'bano', icono: 'inodoro-abierta', objetos: ['inodoro'],
      baja: 0.045, minimo: 15, umbral: 35, rearme: 60, avisos: ['Necesito ir al baño'],
      bien: 'No necesito ir al baño', regular: 'Luego iré al baño', donde: 'El váter está en el baño' },
  ],
  misiones: [
    { id: 'guardar-juguetes', titulo: 'Guarda los juguetes',
      inicio: 'Guarda los juguetes en la cesta.',
      objetivo: { tipo: 'meter', contenedor: 'cesta', objetos: ['osito', 'pelota', 'cubos', 'cuento'] },
      // dónde aparecen los juguetes y la cesta: juntos, en el suelo libre a la derecha de la cama, para que en el iPhone
      // en vertical quepan en la pantalla (la cámara mira a «foco» durante la misión); la muñeca se aparta a «sitioMuneca»
      sitios: [[1100, 1000], [1180, 800], [1240, 960], [1380, 990], [1120, 870], [1440, 880], [1300, 1005]], sitioContenedor: [1330, 760],
      foco: [1260, 880], sitioMuneca: [990, 955],
      // una instrucción cada vez (D-038): el paso siguiente, con su dibujo y su voz
      pasos: { osito: 'Guarda el osito', pelota: 'Guarda la pelota', cubos: 'Guarda los cubos', cuento: 'Guarda el cuento' },
      bien: ['¡Muy bien!', '¡Genial!', '¡A la cesta!', '¡Así se hace!'],
      fin: '¡Todo recogido!', premio: { estrellas: 1 } },
    { id: 'merienda', titulo: 'Prepara la merienda',
      inicio: 'Pon la mesa para tres.',
      // exactamente 3 platos y 3 tazas (la mesa tiene 3 sitios de cada), la tetera y las galletas; dos invitados sentados
      objetivo: { tipo: 'poner', mueble: 'mesa', cosas: { plato: 3, taza: 3, tetera: 1, galletas: 1 }, sentar: ['osito', 'conejito'], asientos: ['cojin-rosa', 'cojin-lila', 'sofa'] },
      // al empezar se prepara la mesa: la mesa y los dos cojines de suelo van a su sitio (con lo que tengan encima no: todo
      // lo de la merienda baja al suelo, delante, y los invitados esperan detrás, a los lados); la muñeca, detrás de la mesa.
      // Todo cabe en el iPhone en vertical: la cámara mira a «foco» y, en pantallas estrechas, se abre hasta ver «vista»
      // (de x0 a x1) entera
      sitios: [[565, 1003], [683, 1003], [801, 1003], [919, 1003], [1037, 1003], [732, 962], [818, 962], [904, 962]],
      sitiosInvitados: [[560, 770], [1095, 770]], sitioMueble: [800, 860], sitiosAsientos: [[575, 950], [1040, 950]],
      foco: [830, 800], vista: [480, 1180], sitioMuneca: [830, 700],
      pasos: { plato: 'Pon un plato', taza: 'Pon una taza', tetera: 'Pon la tetera', galletas: 'Pon las galletas', osito: 'Sienta al osito', conejito: 'Sienta al conejito' },
      bien: ['¡Muy bien!', '¡Qué bonito!', '¡Perfecto!', '¡Eso es!'],
      fin: '¡A merendar!', premio: { estrellas: 1 } },
  ],
};
