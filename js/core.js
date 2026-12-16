/* ───────── แกนระบบ: เครื่องมือ, ที่เก็บข้อมูล, ธีม, เสียง, ข้อมูลเนื้อหา, บัญชีผู้ใช้ ───────── */
(function () {
'use strict';
const EG = window.EG = window.EG || {};

/* ===== helpers ===== */
EG.$ = (s, el = document) => el.querySelector(s);
EG.$$ = (s, el = document) => Array.from(el.querySelectorAll(s));
EG.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
EG.shuffle = (a, rng = Math.random) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
EG.sample = (a, n, rng) => EG.shuffle(a, rng).slice(0, n);
EG.pick = (a, rng = Math.random) => a[Math.floor(rng() * a.length)];
EG.sleep = ms => new Promise(r => setTimeout(r, ms));
EG.pad2 = n => String(n).padStart(2, '0');
EG.today = (d = new Date()) => d.getFullYear() + '-' + EG.pad2(d.getMonth() + 1) + '-' + EG.pad2(d.getDate());
EG.addDays = (str, n) => { const [y, m, d] = str.split('-').map(Number); return EG.today(new Date(y, m - 1, d + n)); };
EG.fmtTime = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + EG.pad2(s % 60); };
EG.seedRng = function (str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

/* ===== storage ===== */
const PFX = 'eg1.';
EG.store = {
  get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); return true; } catch (e) { EG.toast && EG.toast('บันทึกข้อมูลไม่สำเร็จ (พื้นที่เก็บข้อมูลเต็มหรือถูกปิดไว้)'); return false; } },
  del(k) { try { localStorage.removeItem(PFX + k); } catch (e) { } }
};

