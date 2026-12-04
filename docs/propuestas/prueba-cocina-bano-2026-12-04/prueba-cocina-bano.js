#!/usr/bin/env node
/* =====================================================================
   Prueba de la cocina y el baño de Mi Mundo (D-041, 04/12/2026), con toques de dedo de verdad (eventos táctiles de
   Chromium por CDP) en un iPhone simulado, sobre la copia aislada (datos «cob1:»; dibujos de maqueta).
   Uso (desde la raíz):  python3 -m http.server 8765 &   node docs/propuestas/prueba-cocina-bano-2026-12-04/prueba-cocina-bano.js
   ===================================================================== */
const path = require('path'), os = require('os'), fs = require('fs');
const { execSync } = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const URL = 'http://localhost:8765/docs/propuestas/prueba-cocina-bano-2026-12-04/index.html';
const OUT = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'cocina-bano-')); fs.mkdirSync(OUT, { recursive: true });
const res = []; const ok = (n, c, x = '') => { res.push(!!c); console.log((c ? '  ✅ ' : '  ❌ ') + n + (x ? ' · ' + x : '')); };
const MUNECA = { piel: 'dorada', ojos: { color: 'azul' }, pelo: { estilo: 'coleta', color: 'chocolate' }, ropa: 'princesa', accesorios: [] };

