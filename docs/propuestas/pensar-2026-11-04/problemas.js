/* =====================================================================
   Problemas · Contar avanzado (copia aislada de Pensar, 6.ª entrega, 04/12/2026) · menú Pensar
   Cuatro tipos de problema, cada uno con 4 niveles que se eligen directamente (como en Retos):
     1. Dos pasos         dos cambios seguidos; ¿cuántos había al principio? (al revés); comparar y juntar.
     2. Repartir          repartir por igual en platos; lo que sobra; de cabeza; ¿cuántos había?
     3. Hacer grupos      ¿cuántos grupos?; ¿cuántos sobran?; cajas cerradas (en total); ¿cuántas cajas hacen falta?
     4. ¿Falta o sobra?   emparejar; sin emparejar; 2 para cada uno; platos llenos.
   Cada problema se cuenta con tarjetas (dibujo + número en cifra + palabra corta) y con voz (tocar una tarjeta o el
   mensaje lo lee). Las opciones incluyen los errores típicos (quedarse en el primer paso, sumar en vez de restar…).
   AYUDAS SOLO SI LAS PIDE: un error no da pistas ni quita nada (solo «Ese no»); la 💡 da ayudas cada vez más
   concretas (qué mirar primero → el resultado del primer paso → los dibujos para contar o repartir tocando).
   En los niveles 1 y 2 de Repartir, Grupos y ¿Falta o sobra? la mesa con los dibujos está abierta desde el principio
   (para hacerlo tocando); en los demás se piensa de cabeza y la mesa solo sale con la 💡.
   Sin cronómetro ni castigos; +1 ⭐ por problema resuelto (como un acierto); sin logros nuevos.
   Recuerda el último tipo y el nivel de cada uno: clave nueva «lv_problemas» (no toca ninguna otra).
   Norma de lectura (D-038): lo que se lee, en MAYÚSCULAS y corto, números en cifra; la voz, en frases normales.
   Necesita pensar.js (PENSAR_UTIL), dibujos.js y retos.css (tarjetas de la lista, mensaje con altavoz y botones).
   ===================================================================== */