/* ===== toast / sheet / confirm ===== */
EG.toast = function (msg, ms = 2400) {
  let box = EG.$('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, ms);
};
EG.sheet = function (html, opts = {}) {
  const old = EG.$('#sheet'); if (old) old.remove();
  const ov = document.createElement('div'); ov.id = 'sheet'; ov.className = 'overlay';
  ov.innerHTML = `<div class="sheet ${opts.cls || ''}" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  document.body.appendChild(ov);
  requestAnimationFrame(() => ov.classList.add('show'));
  const close = () => { ov.classList.remove('show'); setTimeout(() => ov.remove(), 220); opts.onClose && opts.onClose(); };
  ov.addEventListener('click', e => { if (e.target === ov && !opts.sticky) close(); });
  ov.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  return { el: ov, close, $: s => ov.querySelector(s), $$: s => Array.from(ov.querySelectorAll(s)) };
};
EG.confirm = function (msg, okLabel = 'ตกลง', danger = false, title = '') {
  return new Promise(res => {
    const s = EG.sheet(`${title ? `<h3>${EG.esc(title)}</h3>` : ''}<p class="sheet-msg">${msg}</p>
      <div class="row end gap"><button class="btn ghost" data-no>ยกเลิก</button><button class="btn ${danger ? 'danger' : 'primary'}" data-yes>${EG.esc(okLabel)}</button></div>`, { sticky: true });
    s.$('[data-no]').onclick = () => { s.close(); res(false); };
    s.$('[data-yes]').onclick = () => { s.close(); res(true); };
  });
};

/* ===== theme ===== */
EG.theme = {
  mode: 'auto',
  mq: window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null,
  init() {
    this.mode = EG.store.get('theme', 'auto');
    this.apply();
    if (this.mq) (this.mq.addEventListener ? this.mq.addEventListener('change', () => this.apply()) : this.mq.addListener(() => this.apply()));
  },
  eff() { return this.mode === 'auto' ? (this.mq && this.mq.matches ? 'dark' : 'light') : this.mode; },
  apply() {
    const e = this.eff();
    document.documentElement.dataset.theme = e;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = e === 'dark' ? '#15191c' : '#f3f2ed';
  },
  set(m) { this.mode = m; EG.store.set('theme', m); this.apply(); if (EG.D) { EG.D.settings.theme = m; EG.save(); } },
  cycle() { const o = ['auto', 'light', 'dark']; this.set(o[(o.indexOf(this.mode) + 1) % 3]); },
  label() { return { auto: 'อัตโนมัติ', light: 'สว่าง', dark: 'มืด' }[this.mode]; },
  icon() {
    const a = 'viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    return { auto: '<svg ' + a + '><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg>',
      light: '<svg ' + a + '><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
      dark: '<svg ' + a + '><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>' }[this.mode];
  }
};

/* ===== sound effects ===== */
EG.sfx = {
  ctx: null, on: true,
  _t(f, d, type = 'sine', when = 0, v = 0.07) {
    if (!this.on) return;
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx; if (c.state === 'suspended') c.resume();
      const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + when;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(v, s + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
      o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + d + 0.03);
    } catch (e) { }
  },
  ok() { this._t(660, 0.12); this._t(880, 0.2, 'sine', 0.09); },
  bad() { this._t(200, 0.28, 'triangle', 0, 0.09); },
  tap() { this._t(520, 0.05, 'sine', 0, 0.035); },
  win() { [523, 659, 784, 1047].forEach((f, i) => this._t(f, 0.22, 'sine', i * 0.11)); }
};

/* ===== text to speech ===== */
EG.tts = {
  ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  voices: [], rate: 0.9, voiceURI: '', _u: null,
  init() {
    if (!this.ok) return;
    const f = () => { this.voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang) || v.lang === 'en'); };
    f(); speechSynthesis.onvoiceschanged = f;
  },
  pick() {
    if (this.voiceURI) { const v = this.voices.find(x => x.voiceURI === this.voiceURI); if (v) return v; }
    const pref = [/Aria|Jenny|Guy|Samantha|Google US English|Natural/i, /en[-_]US/i, /en[-_]GB/i];
    for (const p of pref) { const v = this.voices.find(x => p.test(x.name) || p.test(x.lang)); if (v) return v; }
    return this.voices[0] || null;
  },
  clean(t) { return String(t).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/gu, '').replace(/___+/g, ' blank ').replace(/\s*\/\s*/g, ' ').replace(/\s+/g, ' ').trim(); },
  say(text, rate) {
    if (!this.ok) { EG.toast('อุปกรณ์นี้ไม่รองรับเสียงอ่านภาษาอังกฤษ'); return Promise.resolve(); }
    return new Promise(res => {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(this.clean(text)); this._u = u;
        u.lang = 'en-US'; const v = this.pick(); if (v) { u.voice = v; u.lang = v.lang; }
        u.rate = rate || this.rate; u.pitch = 1;
        let done = false; const fin = () => { if (!done) { done = true; res(); } };
        u.onend = fin; u.onerror = fin; setTimeout(fin, 20000);
        speechSynthesis.speak(u);
      } catch (e) { res(); }
    });
  },
  stop() { if (this.ok) try { speechSynthesis.cancel(); } catch (e) { } }
};

/* ===== content parsing ===== */
(function parse() {
  EG.GROUPS = window.EG_GROUPS;
  const EMO = {};
  String(window.EG_EMOJI || '').split('\n').forEach(l => { const i = l.indexOf('|'); if (i > 0) EMO[l.slice(0, i).trim().toLowerCase()] = l.slice(i + 1).trim(); });
  const ICONS = window.EG_ICONS || {}, NOPIC = new Set(String(window.EG_NOPIC || '').split('\n'));
  EG.CATS = window.EG_VOCAB.map(c => {
    const words = c.words.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const p = l.split('|'); const en = p[0].trim();
      const em0 = (p[2] || '').trim();
      /* pic = มีภาพเฉพาะตัวตั้งแต่ต้น (ใช้ในเกมทายภาพ); คำที่ไม่มีจะเติมอีโมจิจากตาราง EG_EMOJI หรือไอคอนหมวด */
      let em = em0 || EMO[en.toLowerCase()] || '', pic = !!em0;
      /* ภาพต้องตรงคำจริง: มีไอคอน SVG เฉพาะคำ -> ใช้ไอคอน; อิโมจิที่ไม่ตรงความหมาย -> ไม่แสดงภาพ */
      const key = c.id + '/' + en;
      if (ICONS[key]) { em = ICONS[key]; pic = true; } else if (NOPIC.has(key)) { em = ''; pic = false; }
      return { id: c.id + ':' + en, en, th: (p[1] || '').trim(), em, pic, cat: c.id, grp: c.grp };
    });
    return { id: c.id, name: c.name, en: c.en, icon: c.icon, grp: c.grp, words };
  });
  EG.CMAP = {}; EG.CATS.forEach(c => EG.CMAP[c.id] = c);
  EG.WORDS = [].concat(...EG.CATS.map(c => c.words));
  EG.WMAP = {}; EG.WORDS.forEach(w => EG.WMAP[w.id] = w);

  EG.SITS = window.EG_SITS.map(s => {
    const phrases = s.ph.trim().split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => {
      const p = l.split('|'); return { id: 'p:' + s.id + ':' + i, en: p[0].trim(), th: (p[1] || '').trim(), sit: s.id, grp: s.grp };
    });
    const dialogs = (s.dl || []).map((d, di) => ({
      id: s.id + ':' + di, sit: s.id, grp: s.grp, t: d.t, th: d.th, role: d.role,
      lines: d.l.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const p = l.split('|'); return { w: p[0].trim(), en: p[1].trim(), th: (p[2] || '').trim() }; })
    }));
    return { id: s.id, name: s.name, en: s.en, icon: s.icon, grp: s.grp, phrases, dialogs };
  });
  EG.SMAP = {}; EG.SITS.forEach(s => EG.SMAP[s.id] = s);
  EG.PHRASES = [].concat(...EG.SITS.map(s => s.phrases));
  EG.PMAP = {}; EG.PHRASES.forEach(p => EG.PMAP[p.id] = p);
  EG.DIALOGS = [].concat(...EG.SITS.map(s => s.dialogs));
  EG.READS = window.EG_READ;
  EG.GRAM = window.EG_GRAMMAR.trim().split('\n').map(l => l.trim()).filter(Boolean).map((l, i) => {
    const p = l.split('|'); return { id: 'g:' + i, s: p[0], ans: p[1], wrong: p[2].split(','), th: p[3] || '' };
  });
  EG.GNAME = {}; EG.GROUPS.forEach(g => EG.GNAME[g.id] = g);
})();

/* ===== scope resolver: c:<cat> s:<sit> g:<group> weak all ===== */
EG.resolve = function (scope) {
  scope = scope || 'all';
  const R = { words: [], phrases: [], dialogs: [], reads: [], gram: EG.GRAM, label: 'ทั้งหมด', scope };
  const [k, v] = scope.split(':');
  if (scope === 'all') { R.words = EG.WORDS; R.phrases = EG.PHRASES; R.dialogs = EG.DIALOGS; R.reads = EG.READS; }
  else if (k === 'g') {
    R.words = EG.WORDS.filter(w => w.grp === v); R.phrases = EG.PHRASES.filter(p => p.grp === v);
    R.dialogs = EG.DIALOGS.filter(d => d.grp === v); R.reads = EG.READS.filter(r => r.grp === v);
    if (!R.reads.length) R.reads = EG.READS;
    R.label = (EG.GNAME[v] || {}).name || v;
  } else if (k === 'c') { const c = EG.CMAP[v]; if (c) { R.words = c.words; R.label = c.name; } }
  else if (k === 's') { const s = EG.SMAP[v]; if (s) { R.phrases = s.phrases; R.dialogs = s.dialogs; R.label = s.name; R.reads = EG.READS.filter(r => r.grp === s.grp); if (!R.reads.length) R.reads = EG.READS; } }
  else if (scope === 'weak') { R.words = EG.weakWords(60); R.label = 'คำที่ควรทบทวน'; }
  return R;
};

/* ===== levels ===== */
EG.levelOf = xp => { const L = Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1; const lo = 50 * (L - 1) * (L - 1), hi = 50 * L * L; return { level: L, lo, hi, pct: (xp - lo) / (hi - lo) }; };
EG.SKILLS = {
  vocab: { name: 'คำศัพท์', icon: '📚' }, read: { name: 'อ่าน', icon: '📖' }, listen: { name: 'ฟัง', icon: '🎧' },
  write: { name: 'เขียน', icon: '✍️' }, talk: { name: 'สนทนา', icon: '💬' }
};

/* ===== accounts ===== */
EG.NAME_MAX = 20;
const TH_CONS = c => c >= 0x0E01 && c <= 0x0E2E;
const TH_LEAD = c => c >= 0x0E40 && c <= 0x0E44;
const TH_UPLOW = c => c === 0x0E31 || (c >= 0x0E34 && c <= 0x0E3A) || c === 0x0E47;
const TH_TONE = c => (c >= 0x0E48 && c <= 0x0E4D);
const TH_TRAIL = c => c === 0x0E30 || c === 0x0E32 || c === 0x0E33 || c === 0x0E45;
const KB_ROWS = ['ๅ/_ภถุึคตจขช', 'ๆไำพะัีรนยบลฃ', 'ฟหกดเ้่าสวง', 'ผปแอิืทมใฝ'];

EG.normName = n => String(n || '').normalize('NFC').replace(/[​-‍﻿]/g, '').trim().replace(/\s+/g, ' ');
EG.nameKey = n => EG.normName(n).toLowerCase().replace(/\s/g, '');

function thaiRunProblem(run) {
  const cp = Array.from(run).map(c => c.codePointAt(0));
  let consRun = 0;
  for (let i = 0; i < cp.length; i++) {
    const c = cp[i], p = i ? cp[i - 1] : 0, n = cp[i + 1];
    if (i === 0 && !(TH_CONS(c) || TH_LEAD(c))) return 'ชื่อภาษาไทยต้องขึ้นต้นด้วยพยัญชนะหรือสระนำ (เ แ โ ใ ไ)';
    if (i >= 2 && c === p && c === cp[i - 2]) return 'มีตัวอักษรซ้ำกันเกินไป อ่านไม่ออก';
    if (TH_LEAD(c)) { if (!(n && TH_CONS(n))) return 'สระนำ (เ แ โ ใ ไ) ต้องตามด้วยพยัญชนะ'; consRun = 0; continue; }
    if (TH_TONE(c)) { if (!(TH_CONS(p) || (TH_UPLOW(p) && p !== 0x0E47))) return 'วรรณยุกต์/การันต์วางผิดตำแหน่ง'; continue; }
    if (TH_UPLOW(c)) { if (!TH_CONS(p)) return 'สระบน/ล่างต้องอยู่หลังพยัญชนะ'; consRun = 0; continue; }
    if (TH_TRAIL(c)) { if (!(TH_CONS(p) || (p >= 0x0E48 && p <= 0x0E4B))) return 'สระ ะ า ำ ต้องอยู่หลังพยัญชนะ'; consRun = 0; continue; }
    if (c === 0x0E2F || c === 0x0E46) { continue; }
    if (TH_CONS(c)) { consRun++; if (consRun > 4) return 'พยัญชนะติดกันมากเกินไป อ่านไม่ออก'; continue; }
    return 'มีอักขระที่ไม่ใช่ตัวอักษรไทยปกติ';
  }
  if (TH_LEAD(cp[cp.length - 1])) return 'สระนำ (เ แ โ ใ ไ) ต้องตามด้วยพยัญชนะ';
  if (!cp.some(TH_CONS)) return 'ต้องมีพยัญชนะอย่างน้อย 1 ตัว';
  return '';
}
EG.validateName = function (raw) {
  const n = EG.normName(raw), L = Array.from(n);
  if (!n) return { ok: false, msg: '' };
  if (L.length > EG.NAME_MAX) return { ok: false, msg: 'ชื่อยาวเกินไป (สูงสุด ' + EG.NAME_MAX + ' ตัวอักษร)' };
  if (!/^[A-Za-z0-9ก-ฺเ-๎ _.\-]+$/.test(n)) return { ok: false, msg: 'ใช้ได้เฉพาะตัวอักษรไทย อังกฤษ ตัวเลข เว้นวรรค . _ -' };
  const hasTh = /[ก-๎]/.test(n), hasEn = /[A-Za-z]/.test(n);
  if (hasTh) {
    const thChars = Array.from(n).filter(ch => /[ก-๎]/.test(ch));
    const base = thChars.filter(ch => { const c = ch.codePointAt(0); return !(TH_TONE(c) || TH_UPLOW(c)); });
    if (base.length < 2) return { ok: false, msg: 'ชื่อภาษาไทยต้องมีอย่างน้อย 2 ตัวอักษร' };
    const runs = n.match(/[ก-๎]+/g) || [];
    for (const r of runs) {
      const pr = thaiRunProblem(r); if (pr) return { ok: false, msg: pr };
      const cs = Array.from(r);
      for (let i = 0; i + 4 <= cs.length; i++) {
        const w = cs.slice(i, i + 4).join(''), rv = cs.slice(i, i + 4).reverse().join('');
        if (KB_ROWS.some(row => row.includes(w) || row.includes(rv))) return { ok: false, msg: 'ชื่อดูเหมือนการพิมพ์มั่ว กรุณาใช้ชื่อที่อ่านออก' };
      }
    }
  } else if (!hasEn) {
    return { ok: false, msg: 'ต้องมีตัวอักษรอย่างน้อย 1 ตัว (ภาษาอังกฤษ A-Z หรือภาษาไทย)' };
  }
  return { ok: true, msg: '', name: n, key: EG.nameKey(n) };
};

function hex(buf) { return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join(''); }
function fbHash(s) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let r = 0; r < 3000; r++) for (let i = 0; i < s.length; i++) { const ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}
async function hashPin(pin, salt, mode) {
  const enc = new TextEncoder();
  if ((mode === 'p' || !mode) && window.crypto && crypto.subtle) {
    try {
      const km = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 60000, hash: 'SHA-256' }, km, 256);
      return 'p:' + hex(bits);
    } catch (e) { }
  }
  if (mode === 'p') return null;
  return 'f:' + fbHash(salt + ':' + pin);
}
function randSalt() {
  try { const a = new Uint8Array(12); crypto.getRandomValues(a); return hex(a); } catch (e) { return Math.random().toString(16).slice(2) + Date.now().toString(16); }
}

const LOCK1 = 3 * 60 * 1000, LOCK2 = 15 * 60 * 1000;
EG.auth = {
  users() { return EG.store.get('users', {}); },
  exists(raw) { return !!this.users()[EG.nameKey(raw)]; },
  locks() { return EG.store.get('locks', {}); },
  lockLeft(raw) {
    const k = EG.nameKey(raw); if (!k) return 0;
    const L = this.locks(), l = L[k]; if (!l) return 0;
    const now = Date.now();
    if (l.until && l.until > now) return l.until - now;
    if (l.until && l.until <= now && l.fails >= 5) { delete L[k]; EG.store.set('locks', L); } // ครบ 15 นาที เริ่มนับใหม่
    return 0;
  },
  failsOf(raw) { const l = this.locks()[EG.nameKey(raw)]; return l ? l.fails : 0; },
  async register(raw, pin) {
    const v = EG.validateName(raw); if (!v.ok) return { ok: false, msg: v.msg || 'ชื่อไม่ถูกต้อง' };
    if (!/^\d{4}$/.test(pin)) return { ok: false, msg: 'PIN ต้องเป็นตัวเลข 4 หลัก' };
    const U = this.users(); if (U[v.key]) return { ok: false, msg: 'ชื่อนี้มีผู้ใช้งานแล้ว กรุณาใช้ชื่ออื่น' };
    const salt = randSalt(); const hash = await hashPin(pin, salt);
    U[v.key] = { name: v.name, salt, hash, created: Date.now() };
    if (!EG.store.set('users', U)) return { ok: false, msg: 'บันทึกบัญชีไม่สำเร็จ' };
    return { ok: true, key: v.key, name: v.name };
  },
  async login(raw, pin) {
    const key = EG.nameKey(raw);
    const left = this.lockLeft(raw); if (left > 0) return { ok: false, reason: 'locked', ms: left };
    const U = this.users(), u = U[key];
    let good = false;
    if (u) { const mode = (u.hash || '').slice(0, 1); const h = await hashPin(pin, u.salt, mode); good = h && h === u.hash; }
    else await hashPin(pin, 'x', 'f'); // หน่วงเวลาให้เท่ากัน
    const L = this.locks();
    if (good) { delete L[key]; EG.store.set('locks', L); return { ok: true, key, name: u.name }; }
    const l = L[key] || { fails: 0, until: 0 };
    l.fails++; let ms = 0;
    if (l.fails >= 5) { ms = LOCK2; l.until = Date.now() + ms; }
    else if (l.fails === 3) { ms = LOCK1; l.until = Date.now() + ms; }
    L[key] = l; EG.store.set('locks', L);
    return { ok: false, reason: 'bad', fails: l.fails, ms };
  },
  async verifyPin(key, pin) { const u = this.users()[key]; if (!u) return false; const h = await hashPin(pin, u.salt, (u.hash || '').slice(0, 1)); return !!h && h === u.hash; },
  async changePin(key, pin) { const U = this.users(); if (!U[key]) return; U[key].salt = randSalt(); U[key].hash = await hashPin(pin, U[key].salt); EG.store.set('users', U); },
  remove(key) { const U = this.users(); delete U[key]; EG.store.set('users', U); EG.store.del('d.' + key); const L = this.locks(); delete L[key]; EG.store.set('locks', L); }
};

/* ===== per-user data ===== */
EG.newData = () => ({
  v: 1, xp: 0, streak: 0, best: 0, last: null, days: {}, words: {},
  skills: { vocab: { c: 0, t: 0 }, read: { c: 0, t: 0 }, listen: { c: 0, t: 0 }, write: { c: 0, t: 0 }, talk: { c: 0, t: 0 } },
  groups: {}, cats: {}, hist: [], tests: [], badges: {}, daily: {}, time: 0, sessions: 0, qTotal: 0, qCorrect: 0, perfect: 0,
  settings: { theme: 'auto', rate: 0.9, voice: '', sfx: true, showTh: true, goal: 100, fs: 1, lastScope: {} }
});
EG.D = null; EG.userKey = null; EG.userName = '';
EG.loadUser = function (key, name) {
  const base = EG.newData(); const d = EG.store.get('d.' + key, null) || {};
  EG.D = Object.assign(base, d);
  EG.D.settings = Object.assign(base.settings, d.settings || {});
  EG.D.skills = Object.assign(base.skills, d.skills || {});
  EG.userKey = key; EG.userName = name;
  const s = EG.D.settings;
  EG.tts.rate = s.rate; EG.tts.voiceURI = s.voice; EG.sfx.on = s.sfx;
  document.documentElement.dataset.fs = s.fs;
  EG.theme.mode = s.theme || 'auto'; EG.store.set('theme', EG.theme.mode); EG.theme.apply();
  /* เก็บการเข้าระบบถาวร: ไม่ออกจากระบบเองเมื่อปิดแอพ จนกว่าจะกด "ออกจากระบบ" */
  try { localStorage.setItem(PFX + 'sess', JSON.stringify({ key, name })); sessionStorage.removeItem(PFX + 'sess'); } catch (e) { }
};
EG.save = function () { if (EG.userKey && EG.D) EG.store.set('d.' + EG.userKey, EG.D); };
EG.logout = function () { EG.D = null; EG.userKey = null; try { localStorage.removeItem(PFX + 'sess'); sessionStorage.removeItem(PFX + 'sess'); } catch (e) { } EG.tts.stop(); };
EG.sessionUser = function () { try { const s = JSON.parse(localStorage.getItem(PFX + 'sess')); if (s && EG.auth.users()[s.key]) return s; } catch (e) { } return null; };
EG.APP_URL = 'https://gameapp-my.github.io/english-quest/';
EG.share = async function () {
  const url = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.origin + location.pathname : EG.APP_URL;
  const data = { title: 'English Quest', text: 'ฝึกภาษาอังกฤษครบทุกทักษะ อ่าน ฟัง เขียน สนทนา ฟรี! ลองเล่นด้วยกัน', url };
  try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); EG.toast('คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลย'); }
  catch (e) { window.prompt('คัดลอกลิงก์นี้ส่งให้เพื่อน', url); }
};

/* ===== mastery helpers ===== */
EG.wStat = id => (EG.D && EG.D.words[id]) || { c: 0, w: 0 };
EG.isMastered = id => { const s = EG.wStat(id); return s.c >= 3 && s.c > s.w; };
EG.weakWords = function (n) {
  if (!EG.D) return [];
  const arr = EG.WORDS.filter(w => { const s = EG.D.words[w.id]; return s && s.w > 0 && s.w >= s.c - 1; });
  arr.sort((a, b) => { const sa = EG.D.words[a.id], sb = EG.D.words[b.id]; return (sb.w - sb.c) - (sa.w - sa.c); });
  return arr.slice(0, n);
};
EG.weightedPick = function (items, n, keyOf) {
  const pool = items.map(it => {
    const s = (EG.D && EG.D.words[keyOf ? keyOf(it) : it.id]) || null; let w = 1.4;
    if (s) { w = 1; if (s.w > s.c) w = 2.6; else if (s.c >= 3 && s.c > s.w) w = 0.35; else w = 1; }
    return { it, w: w * (0.6 + Math.random() * 0.8) };
  });
  pool.sort((a, b) => b.w - a.w);
  return pool.slice(0, n).map(x => x.it);
};

/* ===== badges ===== */
EG.BADGES = [
  { id: 'first', icon: '🌱', name: 'ก้าวแรก', desc: 'เล่นครบ 1 รอบ', ok: d => d.sessions >= 1 },
  { id: 'ten', icon: '🎯', name: 'ฝึกสม่ำเสมอ', desc: 'เล่นครบ 10 รอบ', ok: d => d.sessions >= 10 },
  { id: 'fifty', icon: '🏅', name: 'นักฝึกตัวยง', desc: 'เล่นครบ 50 รอบ', ok: d => d.sessions >= 50 },
  { id: 'streak3', icon: '🔥', name: 'ไฟลุก 3 วัน', desc: 'ฝึกติดต่อกัน 3 วัน', ok: d => d.best >= 3 },
  { id: 'streak7', icon: '⚡', name: 'หนึ่งสัปดาห์', desc: 'ฝึกติดต่อกัน 7 วัน', ok: d => d.best >= 7 },
  { id: 'streak30', icon: '👑', name: 'หนึ่งเดือนเต็ม', desc: 'ฝึกติดต่อกัน 30 วัน', ok: d => d.best >= 30 },
  { id: 'words50', icon: '📗', name: 'คลังคำ 50', desc: 'จำคำศัพท์ได้ 50 คำ', ok: () => EG.WORDS.filter(w => EG.isMastered(w.id)).length >= 50 },
  { id: 'words200', icon: '📘', name: 'คลังคำ 200', desc: 'จำคำศัพท์ได้ 200 คำ', ok: () => EG.WORDS.filter(w => EG.isMastered(w.id)).length >= 200 },
  { id: 'perfect', icon: '💯', name: 'เป๊ะทุกข้อ', desc: 'ได้คะแนนเต็มในรอบที่มี 8 ข้อขึ้นไป', ok: d => d.perfect >= 1 },
  { id: 'med', icon: '🩺', name: 'ภาษาอังกฤษการแพทย์', desc: 'ตอบถูกในหมวดสุขภาพ 100 ข้อ', ok: d => ((d.groups.health || {}).c || 0) >= 100 },
  { id: 'allskill', icon: '🌈', name: 'ครบทุกทักษะ', desc: 'ตอบถูก 30 ข้อในทุกทักษะ (อ่าน ฟัง เขียน สนทนา คำศัพท์)', ok: d => Object.values(d.skills).every(s => s.c >= 30) },
  { id: 'test5', icon: '📝', name: 'นักสอบ', desc: 'ทำแบบทดสอบครบ 5 ครั้ง', ok: d => d.tests.length >= 5 },
  { id: 'lv5', icon: '⭐', name: 'เลเวล 5', desc: 'ถึงเลเวล 5', ok: d => EG.levelOf(d.xp).level >= 5 },
  { id: 'lv10', icon: '🌟', name: 'เลเวล 10', desc: 'ถึงเลเวล 10', ok: d => EG.levelOf(d.xp).level >= 10 }
];
})();
