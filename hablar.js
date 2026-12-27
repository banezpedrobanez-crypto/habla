/* Diseñado y desarrollado por Pedro Bañez Paucar (PB) - 2026 */
'use strict';
/* ===== HABLAR EN PÚBLICO (retos que se adaptan a tu avance) ===== */
const TIPOS = ['personal', 'personal', 'opinión', 'opinión', 'explicar', 'explicar', 'convencer', 'convencer', 'improvisar', 'improvisar'];
const TIPO_TXT = { personal: 'Hablar de ti', 'opinión': 'Dar tu opinión', explicar: 'Explicar algo', convencer: 'Convencer', improvisar: 'Improvisar' };
const TEMAS = {
  personal: ['Cuéntame cómo es un día normal para ti', 'Habla de tu moto y por qué te gusta', 'Tu comida favorita y por qué', 'Un viaje que te gustaría hacer', 'Describe tu trabajo ideal', 'Una persona que admiras y por qué', 'Lo que más te gusta de programar', 'Qué aprendiste en tus prácticas', 'Tu mejor recuerdo del colegio', 'Qué harías con un día libre'],
  'opinión': ['¿Es mejor trabajar y estudiar a la vez?', '¿Las motos deberían tener más espacio en las pistas de Lima?', '¿La inteligencia artificial quitará trabajos?', '¿Es importante saber inglés para trabajar en Perú?', '¿Se debería usar el celular en el trabajo?', '¿Es mejor trabajar en una empresa grande o pequeña?', '¿Las prácticas deberían ser pagadas siempre?'],
  explicar: ['Explica cómo se hace un inventario en un almacén', 'Explica qué es el método FIFO con un ejemplo', 'Explica cómo funciona un extintor', 'Explica cómo ordenarías un almacén desordenado', 'Explica qué es un kardex', 'Explica cómo se despacha un pedido', 'Explica qué cuidados de seguridad hay en un almacén'],
  convencer: ['Convence a tu jefe de comprar un sistema para el almacén', 'Convence a un cliente de renovar sus extintores', 'Convence a un amigo de empezar a estudiar inglés', 'Véndeme un producto en 1 minuto', 'Convence a la empresa de contratarte', 'Convence a tus compañeros de ordenar el almacén los sábados'],
  improvisar: ['Te nombran jefe de almacén hoy: da tu primer discurso al equipo', 'Un cliente molesto reclama un pedido que no llegó: atiéndelo', 'Presenta tu proyecto de app ante un jurado', 'Da un brindis en un cumpleaños', 'Explica a tu jefe por qué faltan 10 productos en el inventario', 'Te piden presentarte ante 50 personas en una feria laboral']
};
const GUIA = { personal: ['Di de qué vas a hablar', 'Cuenta 2 detalles o un ejemplo', 'Cierra con una frase final'], 'opinión': ['Di tu opinión al inicio', 'Da 2 razones', 'Da un ejemplo', 'Repite tu opinión al final'], explicar: ['Di qué vas a explicar', 'Explica paso a paso (primero, luego, al final)', 'Da un ejemplo real', 'Resume en una frase'], convencer: ['Muestra el problema', 'Da tu solución', 'Di los beneficios', 'Pide una acción concreta'], improvisar: ['Respira antes de empezar', 'Empieza con una frase fuerte', 'Usa la estructura: idea - razón - ejemplo - idea', 'Termina con seguridad'] };

function speakTarget() {
  const l = S.speak.level;
  const t = {
    secs: Math.min(30 + (l - 1) * 30, 300),
    maxFpm: Math.max(1, +(8 - (l - 1) * 0.8).toFixed(1)),
    vol: Math.round(Math.min(S.settings.volTarget + (l - 1) * 1.5, 75)),
    publico: l >= 3,
    tipo: TIPOS[Math.min(l, 10) - 1],
    refuerzo: S.speak.refuerzo
  };
  if (l > 10) { t.tipo = pick(['opinión', 'explicar', 'convencer', 'improvisar']); }
  if (t.refuerzo) t.secs = Math.max(30, Math.round(t.secs * 0.7 / 10) * 10);
  return t;
}
const REF_TXT = { vol: 'Reto de refuerzo: VOZ FUERTE. Solo cuenta que tu volumen llegue a la meta.', fill: 'Reto de refuerzo: CERO MULETILLAS. Habla más lento y haz pausas en vez de decir "eh".', dur: 'Reto de refuerzo: AGUANTAR EL TIEMPO. Usa la guía para no quedarte sin ideas.' };

