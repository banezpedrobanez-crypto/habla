/* Diseñado y desarrollado por Pedro Bañez Paucar (PB) - 2026 */
'use strict';
/* ===== INGLÉS DESDE CERO: lees, repites y te corrige palabra por palabra =====
   Las lecciones vienen dentro de la app (no necesitan clave de IA). */

/* [inglés, español, cómo se lee, consejo opcional] */
const CERO = [
  { id: 'saludar', t: 'Saludar', s: 'Hello, good morning', items: [
    ['Hello', 'Hola', 'je-LÓU', 'La "h" suena como una "j" suave.'],
    ['Hi', 'Hola (entre amigos)', 'JAI'],
    ['Good morning', 'Buenos días', 'gud MÓR-ning'],
    ['Good afternoon', 'Buenas tardes', 'gud af-ter-NÚN'],
    ['Good night', 'Buenas noches (al despedirte)', 'gud NAIT'],
    ['How are you?', '¿Cómo estás?', 'jau AR yu'],
    ['I am fine, thank you', 'Estoy bien, gracias', 'ai am FAIN, zenk yu', 'En "thank" saca un poquito la lengua entre los dientes.'],
    ['Please', 'Por favor', 'PLIS'],
    ['Goodbye', 'Adiós', 'gud-BÁI'],
    ['See you tomorrow', 'Nos vemos mañana', 'SI yu tu-MÓ-rou']],
    story: [['Hello! Good morning, Ana.', '¡Hola! Buenos días, Ana.'], ['How are you?', '¿Cómo estás?'], ['I am fine, thank you.', 'Estoy bien, gracias.'], ['Goodbye, see you tomorrow.', 'Adiós, nos vemos mañana.']] },
  { id: 'presentar', t: 'Presentarme', s: 'My name is Pedro', items: [
    ['My name is Pedro', 'Me llamo Pedro', 'mai NÉIM is PÉ-dro'],
    ['Nice to meet you', 'Mucho gusto', 'NAIS tu MIT yu'],
    ['I am from Peru', 'Soy de Perú', 'ai am from pe-RÚ'],
    ['I live in Lima', 'Vivo en Lima', 'ai LIV in LÍ-ma'],
    ['I am twenty years old', 'Tengo veinte años', 'ai am TUÉN-ti YÍRS óuld'],
    ['I am a student', 'Soy estudiante', 'ai am a STIÚ-dent'],
    ['I study management', 'Estudio administración', 'ai STÁ-di MÁ-nach-ment'],
    ['I work in a warehouse', 'Trabajo en un almacén', 'ai UÉRK in a UÉR-jaus'],
    ['I like motorcycles', 'Me gustan las motos', 'ai LAIK MÓU-tor-sai-kels']],
    story: [['My name is Pedro.', 'Me llamo Pedro.'], ['I am from Peru and I live in Lima.', 'Soy de Perú y vivo en Lima.'], ['I am a student.', 'Soy estudiante.'], ['I like my motorcycle.', 'Me gusta mi moto.']] },
  { id: 'sonidos', t: 'Los sonidos', s: 'Cómo se lee cada letra', items: [
    ['House', 'Casa', 'JAUS', 'La "h" sí suena: como una "j" suave.'],
    ['Name', 'Nombre', 'NÉIM', 'La "a" muchas veces suena "ei".'],
    ['Time', 'Hora / tiempo', 'TÁIM', 'La "i" muchas veces suena "ai".'],
    ['Phone', 'Teléfono', 'FÓUN', '"ph" suena como "f".'],
    ['Thank you', 'Gracias', 'ZENK yu', '"th": la punta de la lengua entre los dientes y sopla.'],
    ['This is my job', 'Este es mi trabajo', 'DIS is mai YOB', 'La "j" suena parecido a la "ch" suave.'],
    ['Water', 'Agua', 'UÓ-ter', 'La "w" suena como "u".'],
    ['Very good', 'Muy bien', 'VÉ-ri GUD', 'Para la "v", muerde suave tu labio de abajo.'],
    ['Street', 'Calle', 'STRIT', 'No digas "es" antes: empieza directo con la "s".'],
    ['Yellow', 'Amarillo', 'YÉ-lou']],
    story: [['This is my house.', 'Esta es mi casa.'], ['The house is yellow.', 'La casa es amarilla.'], ['The street is very good.', 'La calle es muy buena.']] },
  { id: 'numeros', t: 'Números y hora', s: 'One, two, three', items: [
    ['One, two, three', 'Uno, dos, tres', 'UÁN, TU, ZRI'],
    ['Four, five, six', 'Cuatro, cinco, seis', 'FOR, FAIV, SIKS'],
    ['Seven, eight, nine, ten', 'Siete, ocho, nueve, diez', 'SÉ-ven, EIT, NAIN, TEN'],
    ['Twenty boxes', 'Veinte cajas', 'TUÉN-ti BÓK-sis'],
    ['One hundred', 'Cien', 'uán JÁN-dred'],
    ['What time is it?', '¿Qué hora es?', 'uat TÁIM is it'],
    ['It is three o\'clock', 'Son las tres en punto', 'it is ZRI o-KLÓK'],
    ['Today is Monday', 'Hoy es lunes', 'tu-DÉI is MÁN-dei'],
    ['See you on Friday', 'Nos vemos el viernes', 'SI yu on FRÁI-dei']],
    story: [['Today is Monday.', 'Hoy es lunes.'], ['It is seven o\'clock.', 'Son las siete en punto.'], ['I have ten boxes.', 'Tengo diez cajas.'], ['See you on Friday.', 'Nos vemos el viernes.']] },
  { id: 'almacen', t: 'En el almacén', s: 'Box, pallet, order', items: [
    ['A box', 'Una caja', 'a BÓKS'],
    ['A truck', 'Un camión', 'a TRAK'],
    ['A shelf', 'Un estante', 'a SHELF'],
    ['The order', 'El pedido', 'di ÓR-der'],
    ['Where is the box?', '¿Dónde está la caja?', 'uér is de BÓKS'],
    ['The order is ready', 'El pedido está listo', 'di ÓR-der is RÉ-di'],
    ['We need more boxes', 'Necesitamos más cajas', 'ui NID mor BÓK-sis'],
    ['Check the stock', 'Revisa el stock', 'CHEK de STOK'],
    ['Be careful', 'Ten cuidado', 'bi KÉR-ful']],
    story: [['The truck is here.', 'El camión está aquí.'], ['Where is the order?', '¿Dónde está el pedido?'], ['It is on the shelf.', 'Está en el estante.'], ['Good, the order is ready.', 'Bien, el pedido está listo.']] },
  { id: 'preguntar', t: 'Preguntar', s: 'Where is...?', items: [
    ['What is this?', '¿Qué es esto?', 'uat is DIS'],
    ['Where is the bathroom?', '¿Dónde está el baño?', 'uér is de BÁZ-rum'],
    ['How much is it?', '¿Cuánto cuesta?', 'jau MACH is it'],
    ['Can you help me?', '¿Me puedes ayudar?', 'kan yu JELP mi'],
    ['Can you repeat, please?', '¿Puedes repetir, por favor?', 'kan yu ri-PÍT, PLIS'],
    ['I do not understand', 'No entiendo', 'ai du not an-der-STÁND'],
    ['More slowly, please', 'Más despacio, por favor', 'mor SLÓU-li, PLIS'],
    ['What does it mean?', '¿Qué significa?', 'uat das it MIN']],
    story: [['Excuse me, can you help me?', 'Disculpe, ¿me puede ayudar?'], ['Where is the bathroom?', '¿Dónde está el baño?'], ['I do not understand.', 'No entiendo.'], ['More slowly, please.', 'Más despacio, por favor.']] },
  { id: 'comida', t: 'Comida y compras', s: 'A coffee, please', items: [
    ['Bread', 'Pan', 'BRED'],
    ['Chicken and rice', 'Pollo y arroz', 'CHÍ-ken and RÁIS'],
    ['A coffee, please', 'Un café, por favor', 'a KÓ-fi, PLIS'],
    ['I want some water', 'Quiero un poco de agua', 'ai UÓNT sam UÓ-ter'],
    ['I am hungry', 'Tengo hambre', 'ai am JÁN-gri'],
    ['The bill, please', 'La cuenta, por favor', 'de BIL, PLIS'],
    ['It is very good', 'Está muy rico', 'it is VÉ-ri GUD'],
    ['Can I pay by card?', '¿Puedo pagar con tarjeta?', 'kan ai PEI bai KARD']],
    story: [['I am hungry.', 'Tengo hambre.'], ['I want chicken and rice.', 'Quiero pollo y arroz.'], ['A coffee, please.', 'Un café, por favor.'], ['The bill, please.', 'La cuenta, por favor.']] },
  { id: 'midia', t: 'Mi día', s: 'I go to work', items: [
    ['I wake up at six', 'Me despierto a las seis', 'ai UÉIK ap at SIKS'],
    ['I have breakfast', 'Tomo desayuno', 'ai jav BRÉK-fast'],
    ['I go to work', 'Voy al trabajo', 'ai GÓU tu UÉRK'],
    ['I ride my motorcycle', 'Manejo mi moto', 'ai RAID mai MÓU-tor-sai-kel'],
    ['I have lunch', 'Almuerzo', 'ai jav LANCH'],
    ['I study at night', 'Estudio en la noche', 'ai STÁ-di at NAIT'],
    ['I go home', 'Voy a mi casa', 'ai GÓU JOUM'],
    ['I am learning English', 'Estoy aprendiendo inglés', 'ai am LÉR-ning ÍNG-lish']],
    story: [['I wake up at six.', 'Me despierto a las seis.'], ['I go to work on my motorcycle.', 'Voy al trabajo en mi moto.'], ['I study English at night.', 'Estudio inglés en la noche.'], ['I am very happy.', 'Estoy muy feliz.']] }
];

