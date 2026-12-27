/* Diseñado y desarrollado por Pedro Bañez Paucar (PB) - 2026 */
'use strict';
/* ===== Utilidades ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dstr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dstr(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dstr(d); };
const fmtT = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
function toast(m, ms = 2600) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms); }
function h(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }

/* ===== Iconos ===== */
const ICONS = {
  home: '<path d="M4 11l8-7 8 7v9H4z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  book: '<path d="M4 5a3 3 0 0 1 3-2h13v15H7a3 3 0 0 0-3 3z"/><path d="M4 21V5"/>', dots: '<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  cam: '<rect x="3" y="7" width="13" height="11" rx="3"/><path d="M16 11l5-3v9l-5-3"/>', play: '<path d="M8 5l11 7-11 7z"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>', slow: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  check: '<path d="M5 13l4 4L19 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', flame: '<path d="M12 3c1 4 6 5 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 2 2 1-2 1-4 1-7z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', talk: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>', refresh: '<path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/>',
  trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/>', brief: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V5h6v3M3 13h18"/>',
  text: '<path d="M5 6h14M5 11h14M5 16h9"/>', ques: '<path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2"/><circle cx="12" cy="18" r=".8"/>',
  wand: '<path d="M4 20L15 9M17 3v4M15 5h4M20 10v2M19 11h2"/>', star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6L3.2 9.400l6.1-.8z"/>'
};
const ic = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
/* Fecha con hora de 12 horas (a. m. / p. m.) */
const fmtDate = d => new Date(d).toLocaleString('es-PE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true });

/* ===== Datos guardados ===== */
const DEF = {
  speak: { level: 1, pass: 0, fail: 0, refuerzo: null, recent: [] },
  express: { level: 1, pass: 0, recent: [] },
  english: { level: 1, msgs: 0, errs: 0, phraseOk: 0, vocab: [] },
  interview: { level: 1 },
  breath: { best: 0 },
  zero: { done: [], pos: {}, review: [], stars: {} },
  prep: { text: '' },
  sessions: [],
  streak: { last: null, count: 0 },
  settings: {
    geminiKey: '', groqKey: '',
    geminiModel: 'gemini-flash-latest', groqModel: 'openai/gpt-oss-120b', whisperModel: 'whisper-large-v3-turbo',
    volTarget: 45, ttsRate: 0.95, dailyGoal: 10, camera: true, autoSpeak: true
  }
};
/* Une los datos guardados con los de fábrica, sin aceptar claves peligrosas ni tipos cambiados (p. ej. de un respaldo alterado) */
function merge(a, b) {
  for (const k of Object.keys(b || {})) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    const x = a[k], y = b[k];
    if (typeof x === 'number') { if (typeof y === 'number' && isFinite(y)) a[k] = y; }
    else if (typeof x === 'string') { if (typeof y === 'string') a[k] = y; }
    else if (Array.isArray(x)) { if (Array.isArray(y)) a[k] = y; }
    else if (x && typeof x === 'object') { if (y && typeof y === 'object' && !Array.isArray(y)) merge(x, y); }
    else a[k] = y;
  }
  return a;
}
function load() { try { return merge(JSON.parse(JSON.stringify(DEF)), JSON.parse(localStorage.getItem('habla') || '{}')); } catch (e) { return JSON.parse(JSON.stringify(DEF)); } }
let S = load();
function save() { try { localStorage.setItem('habla', JSON.stringify(S)); } catch (e) { } }

function streakNow() { return (S.streak.last === today() || S.streak.last === yesterday()) ? S.streak.count : 0; }
function renderStreak() { $('#streak').innerHTML = ic('flame', 15) + ' ' + Number(streakNow()) + (streakNow() === 1 ? ' día' : ' días'); }
function addSession(o) {
  o.date = new Date().toISOString(); o.day = today();
  S.sessions.push(o); if (S.sessions.length > 1500) S.sessions.shift();
  if (S.streak.last !== today()) { S.streak.count = S.streak.last === yesterday() ? S.streak.count + 1 : 1; S.streak.last = today(); }
  save(); renderStreak();
}
function minutesToday() { return S.sessions.filter(s => s.day === today()).reduce((a, s) => a + (s.dur || 0), 0) / 60; }