let curTopic = null, curTarget = null, hMode = 'reto';
async function newTopic(el) {
  curTarget = speakTarget();
  const tipo = curTarget.tipo;
  const local = () => { const opts = TEMAS[tipo].filter(x => !S.speak.recent.includes(x)); return { tema: pick(opts.length ? opts : TEMAS[tipo]), guia: GUIA[tipo] }; };
  let tp = local();
  if (hasAI()) {
    try {
      const j = await aiJSON('Eres un coach de oratoria peruano, amable y práctico.', `Crea UN tema para que Pedro practique hablar en público. Pedro: 20 años, estudiante de Administración Industrial en SENATI (Lima), con experiencia en almacén en una empresa de extintores; le gustan las motos y programar; su voz es baja y quiere ganar seguridad.
Tipo de reto: ${TIPO_TXT[tipo]}. Nivel ${S.speak.level} (de 1 fácil a 10 muy difícil). Debe hablar ${curTarget.secs} segundos.
No repitas estos temas: ${S.speak.recent.slice(-8).join(' | ') || 'ninguno'}.
Responde JSON: {"tema":"el tema en una frase","guia":["3 o 4 pasos cortos para ordenar lo que va a decir"]}. Español peruano sencillo.`);
      if (j && j.tema) tp = { tema: String(j.tema), guia: Array.isArray(j.guia) && j.guia.length ? j.guia.map(String) : GUIA[tipo] };
    } catch (e) { }
  }
  curTopic = tp;
  S.speak.recent.push(tp.tema); S.speak.recent = S.speak.recent.slice(-15); save();
  if (el && hMode === 'reto' && el.querySelector('#hbox')) renderSpeakIdle(el);
}

function VIEW_hablar(el) {
  if (hMode === 'reto' && !(curTopic && curTarget && curTarget.secs === speakTarget().secs && curTarget.refuerzo === S.speak.refuerzo)) {
    el.innerHTML = `<h1>Hablar en público</h1><div id="hbox"><div class="card"><span class="spin"></span> Preparando tu reto…</div></div>`;
    newTopic(el); return;
  }
  renderSpeakIdle(el);
}

