#!/usr/bin/env node
/* =====================================================================
   Prueba automática de «Problemas» (6.ª entrega de Pensar: Contar avanzado; Chromium, iPhone e iPad simulados)
   Dos pasos, Repartir, Hacer grupos y ¿Falta o sobra?, con 4 niveles cada uno.
   Uso (desde la raíz del repositorio):
     python3 -m http.server 8765 &
     node docs/propuestas/pensar-2026-11-04/prueba-problemas.js [http://localhost:8765/] [carpeta-capturas]
   ===================================================================== */
const path = require('path'), os = require('os'), fs = require('fs');
const { execSync } = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const BASE = (process.argv[2] || 'http://localhost:8765/').replace(/\/?$/, '/');
const CARP = 'docs/propuestas/pensar-2026-11-04/', COPIA = BASE + CARP + 'index.html';
const RAIZ = path.resolve(__dirname, '../../..');
const OUT = process.argv[3] || fs.mkdtempSync(path.join(os.tmpdir(), 'prueba-problemas-')); fs.mkdirSync(OUT, { recursive: true });
const res = []; const ok = (n, c, x = '') => { res.push(!!c); console.log((c ? '  ✅ ' : '  ❌ ') + n + (x ? ' · ' + x : '')); };
const errores = [];
const DEV = { 'iPhone pequeño vertical': [375, 667, true], 'iPhone vertical': [390, 844, true], 'iPhone horizontal': [844, 390, true], 'iPad vertical': [820, 1180, false], 'iPad horizontal': [1180, 820, false] };
const INIT = () => { window.__voz = []; const mm = window.matchMedia.bind(window);
  window.matchMedia = q => /standalone/.test(q) ? { matches: true, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} } : mm(q);
  Object.defineProperty(navigator, 'standalone', { value: true });
  const v = [{ name: 'Mónica', lang: 'es-ES', voiceURI: 'monica', localService: true, default: true }];
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => v, cancel() {}, speak(u) { window.__voz.push(u.text); }, onvoiceschanged: null } });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; }; };
async function pagina(b, d = DEV['iPhone vertical']) {
  const c = await b.newContext({ viewport: { width: d[0], height: d[1] }, hasTouch: true, isMobile: d[2], deviceScaleFactor: 2 });
  await c.addInitScript(INIT); const p = await c.newPage(); p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  await p.goto(COPIA); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400); return { c, p };
}
const abrir = (p, t, L) => p.evaluate(([t, L]) => { const o = PROBLEMAS.leer(); o.L[t] = L; localStorage.setItem('lv_problemas', JSON.stringify(o)); PROBLEMAS.pb.tipo = t; go('pbJuego'); }, [t, L]);
const voz = p => p.evaluate(() => window.__voz.at(-1) || '');
const clic = (p, sel) => p.click(sel, { force: true });
const responder = (p, v) => p.evaluate(v => { const b = [...document.querySelectorAll('#pbOpts .pbOpt')].find(b => b.getAttribute('aria-label').toLowerCase() === String(v)); b.click(); return !!b; }, v);
const caso = p => p.evaluate(() => { const c = PROBLEMAS.pb.caso; return { L: c.L, tipo: c.tipo, partes: c.partes.map(q => ({ resp: q.resp, opts: q.opts, sf: !!q.sf })), mesa: c.mesa }; });
const malas = (q, n = 2) => q.opts.filter(x => x !== q.resp).slice(0, n);