/* ===== Base de datos de grabaciones (IndexedDB) ===== */
const DB = {
  db: null,
  open() { return new Promise((res, rej) => { if (this.db) return res(this.db); const r = indexedDB.open('habla', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec', { keyPath: 'id' }); r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => rej(r.error); }); },
  async put(o) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('rec', 'readwrite'); t.objectStore('rec').put(o); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
  async all() { const db = await this.open(); return new Promise((res, rej) => { const r = db.transaction('rec').objectStore('rec').getAll(); r.onsuccess = () => res(r.result || []); r.onerror = () => rej(r.error); }); },
  async trimVideos(keep = 5) {
    const all = (await this.all()).filter(r => r.video).sort((a, b) => b.date.localeCompare(a.date));
    for (const r of all.slice(keep)) { delete r.video; await this.put(r); }
  },
  async del(id) { const db = await this.open(); return new Promise((res) => { const t = db.transaction('rec', 'readwrite'); t.objectStore('rec').delete(id); t.oncomplete = res; }); }
};

/* ===== IA: Gemini -> Groq (respaldo) ===== */
const hasAI = () => !!(S.settings.geminiKey || S.settings.groqKey);
function fetchT(url, opts, ms = 15000) {
  const c = new AbortController(); const id = setTimeout(() => c.abort(), ms);
  return fetch(url, { ...opts, signal: c.signal }).catch(e => { const er = new Error(e.name === 'AbortError' ? 'tardó demasiado' : e.message); er.status = 0; throw er; }).finally(() => clearTimeout(id));
}
const GEM_MODELS = ['gemini-flash-latest', 'gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-flash-lite-latest', 'gemini-2.0-flash'];
async function geminiOnce(model, system, contents, json) {
  const body = { contents, generationConfig: { temperature: 0.8 } };
  if (system) body.system_instruction = { parts: [{ text: system }] };
  if (json) body.generationConfig.response_mime_type = 'application/json';
  const r = await fetchT(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.settings.geminiKey }, body: JSON.stringify(body)
  });
  if (!r.ok) { const e = new Error('Gemini ' + r.status + ' ' + (await r.text()).slice(0, 160)); e.status = r.status; throw e; }
  const d = await r.json();
  const t = d?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  if (!t) throw new Error('Gemini sin respuesta');
  return t;
}
async function geminiCall(system, contents, json) {
  const list = [S.settings.geminiModel, ...GEM_MODELS.filter(m => m !== S.settings.geminiModel)];
  let last;
  for (const m of list) {
    try { const t = await geminiOnce(m, system, contents, json); if (m !== S.settings.geminiModel && last && last.status === 404) { S.settings.geminiModel = m; save(); } return t; }
    catch (e) { last = e; const st = e.status; if (st === 400 && !/model/i.test(e.message)) throw e; if (![400, 404, 429, 500, 503].includes(st)) throw e; }
  }
  throw last;
}
const GROQ_MODELS = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'openai/gpt-oss-20b', 'meta-llama/llama-4-scout-17b-16e-instruct', 'llama-3.1-8b-instant'];
async function groqOnce(model, system, msgs, json) {
  const messages = [];
  if (system) messages.push({ role: 'system', content: system + (json ? '\nResponde SOLO con JSON válido.' : '') });
  msgs.forEach(m => messages.push({ role: m.role === 'model' ? 'assistant' : m.role, content: m.text }));
  const body = { model, messages, temperature: 0.8 };
  if (json) body.response_format = { type: 'json_object' };
  const r = await fetchT('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + S.settings.groqKey }, body: JSON.stringify(body)
  });
  if (!r.ok) { const e = new Error('Groq ' + r.status + ' ' + (await r.text()).slice(0, 160)); e.status = r.status; throw e; }
  const d = await r.json();
  return d.choices?.[0]?.message?.content || '';
}
async function groqCall(system, msgs, json) {
  const list = [S.settings.groqModel, ...GROQ_MODELS.filter(m => m !== S.settings.groqModel)];
  let last;
  for (const m of list) {
    try { const t = await groqOnce(m, system, msgs, json); if (m !== S.settings.groqModel) { S.settings.groqModel = m; save(); } return t; }
    catch (e) { last = e; if (!(e.status === 404 || (e.status === 400 && /model|decommission/i.test(e.message)))) throw e; }
  }
  throw last;
}
/** msgs: [{role:'user'|'assistant', text}] */
async function ai(system, msgs, json = false) {
  if (typeof msgs === 'string') msgs = [{ role: 'user', text: msgs }];
  const errs = [];
  if (S.settings.geminiKey) {
    try { return await geminiCall(system, msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.text }] })), json); }
    catch (e) { errs.push(e.message); console.warn(e); }
  }
  if (S.settings.groqKey) {
    try { return await groqCall(system, msgs, json); }
    catch (e) { errs.push(e.message); console.warn(e); }
  }
  throw new Error(errs.join(' | ') || 'Sin IA configurada');
}
function parseJSON(t) {
  if (!t) return null;
  try { return JSON.parse(t); } catch (e) { }
  const m = String(t).match(/\{[\s\S]*\}/); if (m) { try { return JSON.parse(m[0]); } catch (e) { } }
  return null;
}
async function aiJSON(system, msgs) { return parseJSON(await ai(system, msgs, true)); }