let publicOn = false;
function optionsHTML(t) {
  const forced = hMode === 'reto' && t && t.publico;
  return `<div class="card">
    <div class="row"><div class="grow"><b>${ic('cam', 17)} Cámara</b><div class="mut small">Te ves y te avisa si no miras. El video no sale de tu celular.</div></div>
    <button class="chip ${S.settings.camera ? 'on' : ''}" id="camt">${S.settings.camera ? 'Encendida' : 'Apagada'}</button></div>
    <div class="row" style="margin-top:12px"><div class="grow"><b>${ic('eye', 17)} Modo público</b><div class="mut small">${forced ? 'Obligatorio desde el nivel 3' : 'Gente mirándote mientras hablas'}</div></div>
    <button class="chip ${publicOn || forced ? 'on' : ''}" id="pub" ${forced ? 'disabled' : ''}>${publicOn || forced ? 'Encendido' : 'Apagado'}</button></div>
  </div>`;
}
function renderSpeakIdle(el) {
  const chips = [['reto', 'Reto'], ['expo', 'Mi exposición'], ['sorpresa', 'Tema sorpresa']];
  el.innerHTML = `<h1>Hablar en público</h1>
  <div class="chips">${chips.map(([k, n]) => `<button class="chip ${hMode === k ? 'on' : ''}" data-hm="${k}">${n}</button>`).join('')}<button class="chip" data-go="expresar">Expresarme</button></div>
  <div id="hbox"></div>`;
  $$('[data-hm]', el).forEach(b => b.onclick = () => { hMode = b.dataset.hm; VIEW_hablar(el); });
  const box = $('#hbox', el);
  const t = curTarget || speakTarget(), l = S.speak.level;
  if (hMode === 'reto') {
    box.innerHTML = `
    <div class="card hl">
      <div class="row"><span class="lvl">Nivel ${l}</span><span class="mut">${TIPO_TXT[t.tipo]}</span></div>
      <div class="prog"><i style="width:${S.speak.pass * 50}%"></i></div>
      <div class="mut small">Supera ${2 - S.speak.pass} reto(s) más para subir de nivel</div>
      ${t.refuerzo ? `<p class="warnc"><b>${REF_TXT[t.refuerzo]}</b></p>` : ''}
      <h3 style="margin-top:12px;font-size:19px">"${esc(curTopic.tema)}"</h3>
      <ol class="clean">${curTopic.guia.map(g => `<li>${esc(g)}</li>`).join('')}</ol>
    </div>
    <div class="card">
      <div class="chk"><span>Hablar al menos</span><b>${fmtT(t.secs)}</b></div>
      <div class="chk"><span>Muletillas por minuto</span><b>máx. ${t.maxFpm}</b></div>
      <div class="chk"><span>Volumen de voz</span><b>${t.vol} o más</b></div>
    </div>
    ${optionsHTML(t)}
    <button class="btn big" id="go">${ic('play')} Empezar a hablar</button>
    <div class="row" style="margin-top:10px"><button class="btn sec grow" id="other">${ic('refresh', 16)} Otro tema</button><button class="btn sec grow" data-go="respiracion">Calentar voz</button></div>`;
    $('#other', box).onclick = () => { box.innerHTML = `<div class="card"><span class="spin"></span> Buscando otro tema…</div>`; newTopic(el); };
  } else if (hMode === 'expo') {
    box.innerHTML = `
    <div class="card hl"><h3>Practica tu propia exposición</h3><p class="mut small">Pega o escribe tu texto. Mientras hablas lo verás en la pantalla y avanza solo. Si se adelanta, toca la frase donde vas.</p>
    <textarea id="ptx" rows="8" maxlength="8000" placeholder="Buenos días a todos. Hoy les voy a contar…">${esc(S.prep.text)}</textarea></div>
    ${optionsHTML()}
    <button class="btn big" id="go">${ic('play')} Practicar mi exposición</button>`;
    $('#ptx', box).oninput = e => { S.prep.text = e.target.value; save(); };
  } else {
    box.innerHTML = `
    <div class="card hl center"><h3>${ic('dice', 18)} Tema sorpresa</h3><p class="mut">Te sale un tema al azar. Tienes 5 segundos para pensar y 1 minuto para hablar, sin preparar nada.</p></div>
    ${optionsHTML()}
    <button class="btn big" id="go">${ic('dice')} Sacar un tema</button>`;
  }
  box.insertAdjacentHTML('beforeend', hasAI() ? '' : `<p class="mut small" style="margin-top:12px">Sin clave de IA, las muletillas se cuentan menos exacto y no hay consejos ni preguntas a medida. Puedes poner tu clave gratis en <a href="#ajustes">Ajustes</a>.</p>`);
  $('#camt', box).onclick = () => { S.settings.camera = !S.settings.camera; save(); renderSpeakIdle(el); };
  const pb = $('#pub', box); pb.onclick = () => { publicOn = !publicOn; renderSpeakIdle(el); };
  $('#go', box).onclick = () => {
    if (hMode === 'expo') {
      const tx = S.prep.text.trim(); if (countWords(tx) < 8) { toast('Escribe tu texto primero (unas líneas)'); return; }
      startSpeak(el, { mode: 'expo', tema: tx.split(/[.\n!?]/)[0].slice(0, 60) || 'Mi exposición', text: tx });
    } else if (hMode === 'sorpresa') surprise(el);
    else startSpeak(el, { mode: 'reto', tema: curTopic.tema, guia: curTopic.guia, secs: t.secs, vol: t.vol, maxFpm: t.maxFpm, forcePublic: t.publico });
  };
}

function surprise(el) {
  const tema = pick(Object.values(TEMAS).flat().filter(x => !S.speak.recent.includes(x))) || pick(TEMAS.improvisar);
  S.speak.recent.push(tema); S.speak.recent = S.speak.recent.slice(-15); save();
  let n = 5;
  el.innerHTML = `<h1>Tema sorpresa</h1><div class="card hl center"><h3 style="font-size:20px">"${esc(tema)}"</h3><div class="countdown" id="cd">${n}</div><p class="mut">Piensa: tu idea, una razón y un ejemplo.</p></div><button class="btn sec full" id="cx">Cancelar</button>`;
  const iv = setInterval(() => {
    n--; const cd = $('#cd', el); if (cd) cd.textContent = n;
    if (n <= 0) { clearInterval(iv); cleanup = null; startSpeak(el, { mode: 'sorpresa', tema, guia: GUIA.improvisar, limit: 60 }); }
  }, 1000);
  cleanup = () => clearInterval(iv);
  $('#cx', el).onclick = () => { clearInterval(iv); cleanup = null; renderSpeakIdle(el); };
}