/* Significado de cada palabra de los cuentos (toca para verla) */
const GLOS = { a: 'un / una', am: 'soy / estoy', ana: 'Ana (nombre)', and: 'y', are: 'eres / estás', at: 'a (hora o lugar)', bathroom: 'baño', bill: 'cuenta', boxes: 'cajas', can: 'puede', chicken: 'pollo', coffee: 'café', day: 'día', do: 'ayuda para negar o preguntar', english: 'inglés', excuse: 'disculpe', fine: 'bien', friday: 'viernes', from: 'de (un lugar)', go: 'voy / ir', good: 'bueno / bien', goodbye: 'adiós', happy: 'feliz', have: 'tengo / tomar', hello: 'hola', help: 'ayudar', here: 'aquí', house: 'casa', how: 'cómo', hungry: 'hambriento', i: 'yo', in: 'en', is: 'es / está', it: 'eso', like: 'gustar', lima: 'Lima', live: 'vivo', me: 'me / a mí', monday: 'lunes', morning: 'mañana', more: 'más', motorcycle: 'moto', my: 'mi', name: 'nombre', night: 'noche', not: 'no', oclock: 'en punto', on: 'en / sobre', order: 'pedido', pedro: 'Pedro', peru: 'Perú', please: 'por favor', ready: 'listo', rice: 'arroz', see: 'ver', seven: 'siete', shelf: 'estante', six: 'seis', slowly: 'despacio', street: 'calle', student: 'estudiante', study: 'estudio', ten: 'diez', thank: 'agradecer', the: 'el / la', this: 'esto / este', to: 'a / para', today: 'hoy', tomorrow: 'mañana (el día que sigue)', truck: 'camión', understand: 'entender', up: 'arriba ("wake up" = despertar)', very: 'muy', wake: 'despertar', want: 'quiero', where: 'dónde', work: 'trabajo', yellow: 'amarillo', you: 'tú / usted' };