(async () => {
  execSync('python3 ' + CARP + 'preparar_copia.py', { cwd: RAIZ });
  {
    const git = c => execSync(c, { cwd: RAIZ }).toString().trim();
    ok('Fuera de su carpeta (y de la capa común de lectura) no cambia nada (ni main, ni el juego, ni los archivos de avatar-creador)', git(`git status --porcelain -- . ':!${CARP}' ':!docs/propuestas/lectura-2026-11-17/'`) === '');
    const h = fs.readFileSync(path.join(RAIZ, CARP, 'index.html'), 'utf8');
    ok('La copia carga problemas.css y problemas.js después de Retos y antes de lo propio de la lectura', /retos\.js"><\/script>\n<link rel="stylesheet" href="docs\/propuestas\/pensar-2026-11-04\/problemas\.css">\n<script src="docs\/propuestas\/pensar-2026-11-04\/problemas\.js"><\/script>\n<link rel="stylesheet" href="docs\/propuestas\/pensar-2026-11-04\/lectura-pensar\.css">/.test(h));
  }
  const b = await pw.chromium.launch();
  // ---------- 0. menú, lista, elegir nivel directamente, recordar ----------
  {
    const { c, p } = await pagina(b);
    await p.evaluate(() => go('m-think')); await p.waitForTimeout(300);
    const mt = await p.$$eval('#m-think .big', x => x.map(e => e.lastChild.textContent.trim()));
    ok('Menú Pensar: lo de antes igual y, al final, «PROBLEMAS»', mt.join('|') === 'Memoria|Contar|¿Qué sigue?|Sombras|El diferente|¿Quién es?|RETOS|PROBLEMAS', mt.join('|'));
    await p.click('#m-think [data-go="problemas"]'); await p.waitForTimeout(500);
    const li = await p.evaluate(() => ({ cartas: document.querySelectorAll('#pbLista .reCarta').length, chips: [...document.querySelectorAll('#pbLista .reCarta')].map(c => c.querySelectorAll('.pnChip').length).join(),
      nombres: [...document.querySelectorAll('#pbLista .reAbrir span')].map(e => e.textContent).join('|'), emoji: /\p{Extended_Pictographic}/u.test(document.querySelector('#pbLista').textContent) }));
    ok('Cuatro tipos (dos pasos, repartir, grupos, falta o sobra), cada uno con 4 niveles a la vista, en MAYÚSCULAS y sin emojis', li.cartas === 4 && li.chips === '4,4,4,4' && li.nombres === li.nombres.toLocaleUpperCase('es') && !li.emoji, JSON.stringify(li));
    await p.screenshot({ path: path.join(OUT, 'lista.png') });
    await p.click('#pbLista .reCarta >> nth=2 >> .pnChip >> nth=3'); await p.waitForTimeout(600);
    ok('Un nivel avanzado se elige directamente desde la lista (Grupos, nivel 4, sin pasar por los fáciles)', await p.evaluate(() => current === 'pbJuego' && PROBLEMAS.pb.caso.tipo === 'grupos' && PROBLEMAS.pb.caso.L === 3));
    await p.reload(); await p.waitForTimeout(400); await p.evaluate(() => go('problemas')); await p.waitForTimeout(300);
    ok('Al volver recuerda el último tipo (resaltado) y su nivel', await p.evaluate(() => document.querySelectorAll('#pbLista .reCarta')[2].classList.contains('ultimo') && document.querySelectorAll('#pbLista .reCarta')[2].querySelector('.pnChip.sel').textContent === '4'));
    await c.close();
  }
  // ---------- 1. los problemas: la respuesta es la que dicen los datos; opciones con el error típico ----------
  {
    const { c, p } = await pagina(b);
    const r = await p.evaluate(() => {
      const P = PROBLEMAS, mal = [], N = s => s === '?' ? null : +String(s).replace('−', '-'), trampa = {}, contar = {};
      for (const t of P.TIPOS) for (let L = 0; L < 4; L++) for (let i = 0; i < 1000; i++) {
        const k = P.crear(t, L), h = k.hist.map(x => N(x.num)), q = k.partes, R = q.map(x => x.resp), clave = t + L;
        let esperado, tipico;
        if (t === 'pasos' && L < 2) { esperado = [h[0] + h[1] + h[2]]; tipico = h[0] + h[1]; }
        if (t === 'pasos' && L === 2) { esperado = [h[3] - h[2] - h[1]]; tipico = h[3] - h[2]; }
        if (t === 'pasos' && L === 3) { esperado = [h[0] + h[0] + h[1]]; tipico = h[0] + h[1]; }
        if (t === 'repartir' && L < 3) { const n = h[0], pl = h[1]; esperado = n % pl ? [Math.floor(n / pl), n % pl] : [n / pl]; tipico = pl; if ((n % pl > 0) !== (L === 1)) mal.push([clave, 'resto', n, pl]); }
        if (t === 'repartir' && L === 3) { esperado = [h[0] * h[1] + h[2]]; tipico = h[0] * h[1]; }
        if (t === 'grupos' && L < 2) { const n = h[0], s = h[1]; esperado = n % s ? [Math.floor(n / s), n % s] : [n / s]; tipico = s; if ((n % s > 0) !== (L === 1)) mal.push([clave, 'resto', n, s]); }
        if (t === 'grupos' && L === 2) { esperado = [h[0] * h[1]]; tipico = h[0] + h[1]; }
        if (t === 'grupos' && L === 3) { esperado = [Math.ceil(h[0] / h[1])]; tipico = Math.floor(h[0] / h[1]); if (h[0] % h[1] === 0) mal.push([clave, 'exacto']); }
        if (t === 'falta') { const [nec, tiene] = L < 2 ? [h[0], h[1]] : [h[0] * h[1], h[2]]; esperado = [tiene > nec ? 'sobran' : 'faltan', Math.abs(tiene - nec)]; tipico = L < 2 ? null : Math.abs(tiene - h[0]); if (nec === tiene) mal.push([clave, 'igual']); }
        if (JSON.stringify(R) !== JSON.stringify(esperado)) mal.push([clave, JSON.stringify(R), JSON.stringify(esperado), h.join()]);
        q.forEach(x => { if (x.sf) return; if (x.opts.length !== 4 || new Set(x.opts).size !== 4 || !x.opts.includes(x.resp) || x.opts.some(o => o < 0 || o > 30)) mal.push([clave, 'opts', x.opts.join()]); });
        const nums = [...h.filter(x => x !== null).map(Math.abs), ...R.filter(x => typeof x === 'number')]; if (nums.some(x => x < 0 || x > 20)) mal.push([clave, 'más de 20', nums.join()]);
        if (tipico !== null && tipico !== undefined && tipico !== q[t === 'falta' ? 1 : 0].resp) { trampa[clave] = (trampa[clave] | 0) + (q[t === 'falta' ? 1 : 0].opts.includes(tipico) ? 1 : 0); contar[clave] = (contar[clave] | 0) + 1; }
        const textos = [k.voz, k.solVoz, ...k.sol, ...k.hist.map(x => x.voz + x.cap), ...q.map(x => x.txt + x.voz), ...k.ayudas.map(a => a.txt + a.voz)].join(' ');
        if (/undefined|NaN|null/.test(textos)) mal.push([clave, 'texto', textos.slice(0, 80)]);
        if (q.some(x => x.txt !== x.txt.toLocaleUpperCase('es'))) mal.push([clave, 'minúsculas']);
      }
      const sinTrampa = Object.keys(contar).filter(k => trampa[k] !== contar[k]);
      return { mal: mal.slice(0, 5), n: mal.length, sinTrampa };
    });
    ok('16.000 problemas (4 tipos × 4 niveles): la respuesta es la que dicen las tarjetas; nada pasa de 20; 4 opciones distintas', r.n === 0, JSON.stringify(r.mal));
    ok('Entre las opciones está siempre el error típico (quedarse en el primer paso, olvidar lo que sobra, contar las cosas de un grupo…)', !r.sinTrampa.length, r.sinTrampa.join());
    await c.close();
  }
  // ---------- 2. Dos pasos: un error no da pistas ni quita nada; la 💡, solo si la pide y cada vez más concreta ----------
  {
    const { c, p } = await pagina(b);
    await abrir(p, 'pasos', 0); await p.waitForTimeout(700);
    const ini = await p.evaluate(() => ({ cartas: document.querySelectorAll('#pbHist .pbCarta').length, nums: [...document.querySelectorAll('#pbHist .pbNum')].map(e => e.textContent).join(' '),
      caps: [...document.querySelectorAll('#pbHist .rtCap')].map(e => e.textContent).join('|'), mesa: document.querySelector('#pbMesa').hidden, voz: window.__voz.join(' '), txt: document.querySelector('#pbTexto span').textContent }));
    ok('El problema en 4 tarjetas (número en cifra, dibujo y palabra en MAYÚSCULAS) y la voz lo cuenta entero; la mesa, cerrada', ini.cartas === 4 && /^\d+ [+−]\d+ [+−]\d+ \?$/.test(ini.nums) && ini.caps === ini.caps.toLocaleUpperCase('es') && ini.mesa && /Hay .*Luego .*Después .*al final\?/.test(ini.voz) && /AL FINAL\?$/.test(ini.txt), JSON.stringify(ini));
    await clic(p, '#pbHist .pbCarta >> nth=1'); ok('Tocar una tarjeta lee su paso', /^(Llega|Se |Llegan)/.test(await voz(p)), await voz(p));
    await clic(p, '#pbTexto'); ok('Tocar el mensaje repite el problema entero', /^Hay .*\?$/.test(await voz(p)));
    const k = await caso(p), s0 = await p.evaluate(() => stars), [m1, m2] = malas(k.partes[0]);
    await responder(p, m1); await p.waitForTimeout(200);
    const e1 = await p.evaluate(() => ({ stars, fuera: document.querySelectorAll('#pbOpts .pbOpt.fuera').length, mesa: document.querySelector('#pbMesa').hidden, mira: document.querySelectorAll('.pbCarta.mira').length, nota: document.querySelectorAll('.pbNota').length, txt: document.querySelector('#pbTexto span').textContent }));
    ok('Error: no quita nada, tacha esa opción y NO da pistas (ni mesa, ni tarjetas marcadas, ni el resultado del primer paso)', e1.stars === s0 && e1.fuera === 1 && e1.mesa && !e1.mira && !e1.nota && e1.txt === 'ESE NO. PIENSA OTRA VEZ.' && await voz(p) === 'Ese no. Piensa otra vez.', JSON.stringify(e1));
    await responder(p, m2); await p.waitForTimeout(200);
    ok('Segundo error: solo ofrece la 💡 (no la da)', /bombilla/.test(await voz(p)) && await p.evaluate(() => document.querySelector('#pbPista').classList.contains('ofrece') && document.querySelector('#pbMesa').hidden && !document.querySelector('.pbNota')));
    await clic(p, '#pbPista'); await p.waitForTimeout(150);
    ok('💡 1: marca qué mirar primero (las dos primeras tarjetas)', await p.evaluate(() => [...document.querySelectorAll('.pbCarta.mira')].map(e => e.dataset.i).join()) === '0,1' && /Primero/.test(await voz(p)));
    await clic(p, '#pbPista'); await p.waitForTimeout(150);
    const n2 = await p.evaluate(() => ({ nota: document.querySelector('.pbNota b') && +document.querySelector('.pbNota b').textContent, m: PROBLEMAS.pb.caso.mesa.base }));
    ok('💡 2: enseña el resultado del primer paso', n2.nota === n2.m, JSON.stringify(n2));
    await clic(p, '#pbPista'); await p.waitForTimeout(300);
    const n3 = await p.evaluate(() => ({ mesa: !document.querySelector('#pbMesa').hidden, cnt: document.querySelectorAll('#pbMesa .pbO.cnt:not(.sevan)').length, ayuda: PROBLEMAS.pb.ayuda }));
    ok('💡 3: abre la mesa con los dibujos para contar tocando (los que quedan al final)', n3.mesa && n3.cnt === k.partes[0].resp && n3.ayuda === 3, JSON.stringify(n3));
    const nc = Math.min(2, n3.cnt); for (let i = 0; i < nc; i++) await clic(p, `#pbMesa .pbO.cnt:not(.sevan) >> nth=${i}`);
    ok('En la mesa se cuenta tocando (número encima y en voz)', await p.evaluate(() => document.querySelectorAll('#pbMesa .pbO.contado').length) === nc && await voz(p) === String(nc));
    await p.screenshot({ path: path.join(OUT, 'pasos-pistas.png') });
    await responder(p, k.partes[0].resp); await p.waitForTimeout(300);
    const fin = await p.evaluate(() => ({ stars, sol: [...document.querySelectorAll('#pbSol span')].map(e => e.textContent), otro: !document.querySelector('#pbOtro').hidden, pista: document.querySelector('#pbPista').disabled, datos: JSON.parse(localStorage.getItem('lv_problemas')) }));
    ok('Acierto: +1 ⭐ (como siempre), la solución en 2 cuentas, «JUGAR OTRO» y lo guardado', fin.stars === s0 + 1 && fin.sol.length === 2 && fin.sol.every(x => /^\d+ [+−] \d+ = \d+$/.test(x)) && fin.otro && fin.pista && fin.datos.hechos.pasos === 1, JSON.stringify(fin));
    // al revés y comparar
    for (const [L, re] of [[2, /había al principio\?$/], [3, /tienen entre los dos\?$/]]) {
      await abrir(p, 'pasos', L); await p.waitForTimeout(500); const k2 = await caso(p), t0 = await p.evaluate(() => stars);
      await responder(p, k2.partes[0].resp); await p.waitForTimeout(200);
      ok(`Dos pasos, nivel ${L + 1}: ${L === 2 ? 'pensar al revés' : 'comparar y juntar'} (+1 ⭐)`, re.test(await p.evaluate(() => PROBLEMAS.pb.caso.voz)) && await p.evaluate(() => stars) === t0 + 1);
    }
    await c.close();
  }
  // ---------- 3. Repartir: tocando, con resto (dos preguntas), de cabeza y ¿cuántos había? ----------
  {
    const { c, p } = await pagina(b);
    await abrir(p, 'repartir', 1); await p.waitForTimeout(600); const k = await caso(p);
    const m0 = await p.evaluate(() => ({ abierta: !document.querySelector('#pbMesa').hidden, platos: document.querySelectorAll('.pbPlato').length, monton: document.querySelectorAll('.pbMonton .pbO').length }));
    ok('Nivel 2: la mesa está abierta para repartir tocando (platos y montón)', m0.abierta && m0.platos === k.mesa.p && m0.monton === k.mesa.n, JSON.stringify(m0));
    await clic(p, '.pbPlato >> nth=0'); await clic(p, '.pbPlato >> nth=0'); await clic(p, '.pbPlato >> nth=1');
    const m1 = await p.evaluate(() => ({ en: [...document.querySelectorAll('.pbPlato')].map(x => x.querySelectorAll('.pbO').length).join(), monton: document.querySelectorAll('.pbMonton .pbO').length }));
    ok('Tocar un plato pone uno del montón (sin decir cuántos lleva)', m1.en.startsWith('2,1') && m1.monton === k.mesa.n - 3, JSON.stringify(m1));
    await clic(p, '.pbReset');
    ok('«OTRA VEZ» lo recoge todo para volver a empezar', await p.evaluate(() => [...document.querySelectorAll('.pbPlato')].every(x => !x.querySelector('.pbO'))) && await p.evaluate(n => document.querySelectorAll('.pbMonton .pbO').length === n, k.mesa.n));
    const s0 = await p.evaluate(() => stars);
    await responder(p, k.partes[0].resp); await p.waitForTimeout(1300);
    ok('Primera pregunta bien: pasa a «¿CUÁNTAS SOBRAN?» sin dar estrella todavía', /SOBRAN\?$/.test(await p.textContent('#pbTexto span')) && await p.evaluate(() => stars) === s0);
    await responder(p, malas(k.partes[1], 1)[0]); await p.waitForTimeout(150); const s1 = await p.evaluate(() => stars);
    await responder(p, k.partes[1].resp); await p.waitForTimeout(300);
    ok('Lo que sobra: un error no quita nada; al acertar, +1 ⭐ por el problema entero', s1 === s0 && await p.evaluate(() => stars) === s0 + 1);
    await abrir(p, 'repartir', 2); await p.waitForTimeout(500);
    ok('Nivel 3 (de cabeza): la mesa sale cerrada', await p.evaluate(() => document.querySelector('#pbMesa').hidden));
    await clic(p, '#pbPista'); await clic(p, '#pbPista'); await p.waitForTimeout(200);
    const v = await p.evaluate(() => ({ abierta: !document.querySelector('#pbMesa').hidden, en: [...document.querySelectorAll('.pbPlato')].map(x => x.querySelectorAll('.pbO').length) }));
    ok('💡: abre la mesa y luego hace una vuelta (uno a cada plato); ella sigue', v.abierta && v.en.every(n => n === 1), JSON.stringify(v));
    await clic(p, '#pbPista'); await p.waitForTimeout(200); const k3 = await caso(p);
    ok('💡 3: queda repartido por igual', await p.evaluate(() => [...document.querySelectorAll('.pbPlato')].map(x => x.querySelectorAll('.pbO').length)).then(a => a.every(n => n === k3.partes[0].resp)));
    await abrir(p, 'repartir', 3); await p.waitForTimeout(500); const k4 = await caso(p); const t4 = await p.evaluate(() => stars);
    await responder(p, k4.partes[0].resp); await p.waitForTimeout(200);
    ok('Nivel 4: ¿cuántas había? (platos × cada uno + lo que sobra; +1 ⭐)', /había\?$/.test(await p.evaluate(() => PROBLEMAS.pb.caso.voz)) && await p.evaluate(() => stars) === t4 + 1);
    await c.close();
  }
  // ---------- 4. Hacer grupos ----------
  {
    const { c, p } = await pagina(b);
    await abrir(p, 'grupos', 0); await p.waitForTimeout(600); const k = await caso(p), s = k.mesa.s;
    for (let i = 0; i < s + 1; i++) await clic(p, `.pbG >> nth=${i}`);
    const g = await p.evaluate(() => [...document.querySelectorAll('.pbG')].map(e => (e.className.match(/\bg(\d)\b/) || [])[1] || '-').join(''));
    ok(`Nivel 1: tocando se hacen grupos de ${s} (cada grupo de un color)`, g.startsWith('0'.repeat(s) + '1'), g);
    await clic(p, '.pbG >> nth=0'); ok('Tocar uno de un grupo lo suelta', await p.evaluate(() => !/\bg\d\b/.test(document.querySelector('.pbG').className)));
    const s0 = await p.evaluate(() => stars); await responder(p, k.partes[0].resp); await p.waitForTimeout(200);
    ok('¿Cuántos grupos? bien: +1 ⭐', await p.evaluate(() => stars) === s0 + 1);
    await abrir(p, 'grupos', 2); await p.waitForTimeout(500);
    ok('Nivel 3: cajas cerradas (la mesa cerrada; hay que pensar «cajas × cada una»)', await p.evaluate(() => document.querySelector('#pbMesa').hidden && /En cada caja hay/.test(PROBLEMAS.pb.caso.voz)));
    await abrir(p, 'grupos', 3); await p.waitForTimeout(500); const k4 = await caso(p);
    await clic(p, '#pbPista'); await clic(p, '#pbPista'); await clic(p, '#pbPista'); await p.waitForTimeout(300);
    const gr = await p.evaluate(() => { const c = [...document.querySelectorAll('.pbG')].map(e => (e.className.match(/\bg(\d)\b/) || [])[1]); return { grupos: new Set(c.filter(Boolean)).size, sueltos: c.filter(x => !x).length }; });
    ok('Nivel 4 con la 💡: hace los grupos llenos y deja sueltos los que sobran (que también necesitan caja)', gr.grupos === k4.partes[0].resp - 1 && gr.sueltos > 0, JSON.stringify(gr));
    await c.close();
  }
  // ---------- 5. ¿Falta o sobra? ----------
  {
    const { c, p } = await pagina(b);
    await abrir(p, 'falta', 0); await p.waitForTimeout(600); const k = await caso(p);
    const ini = await p.evaluate(() => ({ sf: [...document.querySelectorAll('#pbOpts .pbSF .rtCap')].map(e => e.textContent.trim()).join('|'), mesa: !document.querySelector('#pbMesa').hidden, duenos: document.querySelectorAll('.pbDueno').length }));
    ok('Nivel 1: primero «SOBRAN» o «FALTAN» (con dibujo); la mesa empareja uno a uno', ini.sf === 'SOBRAN|FALTAN' && ini.mesa && ini.duenos === k.mesa.a, JSON.stringify(ini));
    const s0 = await p.evaluate(() => stars), otra = k.partes[0].resp === 'sobran' ? 'faltan' : 'sobran';
    await responder(p, otra); await p.waitForTimeout(150);
    ok('Elegir mal «sobran/faltan»: se tacha y no quita nada', await p.evaluate(() => document.querySelectorAll('#pbOpts .fuera').length) === 1 && await p.evaluate(() => stars) === s0);
    await responder(p, k.partes[0].resp); await p.waitForTimeout(1300);
    ok('Después: ¿cuántos sobran (o faltan)?', new RegExp(k.partes[0].resp.toUpperCase() + '\\?$').test(await p.textContent('#pbTexto span')) && await p.evaluate(() => document.querySelectorAll('#pbOpts .pbOpt .num').length) === 4);
    await responder(p, k.partes[1].resp); await p.waitForTimeout(200);
    ok('Acierto: +1 ⭐', await p.evaluate(() => stars) === s0 + 1);
    await abrir(p, 'falta', 3); await p.waitForTimeout(500); const k4 = await caso(p);
    ok('Nivel 4: platos llenos (hay que calcular cuántas hacen falta); la mesa, cerrada', await p.evaluate(() => document.querySelector('#pbMesa').hidden) && /platos con/.test(await p.evaluate(() => PROBLEMAS.pb.caso.voz)) && k4.partes.length === 2);
    await c.close();
  }
  // ---------- 6. propone el nivel siguiente, pero no lo cambia solo ----------
  {
    const { c, p } = await pagina(b);
    await abrir(p, 'grupos', 1); await p.waitForTimeout(500);
    for (let i = 0; i < 3; i++) { const k = await caso(p); for (const q of k.partes) { await responder(p, q.resp); await p.waitForTimeout(1300); } if (i < 2) { await clic(p, '#pbOtro'); await p.waitForTimeout(500); } }
    ok('Tres seguidos sin ayuda ni errores: propone el nivel siguiente (resaltado y en voz) sin cambiarlo', await p.evaluate(() => document.querySelectorAll('#pbChips .pnChip')[2].classList.contains('sugerido') && PROBLEMAS.leer().L.grupos === 1) && /prueba el nivel 3/.test(await voz(p)));
    await c.close();
  }
  // ---------- 7. datos: solo la clave nueva; lo guardado mal no rompe nada ----------
  {
    const { c, p } = await pagina(b);
    const PREVIOS = { stars: '20', lv_contar2: '{"v":1,"L":4,"max":4,"ok":0,"apuros":0,"prueba":"hecha"}', lv_retos: '{"v":1,"ultimo":"tabla","L":{"tabla":2},"hechos":{}}', gal: '[]', avatar: '{"v":1}' };
    await p.evaluate(a => { localStorage.clear(); for (const [k, v] of Object.entries(a)) localStorage.setItem(k, v); localStorage.setItem('lv_problemas', '{"L":{"pasos":99,"falta":"x"},"ultimo":"nada","hechos":{"grupos":-3}}'); }, PREVIOS);
    await p.reload(); await p.waitForTimeout(400);
    const l = await p.evaluate(() => PROBLEMAS.leer());
    ok('Lo guardado mal se corrige al leer (nivel dentro de lo que hay; lo demás, vacío)', l.L.pasos === 3 && l.L.falta === undefined && l.ultimo === '' && !l.hechos.grupos, JSON.stringify(l));
    await abrir(p, 'pasos', 0); await p.waitForTimeout(500); const k = await caso(p); await responder(p, k.partes[0].resp); await p.waitForTimeout(200);
    const d = await p.evaluate(a => Object.keys(a).filter(k => k !== 'stars' && localStorage.getItem(k) !== a[k]).concat(Object.keys(localStorage).filter(k => !(k in a) && k !== 'lv_problemas')), PREVIOS);
    ok('Solo escribe «lv_problemas» (y las estrellas): ninguna otra clave cambia', !d.length && await p.evaluate(() => stars) === 21, d.join());
    await c.close();
  }
  // ---------- 8. cabe y se toca bien en el iPhone (las dos orientaciones) y el iPad ----------
  for (const [dn, d] of Object.entries(DEV)) {
    const { c, p } = await pagina(b, d), fallos = [];
    const revisar = nombre => p.evaluate(nombre => {
      const f = [], W = innerWidth, H = innerHeight, sec = document.querySelector('section.screen.on');
      sec.querySelectorAll('button, .pbNota, .rtCap, .pbNum, #pbTexto span, .pbSol span').forEach(e => { if (!e.getClientRects().length || e.closest('[hidden]')) return; const r = e.getBoundingClientRect();
        if (r.left < -1 || r.right > W + 1 || r.bottom > H + 1 || r.top < -1) f.push(`${nombre}: fuera ${e.className || e.id} ${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}`);
        if (e.matches('button') && (r.width < 44 || r.height < 44) && !e.closest('.pbEn')) f.push(`${nombre}: pequeño ${e.className || e.id} ${Math.round(r.width)}×${Math.round(r.height)}`);
        if (!e.matches('button') && (e.scrollWidth > e.clientWidth + 1)) f.push(`${nombre}: cortado ${e.textContent}`);
        if (!e.matches('button') && /[A-ZÁÉÍÓÚÑ]/i.test(e.textContent) && parseFloat(getComputedStyle(e).fontSize) < 16) f.push(`${nombre}: letra pequeña ${e.textContent}`); });
      if (document.documentElement.scrollWidth > W + 1) f.push(nombre + ': la página se desplaza a lo ancho');
      return f; }, nombre);
    await p.evaluate(() => go('problemas')); await p.waitForTimeout(400); fallos.push(...await revisar('lista'));
    for (const t of ['pasos', 'repartir', 'grupos', 'falta']) for (const L of [0, 3]) {
      await abrir(p, t, L); await p.waitForTimeout(500); fallos.push(...await revisar(`${t} ${L + 1}`));
      await clic(p, '#pbPista'); await clic(p, '#pbPista'); await clic(p, '#pbPista'); await p.waitForTimeout(400); fallos.push(...await revisar(`${t} ${L + 1} con pistas`));
      if (L === 3) await p.screenshot({ path: path.join(OUT, `${dn.replace(/ /g, '-')}-${t}.png`) });
      const k = await caso(p); for (const q of k.partes) { await responder(p, q.resp); await p.waitForTimeout(1300); } fallos.push(...await revisar(`${t} ${L + 1} resuelto`));
    }
    ok(`${dn}: todo cabe (nada fuera ni cortado), letra de 16 px o más y todo lo que se toca mide 44 px o más`, !fallos.length, fallos.slice(0, 4).join(' || '));
    if (dn === 'iPhone pequeño vertical') {   // los problemas salen al azar: 160 más, solo las palabras de las tarjetas
      const cortadas = [];
      for (const t of ['pasos', 'repartir', 'grupos', 'falta']) for (let L = 0; L < 4; L++) { await abrir(p, t, L); await p.waitForTimeout(250);
        for (let i = 0; i < 10; i++) { await p.evaluate(() => PROBLEMAS.ronda()); await p.waitForTimeout(220);
          cortadas.push(...await p.evaluate(() => [...document.querySelectorAll('#pbHist .rtCap, #pbHist .pbNum')].filter(e => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().right > innerWidth).map(e => e.textContent))); } }
      ok('iPhone pequeño: en 160 problemas al azar, ninguna palabra ni número de las tarjetas se corta', !cortadas.length, [...new Set(cortadas)].join(', '));
    }
    await c.close();
  }
  ok('Sin errores de JavaScript', !errores.length, errores.slice(0, 3).join(' | '));
  await b.close();
  const n = res.filter(Boolean).length; console.log(`\n${n === res.length ? '✅' : '❌'} ${n}/${res.length} comprobaciones correctas · capturas en ${OUT}`);
  process.exit(n === res.length ? 0 : 1);
})();