function personSVG(serious) {
  const skin = pick(['#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#d9a066', '#b07a4a']);
  const hair = pick(['#1b120c', '#000', '#3b2416', '#5a3a22', '#222', '#6b4b2e']);
  const shirt = pick(['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#64748b', '#ec4899', '#0ea5e9', '#f8fafc', '#1f2937']);
  const mouth = serious ? pick(['M41 67 L59 67', 'M41 69 Q50 64 59 69']) : pick(['M40 64 Q50 72 60 64', 'M41 66 L59 66', 'M42 65 Q50 70 58 65']);
  const longHair = Math.random() < 0.45;
  return `<svg viewBox="0 0 100 120"><rect x="14" y="82" width="72" height="40" rx="22" fill="${shirt}"/>
  <g class="head">${longHair ? `<path d="M20 50 Q18 90 30 92 L70 92 Q82 90 80 50Z" fill="${hair}"/>` : ''}
  <circle cx="50" cy="50" r="27" fill="${skin}"/>
  <path d="M22 46 Q24 18 50 20 Q76 18 78 46 Q72 30 50 30 Q30 30 22 46Z" fill="${hair}"/>
  <g class="eyes"><circle cx="40" cy="52" r="3.3" fill="#111"/><circle cx="60" cy="52" r="3.3" fill="#111"/></g>
  ${serious ? '<path d="M35 44 L45 46 M55 46 L65 44" stroke="#111" stroke-width="2"/>' : ''}
  <path d="${mouth}" stroke="#5a2d1a" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>
  <rect class="ph" x="40" y="88" width="18" height="26" rx="3" fill="#111" stroke="#666"/></svg>`;
}
function audience(lvl) {
  const n = 16, seriousP = Math.min(0.15 + lvl * 0.07, 0.75);
  let html = '';
  for (let i = 0; i < n; i++) html += `<div class="p" style="--d:${(3 + Math.random() * 4).toFixed(1)}s;--b:${(3 + Math.random() * 4).toFixed(1)}s">${personSVG(Math.random() < seriousP)}</div>`;
  return html;
}