function blobToB64(b) { return new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(b); }); }
/** Transcribe audio: Groq Whisper -> Gemini -> null (se usa el texto del navegador) */
async function transcribe(blob, lang) {
  if (!blob || blob.size < 2000) return null;
  if (S.settings.groqKey) {
    try {
      const fd = new FormData();
      const ext = (blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm');
      fd.append('file', blob, 'audio.' + ext);
      fd.append('model', S.settings.whisperModel);
      fd.append('language', lang);
      fd.append('prompt', lang === 'es' ? 'Ehh, este... mmm, o sea, bueno, pues, entonces, digamos, eh, este...' : 'Um, uh, like, you know, so, um...');
      const r = await fetchT('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + S.settings.groqKey }, body: fd }, 30000);
      if (!r.ok) throw new Error('Whisper ' + r.status);
      const t = (await r.json()).text; if (t && t.trim()) return t.trim();
    } catch (e) { console.warn(e); }
  }
  if (S.settings.geminiKey) {
    try {
      const b64 = await blobToB64(blob);
      const t = await geminiCall('', [{ role: 'user', parts: [{ inline_data: { mime_type: (blob.type || 'audio/webm').split(';')[0], data: b64 } }, { text: `Transcribe exactamente este audio en ${lang === 'es' ? 'español' : 'inglés'}, palabra por palabra, INCLUYENDO muletillas y sonidos de duda (eh, este, mmm, o sea, um, uh). Devuelve solo la transcripción, sin comentarios.` }] }], false);
      if (t && t.trim()) return t.trim();
    } catch (e) { console.warn(e); }
  }
  return null;
}

/* ===== Voz (texto a voz) ===== */
function say(text, lang = 'en-US', rate) {
  try {
    if (!('speechSynthesis' in window) || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate || S.settings.ttsRate;
    const vs = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
    const best = vs.find(v => v.lang.replace('_', '-') === lang && /google|natural|neural/i.test(v.name)) || vs.find(v => v.lang.replace('_', '-') === lang) || vs[0];
    if (best) u.voice = best;
    speechSynthesis.speak(u);
  } catch (e) { }
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { };

/* ===== Grabadora con medidor de volumen (y cámara opcional) ===== */
const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
const AUDIO_TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
const VIDEO_TYPES = ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
const mimeOf = list => (window.MediaRecorder && list.find(m => MediaRecorder.isTypeSupported(m))) || '';
class Rec {
  constructor({ lang = 'es-PE', onLevel, onText, record = true, live, camera = false, onSegment } = {}) {
    this.lang = lang; this.onLevel = onLevel; this.onText = onText; this.record = record;
    this.camera = camera; this.onSegment = onSegment;
    this.useSR = live ?? !hasAI(); // si no hay IA, el navegador escucha en vivo
    this.liveText = ''; this.final = '';
  }
  async start() {
    const audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: false };
    this.camError = false;
    if (this.camera) {
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } }); }
      catch (e) { this.camError = true; }
    }
    if (!this.stream) this.stream = await navigator.mediaDevices.getUserMedia({ audio });
    this.hasVideo = this.stream.getVideoTracks().length > 0;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    try { await this.ctx.resume(); } catch (e) { }
    const src = this.ctx.createMediaStreamSource(this.stream);
    this.an = this.ctx.createAnalyser(); this.an.fftSize = 1024; src.connect(this.an);
    this.buf = new Float32Array(this.an.fftSize); this.vols = []; this.frames = 0; this.speakFrames = 0;
    this.speakSecs = 0; this.pauses = 0; this.silent = 0;
    this.chunks = []; this.vchunks = [];
    this.audioStream = new MediaStream(this.stream.getAudioTracks());
    if (this.record && window.MediaRecorder) {
      const mime = mimeOf(AUDIO_TYPES);
      this.mr = new MediaRecorder(this.audioStream, mime ? { mimeType: mime } : {});
      this.mr.ondataavailable = e => e.data.size && this.chunks.push(e.data);
      this.mr.start(1000);
      if (this.hasVideo) {
        try {
          const vm = mimeOf(VIDEO_TYPES);
          this.vr = new MediaRecorder(this.stream, { ...(vm ? { mimeType: vm } : {}), videoBitsPerSecond: 600000 });
          this.vr.ondataavailable = e => e.data.size && this.vchunks.push(e.data);
          this.vr.start(1000);
        } catch (e) { this.vr = null; }
      }
    }
    this.t0 = Date.now(); this.last = this.t0; this.running = true; this.loop();
    if (this.onSegment && window.MediaRecorder) this.segment();
    if (this.useSR) this.startSR();
    try { this.wake = await navigator.wakeLock?.request('screen'); } catch (e) { }
  }
  /* Graba trozos cortos (archivos completos) para contar muletillas mientras hablas */
  segment() {
    if (!this.running) return;
    const mime = mimeOf(AUDIO_TYPES), parts = [];
    const r = new MediaRecorder(this.audioStream, mime ? { mimeType: mime } : {});
    r.ondataavailable = e => e.data.size && parts.push(e.data);
    r.onstop = () => { if (this.running && parts.length) this.onSegment(new Blob(parts, { type: r.mimeType || 'audio/webm' })); };
    r.start(); this.seg = r;
    this.segT = setTimeout(() => { if (r.state !== 'inactive') r.stop(); this.segment(); }, 9000);
  }
  level() {
    this.an.getFloatTimeDomainData(this.buf);
    let s = 0; for (let i = 0; i < this.buf.length; i++) s += this.buf[i] * this.buf[i];
    const db = 20 * Math.log10(Math.sqrt(s / this.buf.length) + 1e-8);
    return Math.max(0, Math.min(100, (db + 60) * 100 / 55));
  }
  loop() {
    if (!this.running) return;
    this.raf = requestAnimationFrame(() => this.loop());
    const l = this.level(), now = Date.now(), dt = Math.min(0.25, (now - this.last) / 1000); this.last = now; this.frames++;
    if (l > 22) { this.speakFrames++; this.vols.push(l); this.speakSecs += dt; if (this.silent >= 1.5 && this.speakSecs > 1) this.pauses++; this.silent = 0; }
    else this.silent += dt;
    this.onLevel && this.onLevel(l, (now - this.t0) / 1000);
  }
  startSR() {
    if (!SRClass) return;
    try {
      this.sr = new SRClass(); this.sr.lang = this.lang; this.sr.continuous = true; this.sr.interimResults = true;
      this.sr.onresult = e => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) this.final += r[0].transcript + ' '; else interim += r[0].transcript; }
        this.liveText = this.final + interim; this.onText && this.onText(this.liveText);
      };
      this.sr.onerror = () => { };
      this.sr.onend = () => { if (this.srOn) { try { this.sr.start(); } catch (e) { } } };
      this.srOn = true; this.sr.start();
    } catch (e) { }
  }
  async stopMR(mr, chunks, type) {
    if (!mr) return null;
    if (mr.state !== 'inactive') { const done = new Promise(r => mr.onstop = r); mr.stop(); await done; }
    return chunks.length ? new Blob(chunks, { type: mr.mimeType || type }) : null;
  }
  async stop() {
    this.running = false; cancelAnimationFrame(this.raf); clearTimeout(this.segT);
    try { this.seg && this.seg.state !== 'inactive' && this.seg.stop(); } catch (e) { }
    this.srOn = false; try { this.sr && this.sr.stop(); } catch (e) { }
    const dur = (Date.now() - this.t0) / 1000;
    const [blob, video] = await Promise.all([this.stopMR(this.mr, this.chunks, 'audio/webm'), this.stopMR(this.vr, this.vchunks, 'video/webm')]);
    await sleep(250);
    this.release();
    const avgVol = this.vols.length ? Math.round(this.vols.reduce((a, b) => a + b, 0) / this.vols.length) : 0;
    return { blob, video, dur, avgVol, speakRatio: this.speakFrames / Math.max(1, this.frames), pauses: this.pauses, liveText: (this.liveText || this.final).trim() };
  }
  release() {
    try { this.stream && this.stream.getTracks().forEach(t => t.stop()); } catch (e) { }
    try { this.ctx && this.ctx.state !== 'closed' && this.ctx.close(); } catch (e) { }
    try { this.wake && this.wake.release(); } catch (e) { }
  }
  cancel() {
    this.running = false; this.srOn = false; clearTimeout(this.segT);
    for (const r of [this.mr, this.vr, this.seg]) { try { r && r.state !== 'inactive' && r.stop(); } catch (e) { } }
    try { this.sr && this.sr.abort(); } catch (e) { }
    this.release();
  }
}