/* ===== Comparar lo que dijiste con la frase ===== */
const NUMS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const numWords = n => n === 100 ? 'one hundred' : n < 20 ? NUMS[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + NUMS[n % 10] : '');
function normEn(t) {
  return String(t || '').toLowerCase().replace(/[’`]/g, "'")
    .replace(/\b(\d{1,2}):00\b/g, "$1 o'clock")
    .replace(/\b(100|[1-9]?\d)\b/g, (m, n) => numWords(+n))
    .replace(/\bi'm\b/g, 'i am').replace(/\b(it|what|where|that|how)'s\b/g, '$1 is').replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\bdon't\b/g, 'do not').replace(/\bdoesn't\b/g, 'does not').replace(/\bcan't\b|\bcannot\b/g, 'can not')
    .replace(/\bo'?\s?clock\b/g, 'oclock').replace(/\bgood\s+bye\b/g, 'goodbye').replace(/\bware\s+house\b/g, 'warehouse').replace(/\bok\b/g, 'okay')
    .replace(/'/g, '').replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean);
}
/* Palabras que suenan igual */
const SAME = [['to', 'too', 'two'], ['for', 'four', 'fore'], ['eight', 'ate'], ['hi', 'high'], ['bye', 'by', 'buy'], ['one', 'won'], ['see', 'sea'], ['be', 'bee'], ['there', 'their'], ['meet', 'meat'], ['night', 'knight'], ['right', 'write'], ['i', 'eye'], ['no', 'know']];
function lev(a, b) {
  const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } }
  return d[b.length];
}
const sameWord = (a, b) => a === b || SAME.some(g => g.includes(a) && g.includes(b)) || (a.length >= 6 && lev(a, b) <= 1);
/* Devuelve, por cada palabra de la frase, si la dijiste (en orden) */
function matchPhrase(target, heard) {
  const shown = target.split(/\s+/).filter(Boolean);
  const toks = [], owner = [];
  shown.forEach((w, i) => normEn(w).forEach(t => { toks.push(t); owner.push(i); }));
  const said = normEn(heard), n = toks.length, m = said.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = sameWord(toks[i], said[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(n).fill(false);
  for (let i = 0, j = 0; i < n && j < m;) { if (sameWord(toks[i], said[j]) && L[i][j] === L[i + 1][j + 1] + 1) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const words = shown.map((w, i) => ({ w, ok: owner.some(o => o === i) && owner.every((o, k) => o !== i || hit[k]) }));
  const score = n ? L[0][0] / n : 0;
  return { words, score, all: words.every(x => x.ok) };
}

/* ===== Escuchar (reconocimiento de voz del navegador) ===== */
function listenEn(onInterim) {
  let sr, done = false, finish;
  const promise = new Promise(resolve => {
    const alts = []; let interim = '', error = '', timer = null;
    finish = () => { if (done) return; done = true; clearTimeout(timer); if (!alts.length && interim) alts.push(interim); resolve({ alts, error }); };
    try {
      sr = new SRClass(); sr.lang = 'en-US'; sr.interimResults = true; sr.continuous = false; sr.maxAlternatives = 5;
      sr.onresult = e => {
        let live = '';
        for (let i = 0; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) for (let k = 0; k < r.length; k++) alts.push(r[k].transcript);
          live += r[0].transcript + ' ';
        }
        interim = live.trim(); onInterim && onInterim(interim);
      };
      sr.onerror = e => { error = e.error || 'error'; };
      sr.onend = finish;
      sr.start();
      timer = setTimeout(() => { try { sr.stop(); } catch (e) { } setTimeout(finish, 1500); }, 9000);
    } catch (e) { error = 'error'; finish(); }
  });
  return { promise, stop: () => { try { sr && sr.stop(); } catch (e) { } }, cancel: () => { try { sr && sr.abort(); } catch (e) { } finish && finish(); } };
}

/* ===== Pantalla: camino de lecciones ===== */
const zeroNext = () => { const i = CERO.findIndex(l => !S.zero.done.includes(l.id)); return i < 0 ? CERO.length - 1 : i; };
const zeroItem = key => { const [id, i] = String(key).split(':'); const l = CERO.find(x => x.id === id); return l && l.items[+i] ? { key, l, it: l.items[+i] } : null; };
function ceroHome(box) {
  const next = zeroNext(), rev = S.zero.review.map(zeroItem).filter(Boolean);
  box.innerHTML = `<p class="mut" style="margin:-4px 0 12px">Paso a paso, todo explicado en español.</p>
  <div class="path">${CERO.map((l, i) => {
    const done = S.zero.done.includes(l.id), state = done ? 'done' : i === next ? 'now' : 'lock';
    return `<button class="step ${state}" data-l="${i}"><span class="dot">${ic(done ? 'check' : i === next ? 'play' : 'lock', 20)}</span><span class="box"><b>${i + 1}. ${l.t}</b><span>${l.s}</span></span></button>`;
  }).join('')}</div>
  ${rev.length ? `<button class="card feature" id="rev"><span class="icbox alt">${ic('refresh', 22)}</span><span><b>Repaso</b><span class="mut">${rev.length} frase(s) que te costaron</span></span></button>` : ''}
  <p class="mut small">La corrección te marca las palabras que no se entendieron. No mide tu acento exacto.</p>`;
  $$('[data-l]', box).forEach(b => b.onclick = () => {
    const i = +b.dataset.l;
    if (i > next && !S.zero.done.includes(CERO[i].id)) { toast('Primero termina la lección anterior'); return; }
    startLesson(CERO[i]);
  });
  const rv = $('#rev', box); if (rv) rv.onclick = () => startReview(rev.slice(0, 8));
}

function lessonHead(i, n, label) {
  return `<div class="lhead"><button class="iconbtn" data-go="ingles" aria-label="Volver">${ic('back')}</button><div class="prog"><i style="width:${Math.round(i / n * 100)}%"></i></div><span class="mut small">${label || (i + 1) + ' de ' + n}</span></div>`;
}

function startLesson(l) {
  const el = $('#view'); window.scrollTo(0, 0);
  let i = S.zero.pos[l.id] | 0; if (i < 0 || i >= l.items.length) i = 0;
  const next = () => {
    i++; S.zero.pos[l.id] = i; save(); window.scrollTo(0, 0);
    if (i < l.items.length) readItem(); else { delete S.zero.pos[l.id]; save(); quiz(el, l, score => story(el, l, score)); }
  };
  const readItem = () => readScreen(el, { it: l.items[i], key: l.id + ':' + i, head: lessonHead(i, l.items.length), onNext: next });
  readItem();
}
function startReview(list) {
  const el = $('#view'); let i = 0;
  const step = () => {
    if (i >= list.length) { toast('¡Repaso terminado!'); go('ingles'); return; }
    const { key, it } = list[i];
    readScreen(el, { it, key, review: true, head: lessonHead(i, list.length, 'Repaso ' + (i + 1) + '/' + list.length), onNext: () => { i++; step(); } });
  };
  step();
}

/* ===== Leer en voz alta con corrección ===== */
function readScreen(el, { it, key, head, onNext, review }) {
  if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
  const [en, es, pron, tip] = it;
  let tries = 0, listening = null, rec = null, counted = false, alive = true;
  el.innerHTML = `${head}
  <p class="mut">Lee en voz alta</p>
  <div class="card center">
    <div class="phrase ${en.length > 16 ? 'long' : ''}">${esc(en)}</div>
    <div class="pron">Se lee: <b>${esc(pron)}</b></div>
    <p class="mut">Significa: ${esc(es)}</p>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn sec" id="hear">${ic('sound', 16)} Escuchar</button><button class="btn sec" id="slow">${ic('slow', 16)} Lento</button></div>
    ${tip ? `<p class="small mut" style="margin-top:10px">${esc(tip)}</p>` : ''}
  </div>
  <div class="card center">
    <p class="mut small">Mientras hablas</p>
    <div class="words" id="wd">${en.split(/\s+/).map(w => `<span>${esc(w)}</span>`).join('')}</div>
    <p class="small" id="fb" role="status">Toca el micrófono y lee la frase.</p>
  </div>
  <div class="center" style="margin-top:18px"><button class="bigmic" id="mic" aria-label="Hablar">${ic('mic', 38)}</button><p class="mut small" id="mt" style="margin-top:18px">Toca y lee</p></div>
  <div id="after" style="margin-top:12px"></div>`;
  const wd = $('#wd', el), fb = $('#fb', el), mic = $('#mic', el), mt = $('#mt', el), after = $('#after', el);
  cleanup = () => { alive = false; listening && listening.cancel(); rec && rec.cancel(); };
  const stopListen = () => { const l = listening; if (!l) return; listening = null; l.cancel(); idle(); fb.textContent = 'Toca el micrófono y lee la frase.'; };
  $('#hear', el).onclick = () => { stopListen(); say(en, 'en-US', 0.9); };
  $('#slow', el).onclick = () => { stopListen(); say(en, 'en-US', 0.55); };
  if (S.settings.autoSpeak) say(en, 'en-US', 0.8);
  const idle = () => { if (!alive) return; mic.classList.remove('rec'); mic.disabled = false; mic.innerHTML = ic('mic', 38); mt.textContent = 'Toca y lee'; };
  const paint = (m, live) => { $$('span', wd).forEach((x, k) => x.className = m.words[k]?.ok ? 'ok' : live ? '' : 'bad'); };
  const showNext = (label, sec) => {
    after.innerHTML = `<button class="btn big ${sec ? 'sec' : ''}" id="nx">${label} ${ic('next', 18)}</button>`;
    $('#nx', after).onclick = () => { cleanup && cleanup(); cleanup = null; onNext(); };
  };
  const addReview = () => { if (!S.zero.review.includes(key)) S.zero.review.push(key); };
  const result = (m, heard) => {
    tries++; paint(m);
    if (!counted) { counted = true; addSession({ type: 'ingles', dur: 20, err: m.all ? 0 : 1, level: S.english.level }); }
    if (m.all) {
      if (review && tries === 1) S.zero.review = S.zero.review.filter(k => k !== key);
      save(); fb.innerHTML = '<b class="good">¡Muy bien! Se te entendió todo.</b>'; showNext('Siguiente'); return;
    }
    const bad = m.words.filter(x => !x.ok).map(x => x.w.replace(/[.,!?]/g, ''));
    fb.innerHTML = `Repite: <b class="badc">${esc(bad.join(' '))}</b>. Escúchalo en lento y dilo otra vez: <span class="warnc">${esc(pron)}</span>${heard ? `<br><span class="mut">Escuché: “${esc(heard)}”</span>` : ''}`;
    if (tries >= 2) { addReview(); save(); showNext('Seguir (la repasamos luego)', true); }
  };
  const selfCheck = msg => {
    fb.innerHTML = `<span class="warnc">${msg}</span><br>Escucha la frase, repítela y, si te salió, continúa.`;
    showNext('Ya la dije, seguir', true);
  };
  const best = alts => alts.map(a => ({ a, m: matchPhrase(en, a) })).sort((x, y) => y.m.score - x.m.score)[0];
  // Con clave de IA y sin reconocimiento del navegador: se graba y la IA lo pasa a texto
  const viaAI = async () => {
    if (!rec) {
      rec = new Rec({ lang: 'en-US', live: false, onLevel: () => { } });
      mic.disabled = true;
      try { await rec.start(); } catch (e) { rec = null; toast('No pude usar el micrófono'); idle(); return; }
      if (!alive) { rec.cancel(); return; }
      mic.disabled = false; mic.classList.add('rec'); mic.innerHTML = ic('stop', 38); mt.textContent = 'Toca cuando termines';
      return;
    }
    mic.disabled = true; mt.textContent = 'Revisando…';
    const r = await rec.stop(); rec = null;
    const t = await transcribe(r.blob, 'en');
    if (!alive) return; idle();
    if (!t) { fb.textContent = 'No te escuché. Acércate al micrófono y prueba otra vez.'; return; }
    result(matchPhrase(en, t), t);
  };
  let useAI = !SRClass;
  mic.onclick = async () => {
    try { speechSynthesis.cancel(); } catch (e) { }
    if (useAI) {
      if (!hasAI()) { selfCheck('Este navegador no puede revisar tu voz. Abre Habla en Chrome.'); return; }
      viaAI(); return;
    }
    if (listening) { listening.stop(); return; }
    paint({ words: [] }, true); fb.textContent = 'Te escucho…';
    mic.classList.add('rec'); mic.innerHTML = ic('stop', 38); mt.textContent = 'Lee ahora';
    const current = listening = listenEn(t => { if (alive) paint(matchPhrase(en, t), true); });
    const { alts, error } = await current.promise;
    if (!alive || listening !== current) return;
    listening = null; idle();
    if (alts.length) { const b = best(alts); result(b.m, b.a); return; }
    if (error === 'not-allowed' || error === 'service-not-allowed') { fb.innerHTML = '<span class="warnc">Falta el permiso del micrófono. Toca el candado junto a la dirección y permítelo.</span>'; return; }
    if (error === 'network') { selfCheck('Sin internet no puedo corregirte.'); return; }
    if (error === 'audio-capture' || error === 'language-not-supported') { useAI = true; fb.textContent = 'Toca el micrófono otra vez.'; return; }
    if (error !== 'aborted') { fb.textContent = 'No te escuché. Toca el micrófono y habla un poco más fuerte.'; }
  };
}

/* ===== Mini prueba ===== */
function quiz(el, l, onDone) {
  if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
  const shuffle = a => [...a].sort(() => Math.random() - .5);
  const qs = shuffle(l.items).slice(0, 4); let i = 0, good = 0;
  const step = () => {
    if (i >= qs.length) { onDone(Math.round(good / qs.length * 100)); return; }
    const it = qs[i], listen = i % 2 === 1;
    const opts = shuffle([it, ...shuffle(l.items.filter(x => x !== it)).slice(0, 2)]);
    el.innerHTML = `${lessonHead(i, qs.length, 'Prueba ' + (i + 1) + '/' + qs.length)}
    <div class="card hl center">${listen
      ? `<p class="mut">Escucha. ¿Qué significa?</p><button class="bigmic" id="pl" aria-label="Escuchar">${ic('sound', 36)}</button>`
      : `<p class="mut">¿Cómo se dice en inglés?</p><h2 style="margin-top:8px">${esc(it[1])}</h2>`}</div>
    ${opts.map((o, k) => `<button class="btn sec opt" data-k="${k}">${esc(listen ? o[1] : o[0])}</button>`).join('')}
    <div id="res" style="margin-top:8px"></div>`;
    if (listen) { say(it[0], 'en-US', 0.8); $('#pl', el).onclick = () => say(it[0], 'en-US', 0.65); }
    $$('.opt', el).forEach(b => b.onclick = () => {
      const o = opts[+b.dataset.k], ok = o === it;
      $$('.opt', el).forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === it) x.classList.add('right'); });
      if (ok) good++; else { b.classList.add('wrong'); const key = l.id + ':' + l.items.indexOf(it); if (!S.zero.review.includes(key)) S.zero.review.push(key); save(); }
      say(it[0], 'en-US', 0.85);
      $('#res', el).innerHTML = `<p class="center ${ok ? 'good' : 'badc'}"><b>${ok ? '¡Correcto!' : 'Era: ' + esc(listen ? it[1] : it[0])}</b></p><button class="btn big" id="nx">Siguiente ${ic('next', 18)}</button>`;
      $('#nx', el).onclick = () => { i++; step(); };
    });
  };
  step();
}

/* ===== Cuento corto ===== */
function story(el, l, score) {
  el.innerHTML = `${lessonHead(1, 1, 'Cuento')}
  <h2>Lee el cuento</h2>
  <p class="mut small">Toca cualquier palabra para escucharla y ver qué significa.</p>
  <div class="card story">${l.story.map(([en]) => en.split(' ').map(w => `<button data-w="${esc(w)}">${esc(w)}</button>`).join(' ')).join(' ')}</div>
  <div class="card center" id="wm"><span class="mut">Aquí aparece el significado</span></div>
  <details class="card"><summary>Ver en español</summary><p>${l.story.map(x => esc(x[1])).join(' ')}</p></details>
  <div class="row" style="margin-bottom:12px"><button class="btn sec grow" id="all">${ic('sound', 16)} Escuchar todo</button></div>
  <button class="btn big" id="fin">${ic('check', 18)} Terminar lección</button>`;
  cleanup = () => { try { speechSynthesis.cancel(); } catch (e) { } };
  $$('[data-w]', el).forEach(b => b.onclick = () => {
    $$('[data-w]', el).forEach(x => x.classList.remove('sel')); b.classList.add('sel');
    const w = b.dataset.w.replace(/[.,!?]/g, ''), key = normEn(w)[0] || w.toLowerCase();
    say(w, 'en-US', 0.7);
    $('#wm', el).innerHTML = `<b style="font-size:20px">${esc(w)}</b><p class="mut">${esc(GLOS[key] || 'Palabra de la lección')}</p>`;
  });
  $('#all', el).onclick = () => say(l.story.map(x => x[0]).join(' '), 'en-US', 0.75);
  $('#fin', el).onclick = () => {
    const first = !S.zero.done.includes(l.id);
    if (first) S.zero.done.push(l.id);
    S.zero.stars[l.id] = Math.max(score, S.zero.stars[l.id] | 0);
    l.items.forEach(([en, es]) => { if (!S.english.vocab.some(v => String(v.en).toLowerCase() === en.toLowerCase())) S.english.vocab.push({ en, es, d: today() }); });
    addSession({ type: 'ingles', dur: 60, err: score >= 50 ? 0 : 1, level: S.english.level });
    cleanup = null;
    const all = S.zero.done.length >= CERO.length;
    el.innerHTML = `<div class="card hl center" style="margin-top:30px"><h1>¡Lección terminada!</h1><p>${esc(l.t)}</p><p style="font-size:34px;font-weight:800">${score}%</p><p class="mut">de la mini prueba</p>${all ? '<p class="good"><b>¡Terminaste todo el camino! Sigue con el Tutor.</b></p>' : first ? '<p class="good">Se abrió la siguiente lección.</p>' : ''}</div>
    <button class="btn big" data-go="ingles">Volver al camino</button>`;
    window.scrollTo(0, 0);
  };
}