/* ===== Pantalla en vivo ===== */
let speakRec = null, starting = false;
async function startSpeak(el, p) {
  if (starting || speakRec) return; starting = true;
  const useCam = S.settings.camera, pub = publicOn || p.forcePublic;
  const vol = p.vol || S.settings.volTarget;
  const sentences = p.text ? (p.text.replace(/\s*\n+\s*/g, ' ').match(/[^.!?…]+[.!?…]*\s*/g) || [p.text]) : null;
  const ov = $('#overlay'); ov.hidden = false;
  ov.innerHTML = `<div class="stage">
    <div class="stagehead"><b>${p.mode === 'expo' ? 'Mi exposición' : p.mode === 'sorpresa' ? 'Tema sorpresa' : 'Tu reto'}</b><div class="timer" id="tm">0:00</div></div>
    ${pub ? `<div class="audience">${audience(S.speak.level).split('<div class="p"').slice(0, 9).join('<div class="p"')}</div>` : ''}
    ${useCam ? `<div class="camwrap"><video id="vd" autoplay muted playsinline></video><div class="pill l">${ic('cam', 14)} <span id="recp">Abriendo…</span></div><div class="pill r" id="gz">${ic('eye', 14)} <span>Mira la cámara</span></div></div>` : ''}
    ${sentences ? `<div class="prompter" id="pr">${sentences.map((s, i) => `<span data-i="${i}" class="${i ? '' : 'now'}">${esc(s)}</span>`).join('')}</div>`
      : `<div class="cue"><b>"${esc(p.tema)}"</b>${p.guia ? `<ol id="steps">${p.guia.map((g, i) => `<li class="${i ? '' : 'now'}">${esc(g)}</li>`).join('')}</ol>` : ''}</div>`}
    <div class="meters">
      <div><span>Muletillas</span><b id="mf">al final</b><em><i id="mfb"></i></em></div>
      <div><span>Volumen</span><b id="mv">…</b><em><i id="mvb"></i></em></div>
      <div><span>Velocidad</span><b id="ms">al final</b><em><i id="msb"></i></em></div>
    </div>
    <button class="btn big" id="stop" disabled>${ic('stop')} Terminar</button>
    <button class="btn sec" id="cancel">Cancelar</button>
  </div>`;
  const timers = []; let gaze = null, liveTxt = '', liveSecs = 0, chunkN = 0;
  const q = s => ov.querySelector(s);
  const stopUI = () => { timers.forEach(clearInterval); ov.hidden = true; ov.innerHTML = ''; };
  if (pub) {
    const distract = Math.min(0.05 + S.speak.level * 0.03, 0.35);
    timers.push(setInterval(() => {
      $$('.p', ov).forEach(x => { x.classList.remove('phone', 'look'); const r = Math.random(); if (r < distract) x.classList.add('phone'); else if (r < distract * 2) x.classList.add('look'); });
      if (S.speak.level >= 2 && Math.random() < 0.08 + S.speak.level * 0.02) cough();
    }, 3500));
  }
  const showText = (text, secs) => {
    const f = countFillers(text).total, wpm = Math.round(countWords(text) / Math.max(secs / 60, 0.15));
    if (!q('#mf')) return;
    q('#mf').textContent = f; q('#mfb').style.width = Math.min(100, f * 10) + '%';
    q('#ms').textContent = wpm > 170 ? 'Rápido' : wpm < 90 ? 'Lento' : 'Bien'; q('#msb').style.width = Math.min(100, wpm / 2) + '%';
  };
  // Posición en el texto: avanza según el tiempo que llevas hablando (≈ 2 palabras por segundo)
  let offset = 0, cur = 0;
  const cum = []; if (sentences) sentences.reduce((a, s) => { cum.push(a); return a + countWords(s); }, 0);
  const setCur = i => {
    if (i === cur) return; cur = i; const pr = q('#pr'); if (!pr) return;
    $$('span', pr).forEach((x, k) => x.className = k < i ? 'done' : k === i ? 'now' : '');
    const now = pr.querySelector('.now'); if (now) pr.scrollTop = now.offsetTop - 30;
  };
  let finishing = false;
  const rec = new Rec({
    lang: 'es-PE', camera: useCam,
    onSegment: S.settings.groqKey ? async blob => {
      const n = ++chunkN; const tx = await transcribe(blob, 'es').catch(() => null);
      if (tx && speakRec === rec) { liveTxt += ' ' + tx; liveSecs = n * 9; showText(liveTxt, liveSecs); }
    } : null,
    onText: tx => showText(tx, (Date.now() - rec.t0) / 1000),
    onLevel: (l, sec) => {
      const tm = q('#tm'); if (!tm) return;
      tm.textContent = fmtT(sec); if (p.secs) tm.style.color = sec >= p.secs ? 'var(--ok)' : '';
      q('#mvb').style.width = l + '%';
      if (l > 22) q('#mv').textContent = l >= vol ? 'Bien' : 'Sube';
      if (sentences) { const w = rec.speakSecs * 2.1 + offset; let i = 0; while (i + 1 < cum.length && cum[i + 1] <= w) i++; if (i > cur) setCur(i); }
      else if (p.guia) { const li = $$('#steps li', ov), total = p.secs || p.limit || 60; const k = Math.min(li.length - 1, Math.floor(sec / (total / li.length))); li.forEach((x, i) => x.className = i < k ? 'done' : i === k ? 'now' : ''); }
      if (p.limit && sec >= p.limit && !finishing) finish();
    }
  });
  speakRec = rec;
  const abort = () => { rec.cancel(); gaze && gaze.stop(); speakRec = null; starting = false; stopUI(); };
  cleanup = abort;
  q('#cancel').onclick = () => { abort(); cleanup = null; renderSpeakIdle(el); };
  if (sentences) $$('#pr span', ov).forEach(x => x.onclick = () => { const i = +x.dataset.i; offset = cum[i] - rec.speakSecs * 2.1; setCur(i); });
  try { await rec.start(); }
  catch (e) { if (speakRec === rec) { abort(); cleanup = null; toast('No pude usar el micrófono. Dale permiso en el navegador.', 4000); renderSpeakIdle(el); } return; }
  if (speakRec !== rec) { rec.cancel(); return; } // canceló mientras pedía permiso
  starting = false;
  if (useCam) {
    if (rec.hasVideo) {
      const vd = q('#vd'); vd.srcObject = rec.stream; vd.play().catch(() => { }); q('#recp').textContent = 'Grabando';
      gaze = Gaze.watch(vd, st => {
        const g = q('#gz'); if (!g) return;
        if (st === 'off') { g.hidden = true; return; }
        g.classList.toggle('warn', st !== 'ok');
        g.querySelector('span').textContent = st === 'ok' ? 'Bien, así' : st === 'away' ? 'Mira la cámara' : 'No veo tu cara';
      });
    } else { q('.camwrap').hidden = true; toast('No pude abrir la cámara. Sigo solo con el micrófono.', 4000); }
  }
  async function finish() {
    if (finishing) return; finishing = true;
    const b = q('#stop'); if (b) b.disabled = true;
    const gz = gaze ? gaze.stop() : null;
    const res = await rec.stop(); res.gaze = gz;
    if (speakRec !== rec) return;
    speakRec = null; stopUI(); cleanup = null;
    finishSpeak(el, res, p);
  }
  q('#stop').disabled = false; q('#stop').onclick = finish;
}