/* ===== Muletillas ===== */
const FILLERS_ES = [
  ['eh', /(^|[\s,.¿¡])(e+h+|e{2,})(?=[\s,.?!]|$)/gi],
  ['mmm', /(^|[\s,.¿¡])(m{2,}|e+m+|u+m+|a+m+)(?=[\s,.?!]|$)/gi],
  ['este', /(^|[\s,.¿¡])(este)(?=[\s,.?!]|$)(?!\s+(es|año|mes|lunes|martes|tema|lugar|libro|trabajo|día|caso|producto|almacén|proyecto|momento|sábado)\b)/gi],
  ['o sea', /(^|[\s,.¿¡])(o sea|osea)(?=[\s,.?!]|$)/gi],
  ['bueno', /(^|[\s,.¿¡])(bueno)(?=[\s,.?!]|$)/gi],
  ['pues', /(^|[\s,.¿¡])(pues)(?=[\s,.?!]|$)/gi],
  ['digamos', /(^|[\s,.¿¡])(digamos)(?=[\s,.?!]|$)/gi],
  ['tipo', /(^|[\s,.¿¡])(tipo)(?=[\s,.?!]|$)/gi],
  ['como que', /(^|[\s,.¿¡])(como que)(?=[\s,.?!]|$)/gi],
  ['¿no?', /(^|[\s,.¿¡])(no\?)/gi],
  ['entonces', /(^|[\s,.¿¡])(entonces)(?=[\s,.?!]|$)/gi]
];
const FILLERS_EN = [
  ['um', /(^|[\s,.])(u+m+|e+r+m*|a+h+)(?=[\s,.?!]|$)/gi],
  ['uh', /(^|[\s,.])(u+h+)(?=[\s,.?!]|$)/gi],
  ['like', /(^|[\s,.])(like)(?=,|\s+(you|i|um|uh)\b)/gi],
  ['you know', /(^|[\s,.])(you know)(?=[\s,.?!]|$)/gi],
  ['basically', /(^|[\s,.])(basically)(?=[\s,.?!]|$)/gi],
  ['actually', /(^|[\s,.])(actually)(?=[\s,.?!]|$)/gi]
];
function countFillers(text, lang = 'es') {
  const by = {}; let total = 0;
  for (const [name, re] of (lang === 'es' ? FILLERS_ES : FILLERS_EN)) {
    const m = (text || '').match(re); if (m && m.length) { by[name] = m.length; total += m.length; }
  }
  return { total, by };
}
function markFillers(text, lang = 'es') {
  let out = esc(text || '');
  for (const [, re] of (lang === 'es' ? FILLERS_ES : FILLERS_EN)) out = out.replace(new RegExp(re.source, 'gi'), (m, a, b) => a + '<mark>' + b + '</mark>');
  return out;
}
const countWords = t => (t || '').trim().split(/\s+/).filter(Boolean).length;

