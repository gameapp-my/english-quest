/* ───────── เอนจิน: ตัวสร้างโจทย์, ตัวเล่นควิซ, บันทึกสถิติ, หน้าสรุปผล, ชุดข้อสอบ ───────── */
(function () {
'use strict';
const EG = window.EG;
const { $, $$, esc, shuffle, sample, pick } = EG;
const Q = EG.Q = {};
EG.DMAP = {}; EG.DIALOGS.forEach(d => EG.DMAP['d:' + d.id] = d);
EG.RMAP = {}; EG.READS.forEach(r => EG.RMAP['r:' + r.id] = r);

/* ---------- utilities ---------- */
const normA = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const normS = s => String(s).toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function mk(correct, wrongs) { const arr = shuffle([correct].concat(wrongs)); return { options: arr, ans: arr.indexOf(correct) }; }
const wPool = P => (P.words && P.words.length >= 8) ? P.words : EG.WORDS;
const pPool = P => (P.phrases && P.phrases.length >= 8) ? P.phrases : EG.PHRASES;
function dW(w, P, key, n = 3) {
  const base = wPool(P), seen = new Set([w[key]]), out = [];
  const same = base.filter(x => x.cat === w.cat), rest = base.filter(x => x.cat !== w.cat);
  for (const x of shuffle(same).concat(shuffle(rest))) { if (!seen.has(x[key])) { seen.add(x[key]); out.push(x[key]); if (out.length >= n) break; } }
  return out;
}
function dP(p, P, key, n = 3) {
  const base = pPool(P), seen = new Set([p[key]]), out = [];
  const same = base.filter(x => x.sit === p.sit), rest = base.filter(x => x.sit !== p.sit);
  const ordered = shuffle(same).slice(0, 2).concat(shuffle(rest), shuffle(same));
  for (const x of ordered) { if (!seen.has(x[key])) { seen.add(x[key]); out.push(x[key]); if (out.length >= n) break; } }
  return out;
}

/* ---------- word questions ---------- */
Q.v_en2th = (w, P) => Object.assign({ type: 'mc', kind: 'v_en2th', skill: 'vocab', sub: 'คำนี้แปลว่าอะไร?', prompt: w.en, em: w.em, speak: w.en, ref: w.id, correct: w.th, say: w.en, info: w.en + ' = ' + w.th }, mk(w.th, dW(w, P, 'th')));
Q.v_th2en = (w, P) => Object.assign({ type: 'mc', kind: 'v_th2en', skill: 'vocab', sub: 'เลือกคำภาษาอังกฤษที่ตรงกับความหมาย', prompt: w.th, em: w.em, ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th }, mk(w.en, dW(w, P, 'en')));
Q.v_emoji = (w, P) => { if (!w.pic) return null; const pool = wPool(P).filter(x => x.pic); const d = shuffle(pool.filter(x => x.en !== w.en && x.cat === w.cat)).concat(shuffle(pool.filter(x => x.en !== w.en))).map(x => x.en).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3); if (d.length < 3) return null; return Object.assign({ type: 'mc', kind: 'v_emoji', skill: 'vocab', sub: 'ภาพนี้คืออะไร?', em: w.em, big: true, prompt: '', ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th }, mk(w.en, d)); };
Q.v_listen = (w, P) => Object.assign({ type: 'mc', kind: 'v_listen', skill: 'listen', skills: ['listen', 'vocab'], sub: 'ฟังแล้วเลือกคำที่ได้ยิน', listen: true, speak: w.en, auto: true, ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th }, mk(w.en, dW(w, P, 'en')));
Q.v_listenth = (w, P) => Object.assign({ type: 'mc', kind: 'v_listenth', skill: 'listen', skills: ['listen', 'vocab'], sub: 'ฟังแล้วเลือกความหมายภาษาไทย', listen: true, speak: w.en, auto: true, ref: w.id, correct: w.th, say: w.en, info: w.en + ' = ' + w.th }, mk(w.th, dW(w, P, 'th')));
Q.v_spell = w => ({ type: 'type', kind: 'v_spell', skill: 'write', sub: 'พิมพ์คำศัพท์ภาษาอังกฤษ', prompt: w.th, em: w.em, hint: w.en.replace(/[A-Za-z0-9]/g, (c, i) => i === 0 ? c : '_ ').replace(/\s{2,}/g, '  '), answers: [w.en], ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th });
Q.v_scramble = w => {
  const letters = w.en.replace(/[^A-Za-z]/g, '').toLowerCase().split(''); if (letters.length < 3 || letters.length > 9) return null;
  let t = shuffle(letters), g = 0; while (t.join('') === letters.join('') && g++ < 6) t = shuffle(letters);
  return { type: 'order', kind: 'v_scramble', skill: 'write', letters: true, sub: 'เรียงตัวอักษรให้เป็นคำศัพท์', prompt: w.th, em: w.em, tokens: t, answer: letters, ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th };
};
Q.v_hang = w => { if (!/^[A-Za-z][A-Za-z '\-]{2,13}$/.test(w.en)) return null; return { type: 'hang', kind: 'v_hang', skill: 'write', sub: 'ทายตัวอักษรทีละตัว (ผิดได้ 6 ครั้ง)', prompt: w.th, em: w.em, word: w.en.toLowerCase(), ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th }; };
Q.odd = (P) => {
  const base = wPool(P); const cats = {}; base.forEach(w => (cats[w.cat] = cats[w.cat] || []).push(w));
  const ok = Object.keys(cats).filter(k => cats[k].length >= 3); if (!ok.length) return null;
  const a = pick(ok); let others = base.filter(w => w.cat !== a); if (!others.length) others = EG.WORDS.filter(w => w.cat !== a); if (!others.length) return null;
  const three = sample(cats[a], 3), odd = pick(others);
  const opts = shuffle(three.concat([odd]));
  return { type: 'mc', kind: 'odd', skill: 'vocab', sub: 'คำไหน "ไม่เข้าพวก"?', prompt: '', options: opts.map(w => w.en), ans: opts.indexOf(odd), ref: odd.id, correct: odd.en, say: odd.en, info: '"' + odd.en + '" อยู่หมวด ' + EG.CMAP[odd.cat].name + ' ส่วนอีก 3 คำอยู่หมวด ' + EG.CMAP[a].name };
};

/* ---------- phrase questions ---------- */
Q.p_en2th = (p, P) => Object.assign({ type: 'mc', kind: 'p_en2th', skill: 'read', sub: 'ประโยคนี้แปลว่าอะไร?', prompt: p.en, speak: p.en, ref: p.id, correct: p.th, say: p.en, info: p.th }, mk(p.th, dP(p, P, 'th')));
Q.p_th2en = (p, P) => Object.assign({ type: 'mc', kind: 'p_th2en', skill: 'talk', sub: 'ถ้าจะพูดว่า… ควรเลือกประโยคไหน?', prompt: p.th, ref: p.id, correct: p.en, say: p.en, info: p.th }, mk(p.en, dP(p, P, 'en')));
Q.p_listen = (p, P) => Object.assign({ type: 'mc', kind: 'p_listen', skill: 'listen', sub: 'ฟังประโยคแล้วเลือกความหมาย', listen: true, speak: p.en, auto: true, ref: p.id, correct: p.th, say: p.en, info: p.en }, mk(p.th, dP(p, P, 'th')));
Q.p_listenEn = (p, P) => Object.assign({ type: 'mc', kind: 'p_listenEn', skill: 'listen', sub: 'ฟังแล้วเลือกประโยคที่ได้ยิน', listen: true, speak: p.en, auto: true, ref: p.id, correct: p.en, say: p.en, info: p.th }, mk(p.en, dP(p, P, 'en')));
Q.p_dict = p => ({ type: 'type', kind: 'p_dict', skill: 'write', skills: ['listen', 'write'], sentence: true, sub: 'ฟังแล้วพิมพ์ประโยคที่ได้ยิน', listen: true, speak: p.en, auto: true, hint: '', answers: [p.en], ref: p.id, correct: p.en, say: p.en, info: p.th });
Q.p_order = p => {
  const tk = p.en.split(' '); if (tk.length < 3 || tk.length > 12) return null;
  let t = shuffle(tk), g = 0; while (t.join(' ') === tk.join(' ') && g++ < 6) t = shuffle(tk);
  return { type: 'order', kind: 'p_order', skill: 'write', sub: 'เรียงคำให้เป็นประโยคภาษาอังกฤษ', prompt: p.th, tokens: t, answer: tk, ref: p.id, correct: p.en, say: p.en, info: p.th };
};
const STOP = new Set('this that with have from your what when where which would could should about there their they them then than will been were some more very just also into only over such much many your yours please'.split(' '));
Q.p_fill = (p, P) => {
  const tk = p.en.split(' '); const c = [];
  tk.forEach((t, i) => { const w = t.replace(/[^A-Za-z'\-]/g, ''); if (w.length >= 4 && !STOP.has(w.toLowerCase())) c.push(i); });
  if (!c.length) return null;
  const i = pick(c), tok = tk[i], word = tok.replace(/[^A-Za-z'\-]/g, '');
  const pool = []; pPool(P).forEach(x => x.en.split(' ').forEach(t => { const w = t.replace(/[^A-Za-z'\-]/g, ''); if (w.length >= 4 && !STOP.has(w.toLowerCase()) && Math.abs(w.length - word.length) <= 3 && w.toLowerCase() !== word.toLowerCase()) pool.push(w); }));
  const d = shuffle(Array.from(new Set(pool.map(x => x.toLowerCase())))).slice(0, 3); if (d.length < 3) return null;
  const cap = s => i === 0 ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const blank = tk.map((t, j) => j === i ? t.replace(word, '_____') : t).join(' ');
  return Object.assign({ type: 'mc', kind: 'p_fill', skill: 'read', sub: 'เลือกคำที่เติมในช่องว่างให้ถูกต้อง', prompt: blank, hintTh: p.th, ref: p.id, correct: word, say: p.en, info: p.en + ' — ' + p.th }, mk(word, d.map(x => cap(x === x.toLowerCase() && /^[A-Z]/.test(word) ? x.charAt(0).toUpperCase() + x.slice(1) : x))));
};
Q.p_tf = (p, P) => {
  const truth = Math.random() < 0.5; let th = p.th;
  if (!truth) { const o = dP(p, P, 'th', 1)[0]; if (!o) return null; th = o; }
  return { type: 'mc', kind: 'p_tf', skill: 'read', sub: 'ความหมายภาษาไทยนี้ถูกต้องหรือไม่?', prompt: p.en, prompt2: th, speak: p.en, options: ['✓ ถูกต้อง', '✗ ไม่ตรงกัน'], ans: truth ? 0 : 1, ref: p.id, correct: truth ? 'ถูกต้อง' : 'ไม่ตรงกัน', say: p.en, info: p.en + ' = ' + p.th };
};
Q.p_speak = p => ({ type: 'speak', kind: 'p_speak', skill: 'talk', sub: 'ฟังตัวอย่างแล้วพูดตาม', prompt: p.en, hintTh: p.th, speak: p.en, ref: p.id, correct: p.en, say: p.en, info: p.th });
Q.v_speak = w => ({ type: 'speak', kind: 'v_speak', skill: 'talk', sub: 'ฟังตัวอย่างแล้วพูดตาม', prompt: w.en, em: w.em, hintTh: w.th, speak: w.en, ref: w.id, correct: w.en, say: w.en, info: w.en + ' = ' + w.th });

/* ---------- dialogue reply ---------- */
function replyDistractors(d, correct, n = 3) {
  const same = EG.DIALOGS.filter(x => x !== d && x.grp === d.grp), rest = EG.DIALOGS.filter(x => x !== d && x.grp !== d.grp);
  const cand = [];
  shuffle(same).concat(shuffle(rest)).forEach(x => x.lines.forEach(l => { if (l.w === 'y' && l.en !== correct && l.en.length < 70) cand.push(l.en); }));
  const out = [], seen = new Set([correct]);
  for (const c of shuffle(cand.slice(0, 40))) { if (!seen.has(c)) { seen.add(c); out.push(c); if (out.length >= n) break; } }
  return out;
}
Q.d_reply = (d, idx) => {
  const ln = d.lines[idx]; const ctx = d.lines.slice(Math.max(0, idx - 4), idx);
  const lastO = [...ctx].reverse().find(l => l.w === 'o');
  return Object.assign({ type: 'mc', kind: 'd_reply', skill: 'talk', sub: ctx.length ? 'บทสนทนา: ' + d.t + ' — เลือกประโยคตอบที่เหมาะสมที่สุด' : 'สถานการณ์: ' + d.th + ' — ' + d.role + ' เลือกประโยคเริ่มสนทนาที่เหมาะสม', chat: ctx, speak: lastO ? lastO.en : '', ref: 'd:' + d.id + '#' + idx, correct: ln.en, say: ln.en, info: ln.th }, mk(ln.en, replyDistractors(d, ln.en)));
};

/* ---------- reading / grammar ---------- */
Q.r_read = (r, qi) => { const q = r.qs[qi]; const correct = q[1][q[2]]; return Object.assign({ type: 'mc', kind: 'r_read', skill: 'read', sub: 'อ่านบทความแล้วตอบคำถาม', passage: r, prompt: q[0], ref: 'r:' + r.id + '#' + qi, correct, info: 'คำตอบ: ' + correct }, mk(correct, q[1].filter((_, i) => i !== q[2]))); };
Q.g_fill = g => Object.assign({ type: 'mc', kind: 'g_fill', skill: 'read', sub: 'เลือกคำที่เติมในช่องว่างให้ถูกต้อง', prompt: g.s.replace('___', '_____'), ref: g.id, correct: g.ans, info: g.th, say: g.s.replace('___', g.ans) }, mk(g.ans, g.wrong));

/* ---------- builder ---------- */
function makeQueues(P, weighted, rng) {
  const sh = (arr, keyOf) => weighted ? EG.weightedPick(arr, arr.length, keyOf) : shuffle(arr, rng);
  const dEntries = []; P.dialogs.forEach(d => d.lines.forEach((l, i) => { if (l.w === 'y') dEntries.push({ d, i }); }));
  const rEntries = []; P.reads.forEach(r => r.qs.forEach((_, qi) => rEntries.push({ r, qi })));
  const Qs = { w: sh(P.words), p: sh(P.phrases, x => x.id), d: shuffle(dEntries, rng), r: shuffle(rEntries, rng), g: shuffle(EG.GRAM, rng) };
  const ptr = { w: 0, p: 0, d: 0, r: 0, g: 0 };
  const next = k => { const a = Qs[k]; if (!a.length) return null; const v = a[ptr[k] % a.length]; ptr[k]++; return v; };
  return { next, has: k => Qs[k].length > 0 };
}
const KINDS = {
  v_en2th: ['w', (n, P) => Q.v_en2th(n('w'), P)], v_th2en: ['w', (n, P) => Q.v_th2en(n('w'), P)], v_emoji: ['w', (n, P) => Q.v_emoji(n('w'), P)],
  v_listen: ['w', (n, P) => Q.v_listen(n('w'), P)], v_listenth: ['w', (n, P) => Q.v_listenth(n('w'), P)], v_spell: ['w', n => Q.v_spell(n('w'))],
  v_scramble: ['w', n => Q.v_scramble(n('w'))], v_hang: ['w', n => Q.v_hang(n('w'))], v_speak: ['w', n => Q.v_speak(n('w'))], odd: ['w', (n, P) => Q.odd(P)],
  p_en2th: ['p', (n, P) => Q.p_en2th(n('p'), P)], p_th2en: ['p', (n, P) => Q.p_th2en(n('p'), P)], p_listen: ['p', (n, P) => Q.p_listen(n('p'), P)],
  p_listenEn: ['p', (n, P) => Q.p_listenEn(n('p'), P)], p_dict: ['p', n => Q.p_dict(n('p'))], p_order: ['p', n => Q.p_order(n('p'))],
  p_fill: ['p', (n, P) => Q.p_fill(n('p'), P)], p_tf: ['p', (n, P) => Q.p_tf(n('p'), P)], p_speak: ['p', n => Q.p_speak(n('p'))],
  d_reply: ['d', n => { const e = n('d'); return Q.d_reply(e.d, e.i); }], r_read: ['r', n => { const e = n('r'); return Q.r_read(e.r, e.qi); }], g_fill: ['g', n => Q.g_fill(n('g'))]
};
EG.buildQs = function (spec, n, P, o = {}) {
  const rng = o.rng || Math.random; const qu = makeQueues(P, o.weighted !== false && !o.rng, rng);
  const avail = spec.filter(([k]) => qu.has(KINDS[k][0]));
  if (!avail.length) return [];
  const total = avail.reduce((s, x) => s + x[1], 0), out = [], seenKey = new Set(), seenRef = {};
  let guard = 0;
  while (out.length < n && guard++ < n * 25) {
    let r = rng() * total, kind = avail[0][0];
    for (const [k, w] of avail) { r -= w; if (r <= 0) { kind = k; break; } }
    const q = KINDS[kind][1](qu.next, P); if (!q) continue;
    const key = kind + '|' + q.ref; if (seenKey.has(key)) continue;
    if ((seenRef[q.ref] || 0) >= 2) continue;
    seenKey.add(key); seenRef[q.ref] = (seenRef[q.ref] || 0) + 1; out.push(q);
  }
  return out;
};

/* ---------- test definitions ---------- */
const MIX = [['v_en2th', 2], ['v_th2en', 2], ['v_emoji', 1], ['v_listen', 2], ['v_spell', 1], ['p_en2th', 2], ['p_th2en', 1], ['p_listen', 2], ['p_order', 1], ['p_fill', 1], ['p_tf', 1], ['p_dict', 1], ['d_reply', 3], ['g_fill', 2], ['r_read', 3], ['odd', 1]];
EG.TESTS = [
  { id: 'mock30', name: 'แบบทดสอบรวม 30 ข้อ', icon: '🎓', desc: 'ครบทุกทักษะ: อ่าน ฟัง เขียน สนทนา และคำศัพท์', n: 30, scope: 'all', spec: MIX },
  { id: 'mock60', name: 'สอบจำลอง 60 ข้อ', icon: '🏆', desc: 'ข้อสอบยาวเต็มรูปแบบ จับเวลา ไม่เฉลยระหว่างทำ', n: 60, scope: 'all', spec: MIX },
  { id: 'daily', name: 'ภารกิจประจำวัน', icon: '📅', desc: 'โจทย์ใหม่ทุกวัน 10 ข้อ รับโบนัส +50 XP', n: 10, scope: 'all', spec: MIX, daily: true },
  { id: 'health', name: 'ภาษาอังกฤษสายสุขภาพ', icon: '🩺', desc: 'สำหรับแพทย์ พยาบาล นักเทคนิคการแพทย์ และเจ้าหน้าที่', n: 30, scope: 'g:health', spec: MIX },
  { id: 'vocab', name: 'ทดสอบคำศัพท์', icon: '📚', desc: 'เลือกหมวดที่อยากสอบ', n: 20, pick: 'words', spec: [['v_en2th', 3], ['v_th2en', 3], ['v_emoji', 2], ['v_listen', 2], ['v_listenth', 1], ['v_spell', 2], ['odd', 1]] },
  { id: 'read', name: 'ทักษะการอ่าน', icon: '📖', desc: 'บทความสั้น ไวยากรณ์ และเติมคำ', n: 20, pick: 'any', spec: [['r_read', 5], ['g_fill', 3], ['p_en2th', 2], ['p_fill', 2], ['p_tf', 1]] },
  { id: 'listen', name: 'ทักษะการฟัง', icon: '🎧', desc: 'ฟังคำ ประโยค แล้วเลือกหรือพิมพ์ตาม', n: 20, pick: 'any', spec: [['v_listen', 3], ['v_listenth', 2], ['p_listen', 3], ['p_listenEn', 3], ['p_dict', 2]] },
  { id: 'write', name: 'ทักษะการเขียน', icon: '✍️', desc: 'สะกดคำ เรียงประโยค เขียนตามคำบอก', n: 20, pick: 'any', spec: [['v_spell', 3], ['v_scramble', 2], ['p_order', 3], ['p_dict', 2], ['g_fill', 2]] },
  { id: 'talk', name: 'ทักษะสนทนา', icon: '💬', desc: 'เลือกประโยคตอบในสถานการณ์จริง', n: 20, pick: 'any', spec: [['d_reply', 6], ['p_th2en', 3], ['p_tf', 1], ['p_fill', 1]] },
  { id: 'sit', name: 'ทดสอบตามสถานการณ์', icon: '📍', desc: 'เลือกสถานการณ์ เช่น เจาะเลือด ฉีดยา โรงแรม ธนาคาร', n: 12, pick: 'sits', spec: [['p_en2th', 2], ['p_th2en', 2], ['p_listen', 1], ['p_order', 1], ['p_fill', 2], ['d_reply', 3], ['p_tf', 1], ['p_dict', 1]] }
];

/* ---------- session recording ---------- */
function grpOfRef(ref) {
  if (EG.WMAP[ref]) return EG.WMAP[ref].grp; if (EG.PMAP[ref]) return EG.PMAP[ref].grp;
  if (ref.startsWith('d:')) { const d = EG.DMAP[ref.split('#')[0]]; return d && d.grp; }
  if (ref.startsWith('r:')) { const r = EG.RMAP[ref.split('#')[0]]; return r && r.grp; }
  return null;
}
EG.recordSession = function (info) {
  const D = EG.D; if (!D) return { xp: 0, newBadges: [], leveled: false };
  const before = EG.levelOf(D.xp).level;
  const day = EG.today();
  let correct = 0;
  (info.answers || []).forEach(a => {
    const q = a.q || {}; if (a.ok) correct++;
    const skills = q.skills || (q.skill ? [q.skill] : []);
    skills.forEach(s => { const st = D.skills[s]; if (st) { st.t++; if (a.ok) st.c++; } });
    if (q.ref && (EG.WMAP[q.ref] || EG.PMAP[q.ref])) { const ws = D.words[q.ref] || (D.words[q.ref] = { c: 0, w: 0 }); if (a.ok) ws.c++; else ws.w++; }
    if (q.ref && EG.WMAP[q.ref]) { const cs = D.cats[EG.WMAP[q.ref].cat] || (D.cats[EG.WMAP[q.ref].cat] = { c: 0, t: 0 }); cs.t++; if (a.ok) cs.c++; }
    const g = q.ref && grpOfRef(q.ref); if (g) { const gs = D.groups[g] || (D.groups[g] = { c: 0, t: 0 }); gs.t++; if (a.ok) gs.c++; }
  });
  const total = info.total != null ? info.total : (info.answers || []).length;
  if (info.correct != null) correct = info.correct;
  D.qTotal += total; D.qCorrect += correct;
  let xp = correct * (info.mode === 'test' ? 12 : info.mode === 'speed' ? 8 : 10) + (total ? 5 : 0);
  const perfect = total >= 8 && correct === total; if (perfect) { xp += 20; D.perfect++; }
  if (info.xpBonus) xp += info.xpBonus;
  if (info.daily) { D.daily[day] = true; }
  D.xp += xp; D.sessions++; D.time += info.secs || 0;
  const dd = D.days[day] || (D.days[day] = { xp: 0, q: 0, c: 0, s: 0 }); dd.xp += xp; dd.q += total; dd.c += correct; dd.s += info.secs || 0;
  if (D.last !== day) { D.streak = (D.last === EG.addDays(day, -1)) ? D.streak + 1 : 1; D.last = day; }
  if (D.streak > D.best) D.best = D.streak;
  const entry = { t: Date.now(), title: info.title, mode: info.mode, game: info.gameId, scope: info.scope, total, correct, xp, secs: Math.round(info.secs || 0) };
  D.hist.unshift(entry); D.hist = D.hist.slice(0, 120);
  if (info.mode === 'test') {
    const by = {}; (info.answers || []).forEach(a => { (a.q.skills || [a.q.skill]).slice(0, 1).forEach(s => { const o = by[s] || (by[s] = { c: 0, t: 0 }); o.t++; if (a.ok) o.c++; }); });
    D.tests.unshift({ t: Date.now(), id: info.testId, title: info.title, scope: info.scope, total, correct, pct: total ? Math.round(correct * 100 / total) : 0, secs: Math.round(info.secs || 0), by });
    D.tests = D.tests.slice(0, 80);
  }
  const newBadges = [];
  EG.BADGES.forEach(b => { if (!D.badges[b.id] && b.ok(D)) { D.badges[b.id] = Date.now(); newBadges.push(b); } });
  EG.save();
  return { xp, newBadges, leveled: EG.levelOf(D.xp).level > before, level: EG.levelOf(D.xp).level, perfect, entry };
};

/* ---------- immersive + cleanup ---------- */
EG.cleanups = [];
EG.onLeave = fn => EG.cleanups.push(fn);
EG.runCleanups = () => { const c = EG.cleanups; EG.cleanups = []; c.forEach(f => { try { f(); } catch (e) { } }); EG.tts.stop(); };
EG.immersive = on => document.body.classList.toggle('immersive', !!on);

const gradeOf = pct => pct >= 90 ? ['ยอดเยี่ยมมาก!', '🏆'] : pct >= 75 ? ['ดีมาก!', '🎉'] : pct >= 60 ? ['ดี ทำต่อไป', '👍'] : pct >= 40 ? ['พอใช้ ฝึกเพิ่มอีกนิด', '💪'] : ['เริ่มใหม่ได้เสมอ สู้ ๆ', '🌱'];
EG.ring = (pct, label, sub) => {
  const r = 52, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
  return `<div class="ring"><svg viewBox="0 0 120 120"><circle class="rt" cx="60" cy="60" r="${r}"/><circle class="rv" cx="60" cy="60" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><div class="rl"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
};

/* ---------- result screen ---------- */
EG.finishSession = function (cfg, info) {
  EG.runCleanups(); EG.immersive(false);
  const total = info.total != null ? info.total : info.answers.length;
  const correct = info.correct != null ? info.correct : info.answers.filter(a => a.ok).length;
  info.correct = correct; info.total = total;
  const dailyBonus = cfg.daily && !EG.D.daily[EG.today()] ? 50 : 0;
  const rec = EG.recordSession(Object.assign({ title: cfg.title, mode: cfg.mode, gameId: cfg.gameId, scope: cfg.scope, testId: cfg.testId, daily: cfg.daily, xpBonus: dailyBonus }, info));
  const pct = total ? correct / total : 0, g = gradeOf(Math.round(pct * 100));
  if (pct >= 0.6) EG.sfx.win(); else EG.sfx.tap();
  const wrong = (info.answers || []).filter(a => !a.ok);
  const view = $('#view');
  const by = {}; (info.answers || []).forEach(a => { const s = (a.q.skills || [a.q.skill])[0]; if (!s) return; const o = by[s] || (by[s] = { c: 0, t: 0 }); o.t++; if (a.ok) o.c++; });
  const bySkill = Object.keys(by).length > 1 ? `<div class="card"><h3 class="h-sm">แยกตามทักษะ</h3>${Object.keys(by).map(s => { const o = by[s], p = Math.round(o.c * 100 / o.t); return `<div class="barrow"><span>${EG.SKILLS[s].icon} ${EG.SKILLS[s].name}</span><div class="bar"><i style="width:${p}%"></i></div><b>${o.c}/${o.t}</b></div>`; }).join('')}</div>` : '';
  let advice = '';
  if (cfg.mode === 'test' && Object.keys(by).length > 1) { const worst = Object.keys(by).sort((a, b) => by[a].c / by[a].t - by[b].c / by[b].t)[0]; if (by[worst].c / by[worst].t < 0.8) advice = `<div class="note">💡 ทักษะที่ควรฝึกเพิ่ม: <b>${EG.SKILLS[worst].icon} ${EG.SKILLS[worst].name}</b></div>`; }
  view.innerHTML = `<div class="result page">
    <div class="res-top">${EG.ring(pct, Math.round(pct * 100) + '%', correct + '/' + total)}
      <h2>${g[1]} ${g[0]}</h2><p class="muted">${esc(cfg.title)}${info.secs ? ' · ใช้เวลา ' + EG.fmtTime(info.secs) : ''}</p></div>
    <div class="stats3"><div><b>+${rec.xp}</b><small>XP ที่ได้</small></div><div><b>${correct}</b><small>ตอบถูก</small></div><div><b>${total - correct}</b><small>ตอบผิด</small></div></div>
    ${rec.leveled ? `<div class="note ok">🎊 เลื่อนระดับเป็น <b>เลเวล ${rec.level}</b> แล้ว!</div>` : ''}
    ${rec.newBadges.map(b => `<div class="note ok">${b.icon} ปลดล็อกเหรียญ <b>${esc(b.name)}</b> — ${esc(b.desc)}</div>`).join('')}
    ${dailyBonus ?'<div class="note ok">📅 ทำภารกิจประจำวันสำเร็จ! โบนัส +50 XP</div>' : ''}
    ${advice}${bySkill}
    ${wrong.length ? `<div class="card"><h3 class="h-sm">ทบทวนข้อที่ผิด (${wrong.length})</h3><div class="rev">${wrong.slice(0, 40).map((a, i) => `<div class="rev-i"><div class="rq">${esc(a.q.prompt2 ? a.q.prompt + ' — ' + a.q.prompt2 : (a.q.prompt || a.q.sub || ''))}</div><div class="ra">✓ ${esc(a.q.correct || '')}${a.given ? `<br><span class="bad-t">✗ ${esc(a.given)}</span>` : ''}</div>${a.q.say ? `<button class="icon-btn sm" data-say="${esc(a.q.say)}" aria-label="ฟังเสียง">🔊</button>` : ''}</div>`).join('')}</div></div>` : ''}
    <div class="row gap wrap res-btns">${cfg.again ? '<button class="btn primary" id="again">🔁 เล่นอีกครั้ง</button>' : ''}<a class="btn ghost" href="${cfg.back || '#/home'}">กลับ</a></div></div>`;
  const ag = $('#again'); if (ag) ag.onclick = () => { const c = cfg.again(); if (c) EG.runQuiz(c); };
  view.scrollTop = 0; window.scrollTo(0, 0);
};

/* ---------- quiz runner ---------- */
let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
EG.hasSR = !!SR;
const chatHtml = lines => `<div class="chat">${lines.map(l => `<div class="bub ${l.w === 'y' ? 'me' : 'them'}">${esc(l.en)}</div>`).join('')}</div>`;
const passageHtml = r => `<div class="passage"><div class="ptitle"><b>${esc(r.title)}</b><button class="icon-btn sm" data-say="${esc(r.text)}" aria-label="ฟังบทความ">🔊</button></div><p>${esc(r.text)}</p><details><summary>สรุปไทย</summary><small>${esc(r.th)}</small></details></div>`;

EG.runQuiz = function (cfg) {
  const qs = cfg.qs; if (!qs || !qs.length) { EG.toast('ไม่มีโจทย์สำหรับตัวเลือกนี้'); location.hash = cfg.back || '#/play'; return; }
  const view = $('#view'); EG.immersive(true);
  const st = { i: 0, correct: 0, answers: [], t0: Date.now(), combo: 0, locked: false, done: false };
  const isTest = cfg.mode === 'test', isSpeed = cfg.mode === 'speed';
  let timer = null, tleft = cfg.limit || 0, curQ = null, hangState = null, recObj = null, orderState = null;
  const keyH = e => onKey(e);
  document.addEventListener('keydown', keyH);
  EG.onLeave(() => { document.removeEventListener('keydown', keyH); clearInterval(timer); st.done = true; try { recObj && recObj.abort(); } catch (e) { } });

  function head() {
    return `<div class="qhead"><button class="icon-btn" id="qx" aria-label="ออก">✕</button><div class="pbar"><i id="pb" style="width:${(st.i / qs.length) * 100}%"></i></div>
    <div class="qmeta">${isSpeed ? '⏱ <b id="tl">' + tleft + '</b>' : (st.i + 1) + '/' + qs.length}</div></div>
    <div class="qsub2"><span>✅ ${st.correct}</span>${st.combo >= 3 ? `<span class="combo">🔥 ต่อเนื่อง ${st.combo}</span>` : ''}${isTest && !isSpeed ? `<span id="et">⏱ ${EG.fmtTime((Date.now() - st.t0) / 1000)}</span>` : ''}</div>`;
  }
  function card(q) {
    let h = `<div class="qsubt">${esc(q.sub || '')}</div>`;
    if (q.passage) h += (st.i > 0 && qs[st.i - 1].passage === q.passage) ? `<details class="passage fold"><summary>📖 ${esc(q.passage.title)} — แตะเพื่ออ่านอีกครั้ง</summary><p>${esc(q.passage.text)}</p></details>` : passageHtml(q.passage);
    if (q.chat && q.chat.length) h += chatHtml(q.chat);
    if (q.em) h += `<div class="qem ${q.big ? 'huge' : ''}">${q.em}</div>`;
    if (q.listen) h += `<button class="bigsay" data-say="${esc(q.speak)}" aria-label="เล่นเสียง">🔊<small>แตะเพื่อฟังอีกครั้ง</small></button>`;
    if (q.prompt) h += `<div class="qprompt ${q.type === 'speak' ? 'say-text' : ''}">${esc(q.prompt)}</div>`;
    if (q.prompt2) h += `<div class="qprompt2">${esc(q.prompt2)}</div>`;
    if (q.hintTh && !isTest) h += `<div class="muted center">${esc(q.hintTh)}</div>`;
    if (q.speak && !q.listen && q.type !== 'speak' && q.kind !== 'p_tf' && q.kind !== 'd_reply' || (q.kind === 'p_tf' && !isTest)) h += `<button class="btn soft sm" data-say="${esc(q.speak)}">🔊 ฟังเสียง</button>`;
    if (q.kind === 'd_reply' && q.speak) h += `<button class="btn soft sm" data-say="${esc(q.speak)}">🔊 ฟังประโยคล่าสุด</button>`;
    return h;
  }
  function body(q) {
    if (q.type === 'mc') return `<div class="opts ${q.options.length <= 2 ? 'two' : ''}">${q.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span class="t">${esc(o)}</span></button>`).join('')}</div>`;
    if (q.type === 'type') return `<div class="typebox">${q.hint ? `<div class="hint">${esc(q.hint)}</div>` : ''}<input id="ti" class="ans-input" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="พิมพ์คำตอบที่นี่…"><div class="row gap center-row"><button class="btn primary" id="chk">ตรวจคำตอบ</button><button class="btn ghost" id="skip">ไม่รู้ / ข้าม</button></div></div>`;
    if (q.type === 'order') return `<div class="ord"><div class="ord-ans ${q.letters ? 'lt' : ''}" id="oa" aria-label="คำตอบ"></div><div class="ord-bank ${q.letters ? 'lt' : ''}" id="ob">${q.tokens.map((t, i) => `<button class="tok" data-t="${i}">${esc(t)}</button>`).join('')}</div><div class="row gap center-row"><button class="btn primary" id="chk" disabled>ตรวจคำตอบ</button><button class="btn ghost" id="rst">ล้าง</button><button class="btn ghost" id="skip">ข้าม</button></div></div>`;
    if (q.type === 'hang') return `<div class="hang"><div class="lives" id="lv"></div><div class="hword" id="hw"></div><div class="kb">${'abcdefghijklmnopqrstuvwxyz'.split('').map(c => `<button class="key" data-k="${c}">${c.toUpperCase()}</button>`).join('')}</div><div class="row center-row"><button class="btn ghost sm" id="skip">ยอมแพ้</button></div></div>`;
    if (q.type === 'speak') return `<div class="speakbox"><div class="row gap center-row wrap"><button class="btn soft" data-say="${esc(q.speak)}">🔊 ฟังตัวอย่าง</button>${EG.hasSR ? '<button class="btn primary" id="mic">🎤 กดแล้วพูด</button>' : ''}</div><div id="heard" class="heard"></div>${EG.hasSR ? '' : '<p class="muted center sm">เบราว์เซอร์นี้ไม่รองรับการรู้จำเสียง — ฝึกพูดออกเสียงแล้วประเมินตัวเอง</p>'}<div class="row gap center-row wrap"><button class="btn ${EG.hasSR ? 'ghost' : 'primary'}" id="self-ok">✓ พูดได้ดีแล้ว</button><button class="btn ghost" id="self-no">ยังไม่แน่ใจ</button></div></div>`;
    return '';
  }
  function show() {
    if (st.done) return;
    st.locked = false; const q = curQ = qs[st.i];
    view.innerHTML = `<div class="quiz page">${head()}<div class="qcard ${q.type}" id="qc">${card(q)}${body(q)}</div><div id="feed"></div></div>`;
    $('#qx').onclick = async () => { if (await EG.confirm('ออกจากการเล่นตอนนี้? ความคืบหน้ารอบนี้จะไม่ถูกบันทึก', 'ออก', true)) { st.done = true; clearInterval(timer); location.hash = cfg.back || '#/play'; } };
    bind(q);
    if (q.auto && q.speak) setTimeout(() => !st.done && EG.tts.say(q.speak), 350);
    const ti = $('#ti'); if (ti) setTimeout(() => ti.focus(), 100);
  }
  function bind(q) {
    if (q.type === 'mc') $$('.opt').forEach(b => b.onclick = () => { if (st.locked) return; pickMC(+b.dataset.i); });
    if (q.type === 'type') {
      $('#chk').onclick = () => checkType(); $('#skip').onclick = () => finishQ(false, '(ข้าม)');
      $('#ti').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); checkType(); } });
    }
    if (q.type === 'order') initOrder(q);
    if (q.type === 'hang') initHang(q);
    if (q.type === 'speak') initSpeak(q);
  }
  /* mc */
  function pickMC(i) {
    const q = curQ, ok = i === q.ans; st.locked = true;
    $$('.opt').forEach((b, j) => { b.disabled = true; if (!isTest) { if (j === q.ans) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); } else if (j === i) b.classList.add('sel'); });
    finishQ(ok, q.options[i]);
  }
  /* type */
  function checkType() {
    if (st.locked) return; const q = curQ, v = $('#ti').value.trim(); if (!v) { EG.toast('กรุณาพิมพ์คำตอบก่อน'); return; }
    let ok;
    if (q.sentence) { const a = normS(q.answers[0]), u = normS(v); ok = u === a || lev(u, a) <= Math.floor(a.length / 18); }
    else ok = q.answers.some(a => normA(a) === normA(v));
    st.locked = true; $('#ti').disabled = true; finishQ(ok, v);
  }
  /* order */
  function initOrder(q) {
    orderState = { chosen: [] };
    const bank = $('#ob'), ans = $('#oa'), chk = $('#chk');
    function sync() {
      ans.innerHTML = orderState.chosen.map((ix, k) => `<button class="tok on" data-k="${k}">${esc(q.tokens[ix])}</button>`).join('') || '<span class="ph">แตะคำด้านล่างเพื่อเรียง</span>';
      $$('.tok', bank).forEach(b => b.classList.toggle('used', orderState.chosen.includes(+b.dataset.t)));
      chk.disabled = orderState.chosen.length !== q.tokens.length;
      $$('.tok', ans).forEach(b => b.onclick = () => { if (st.locked) return; orderState.chosen.splice(+b.dataset.k, 1); EG.sfx.tap(); sync(); });
    }
    $$('.tok', bank).forEach(b => b.onclick = () => { if (st.locked || b.classList.contains('used')) return; orderState.chosen.push(+b.dataset.t); EG.sfx.tap(); sync(); });
    $('#rst').onclick = () => { if (st.locked) return; orderState.chosen = []; sync(); };
    chk.onclick = () => {
      if (st.locked) return; st.locked = true;
      const got = orderState.chosen.map(ix => q.tokens[ix]); const ok = got.join(q.letters ? '' : ' ').toLowerCase() === q.answer.join(q.letters ? '' : ' ').toLowerCase() || (!q.letters && normS(got.join(' ')) === normS(q.answer.join(' ')));
      finishQ(ok, got.join(q.letters ? '' : ' '));
    };
    $('#skip').onclick = () => { if (st.locked) return; st.locked = true; finishQ(false, '(ข้าม)'); };
    sync();
  }
  /* hangman */
  function initHang(q) {
    hangState = { guessed: new Set(), lives: 6 };
    const draw = () => {
      const w = q.word;
      $('#hw').innerHTML = w.split('').map(c => /[a-z]/.test(c) ? `<span class="hl">${hangState.guessed.has(c) ? c.toUpperCase() : '&nbsp;'}</span>` : `<span class="hs">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
      $('#lv').textContent = '❤️'.repeat(hangState.lives) + '🖤'.repeat(6 - hangState.lives);
      $$('.key').forEach(k => { const c = k.dataset.k; k.disabled = hangState.guessed.has(c) || st.locked; if (hangState.guessed.has(c)) k.classList.add(w.includes(c) ? 'right' : 'wrong'); });
    };
    hangState.guess = c => {
      if (st.locked || hangState.guessed.has(c)) return; hangState.guessed.add(c);
      if (!q.word.includes(c)) { hangState.lives--; EG.sfx.bad(); } else EG.sfx.tap();
      const won = q.word.split('').every(ch => !/[a-z]/.test(ch) || hangState.guessed.has(ch));
      draw(); if (won) { st.locked = true; finishQ(true, q.word); } else if (hangState.lives <= 0) { st.locked = true; finishQ(false, '(ตัวอักษรที่ทาย: ' + Array.from(hangState.guessed).join(',') + ')'); }
    };
    $$('.key').forEach(k => k.onclick = () => hangState.guess(k.dataset.k));
    $('#skip').onclick = () => { if (st.locked) return; st.locked = true; finishQ(false, '(ยอมแพ้)'); };
    draw();
  }
  /* speak */
  function scoreSpeech(heard, target) {
    const h = normS(heard).split(' ').filter(Boolean), t = normS(target).split(' ').filter(Boolean); if (!t.length) return 0;
    let hit = 0; const pool = h.slice(); t.forEach(w => { const k = pool.findIndex(x => x === w || (w.length > 4 && lev(x, w) <= 1)); if (k >= 0) { hit++; pool.splice(k, 1); } });
    return hit / t.length;
  }
  function initSpeak(q) {
    const mic = $('#mic'), heard = $('#heard');
    if (mic) mic.onclick = () => {
      if (st.locked) return; EG.tts.stop();
      try {
        recObj = new SR(); recObj.lang = 'en-US'; recObj.interimResults = false; recObj.maxAlternatives = 3;
        mic.disabled = true; mic.textContent = '🎙️ กำลังฟัง…'; heard.textContent = '';
        recObj.onresult = e => {
          let best = '', bs = -1; for (let i = 0; i < e.results[0].length; i++) { const tx = e.results[0][i].transcript, sc = scoreSpeech(tx, q.prompt); if (sc > bs) { bs = sc; best = tx; } }
          heard.innerHTML = `ได้ยินว่า: <b>${esc(best)}</b> (${Math.round(bs * 100)}%)`;
          if (st.locked) return; st.locked = true; finishQ(bs >= 0.7, best);
        };
        recObj.onerror = e => { mic.disabled = false; mic.textContent = '🎤 ลองอีกครั้ง'; heard.textContent = e.error === 'not-allowed' ? 'กรุณาอนุญาตการใช้ไมโครโฟน' : 'ไม่ได้ยินเสียง ลองใหม่อีกครั้ง'; };
        recObj.onend = () => { if (!st.locked) { mic.disabled = false; mic.textContent = '🎤 ลองอีกครั้ง'; } };
        recObj.start();
      } catch (e) { mic.disabled = false; heard.textContent = 'เริ่มรู้จำเสียงไม่ได้'; }
    };
    $('#self-ok').onclick = () => { if (st.locked) return; st.locked = true; finishQ(true, ''); };
    $('#self-no').onclick = () => { if (st.locked) return; st.locked = true; finishQ(false, ''); };
  }
  /* result of one question */
  function finishQ(ok, given) {
    const q = curQ; st.locked = true;
    st.answers.push({ q, ok, given }); if (ok) { st.correct++; st.combo++; } else st.combo = 0;
    ok ? EG.sfx.ok() : EG.sfx.bad();
    if (isTest || isSpeed) { setTimeout(next, isSpeed ? (ok ? 250 : 700) : 380); return; }
    const f = $('#feed');
    f.innerHTML = `<div class="feed ${ok ? 'ok' : 'bad'}"><div class="ft">${ok ? '✓ ถูกต้อง!' + (st.combo >= 3 ? ' 🔥' : '') : '✗ ยังไม่ใช่'}</div>${q.correct && !(ok && q.type === 'mc' && q.kind !== 'p_tf') ? `<div class="fa">เฉลย: <b>${esc(q.correct)}</b></div>` : (ok && q.info ? '' : '')}${q.info ? `<div class="fi">${esc(q.info)}</div>` : ''}<div class="row gap wrap">${q.say ? `<button class="btn soft sm" data-say="${esc(q.say)}">🔊 ฟัง</button>` : ''}<button class="btn primary grow" id="nx">${st.i + 1 >= qs.length ? 'ดูผลลัพธ์' : 'ต่อไป ›'}</button></div></div>`;
    $('#nx').onclick = next; $('#nx').focus();
    setTimeout(() => { const fe = $('#feed'); fe && fe.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
    if (ok && q.say && cfg.speakOnCorrect !== false && (q.kind === 'v_en2th' || q.kind === 'v_th2en' || q.kind === 'v_emoji' || q.kind === 'v_spell' || q.kind === 'v_scramble' || q.kind === 'v_hang')) EG.tts.say(q.say);
  }
  function next() {
    if (st.done) return; st.i++;
    if (st.i >= qs.length || (isSpeed && tleft <= 0)) return end();
    show();
  }
  function end() {
    if (st.done) return; st.done = true; clearInterval(timer);
    EG.finishSession(cfg, { answers: st.answers, secs: (Date.now() - st.t0) / 1000, total: isSpeed ? st.answers.length : qs.length });
  }
  function onKey(e) {
    if (st.done) return; const tag = (e.target.tagName || '').toLowerCase();
    if (e.key === 'Enter') { const nx = $('#nx'); if (nx) { e.preventDefault(); nx.click(); return; } }
    if (tag === 'input') return;
    if (curQ && curQ.type === 'mc' && /^[1-4]$/.test(e.key) && !st.locked) { const i = +e.key - 1; if (i < curQ.options.length) pickMC(i); }
    if (curQ && curQ.type === 'hang' && /^[a-z]$/i.test(e.key) && hangState) hangState.guess(e.key.toLowerCase());
  }
  if (isSpeed) {
    tleft = cfg.limit || 60;
    timer = setInterval(() => { tleft--; const t = $('#tl'); if (t) t.textContent = Math.max(0, tleft); if (tleft <= 0) { clearInterval(timer); end(); } }, 1000);
  } else if (isTest) {
    timer = setInterval(() => { const e = $('#et'); if (e) e.textContent = '⏱ ' + EG.fmtTime((Date.now() - st.t0) / 1000); }, 1000);
  }
  show();
};
})();