async function finishSpeak(el, res, p) {
  el.innerHTML = `<h1>Resultado</h1><div class="card"><span class="spin"></span> Revisando tu práctica…</div>`;
  if (res.dur < 5) { toast('Muy corto. Inténtalo otra vez.'); renderSpeakIdle(el); return; }
  const here = el.firstElementChild; // si cambias de pantalla mientras reviso, no la piso
  let text = null, measured = true;
  if (hasAI()) text = await transcribe(res.blob, 'es');
  if (!text) text = res.liveText;
  if (!text) measured = false;
  const reto = p.mode === 'reto', t = curTarget;
  const volT = p.vol || S.settings.volTarget;
  const f = countFillers(text, 'es'), mins = res.dur / 60;
  const fpm = +(f.total / Math.max(mins, 0.25)).toFixed(1);
  const wpm = Math.round(countWords(text) / Math.max(mins, 0.1));
  const ok = { dur: !p.secs || res.dur >= p.secs * 0.95, fill: !measured || fpm <= (p.maxFpm || 5), vol: res.avgVol >= volT };
  let passed = ok.dur && ok.fill && ok.vol, lvMsg = '';
  if (reto) {
    if (t.refuerzo) passed = ok[t.refuerzo];
    if (passed) {
      S.speak.fail = 0;
      if (t.refuerzo) { S.speak.refuerzo = null; lvMsg = '¡Superaste el refuerzo! Vuelves a los retos normales.'; }
      else { S.speak.pass++; if (S.speak.pass >= 2) { S.speak.level++; S.speak.pass = 0; lvMsg = `¡Subiste al NIVEL ${S.speak.level}! Los retos ahora son más difíciles.`; } else lvMsg = '¡Reto superado! Uno más y subes de nivel.'; }
    } else {
      S.speak.pass = 0; S.speak.fail++;
      const weak = !ok.vol ? 'vol' : !ok.fill ? 'fill' : 'dur';
      if (S.speak.fail >= 3 && !t.refuerzo) { S.speak.refuerzo = weak; S.speak.fail = 0; lvMsg = 'Te preparé un reto de refuerzo para lo que más te cuesta.'; }
      else lvMsg = 'Casi. Vuelve a intentarlo, cada práctica cuenta.';
    }
    curTopic = null;
  } else lvMsg = passed ? '¡Muy buena práctica!' : 'Buena práctica. Mira abajo qué mejorar.';
  if (passed && publicOn) applause(2.5);
  const tema = p.tema || 'Práctica';
  const item = { id: 'r' + Date.now(), type: 'hablar', date: new Date().toISOString(), tema, dur: res.dur, fillers: f.total, fpm, vol: res.avgVol, wpm, text: text || '', level: S.speak.level, passed, blob: res.blob, video: res.video, gaze: res.gaze };
  if (res.blob) { try { await DB.put(item); await DB.trimVideos(5); } catch (e) { try { delete item.video; await DB.put(item); } catch (e2) { } } }
  addSession({ type: 'hablar', dur: res.dur, fpm: measured ? fpm : null, vol: res.avgVol, wpm, level: S.speak.level, passed });
  if (here !== el.firstElementChild) return;
  const fillList = Object.entries(f.by).map(([k, v]) => `"${k}" ×${v}`).join(', ');
  el.innerHTML = `
  <h1>Resultado</h1>
  <div class="card ${passed ? 'hl' : ''}"><h3 class="${passed ? 'good' : 'warnc'}">${passed ? '¡Lo lograste!' : 'Todavía no'}</h3><p>${lvMsg}</p></div>
  <div class="card">
    <div class="chk"><span>Tiempo</span><b class="${ok.dur ? 'good' : 'badc'}">${fmtT(res.dur)}${p.secs ? ' / ' + fmtT(p.secs) : ''}</b></div>
    <div class="chk"><span>Muletillas</span><b class="${!measured ? '' : ok.fill ? 'good' : 'badc'}">${measured ? `${f.total} (${fpm}/min)` : 'no medido'}</b></div>
    <div class="chk"><span>Volumen</span><b class="${ok.vol ? 'good' : 'badc'}">${res.avgVol} / ${volT}</b></div>
    <div class="chk"><span>Velocidad</span><b>${measured ? wpm + ' palabras/min' : '—'}</b></div>
    <div class="chk"><span>Pausas largas</span><b>${res.pauses}</b></div>
    ${res.gaze != null ? `<div class="chk"><span>Mirando a la cámara</span><b class="${res.gaze >= 70 ? 'good' : 'badc'}">${res.gaze}%</b></div>` : ''}
    ${fillList ? `<p class="mut small">Tus muletillas: ${esc(fillList)}</p>` : ''}
    ${measured && wpm > 170 ? '<p class="warnc small">Hablas rápido. Ve más despacio y haz pausas.</p>' : ''}
    ${measured && wpm && wpm < 90 ? '<p class="warnc small">Hablas lento o con muchas pausas. Ten tus ideas listas antes.</p>' : ''}
    ${res.gaze != null && res.gaze < 70 ? '<p class="warnc small">Mira más a la cámara: es como mirar a tu público.</p>' : ''}
  </div>
  <div class="card hl"><h3>${ic('ques', 18)} El público tiene preguntas</h3><p class="mut small">Respóndelas como en una exposición de verdad.</p><button class="btn full" id="ask">Responder preguntas</button></div>
  <div class="card" id="fb"><h3>Consejos</h3>${hasAI() && measured ? '<span class="spin"></span> La IA está revisando…' : localTips(ok)}</div>
  ${res.video ? '<div class="card"><h3>Mírate</h3><p class="mut small">Fíjate en tus manos, tu postura y tu cara.</p><video class="replay" controls playsinline id="vr"></video></div>' : ''}
  ${res.blob ? '<div class="card"><h3>Escúchate</h3><audio controls id="au"></audio></div>' : ''}
  ${text ? `<div class="card"><details><summary>Lo que dijiste</summary><p class="small">${markFillers(text)}</p></details></div>` : ''}
  <button class="btn big" id="next">${ic('next')} ${reto ? 'Siguiente reto' : 'Practicar otra vez'}</button>`;
  if (res.blob) $('#au', el).src = URL.createObjectURL(res.blob);
  if (res.video) $('#vr', el).src = URL.createObjectURL(res.video);
  $('#next', el).onclick = () => VIEW_hablar(el);
  $('#ask', el).onclick = () => audienceQuestions(el, tema, text || p.text || '');
  if (hasAI() && measured) {
    const fb = $('#fb', el);
    try {
      const j = await aiJSON('Eres un coach de oratoria peruano, amable, directo y concreto. Hablas en español sencillo.', `Analiza esta práctica de hablar en público de Pedro.
Tema: "${tema}"
Transcripción: "${text}"
Métricas: duración ${Math.round(res.dur)} s${p.secs ? ` (meta ${p.secs})` : ''}, muletillas ${f.total} (${fpm}/min), volumen ${res.avgVol}/100 (meta ${volT}), ${wpm} palabras por minuto, ${res.pauses} pausas largas${res.gaze != null ? `, miró a la cámara ${res.gaze}% del tiempo` : ''}.
Revisa también si sus ideas fueron claras y ordenadas.
Responde JSON: {"puntaje":0-100,"bien":["2 cosas que hizo bien"],"mejorar":["2 cosas concretas a mejorar"],"mejor_frase":"una frase suya reescrita para que suene más clara y segura","consejo":"un ejercicio corto para la próxima"}`);
      if (j) fb.innerHTML = `<h3>Consejos ${j.puntaje != null ? `<span class="lvl">${Number(j.puntaje) || 0}/100</span>` : ''}</h3>
        <p class="good"><b>Bien:</b></p><ul class="clean">${[].concat(j.bien || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="warnc"><b>Mejorar:</b></p><ul class="clean">${[].concat(j.mejorar || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        ${j.mejor_frase ? `<p><b>Dilo así:</b> ${esc(j.mejor_frase)}</p>` : ''}
        ${j.consejo ? `<p><b>Ejercicio:</b> ${esc(j.consejo)}</p>` : ''}`;
      else fb.innerHTML = '<h3>Consejos</h3>' + localTips(ok);
    } catch (e) { fb.innerHTML = '<h3>Consejos</h3>' + localTips(ok); }
  }
}