/* ===== Sonidos (público) ===== */
let _actx;
function noise(dur = 0.25, freq = 900, vol = 0.25, when = 0) {
  try {
    _actx = _actx || new (window.AudioContext || window.webkitAudioContext)();
    const c = _actx, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = c.createBufferSource(); s.buffer = b;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    const g = c.createGain(); g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(c.currentTime + when);
  } catch (e) { }
}
const cough = () => { noise(0.18, 600, 0.5); noise(0.22, 500, 0.4, 0.25); };
function applause(sec = 2.5) { for (let i = 0; i < sec * 25; i++) noise(0.05, 1500 + Math.random() * 1500, 0.12 + Math.random() * 0.1, Math.random() * sec); }

/* ===== Gráfico simple ===== */
function lineChart(cv, vals, { color = '#67E8F9', target = null, min = null, max = null, label = '' } = {}) {
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 300, H = cv.clientHeight || 170;
  cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
  g.clearRect(0, 0, W, H); g.font = '11px Sora, system-ui'; g.fillStyle = '#B4B0DA';
  if (!vals.length) { g.fillText('Aún no hay datos', 10, H / 2); return; }
  const lo = min ?? Math.min(...vals, target ?? Infinity), hi = max ?? Math.max(...vals, target ?? -Infinity);
  const P = 26, rng = (hi - lo) || 1, X = i => P + (vals.length === 1 ? (W - 2 * P) / 2 : i * (W - 2 * P) / (vals.length - 1)), Y = v => H - P - (v - lo) * (H - 2 * P) / rng;
  g.strokeStyle = 'rgba(190,180,255,.25)'; g.beginPath(); g.moveTo(P, H - P); g.lineTo(W - P, H - P); g.stroke();
  g.fillText(String(Math.round(hi * 10) / 10), 2, P); g.fillText(String(Math.round(lo * 10) / 10), 2, H - P);
  if (target != null) { g.setLineDash([5, 4]); g.strokeStyle = '#22c55e'; g.beginPath(); g.moveTo(P, Y(target)); g.lineTo(W - P, Y(target)); g.stroke(); g.setLineDash([]); g.fillStyle = '#22c55e'; g.fillText('meta', W - P - 26, Y(target) - 4); }
  g.strokeStyle = color; g.lineWidth = 2.5; g.beginPath(); vals.forEach((v, i) => i ? g.lineTo(X(i), Y(v)) : g.moveTo(X(i), Y(v))); g.stroke();
  g.fillStyle = color; vals.forEach((v, i) => { g.beginPath(); g.arc(X(i), Y(v), 3, 0, 7); g.fill(); });
}

/* ===== Medidor reutilizable ===== */
function meterHTML(target) { return `<div class="meter"><i></i><u style="left:${target}%"></u></div><div class="loud mut"></div>`; }
function updMeter(root, l, target) {
  const i = root.querySelector('.meter i'); if (i) i.style.width = l + '%';
  const t = root.querySelector('.loud'); if (!t) return;
  const now = Date.now(); if (l > 22) root._lastSpeak = now;
  if (l > 22 && l < target) { t.textContent = '¡Más fuerte!'; t.className = 'loud warnc'; }
  else if (l >= target) { t.textContent = '¡Bien, así!'; t.className = 'loud good'; }
  else if (root._lastSpeak && now - root._lastSpeak > 4000) { t.textContent = '…sigue hablando'; t.className = 'loud mut'; }
}