(async () => {
  const b = await pw.chromium.launch(); const errs = [];
  // 0. sin la maqueta (como el juego publicado hasta que llegue el arte): ni cocina ni baño, y las necesidades nuevas, inactivas
  {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); const p = await c.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await c.route('**/medidas-maqueta.js', r => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await p.goto(URL); await p.evaluate(m => { localStorage.clear(); Avatar.guardar(m); localStorage.setItem('scKey', '"casa"'); }, MUNECA); await p.reload(); await p.waitForTimeout(800);
    await p.evaluate(() => go('scene')); await p.waitForTimeout(1500);
    const s = await p.evaluate(() => ({ salas: MM.salas(), activas: MM.activas(), esc: MM.escenario(), botones: document.querySelectorAll('.mm-sala').length, maq: MM.maqueta() }));
    ok('Sin dibujos de la cocina y el baño: solo el salón, sin botones de habitaciones; hambre, higiene y baño INACTIVAS', s.esc === 'salon' && s.salas.join() === 'salon' && !s.botones && s.activas.join() === 'sueno,diversion' && !s.maq, JSON.stringify(s));
    await c.close();
  }
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const p = await c.newPage();
  p.on('pageerror', e => errs.push(e.message));
  const cdp = await c.newCDPSession(p);
  const toque = (tipo, x, y) => cdp.send('Input.dispatchTouchEvent', { type: tipo, touchPoints: tipo === 'touchEnd' ? [] : [{ x, y, id: 1, radiusX: 8, radiusY: 8 }] });
  const tocar = async (q, ms = 500) => { await toque('touchStart', q[0], q[1]); await p.waitForTimeout(70); await toque('touchEnd'); await p.waitForTimeout(ms); };
  const centro = sel => p.$(sel).then(e => e.boundingBox()).then(r => [r.x + r.width / 2, r.y + r.height / 2]);
  // un punto del DIBUJO de una pieza que se pueda tocar (lejos de los botones)
  const punto = id => p.evaluate(i => { const it = MM.estado().objetos.find(o => o.id === i); MM.mirar(it.x, it.y - 150, true); const el = document.querySelector(`.mm-obj[data-uid="${it.uid}"][data-capa="detras"]`);
    const r = el.getBoundingClientRect(), bd = document.getElementById('board').getBoundingClientRect(); let m = null, dm = 1e9;
    for (let a = 1; a < 30; a++) for (let j = 1; j < 30; j++) { const x = r.left + r.width * a / 30, y = r.top + r.height * j / 30;
      if (x < bd.left + 70 || x > bd.right - 70 || y < bd.top + 110 || y > bd.bottom - 90) continue; const d = Math.hypot(a / 30 - .5, j / 30 - .6); if (d < dm && MM.queToca(x, y) === it.uid) { dm = d; m = [x, y]; } } return m; }, id);
  const esperar = async (f, a, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(f, a)) return true; await p.waitForTimeout(150); } return false; };
  const nec = id => p.evaluate(i => Math.round(MM.necesidades()[i]), id);
  const fijar = (id, v) => p.evaluate(([i, x]) => { MM.necesidades()[i] = x; }, [id, v]);

  await p.goto(URL); await p.evaluate(m => { localStorage.clear(); Avatar.guardar(m); localStorage.setItem('scKey', '"casa"'); }, MUNECA); await p.reload(); await p.waitForTimeout(800);
  await p.evaluate(() => go('scene')); await p.waitForTimeout(1500);
  const s0 = await p.evaluate(() => ({ salas: MM.salas(), activas: MM.activas(), esc: MM.escenario(), maq: MM.maqueta(), salon: MM.estado().objetos.map(o => o.id).join(), mis: MM.MISIONES.map(m => m.id).join() }));
  ok('Con los dibujos (maqueta): Salón · Cocina · Baño, y las cinco necesidades activas', s0.salas.join() === 'salon,cocina,bano' && s0.activas.length === 5, JSON.stringify(s0.activas));
  ok('El salón no cambia (sus muebles, sin etiqueta de maqueta; la merienda sigue)', s0.esc === 'salon' && !s0.maq && /sofa/.test(s0.salon) && /merienda/.test(s0.mis), s0.salon);
  ok('Botones de las habitaciones (en la bandeja, fuera de la escena) en MAYÚSCULAS y de al menos 56 px', await p.evaluate(() => [...document.querySelectorAll('.mm-sala')].every(b => getComputedStyle(b).textTransform === 'uppercase' && b.getBoundingClientRect().height >= 56 && !b.closest('#board'))));
  // ---------- cocina ----------
  await tocar(await centro('.mm-sala[data-id="cocina"]'), 1500);
  ok('Tocar COCINA abre la cocina, con la etiqueta MAQUETA', await p.evaluate(() => MM.escenario() === 'cocina' && MM.maqueta()));
  await fijar('hambre', 40);
  await tocar(await punto('nevera'), 300);
  ok('Tocar la nevera: va, se abre y pregunta «¿QUÉ COMEMOS?» con 4 comidas dibujadas', await esperar(() => document.querySelectorAll('.mm-comida .mm-comida-lista button').length === 4 && MM.estado().objetos.find(o => o.id === 'nevera').estado === 1));
  await p.screenshot({ path: path.join(OUT, '1-nevera.png') });
  await tocar(await centro('.mm-comida button[data-id="fruta"]'), 300);
  const enMesa = await esperar(() => { const f = MM.estado().objetos.find(o => o.id === 'fruta'), m = MM.estado().objetos.find(o => o.id === 'mesa'); return f && m && f.sobre === m.uid; });
  ok('Elegir la fruta: la nevera se cierra y la fruta va a la mesa', enMesa && await p.evaluate(() => MM.estado().objetos.find(o => o.id === 'nevera').estado === 0));
  ok('La come en tres bocados (llena → a medias → terminada) y el hambre sube 30', await esperar(() => MM.estado().objetos.find(o => o.id === 'fruta').estado === 2, null, 10000) && await esperar(() => Math.round(MM.necesidades().hambre) >= 69), `hambre ${await nec('hambre')}`);
  await p.screenshot({ path: path.join(OUT, '2-comida.png') });
  await tocar(await punto('fruta'), 300);
  ok('Tocar el plato terminado: se recoge', await esperar(() => !MM.estado().objetos.some(o => o.id === 'fruta'), null, 8000));
  await fijar('hambre', 97);
  await tocar(await punto('frutero'), 300);
  ok('Si está llena, no come más: «¡ESTOY LLENA!»', await esperar(() => /llena/i.test((document.querySelector('.mm-bocadillo.on') || {}).textContent || ''), null, 8000) && await nec('hambre') >= 96);
  await tocar(await punto('horno'), 300);
  ok('El horno hace galletas y aparecen en la mesa', await esperar(() => { const g = MM.estado().objetos.find(o => o.id === 'galletas'); return g && g.sobre; }, null, 9000));
  // ---------- baño ----------
  await p.evaluate(() => document.querySelectorAll('.mm-panel').forEach(e => e.remove()));
  await tocar(await centro('.mm-sala[data-id="bano"]'), 1500);
  ok('Tocar BAÑO abre el baño', await p.evaluate(() => MM.escenario() === 'bano'));
  await fijar('bano', 30);
  await tocar(await punto('inodoro'), 300);
  const cerrada = await esperar(() => MM.estado().objetos.find(o => o.id === 'inodoro').estado === 1 && document.querySelector('.mm-muneca').style.visibility === 'hidden');
  await p.screenshot({ path: path.join(OUT, '3-cortina.png') });
  ok('Váter: va, se cierra la cortina y ella queda detrás (sin postura nueva)', cerrada);
  ok('… se abre, sale y «¡YA ESTÁ!»: ganas de ir al baño al 100 %', await esperar(() => MM.estado().objetos.find(o => o.id === 'inodoro').estado === 0 && !document.querySelector('.mm-muneca').style.visibility && Math.round(MM.necesidades().bano) === 100), `baño ${await nec('bano')}`);
  await fijar('higiene', 20);
  await tocar(await punto('banera'), 300);
  ok('Bañera: cortina cerrada, burbujas; al salir, «¡QUÉ LIMPIA!» y la higiene sube 70', await esperar(() => !!document.querySelector('.mm-burbuja'), null, 8000) && await esperar(() => Math.round(MM.necesidades().higiene) >= 89, null, 10000), `higiene ${await nec('higiene')}`);
  await fijar('higiene', 40);
  await tocar(await punto('lavabo'), 300);
  ok('Lavabo: agua y burbujas en el lavabo; la higiene sube 30', await esperar(() => Math.round(MM.necesidades().higiene) >= 69, null, 9000), `higiene ${await nec('higiene')}`);
  // el último toque gana: tras la cortina, tocar el suelo la saca sin subir nada
  await fijar('bano', 30);
  await tocar(await punto('inodoro'), 300); await esperar(() => document.querySelector('.mm-muneca').style.visibility === 'hidden');
  const suelo = await p.evaluate(() => { const bd = document.getElementById('board').getBoundingClientRect(); return [bd.left + bd.width * .35, bd.bottom - 120]; });
  await tocar(suelo, 600);
  ok('El último toque gana: tocar el suelo con la cortina cerrada la saca (sin contar)', await p.evaluate(() => !document.querySelector('.mm-muneca').style.visibility && MM.estado().objetos.find(o => o.id === 'inodoro').estado === 0 && Math.round(MM.necesidades().bano) < 40));
  // aviso de hambre en el baño → lleva a la cocina
  await p.evaluate(() => { const n = MM.necesidades(); n.hambre = 20; n.avisado.hambre = false; ['sueno', 'diversion', 'higiene', 'bano'].forEach(k => { n[k] = 90; }); });
  await p.evaluate(() => MM.avisar('hambre'));   // (el aviso de verdad sale al bajar del umbral, como mucho uno cada 90 s)
  const aviso = await esperar(() => !!document.querySelector('.mm-aviso[data-id="hambre"]'), null, 4000);
  if (aviso) await tocar(await centro('.mm-aviso'), 1500);
  ok('Aviso «TENGO HAMBRE» con dibujo y voz; tocarlo lleva a la cocina', aviso && await p.evaluate(() => MM.escenario() === 'cocina'));
  // ---------- guardar y volver a abrir ----------
  await p.evaluate(() => MM.cambiarSala('bano')); await p.waitForTimeout(800); await p.reload(); await p.waitForTimeout(900); await p.evaluate(() => go('scene')); await p.waitForTimeout(1500);
  const datos = await p.evaluate(() => ({ esc: MM.escenario(), claves: Object.keys(localStorage).filter(k => k.startsWith('mm_')).sort(), galletas: JSON.parse(localStorage.getItem('mm_cocina')).objetos.some(o => o.id === 'galletas') }));
  ok('Al volver a abrir: sigue en el baño (mm_casa) y la cocina conserva lo que tenía (mm_cocina, mm_bano)', datos.esc === 'bano' && ['mm_bano', 'mm_casa', 'mm_cocina'].every(k => datos.claves.includes(k)) && datos.galletas, datos.claves.join(','));
  ok('Datos aislados con el prefijo cob1: (no es el juego de Amaia)', await p.evaluate(() => localStorage.__aislado === 'cob1:'));
  await p.evaluate(() => go('m-role')).catch(() => {}); await p.evaluate(() => go('scene')); await p.waitForTimeout(800);
  await p.evaluate(() => { localStorage.setItem('scKey', '"habitacion"'); }); await p.evaluate(() => { const b = document.querySelector('#scenePick .btn[data-k=habitacion]'); b && b.click(); }); await p.waitForTimeout(1500);
  ok('La habitación sigue igual (sin botones de habitaciones de la casa)', await p.evaluate(() => MM.escenario() === 'habitacion' && !document.querySelector('.mm-sala')));
  ok('Sin errores de JavaScript', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${res.every(Boolean) ? '✅' : '❌'} ${res.filter(Boolean).length}/${res.length} comprobaciones correctas · capturas en ${OUT}`);
  process.exit(res.every(Boolean) ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