/* ===== Preguntas del público ===== */
const PREGUNTAS = ['¿Cuál es la idea más importante, en una frase?', '¿Me puede dar un ejemplo de lo que explicó?', '¿Por qué cree que eso es importante?', '¿Qué haría si algo sale mal?', '¿Cómo lo usaría en su trabajo?', '¿Qué fue lo más difícil de eso?', '¿Qué le recomendaría a alguien que recién empieza?'];
async function audienceQuestions(el, tema, text) {
  el.innerHTML = `<h1>Preguntas del público</h1><div class="card" id="load"><span class="spin"></span> El público está pensando…</div>`;
  const mark = el.firstElementChild;
  let qs = [...PREGUNTAS].sort(() => Math.random() - .5).slice(0, 3);
  if (hasAI() && text) {
    try {
      const j = await aiJSON('Eres el público de una exposición en Perú: curioso y respetuoso.', `Tema: "${tema}". Lo que dijo el expositor: "${text.slice(0, 4000)}". Haz 3 preguntas cortas y distintas sobre lo que dijo, en español sencillo. JSON {"preguntas":["...","...","..."]}`);
      if (j && Array.isArray(j.preguntas) && j.preguntas.length) qs = j.preguntas.slice(0, 3).map(String);
    } catch (e) { }
  }
  if (el.firstElementChild !== mark) return;
  const answers = []; let i = 0;
  const ask = () => {
    el.innerHTML = `<h1>Pregunta ${i + 1} de ${qs.length}</h1>
    <div class="card hl"><h3 style="font-size:19px">${esc(qs[i])}</h3><button class="btn sec" id="rp">${ic('sound', 16)} Escuchar</button></div>
    <div class="card"><div id="vb"></div></div>
    <button class="btn big" id="nx">${i < qs.length - 1 ? 'Siguiente pregunta' : 'Terminar'}</button>
    <button class="btn sec full" data-go="hablar">Salir</button>`;
    say(qs[i], 'es-US');
    $('#rp', el).onclick = () => say(qs[i], 'es-US');
    const vb = voiceBox($('#vb', el), { rows: 3, placeholder: 'Toca el micrófono y responde en voz alta…' });
    cleanup = () => vb.box._cancel && vb.box._cancel();
    $('#nx', el).onclick = () => {
      const a = vb.get(); if (!a) { toast('Primero responde (hablando o escribiendo)'); return; }
      answers.push({ q: qs[i], a }); i++; if (cleanup) cleanup(); cleanup = null;
      if (i < qs.length) ask(); else review();
    };
  };
  const review = async () => {
    el.innerHTML = `<h1>Tus respuestas</h1><div class="card"><span class="spin"></span> Revisando…</div>`;
    const m = el.firstElementChild;
    let j = null;
    if (hasAI()) { try { j = await aiJSON('Eres un coach de oratoria peruano, amable y concreto. Español sencillo.', `Tema: "${tema}".\n${answers.map((x, k) => `P${k + 1}: ${x.q}\nR: ${x.a}`).join('\n')}\nJSON {"respuestas":[{"bien":"1 frase","mejorar":"1 frase concreta"}]}`); } catch (e) { } }
    addSession({ type: 'preguntas', dur: answers.length * 30 });
    if (el.firstElementChild !== m) return;
    el.innerHTML = `<h1>Tus respuestas</h1>${answers.map((x, k) => { const r = j?.respuestas?.[k]; const n = countFillers(x.a).total; return `<div class="card"><p class="mut small">${esc(x.q)}</p><p>${markFillers(x.a)}</p>
      ${r ? `<p class="good small">${esc(r.bien)}</p><p class="warnc small">${esc(r.mejorar)}</p>` : `<p class="mut small">${n ? `Quita ${n} muletilla(s).` : 'Sin muletillas. ¡Bien!'} ${countWords(x.a) < 10 ? 'Explica un poco más.' : ''}</p>`}</div>`; }).join('')}
      <button class="btn big" data-go="hablar">Volver a Hablar</button>`;
  };
  ask();
}
function localTips(ok) {
  const tips = [];
  if (!ok.vol) tips.push('Habla desde el estómago: respira hondo y saca el aire al hablar. Imagina que le hablas a alguien al fondo del salón.');
  if (!ok.fill) tips.push('Cuando sientas que vas a decir "eh" o "este", cállate un segundo. Una pausa se ve más segura que una muletilla.');
  if (!ok.dur) tips.push('Usa la guía: si te quedas sin ideas, pasa al siguiente punto o da un ejemplo de tu vida.');
  if (!tips.length) tips.push('¡Muy bien! Para la próxima mira al frente (o al público) y usa las manos para acompañar lo que dices.');
  return `<ul class="clean">${tips.map(x => `<li>${x}</li>`).join('')}</ul>`;
}