(function () {
  'use strict';
  const U = window.PENSAR_UTIL, DB = window.DIBUJOS, { barra } = U;
  const M = t => String(t).toLocaleUpperCase('es');
  const rnd = n => Math.floor(Math.random() * n), entre = (a, b) => a + rnd(b - a + 1);
  const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const MENOS = '−';   // signo menos de verdad (se lee mejor que el guion)

  /* ---------- palabras ---------- */
  const f = id => DB[id].g === 'f';
  const nom = (n, id) => n === 1 ? DB[id].s : DB[id].p;
  const cant = (n, id) => `${n === 1 ? (f(id) ? 'una' : 'un') : n} ${nom(n, id)}`;          // «una fresa», «3 fresas»
  const cuant = id => f(id) ? 'cuántas' : 'cuántos';
  const CUANT = id => M(cuant(id));
  const el = id => (f(id) ? 'la ' : 'el ') + DB[id].s;                                       // «el osito»
  const SEVAN = { comer: ['se come', 'se comen', 'Se comen'], volar: ['se va volando', 'se van volando', 'Se van'], nadar: ['se va nadando', 'se van nadando', 'Se van'], casa: ['se va a casa', 'se van a casa', 'Se van'], esconder: ['se esconde', 'se esconden', 'Se van'] };
  const seVan = (n, id) => `${n === 1 ? SEVAN[DB[id].ir][0] : SEVAN[DB[id].ir][1]} ${n === 1 ? (f(id) ? 'una' : 'uno') : n}`;
  const llegan = (n, id) => n === 1 ? `llega ${f(id) ? 'una' : 'uno'} más` : `llegan ${n} más`;
  const may = t => t.charAt(0).toUpperCase() + t.slice(1);

  /* ---------- dibujos ---------- */
  const dib = id => `<span class="pbDib">${DB[id].svg}</span>`;
  const PLATO = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="45" ry="24" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="50" cy="58" rx="29" ry="13" fill="#f1ecf8" stroke="${INK}" stroke-width="3"/></svg>`;
  const CAJA = `<svg viewBox="0 0 100 100"><path d="M14 40H86V86H14Z" fill="#ffd9a8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M8 26H92V42H8Z" fill="#ffb84d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M42 54H58" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>`;
  const GRUPO = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="44" ry="38" fill="#efe6ff" stroke="#7a5cff" stroke-width="5" stroke-dasharray="10 7"/></svg>`;
  const objeto = id => ({ plato: PLATO, caja: CAJA, grupo: GRUPO }[id] ? `<span class="pbDib">${{ plato: PLATO, caja: CAJA, grupo: GRUPO }[id]}</span>` : dib(id));
  const ICO = {
    otro: `<svg viewBox="0 0 100 100"><path d="M30 18L80 50L30 82Z" fill="#ffd46b" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`,
    reset: `<svg viewBox="0 0 100 100"><path d="M74 30A32 32 0 1 0 82 56" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M62 14L80 30L58 40Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></svg>`,
    sobran: `<svg viewBox="0 0 100 100"><circle cx="30" cy="34" r="15" fill="#ffd46b" stroke="${INK}" stroke-width="5"/><circle cx="70" cy="34" r="15" fill="#ffd46b" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="74" r="15" fill="#ffd46b" stroke="${INK}" stroke-width="5"/><path d="M76 62V90M62 76H90" stroke="#2b9a66" stroke-width="9" stroke-linecap="round"/></svg>`,
    faltan: `<svg viewBox="0 0 100 100"><circle cx="30" cy="34" r="15" fill="#ffd46b" stroke="${INK}" stroke-width="5"/><circle cx="70" cy="34" r="15" fill="#ffd46b" stroke="${INK}" stroke-width="5"/><circle cx="50" cy="74" r="15" fill="#fff" stroke="#a083ff" stroke-width="5" stroke-dasharray="7 6"/><text x="50" y="83" font-size="26" font-weight="900" text-anchor="middle" fill="#a083ff" font-family="ui-rounded,system-ui,sans-serif">?</text></svg>`,
  };
  const ALTAVOZ = `<svg class="rtAltavoz" viewBox="0 0 100 100" aria-hidden="true"><path d="M14 38H34L58 18V82L34 62H14Z" fill="#c9b6ff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M70 34Q80 50 70 66M80 24Q96 50 80 76" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></svg>`;

  /* ---------- tarjetas de la historia ---------- */
  // c = { num: '7' | '+5' | '−3' | '?', signo: 'mas' | 'menos' | 'preg' | '', dibs: [id…], cap: 'HAY', voz: 'Hay 7 globos.' }
  const C = (num, dibs, cap, voz, signo = '') => ({ num: String(num), dibs, cap, voz, signo });

  /* ---------- opciones: la respuesta y los errores típicos (4, sin repetir, de 0 a 30) ---------- */
  // la primera trampa es el error más típico de cada problema y sale siempre (si no coincide con la respuesta)
  function opciones(resp, trampas, k = 4) {
    const s = new Set([resp]);
    for (const x of [trampas[0], ...mezclar(trampas.slice(1)), resp + 1, resp - 1, resp + 2, resp - 2, resp + 3]) { if (s.size >= k) break; if (Number.isInteger(x) && x >= 0 && x <= 30) s.add(x); }
    for (let x = 0; s.size < k; x++) s.add(x);
    return [...s].sort((a, b) => a - b);
  }

  /* =====================================================================
     LOS PROBLEMAS
     Cada uno devuelve: { hist: [tarjetas], voz (el problema entero), partes: [{ txt, voz, resp, opts | sf }],
       sol: [líneas], solVoz, mesa: { tipo, …, abierta }, ayudas: [{ txt, voz, marcar, nota, abrir, accion }] }
     ===================================================================== */
  const COSAS = ['globo', 'mariposa', 'pez', 'pollito', 'fresa', 'manzana', 'magdalena', 'mariquita', 'estrella', 'flor', 'hoja', 'caracol'];
  const COMIDA = ['fresa', 'manzana', 'magdalena', 'helado'];
  const QUIEN = ['osito', 'gatito', 'pollito', 'caracol'];
  const NIVELES = {
    pasos: [{ n: 'dos cambios seguidos, hasta 10' }, { n: 'dos cambios seguidos, hasta 20' }, { n: '¿cuántos había al principio?' }, { n: 'comparar y juntar' }],
    repartir: [{ n: 'repartir tocando' }, { n: 'repartir: ¿cuántos sobran?' }, { n: 'repartir de cabeza' }, { n: '¿cuántos había?' }],
    grupos: [{ n: 'hacer grupos tocando' }, { n: 'grupos: ¿cuántos sobran?' }, { n: 'cajas cerradas: ¿cuántos en total?' }, { n: '¿cuántas cajas hacen falta?' }],
    falta: [{ n: 'emparejar' }, { n: 'sin emparejar, hasta 20' }, { n: '2 para cada uno' }, { n: 'platos llenos' }],
  };
  let ultimoId = '';
  const elegir = lista => { const id = pick(lista.filter(x => x !== ultimoId)); ultimoId = id; return id; };

  // ----- 1. DOS PASOS -----
  // un cambio: { s: +1 | -1, n }
  const aplicar = (x, c) => x + c.s * c.n;
  const cartaCambio = (c, id) => c.s > 0 ? C('+' + c.n, [id], 'Llegan', may(llegan(c.n, id)) + '.', 'mas') : C(MENOS + c.n, [id], SEVAN[DB[id].ir][2], may(seVan(c.n, id)) + '.', 'menos');
  const vozCambio = (c, id) => c.s > 0 ? llegan(c.n, id) : seVan(c.n, id);
  const cuenta = (a, c) => `${a} ${c.s > 0 ? '+' : MENOS} ${c.n} = ${aplicar(a, c)}`;
  function cambios(max) {   // a, c1, c2 con todo entre 1 y max (y al menos un «se van»)
    for (;;) {
      const a = entre(3, max - 2), c1 = { s: pick([1, -1]), n: entre(1, Math.min(6, max - 3)) }, c2 = { s: c1.s > 0 ? -1 : pick([1, -1]), n: entre(1, Math.min(6, max - 3)) };
      const m = aplicar(a, c1), fin = aplicar(m, c2);
      if (m >= 1 && m <= max && fin >= 1 && fin <= max && fin !== a && m !== fin) return { a, c1, c2, m, fin };
    }
  }
  function crearPasos(L) {
    const id = elegir(COSAS);
    if (L <= 1) {
      const max = L === 0 ? 10 : 20; let p; do p = cambios(max); while (L === 1 && Math.max(p.a, p.m, p.fin) < 11);
      const { a, c1, c2, m, fin } = p, otro = { s: -c2.s, n: c2.n };
      return {
        hist: [C(a, [id], 'Hay', `Hay ${cant(a, id)}.`), cartaCambio(c1, id), cartaCambio(c2, id), C('?', [id], 'Al final', `¿${may(cuant(id))} hay al final?`, 'preg')],
        voz: `Hay ${cant(a, id)}. Luego ${vozCambio(c1, id)}. Después ${vozCambio(c2, id)}. ¿${may(cuant(id))} hay al final?`,
        partes: [{ txt: `¿${CUANT(id)} HAY AL FINAL?`, voz: `¿${may(cuant(id))} hay al final?`, resp: fin, opts: opciones(fin, [m, aplicar(m, otro), aplicar(a, { s: -c1.s, n: c1.n }) + c2.s * c2.n, a]) }],
        sol: [cuenta(a, c1), cuenta(m, c2)], solVoz: `Primero, ${a} ${c1.s > 0 ? 'más' : 'menos'} ${c1.n}: ${m}. Después, ${m} ${c2.s > 0 ? 'más' : 'menos'} ${c2.n}: ${fin}.`,
        mesa: { tipo: 'contar', id, base: m, cambio: c2, abierta: false },
        ayudas: [
          { txt: 'Primero, esto.', voz: `Ve paso a paso. Primero: hay ${cant(a, id)} y ${vozCambio(c1, id)}. ¿${may(cuant(id))} quedan después del primer paso?`, marcar: [0, 1] },
          { txt: `Después del paso 1: ${m}.`, voz: `Después del primer paso hay ${m}. Ahora, ${vozCambio(c2, id)}.`, nota: { tras: 1, num: m }, marcar: [2] },
          { txt: 'Cuenta tocando.', voz: `Aquí tienes los dibujos. ${may(c2.s > 0 ? llegan(c2.n, id) : seVan(c2.n, id))}. Cuéntalos tocando.`, abrir: true },
        ],
      };
    }
    if (L === 2) {   // al revés: ¿cuántos había?
      const { a, c1, c2, m, fin } = cambios(15);
      const deshacer = c => ({ s: -c.s, n: c.n });
      return {
        hist: [C('?', [id], 'Al principio', `¿${may(cuant(id))} había al principio?`, 'preg'), cartaCambio(c1, id), cartaCambio(c2, id), C(fin, [id], 'Al final', `Al final hay ${cant(fin, id)}.`)],
        voz: `Había algunos ${DB[id].p}. Luego ${vozCambio(c1, id)}. Después ${vozCambio(c2, id)}. Ahora hay ${cant(fin, id)}. ¿${may(cuant(id))} había al principio?`,
        partes: [{ txt: `¿${CUANT(id)} HABÍA AL PRINCIPIO?`, voz: `¿${may(cuant(id))} había al principio?`, resp: a, opts: opciones(a, [m, aplicar(aplicar(fin, c2), c1), aplicar(fin, deshacer(c1)) + c2.s * c2.n, fin]) }],
        sol: [cuenta(fin, deshacer(c2)), cuenta(m, deshacer(c1))], solVoz: `Al revés. Antes del último paso había ${m}. Y antes del primero, ${a}.`,
        mesa: { tipo: 'contar', id, base: m, cambio: deshacer(c1), abierta: false },
        ayudas: [
          { txt: 'Piensa al revés.', voz: `Piensa al revés, desde el final. Si ${c2.s > 0 ? `llegaron ${c2.n}, antes había ${c2.n} menos` : `se fueron ${c2.n}, antes había ${c2.n} más`}.`, marcar: [2, 3] },
          { txt: `Antes del paso 2: ${m}.`, voz: `Antes del segundo paso había ${m}. ${c1.s > 0 ? `Y antes, ${c1.n} menos, porque llegaron ${c1.n}.` : `Y antes, ${c1.n} más, porque se fueron ${c1.n}.`}`, nota: { tras: 1, num: m }, marcar: [1] },
          { txt: 'Cuenta tocando.', voz: `Aquí tienes los ${m}. ${c1.s > 0 ? `Quita los ${c1.n} que llegaron` : `Vuelven los ${c1.n} que se fueron`}. Cuéntalos tocando.`, abrir: true },
        ],
      };
    }
    // comparar y juntar
    const [q1, q2] = mezclar(QUIEN).slice(0, 2), cosa = elegir(COMIDA);
    let a, d, s, b; do { a = entre(3, 9); d = entre(1, 4); s = pick([1, -1]); b = a + s * d; } while (b < 1 || a + b > 20);
    return {
      hist: [C(a, [q1, cosa], 'Tiene', `${may(el(q1))} tiene ${cant(a, cosa)}.`), C((s > 0 ? '+' : MENOS) + d, [q2, cosa], s > 0 ? 'Más' : 'Menos', `${may(el(q2))} tiene ${d} ${s > 0 ? 'más' : 'menos'} que ${el(q1)}.`, s > 0 ? 'mas' : 'menos'), C('?', [q1, q2], 'Los 2', `¿${may(cuant(cosa))} tienen entre los dos?`, 'preg')],
      voz: `${may(el(q1))} tiene ${cant(a, cosa)}. ${may(el(q2))} tiene ${d} ${s > 0 ? 'más' : 'menos'} que ${el(q1)}. ¿${may(cuant(cosa))} tienen entre los dos?`,
      partes: [{ txt: `¿${CUANT(cosa)} TIENEN LOS 2?`, voz: `¿${may(cuant(cosa))} tienen entre los dos?`, resp: a + b, opts: opciones(a + b, [b, a + d, a - s * d + a, 2 * a]) }],
      sol: [`${a} ${s > 0 ? '+' : MENOS} ${d} = ${b}`, `${a} + ${b} = ${a + b}`], solVoz: `${may(el(q2))} tiene ${b}. Y entre los dos, ${a} más ${b}: ${a + b}.`,
      mesa: { tipo: 'contar', id: cosa, base: a, cambio: { s: 1, n: b }, abierta: false },
      ayudas: [
        { txt: `Primero, ${M(DB[q2].s)}.`, voz: `Primero piensa cuántas tiene ${el(q2)}: ${d} ${s > 0 ? 'más' : 'menos'} que ${a}.`, marcar: [1] },
        { txt: `${M(DB[q2].s)} tiene ${b}.`, voz: `${may(el(q2))} tiene ${b}. Ahora junta las de los dos.`, nota: { tras: 1, num: b }, marcar: [0, 1] },
        { txt: 'Cuenta tocando.', voz: `Aquí están las de los dos. Cuéntalas tocando.`, abrir: true },
      ],
    };
  }

  // ----- 2. REPARTIR -----
  function crearRepartir(L) {
    const id = elegir(COMIDA.concat(['estrella', 'flor', 'globo']));
    let p, k, r = 0;
    if (L === 0) { p = entre(2, 3); k = entre(2, p === 2 ? 6 : 4); }
    else if (L === 1) { do { p = entre(3, 4); k = entre(2, 4); r = entre(1, p - 1); } while (p * k + r > 20); }
    else if (L === 2) { do { p = entre(2, 5); k = entre(2, 5); } while (p * k > 20 || p * k < 8); }
    else { do { p = entre(2, 4); k = entre(2, 5); r = entre(1, 3); } while (p * k + r > 20); }
    const n = p * k + r, sol = [`${Array(p).fill(k).join(' + ')}${r ? ` + ${r}` : ''} = ${n}`];
    if (L === 3) {
      return {
        hist: [C(p, ['plato'], 'Platos', `Hay ${p} platos.`), C(k, [id], 'En cada plato', `En cada plato hay ${cant(k, id)}.`), C(r, [id], 'Sobran', `Sobran ${cant(r, id)}.`), C('?', [id], 'Había', `¿${may(cuant(id))} había?`, 'preg')],
        voz: `Repartimos ${DB[id].p} en ${p} platos. En cada plato hay ${cant(k, id)}, y sobran ${r}. ¿${may(cuant(id))} había?`,
        partes: [{ txt: `¿${CUANT(id)} HABÍA?`, voz: `¿${may(cuant(id))} había?`, resp: n, opts: opciones(n, [p * k, p + k + r, n - r + 1, k * r, n + k]) }],
        sol, solVoz: `${Array(p).fill(k).join(' más ')} son ${p * k}. Y ${r} que sobran: ${n}.`,
        mesa: { tipo: 'reparto', id, p, n, lleno: true, abierta: false },
        ayudas: [
          { txt: 'Primero, los platos.', voz: `Primero cuenta las de los platos: ${p} platos con ${k} en cada uno. Luego suma las que sobran.`, marcar: [0, 1] },
          { txt: `En los platos: ${p * k}.`, voz: `En los platos hay ${p * k}. Ahora suma las ${r} que sobran.`, nota: { tras: 1, num: p * k }, marcar: [2] },
          { txt: 'Cuenta tocando.', voz: 'Aquí tienes los platos. Cuenta todo tocando.', abrir: true },
        ],
      };
    }
    const partes = [{ txt: `¿${CUANT(id)} EN CADA PLATO?`, voz: `¿${may(cuant(id))} hay en cada plato?`, resp: k, opts: opciones(k, [p, k + 1, n - p, Math.ceil(n / p)]) }];
    if (r) partes.push({ txt: `¿${CUANT(id)} SOBRAN?`, voz: `¿${may(cuant(id))} sobran?`, resp: r, opts: opciones(r, [0, p - r, r + 1, k]) });
    return {
      hist: [C(n, [id], 'Hay', `Hay ${cant(n, id)}.`), C(p, ['plato'], 'Platos', `Hay ${p} platos.`), C('?', [id], 'En cada plato', `¿${may(cuant(id))} van en cada plato?`, 'preg')],
      voz: `Hay ${cant(n, id)}. Repárte${f(id) ? 'las' : 'los'} en ${p} platos, que en todos haya lo mismo. ¿${may(cuant(id))} van en cada plato?` + (r ? ` ¿Y ${cuant(id)} sobran?` : ''),
      partes, sol, solVoz: `En cada plato, ${k}.` + (r ? ` Y sobran ${r}.` : ''),
      mesa: { tipo: 'reparto', id, p, n, abierta: L < 2 },
      ayudas: [
        { txt: 'Uno a cada plato.', voz: 'Reparte de uno en uno: uno a cada plato, y otra vuelta, hasta que no llegue para todos.', marcar: [0, 1], abrir: true },
        { txt: 'Una vuelta.', voz: 'Mira: una vuelta, uno a cada plato. Sigue tú.', accion: 'vuelta', abrir: true },
        { txt: 'Ya está repartido.', voz: 'Ya está repartido. Cuenta lo que hay en un plato' + (r ? ' y lo que sobra.' : '.'), accion: 'todo', abrir: true },
      ],
    };
  }

  // ----- 3. HACER GRUPOS -----
  function crearGrupos(L) {
    const id = elegir(['estrella', 'flor', 'fresa', 'manzana', 'globo', 'corazon', 'hoja', 'seta']);
    let s, g, r = 0;
    if (L === 0) { do { s = entre(2, 5); g = entre(2, 5); } while (s * g > 15); }
    else if (L === 1) { do { s = entre(2, 5); g = entre(2, 4); r = entre(1, s - 1); } while (s * g + r > 20); }
    else if (L === 2) { do { s = entre(2, 5); g = entre(2, 5); } while (s * g > 20 || s * g < 6); }
    else { do { s = entre(3, 5); g = entre(2, 4); r = entre(1, s - 1); } while (s * g + r > 20); }
    const n = s * g + r;
    if (L === 2) {
      return {
        hist: [C(g, ['caja'], 'Cajas', `Hay ${g} cajas.`), C(s, [id], 'En cada caja', `En cada caja hay ${cant(s, id)}.`), C('?', [id], 'En total', `¿${may(cuant(id))} hay en total?`, 'preg')],
        voz: `Hay ${g} cajas cerradas. En cada caja hay ${cant(s, id)}. ¿${may(cuant(id))} hay en total?`,
        partes: [{ txt: `¿${CUANT(id)} HAY EN TOTAL?`, voz: `¿${may(cuant(id))} hay en total?`, resp: n, opts: opciones(n, [g + s, n - s, n + s, s]) }],
        sol: [`${Array(g).fill(s).join(' + ')} = ${n}`], solVoz: `${Array(g).fill(s).join(' más ')}: ${n}.`,
        mesa: { tipo: 'contar', id, cajas: Array(g).fill(s), abierta: false },
        ayudas: [
          { txt: `Cuenta de ${s} en ${s}.`, voz: `Cada caja tiene ${s}. Cuenta de ${s} en ${s}: una caja, ${s}; dos cajas…`, marcar: [0, 1] },
          { txt: `2 cajas: ${2 * s}.`, voz: `Dos cajas son ${s} más ${s}: ${2 * s}. Sigue con las demás.`, nota: { tras: 1, num: 2 * s } },
          { txt: 'Abro las cajas.', voz: 'Abro las cajas. Cuenta tocando.', abrir: true },
        ],
      };
    }
    const partes = L === 3
      ? [{ txt: '¿CUÁNTAS CAJAS HACEN FALTA?', voz: `¿Cuántas cajas hacen falta para guardar ${f(id) ? 'todas' : 'todos'}?`, resp: g + 1, opts: opciones(g + 1, [g, g + 2, s, r]) }]
      : [{ txt: '¿CUÁNTOS GRUPOS?', voz: `¿Cuántos grupos de ${s} salen?`, resp: g, opts: opciones(g, [s, g + 1, n - s, n]) }];
    if (L === 1) partes.push({ txt: `¿${CUANT(id)} SOBRAN?`, voz: `¿${may(cuant(id))} sobran?`, resp: r, opts: opciones(r, [0, s - r, r + 1, s]) });
    const cajas = L === 3;
    return {
      hist: [C(n, [id], 'Hay', `Hay ${cant(n, id)}.`), C(s, [cajas ? 'caja' : 'grupo', id], cajas ? 'En cada caja' : 'Cada grupo', cajas ? `En cada caja caben ${s}.` : `Hacemos grupos de ${s}.`), C('?', [cajas ? 'caja' : 'grupo'], cajas ? 'Cajas' : 'Grupos', cajas ? '¿Cuántas cajas hacen falta?' : '¿Cuántos grupos salen?', 'preg')],
      voz: cajas ? `Hay ${cant(n, id)}. En cada caja caben ${s}. ¿Cuántas cajas hacen falta para guardar ${f(id) ? 'todas' : 'todos'}?`
        : `Hay ${cant(n, id)}. Hacemos grupos de ${s}. ¿Cuántos grupos salen?` + (r ? ` ¿Y ${cuant(id)} sobran?` : ''),
      partes, sol: [`${Array(g).fill(s).join(' + ')}${r ? ` + ${r}` : ''} = ${n}`],
      solVoz: cajas ? `${g} cajas llenas guardan ${g * s}. Sobran ${r}, y también necesitan caja: ${g + 1} cajas.` : `Salen ${g} grupos de ${s}.` + (r ? ` Y sobran ${r}.` : ''),
      mesa: { tipo: 'grupos', id, n, s, abierta: L < 2 },
      ayudas: [
        { txt: `Grupos de ${s}.`, voz: `Toca ${s} dibujos para hacer un grupo. Luego otros ${s}.` + (cajas ? ' Las que sobren también necesitan una caja.' : ''), marcar: [1], abrir: true },
        { txt: 'Un grupo hecho.', voz: 'Mira: un grupo hecho. Sigue tú.', accion: 'vuelta', abrir: true },
        { txt: 'Grupos hechos.', voz: 'Ya están los grupos. Cuéntalos.' + (cajas ? ' Y no olvides las que sobran.' : ''), accion: 'todo', abrir: true },
      ],
    };
  }

  // ----- 4. ¿FALTA O SOBRA? -----
  function crearFalta(L) {
    let quien, cosa, a, k = 1, b;
    // nombres cortos (la palabra de la tarjeta tiene que caber entera con letra de 16 px)
    const QF = ['osito', 'gatito'], CF = ['fresa', 'helado'];
    if (L <= 1) { quien = elegir(QF); cosa = pick(CF); const max = L === 0 ? 9 : 20;
      do { a = entre(L === 0 ? 3 : 8, max); b = entre(L === 0 ? 3 : 8, max); } while (a === b || Math.abs(a - b) > (L === 0 ? 4 : 7)); }
    else if (L === 2) { quien = elegir(QF); cosa = pick(CF); k = 2; do { a = entre(3, 7); b = entre(4, 16); } while (b === 2 * a || Math.abs(b - 2 * a) > 5 || 2 * a > 16); }
    else { quien = 'plato'; cosa = pick(CF); do { a = entre(2, 4); k = entre(3, 5); b = entre(6, 20); } while (b === a * k || a * k > 20 || Math.abs(b - a * k) > 6); }
    const nec = a * k, sobran = b > nec, d = Math.abs(b - nec);
    const hist = k === 1
      ? [C(a, [quien], DB[quien].p, `Hay ${cant(a, quien)}.`), C(b, [cosa], DB[cosa].p, `Hay ${cant(b, cosa)}.`), C('?', [cosa], '¿Faltan o sobran?', `Cada ${DB[quien].s} quiere ${f(cosa) ? 'una' : 'un'} ${DB[cosa].s}. ¿Faltan o sobran?`, 'preg')]
      : [C(a, [quien], quien === 'plato' ? 'Platos' : DB[quien].p, quien === 'plato' ? `Queremos ${a} platos.` : `Hay ${cant(a, quien)}.`), C(k, [cosa], quien === 'plato' ? 'En cada plato' : 'Cada uno', quien === 'plato' ? `En cada plato van ${cant(k, cosa)}.` : `Cada ${DB[quien].s} quiere ${cant(k, cosa)}.`),
        C(b, [cosa], 'Tenemos', `Tenemos ${cant(b, cosa)}.`), C('?', [cosa], '¿Faltan o sobran?', '¿Faltan o sobran?', 'preg')];
    const voz = k === 1 ? `Hay ${cant(a, quien)} y ${cant(b, cosa)}. Cada ${DB[quien].s} quiere ${f(cosa) ? 'una' : 'uno'}. ¿Faltan o sobran ${DB[cosa].p}? ¿Cuántos?`
      : quien === 'plato' ? `Queremos ${a} platos con ${cant(k, cosa)} en cada uno. Tenemos ${cant(b, cosa)}. ¿Faltan o sobran? ¿${may(cuant(cosa))}?`
        : `Hay ${cant(a, quien)}. Cada ${DB[quien].s} quiere ${cant(k, cosa)}. Tenemos ${cant(b, cosa)}. ¿Faltan o sobran? ¿${may(cuant(cosa))}?`;
    const SF = sobran ? 'sobran' : 'faltan';
    return {
      hist, voz,
      partes: [{ txt: '¿FALTAN O SOBRAN?', voz: `¿Faltan o sobran ${DB[cosa].p}?`, sf: true, resp: SF },
        { txt: `¿${CUANT(cosa)} ${M(SF)}?`, voz: `¿${may(cuant(cosa))} ${SF}?`, resp: d, opts: opciones(d, [Math.abs(b - a), nec, b, d + k, a]) }],
      sol: [...(k === 1 ? [] : [`${Array(a).fill(k).join(' + ')} = ${nec}`]), `${Math.max(b, nec)} ${MENOS} ${Math.min(b, nec)} = ${d}`],   // la cuenta que lo resuelve
      solVoz: (k === 1 ? '' : `Hacen falta ${nec}. `) + `Hay ${b}: ${SF} ${d}.`,
      mesa: { tipo: 'parejas', quien, cosa, a, k, b, abierta: L === 0 },
      ayudas: k === 1 ? [
        { txt: `1 para cada ${M(DB[quien].s)}.`, voz: `Dale ${f(cosa) ? 'una' : 'uno'} a cada ${DB[quien].s}. ¿Quedan ${DB[cosa].p} sin dueño, o ${DB[quien].p} sin nada?`, marcar: [0, 1], abrir: L === 0 },
        { txt: '¿Hay más o menos?', voz: `Hay ${a} ${DB[quien].p} y ${b} ${DB[cosa].p}. ¿Qué número es mayor?`, marcar: [0, 1] },
        { txt: 'Emparejados.', voz: 'Mira las parejas. Cuenta los que se quedan solos.', abrir: true },
      ] : [
        { txt: 'Primero, cuántas hacen falta.', voz: `Primero piensa cuántas hacen falta: ${a} veces ${k}.`, marcar: [0, 1] },
        { txt: `Hacen falta ${nec}.`, voz: `Hacen falta ${nec}. Tenemos ${b}.`, nota: { tras: 1, num: nec }, marcar: [2] },
        { txt: 'Mira los huecos.', voz: 'Aquí están los huecos y las que tenemos. Cuenta las que se quedan solas o los huecos vacíos.', abrir: true },
      ],
    };
  }

  const CREAR = { pasos: crearPasos, repartir: crearRepartir, grupos: crearGrupos, falta: crearFalta };
  const crear = (tipo, L) => Object.assign(CREAR[tipo](L), { tipo, L });

  /* ---------- lo guardado: último tipo y nivel de cada uno («lv_problemas»; se valida al leer) ---------- */
  const CLAVE = 'lv_problemas', TIPOS = ['pasos', 'repartir', 'grupos', 'falta'];
  const NOMBRES = { pasos: 'Dos pasos', repartir: 'Repartir', grupos: 'Hacer grupos', falta: '¿Falta o sobra?' };
  const DICHO = { pasos: 'Problemas de dos pasos', repartir: 'Repartir por igual', grupos: 'Hacer grupos', falta: '¿Falta o sobra?' };
  function leer() {
    const v = store.get(CLAVE, null), o = { v: 1, ultimo: '', L: {}, hechos: {} };
    if (v && typeof v === 'object') {
      if (TIPOS.includes(v.ultimo)) o.ultimo = v.ultimo;
      for (const t of TIPOS) {
        if (v.L && Number.isInteger(v.L[t])) o.L[t] = clamp(v.L[t], 0, NIVELES[t].length - 1);
        if (v.hechos && (v.hechos[t] | 0) > 0) o.hechos[t] = v.hechos[t] | 0;
      }
    }
    return o;
  }
  const cambiar = fn => { const o = leer(); fn(o); store.set(CLAVE, o); return o; };
  const nivelDe = t => leer().L[t] | 0;
  function chips(t, box, alElegir) {
    box.innerHTML = ''; const L = nivelDe(t);
    NIVELES[t].forEach((d, i) => { const b = document.createElement('button'); b.className = 'btn pnChip' + (i === L ? ' sel' : ''); b.textContent = i + 1;
      b.setAttribute('aria-label', `Nivel ${i + 1}: ${d.n}`); b.onclick = () => { sfx.pop(); cambiar(o => { o.L[t] = i; o.ultimo = t; }); alElegir(t); }; box.appendChild(b); });
  }

  /* =====================================================================
     PANTALLAS
     ===================================================================== */
  const ILLP = {
    pasos: svg(`<rect x="6" y="38" width="30" height="40" rx="8" fill="#fff6d3" stroke="${INK}" stroke-width="4"/><text x="21" y="66" font-size="22" font-weight="900" text-anchor="middle" fill="${INK}" font-family="ui-rounded,system-ui,sans-serif">7</text>
      <rect x="45" y="38" width="30" height="40" rx="8" fill="#ffe8ea" stroke="${INK}" stroke-width="4"/><text x="60" y="66" font-size="20" font-weight="900" text-anchor="middle" fill="#c2253a" font-family="ui-rounded,system-ui,sans-serif">−3</text>
      <rect x="84" y="38" width="30" height="40" rx="8" fill="#e6ffe9" stroke="${INK}" stroke-width="4"/><text x="99" y="66" font-size="20" font-weight="900" text-anchor="middle" fill="#1d7a4f" font-family="ui-rounded,system-ui,sans-serif">+5</text>
      <path d="M36 92H84" stroke="#a083ff" stroke-width="5" stroke-linecap="round"/><path d="M76 85l9 7-9 7" fill="none" stroke="#a083ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
    repartir: svg(`<g transform="translate(4 58) scale(.5)">${PLATO.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g><g transform="translate(62 58) scale(.5)">${PLATO.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
      ${[[22, 80], [34, 82], [80, 80], [92, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff6f7d" stroke="${INK}" stroke-width="3"/>`).join('')}
      ${[[44, 22], [60, 18], [76, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ff6f7d" stroke="${INK}" stroke-width="3"/>`).join('')}
      <path d="M50 34L32 56M70 34L88 56" stroke="#a083ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 6"/>`),
    grupos: svg(`<ellipse cx="34" cy="60" rx="28" ry="34" fill="#efe6ff" stroke="#7a5cff" stroke-width="4" stroke-dasharray="8 6"/><ellipse cx="86" cy="60" rx="28" ry="34" fill="#e6f6ff" stroke="#3d8fd1" stroke-width="4" stroke-dasharray="8 6"/>
      ${[[34, 40], [34, 60], [34, 80], [86, 40], [86, 60], [86, 80]].map(([x, y]) => `<path d="M${x} ${y - 9}l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd46b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}`),
    falta: svg(`${[20, 50, 80].map(x => `<circle cx="${x + 10}" cy="34" r="12" fill="#d9a066" stroke="${INK}" stroke-width="4"/>`).join('')}
      ${[20, 50].map(x => `<path d="M${x + 4} 66h12l-6 22z" fill="#9be8c4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="${x + 10}" cy="64" r="8" fill="#ffb3d1" stroke="${INK}" stroke-width="4"/>`).join('')}
      <circle cx="90" cy="72" r="13" fill="#fff" stroke="#a083ff" stroke-width="4" stroke-dasharray="6 5"/><text x="90" y="80" font-size="20" font-weight="900" text-anchor="middle" fill="#a083ff" font-family="ui-rounded,system-ui,sans-serif">?</text>`),
  };
  ILL.problemas = svg(`<rect x="10" y="20" width="44" height="54" rx="10" fill="#fff6d3" stroke="${INK}" stroke-width="5"/><text x="32" y="58" font-size="30" font-weight="900" text-anchor="middle" fill="${INK}" font-family="ui-rounded,system-ui,sans-serif">7</text>
    <rect x="66" y="20" width="44" height="54" rx="10" fill="#efe6ff" stroke="${INK}" stroke-width="5" stroke-dasharray="8 6"/><text x="88" y="58" font-size="30" font-weight="900" text-anchor="middle" fill="#7a5cff" font-family="ui-rounded,system-ui,sans-serif">?</text>
    ${[24, 44, 64, 84].map((x, i) => `<circle cx="${x + 6}" cy="96" r="8" fill="${['#ff6f7d', '#ffd46b', '#6cc8f5', '#5fd39b'][i]}" stroke="${INK}" stroke-width="3.5"/>`).join('')}`);
  document.getElementById('logros').insertAdjacentHTML('beforebegin', `
<section class="screen pn" id="problemas">
  ${barra('m-think', M('Problemas'), '<button class="btn" id="pbSay" aria-label="Escuchar">🗣️</button>')}
  <div class="reLista pbLista" id="pbLista"></div>
</section>
<section class="screen pn rt pb" id="pbJuego">
  ${barra('problemas', M('Dos pasos'), '<button class="btn" id="pbPista" aria-label="Pista">💡</button>')}
  <div class="subbar" id="pbChips"></div>
  <div class="rtWrap pbWrap">
    <div class="pbHist" id="pbHist"></div>
    <div class="pbMesa" id="pbMesa" hidden></div>
    <div class="pbAbajo">
      <button class="rtTexto" id="pbTexto" aria-label="Escuchar">${ALTAVOZ}<span></span></button>
      <div class="pbOpts" id="pbOpts"></div>
      <div class="pbSol" id="pbSol" hidden></div>
      <button class="btn rtBtn rtSi" id="pbOtro" aria-label="Jugar otro" hidden>${ICO.otro}<b class="rtCap">${M('Jugar otro')}</b></button>
    </div>
  </div>
</section>`);
  $$('#m-think .menu').forEach(m => m.insertAdjacentHTML('beforeend', '<button class="big c3" data-go="problemas"><span class="ill" data-ill="problemas"></span>' + M('Problemas') + '</button>'));
  paintIll();
  const titulo = $('#pbJuego .bar .title'); titulo.style.cursor = 'pointer'; titulo.onclick = () => pb.caso && say(DICHO[pb.caso.tipo]);

  /* ---------- elegir tipo y nivel ---------- */
  function lista() {
    const o = leer(), box = $('#pbLista'); box.innerHTML = '';
    TIPOS.forEach(t => {
      const c = document.createElement('div'); c.className = 'reCarta' + (o.ultimo === t ? ' ultimo' : '');
      c.innerHTML = `<button class="btn reAbrir" aria-label="${NOMBRES[t]}">${ILLP[t]}<span>${M(NOMBRES[t])}</span>${o.hechos[t] ? `<i class="reHechos">${o.hechos[t]}</i>` : ''}</button><div class="reNiv"></div>`;
      c.querySelector('.reAbrir').onclick = () => { sfx.pop(); abrir(t); };
      chips(t, c.querySelector('.reNiv'), abrir);
      box.appendChild(c);
    });
  }
  function abrir(t) { cambiar(o => { o.ultimo = t; }); pb.tipo = t; go('pbJuego'); }
  $('#pbSay').onclick = () => say('Elige un tipo de problema. Los números son los niveles. Puedes empezar por el que quieras.');
  onShow.problemas = () => { showStars(); lista(); setTimeout(() => { if (current === 'problemas') say('Elige un problema y su nivel.'); }, 300); };

  /* =====================================================================
     EL JUEGO
     ===================================================================== */
  const pb = { tipo: 'pasos', caso: null, turno: 0, parte: 0, fallos: 0, ayuda: 0, hecho: false, racha: {}, mesa: null };
  const ver = (s, si) => { $(s).hidden = !si; };
  function habla(txt, voz) { $('#pbTexto span').textContent = M(txt); pb.voz = voz || txt; if (voz !== null) say(voz || txt); }
  // tocar el mensaje: el problema entero (o, en la segunda pregunta, esa pregunta); al terminar, la solución
  $('#pbTexto').onclick = () => { if (!pb.caso) return; say(pb.hecho ? pb.voz : pb.parte === 0 ? pb.caso.voz : pb.caso.partes[pb.parte].voz); };

  function ronda() {
    const t = ++pb.turno, L = nivelDe(pb.tipo); chips(pb.tipo, $('#pbChips'), tipo => { pb.tipo = tipo; ronda(); });
    $('#pbJuego .bar .title').textContent = M(NOMBRES[pb.tipo]);
    const caso = pb.caso = crear(pb.tipo, L); Object.assign(pb, { parte: 0, fallos: 0, ayuda: 0, hecho: false, notas: [] });
    pintarHist(); preparaMesa(); pintarParte();
    ver('#pbSol', false); ver('#pbOtro', false); $('#pbPista').disabled = false;
    habla(caso.partes[0].txt, null);
    setTimeout(() => { if (t === pb.turno) { pb.voz = caso.voz; say(caso.voz); } }, 300);
    requestAnimationFrame(ajustar); setTimeout(ajustar, 150);
  }
  function pintarHist() {
    const box = $('#pbHist'), c = pb.caso; box.innerHTML = '';
    c.hist.forEach((x, i) => {
      if (i) box.insertAdjacentHTML('beforeend', '<i class="pbFl" aria-hidden="true"></i>');
      const b = document.createElement('button'); b.className = 'pbCarta ' + x.signo; b.dataset.i = i; b.setAttribute('aria-label', x.voz);
      b.innerHTML = `<b class="pbNum">${x.num}</b><span class="pbDibs n${x.dibs.length}">${x.dibs.map(objeto).join('')}</span><b class="rtCap">${M(x.cap)}</b>`;
      b.onclick = () => say(x.voz); box.appendChild(b);
      const nota = pb.notas.find(n => n.tras === i); if (nota) box.insertAdjacentHTML('beforeend', `<i class="pbFl" aria-hidden="true"></i><span class="pbNota" aria-label="${nota.num}"><b>${nota.num}</b></span>`);
    });
  }
  function pintarParte() {
    const c = pb.caso, P = c.partes[pb.parte], box = $('#pbOpts'); box.innerHTML = ''; box.classList.toggle('sf', !!P.sf);
    const vals = P.sf ? ['sobran', 'faltan'] : P.opts;
    vals.forEach(v => { const b = document.createElement('button'); b.className = 'btn pbOpt' + (P.sf ? ' pbSF' : '');
      if (P.sf) { b.innerHTML = `${ICO[v]}<b class="rtCap">${M(v)}</b>`; b.setAttribute('aria-label', may(v)); } else { b.innerHTML = `<span class="num">${v}</span>`; b.setAttribute('aria-label', String(v)); }
      b.onclick = () => responder(b, v); box.appendChild(b); });
  }
  function responder(b, v) {
    const c = pb.caso, P = c.partes[pb.parte]; if (pb.hecho || b.classList.contains('fuera')) return;
    if (v === P.resp) {
      b.classList.add('ok'); sfx.good();
      if (pb.parte < c.partes.length - 1) {   // la parte siguiente (p. ej. «¿cuántos sobran?»)
        pb.parte++; pb.fallos = 0; const t = pb.turno;
        habla(`¡Sí! ${v}.`, `¡Sí! ${P.sf ? may(v) : v}.`);
        setTimeout(() => { if (t !== pb.turno) return; pintarParte(); const Q = c.partes[pb.parte]; habla(Q.txt, Q.voz); }, 1100);
        return;
      }
      pb.hecho = true; resuelto(); return;
    }
    // error: no se quita nada ni se da pista; solo se marca y se invita a pensar (la ayuda, si la pide)
    pb.fallos++; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no', 'fuera'); sfx.bad();
    if (pb.fallos >= 2) { habla('Ese no. ¿Quieres una pista?', 'Ese no. Si quieres, toca la bombilla y te ayudo.'); $('#pbPista').classList.remove('ofrece'); void $('#pbPista').offsetWidth; $('#pbPista').classList.add('ofrece'); }
    else habla('Ese no. Piensa otra vez.', 'Ese no. Piensa otra vez.');
  }
  function resuelto() {
    const c = pb.caso, t = pb.tipo, L = c.L;
    cambiar(o => { o.hechos[t] = (o.hechos[t] | 0) + 1; o.ultimo = t; }); confetti(); addStar();
    $('#pbPista').disabled = true; $('#pbPista').classList.remove('ofrece');
    const box = $('#pbSol'); box.innerHTML = c.sol.map(x => `<span>${M(x)}</span>`).join(''); ver('#pbSol', true); ver('#pbOtro', true); $('#pbOpts').innerHTML = '';
    pb.racha[t] = pb.ayuda === 0 && pb.fallos === 0 ? (pb.racha[t] | 0) + 1 : 0;
    let extra = '';
    if (pb.racha[t] >= 3 && L < NIVELES[t].length - 1) {   // propone (no impone) el nivel siguiente
      pb.racha[t] = 0; extra = ` Lo haces muy bien. Si quieres, prueba el nivel ${L + 2}.`;
      const ch = $$('#pbChips .pnChip')[L + 1]; if (ch) ch.classList.add('sugerido');
    }
    const bien = pick(PRAISE); habla(bien, `${bien} ${c.solVoz}${extra}`);
    requestAnimationFrame(ajustar);
  }
  // 💡: cada vez más concreta; nunca se pone sola
  $('#pbPista').onclick = () => {
    const c = pb.caso; if (!c || pb.hecho) return; sfx.pop(); $('#pbPista').classList.remove('ofrece');
    const a = c.ayudas[Math.min(pb.ayuda, c.ayudas.length - 1)]; pb.ayuda++;
    if (a.nota && !pb.notas.some(n => n.tras === a.nota.tras)) { pb.notas.push(a.nota); pintarHist(); }
    if (a.marcar) a.marcar.forEach(i => { const e = $(`#pbHist .pbCarta[data-i="${i}"]`); if (e) { e.classList.remove('mira'); void e.offsetWidth; e.classList.add('mira'); setTimeout(() => e.classList.remove('mira'), 2600); } });
    if (a.abrir && $('#pbMesa').hidden) { ver('#pbMesa', true); pintarMesa(); }
    if (a.accion && pb.mesa) mesaAccion(a.accion);
    habla(a.txt, a.voz); requestAnimationFrame(ajustar); setTimeout(ajustar, 120);
  };
  $('#pbOtro').onclick = () => { sfx.pop(); ronda(); };
  onShow.pbJuego = () => { showStars(); ronda(); };
  onLeave.pbJuego = () => { pb.turno++; };

  /* =====================================================================
     LA MESA: los dibujos para contar, repartir, hacer grupos o emparejar tocando
     ===================================================================== */
  function preparaMesa() {
    const m = pb.caso.mesa; pb.mesa = { ...m };
    if (m.tipo === 'reparto') { pb.mesa.platos = Array(m.p).fill(0); pb.mesa.monton = m.n; if (m.lleno) { const k = Math.floor(m.n / m.p); pb.mesa.platos.fill(k); pb.mesa.monton = m.n - k * m.p; } }
    if (m.tipo === 'grupos') { pb.mesa.g = Array(m.n).fill(-1); }
    if (m.tipo === 'contar') pb.mesa.contados = 0;
    ver('#pbMesa', !!m.abierta); if (m.abierta) pintarMesa(); else $('#pbMesa').innerHTML = '';
  }
  const mini = (id, cls = '', attr = '') => `<span class="pbO ${cls}" ${attr}>${DB[id].svg}</span>`;
  function pintarMesa() {
    const m = pb.mesa, box = $('#pbMesa'); box.className = 'pbMesa ' + m.tipo;
    if (m.tipo === 'contar') {   // para contar tocando: los que hay y los que llegan (o se van)
      let h = '';
      if (m.cajas) h = m.cajas.map(n => `<span class="pbCaja">${Array.from({ length: n }, () => mini(m.id, 'cnt')).join('')}</span>`).join('');
      else {
        const base = Array.from({ length: m.base }, (_, i) => mini(m.id, 'cnt' + (m.cambio.s < 0 && i >= m.base - m.cambio.n ? ' sevan' : ''))).join('');
        h = `<span class="pbCaja">${base}</span>` + (m.cambio.s > 0 ? `<span class="pbMas">+</span><span class="pbCaja llegan">${Array.from({ length: m.cambio.n }, () => mini(m.id, 'cnt llega')).join('')}</span>` : '');
      }
      box.innerHTML = h; m.contados = 0;
      box.querySelectorAll('.pbO.cnt:not(.sevan)').forEach(e => { e.onclick = () => { if (e.classList.contains('contado')) return; m.contados++; e.classList.add('contado'); e.insertAdjacentHTML('beforeend', `<b>${m.contados}</b>`); sfx.count(m.contados); say(String(m.contados)); }; });
    }
    if (m.tipo === 'reparto') {
      box.innerHTML = `<div class="pbMonton" aria-label="Montón">${Array.from({ length: m.monton }, () => mini(m.id)).join('')}</div>
        <div class="pbPlatos">${m.platos.map((n, i) => `<button class="pbPlato" data-i="${i}" aria-label="Plato ${i + 1}">${PLATO}<span class="pbEn">${Array.from({ length: n }, () => mini(m.id, 'enPlato')).join('')}</span></button>`).join('')}</div>`;
      // tocar un plato SIEMPRE pone uno más (aunque se toque encima de los que ya tiene); «OTRA VEZ» lo recoge todo
      if (!m.lleno) {
        box.insertAdjacentHTML('beforeend', `<button class="btn rtBtn pbReset" aria-label="Otra vez">${ICO.reset}<b class="rtCap">${M('Otra vez')}</b></button>`);
        box.querySelector('.pbReset').onclick = () => { sfx.pop(); m.platos = m.platos.map(() => 0); m.monton = m.n; pintarMesa(); };
        box.querySelectorAll('.pbPlato').forEach(b => { b.onclick = () => { const i = +b.dataset.i;
          if (m.monton > 0) { m.platos[i]++; m.monton--; tone(500 + m.platos[i] * 40, .08, 'triangle', .1); pintarMesa(); } else sfx.bad(); }; });
      }
    }
    if (m.tipo === 'grupos') {
      box.innerHTML = `<div class="pbSueltos">${m.g.map((g, i) => `<button class="pbO pbG${g >= 0 ? ' g' + (g % 7) : ''}" data-i="${i}" aria-label="${DB[m.id].s}">${DB[m.id].svg}</button>`).join('')}</div>`;
      box.querySelectorAll('.pbG').forEach(b => { b.onclick = () => { const i = +b.dataset.i;
        if (m.g[i] >= 0) { m.g[i] = -1; sfx.pop(); } else { m.g[i] = grupoAbierto(); tone(480 + 30 * m.g.filter(x => x === m.g[i]).length, .08, 'triangle', .1); }
        pintarMesa(); }; });
    }
    if (m.tipo === 'parejas') {   // arriba, cada uno con sus huecos; las cosas los van llenando por orden; las que no caben, aparte
      let r = m.b; const filas = Array.from({ length: m.a }, () => { const llenos = Math.min(m.k, r); r -= llenos; return llenos; });
      box.innerHTML = `<div class="pbDuenos">${filas.map(ll => `<span class="pbDueno">${m.quien === 'plato' ? `<span class="pbDib">${PLATO}</span>` : dib(m.quien)}<span class="pbHuecos">${Array.from({ length: m.k }, (_, j) => j < ll ? `<span class="pbHue lleno">${DB[m.cosa].svg}</span>` : '<span class="pbHue"></span>').join('')}</span></span>`).join('')}</div>
        ${r ? `<div class="pbAparte">${Array.from({ length: r }, () => mini(m.cosa)).join('')}</div>` : ''}`;
    }
    requestAnimationFrame(ajustar);
  }
  function grupoAbierto() {   // el primer grupo que no está lleno
    const m = pb.mesa; for (let g = 0; ; g++) { const n = m.g.filter(x => x === g).length; if (n < m.s) return g; }
  }
  function mesaAccion(a) {
    const m = pb.mesa;
    if (m.tipo === 'reparto') {
      const vueltas = a === 'todo' ? 99 : 1;
      for (let v = 0; v < vueltas && m.monton >= m.p; v++) { m.platos = m.platos.map(n => n + 1); m.monton -= m.p; }
      // en «todo», lo que estaba mal repartido se iguala: se recoge y se vuelve a repartir
      if (a === 'todo') { const k = Math.floor(m.n / m.p); m.platos = Array(m.p).fill(k); m.monton = m.n - k * m.p; }
    }
    if (m.tipo === 'grupos') {
      if (a === 'todo') { m.g = m.g.map(() => -1); for (let i = 0; i < m.n; i++) { const g = Math.floor(i / m.s); m.g[i] = g < Math.floor(m.n / m.s) ? g : -1; } }
      else { const g = grupoAbierto(); let falta = m.s - m.g.filter(x => x === g).length; for (let i = 0; i < m.n && falta > 0; i++) if (m.g[i] < 0) { m.g[i] = g; falta--; } }
    }
    pintarMesa();
  }

  /* ---------- tamaños: las tarjetas y los dibujos tan grandes como quepan ---------- */
  function ajustar() {
    if (current !== 'pbJuego') return;
    const mesa = $('#pbMesa'), hist = $('#pbHist');
    // tarjetas: del tamaño que quepa en su fila
    // si no caben todas en una fila con 88 px, van en dos filas (la letra no se reduce)
    const n = pb.caso ? pb.caso.hist.length + pb.notas.length : 3, W = hist.clientWidth - 8, FL = 18;
    const poner = (fila, ancho) => { const extra = fila < n ? FL : 0;
      // en dos filas, tarjetas algo menores para que quede sitio debajo (en el iPhone pequeño, más)
      const tope = ancho ? 130 : fila < n ? (innerHeight < 700 ? 92 : 112) : 130;
      hist.style.setProperty('--c', Math.min(tope, Math.floor((W - (fila - 1) * FL - extra) / fila)) + 'px'); };
    if (W > 0) { const fila = n * 88 + (n - 1) * FL <= W ? n : Math.ceil(n / 2); poner(fila);
      // si alguna palabra no cabe entera, las tarjetas pasan a dos filas (más anchas)
      if (fila === n && n > 2 && [...hist.querySelectorAll('.rtCap')].some(e => e.scrollWidth > e.clientWidth + 1)) poner(Math.ceil(n / 2), true); }
    if (mesa.hidden) return;
    let s = Math.round(clamp(Math.min(innerWidth, innerHeight) / 6, 56, 96)); mesa.style.setProperty('--o', s + 'px');   // en el iPad, más grandes
    while (s > 22 && (mesa.scrollHeight > mesa.clientHeight + 1 || mesa.scrollWidth > mesa.clientWidth + 1)) { s -= 3; mesa.style.setProperty('--o', s + 'px'); }
  }
  addEventListener('resize', () => { if (current === 'pbJuego') ajustar(); });

  window.PROBLEMAS = { NIVELES, TIPOS, crear, leer, opciones, pb, ronda, mesaAccion, ajustar };
})();
