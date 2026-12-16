/* ───────── รายการเกม + เกมแบบพิเศษ (จับคู่, พลิกไพ่, บัตรคำ, แชทสนทนา) ───────── */
(function () {
'use strict';
const EG = window.EG; const { $, $$, esc, shuffle, sample } = EG;

/* รายการเกม  needs: words | phrases | dialogs | any */
EG.GAMES = [
  { id: 'match', name: 'จับคู่คำศัพท์', icon: '🧩', skill: 'vocab', needs: 'words', desc: 'แตะคำอังกฤษแล้วจับคู่กับคำแปลไทย 3 รอบ', tag: 'คำศัพท์' },
  { id: 'pmatch', name: 'จับคู่ภาพ-อังกฤษ', icon: '🖼️', skill: 'vocab', needs: 'words', desc: 'แตะภาพแล้วจับคู่กับคำอังกฤษที่ตรงกัน', tag: 'คำศัพท์' },
  { id: 'flip', name: 'พลิกไพ่จำคู่', icon: '🃏', skill: 'vocab', needs: 'words', desc: 'เกมความจำ พลิกไพ่หาคู่ EN ↔ ไทย', tag: 'คำศัพท์' },
  { id: 'flash', name: 'บัตรคำศัพท์', icon: '📇', skill: 'vocab', needs: 'any', desc: 'พลิกการ์ด ฟังเสียง แล้วประเมินว่าจำได้ไหม', tag: 'เรียนรู้' },
  { id: 'quiz', name: 'ควิซคำศัพท์', icon: '❓', skill: 'vocab', needs: 'words', desc: 'เลือกคำแปล 10 ข้อ ไทย ↔ อังกฤษ', tag: 'คำศัพท์' },
  { id: 'picture', name: 'ทายภาพ', icon: '🖼️', skill: 'vocab', needs: 'words', desc: 'ดูภาพ/อีโมจิ แล้วเลือกคำศัพท์ที่ถูกต้อง', tag: 'คำศัพท์' },
  { id: 'odd', name: 'คำไม่เข้าพวก', icon: '🔎', skill: 'vocab', needs: 'words', desc: 'หา 1 คำที่ไม่อยู่ในหมวดเดียวกับคำอื่น', tag: 'คำศัพท์' },
  { id: 'hang', name: 'แฮงแมน', icon: '🪢', skill: 'write', needs: 'words', desc: 'ทายตัวอักษรให้ครบก่อนหมดหัวใจ', tag: 'เขียน' },
  { id: 'spell', name: 'สะกดคำและเรียงตัวอักษร', icon: '🔤', skill: 'write', needs: 'words', desc: 'พิมพ์คำศัพท์จากความหมาย หรือเรียงตัวอักษร', tag: 'เขียน' },
  { id: 'order', name: 'เรียงประโยค', icon: '🧱', skill: 'write', needs: 'phrases', desc: 'เรียงคำให้เป็นประโยคภาษาอังกฤษที่ถูกต้อง', tag: 'เขียน' },
  { id: 'dictation', name: 'เขียนตามคำบอก', icon: '🎙️', skill: 'listen', needs: 'phrases', desc: 'ฟังประโยคแล้วพิมพ์ตามที่ได้ยิน', tag: 'ฟัง+เขียน' },
  { id: 'listen', name: 'ฟังแล้วเลือก', icon: '🎧', skill: 'listen', needs: 'any', desc: 'ฟังคำหรือประโยค แล้วเลือกคำตอบ', tag: 'ฟัง' },
  { id: 'fill', name: 'เติมคำในประโยค', icon: '✏️', skill: 'read', needs: 'phrases', desc: 'เติมคำและไวยากรณ์ให้สมบูรณ์', tag: 'อ่าน' },
  { id: 'tf', name: 'ถูกหรือผิด', icon: '⚖️', skill: 'read', needs: 'phrases', desc: 'คำแปลนี้ตรงกับประโยคหรือเปล่า?', tag: 'อ่าน' },
  { id: 'read', name: 'อ่านจับใจความ', icon: '📖', skill: 'read', needs: 'reads', desc: 'อ่านบทความสั้น แล้วตอบคำถาม', tag: 'อ่าน' },
  { id: 'chat', name: 'แชทสนทนา', icon: '💬', skill: 'talk', needs: 'dialogs', desc: 'เล่นบทบาทสมมติ ตอบโต้ในสถานการณ์จริง', tag: 'สนทนา' },
  { id: 'reply', name: 'เลือกประโยคตอบ', icon: '🗨️', skill: 'talk', needs: 'dialogs', desc: 'เลือกประโยคตอบที่เหมาะกับบทสนทนา', tag: 'สนทนา' },
  { id: 'speak', name: 'พูดตามเสียง', icon: '🎤', skill: 'talk', needs: 'any', desc: 'ฟังตัวอย่างแล้วพูดตาม (รู้จำเสียง)', tag: 'พูด' },
  { id: 'speed', name: 'สปีดราวด์ 60 วินาที', icon: '⚡', skill: 'vocab', needs: 'any', desc: 'ตอบให้ได้มากที่สุดภายใน 60 วินาที', tag: 'ท้าทาย' },
  { id: 'review', name: 'ทบทวนคำที่พลาดบ่อย', icon: '🔁', skill: 'vocab', needs: 'none', desc: 'ระบบเลือกคำที่คุณเคยตอบผิดมาให้ฝึกซ้ำ', tag: 'ทบทวน' }
];
EG.GMAP = {}; EG.GAMES.forEach(g => EG.GMAP[g.id] = g);

/* ───── launch ───── */
function std(g, spec, n, P, extra = {}) {
  const build = () => EG.buildQs(spec, n, P);
  const mk = () => Object.assign({ title: g.name + ' · ' + P.label, qs: build(), mode: 'practice', gameId: g.id, scope: P.scope, back: '#/play', again: mk }, extra);
  return mk();
}
EG.startGame = function (id, scope) {
  const g = EG.GMAP[id]; if (!g) { location.hash = '#/play'; return; }
  const P = EG.resolve(scope || 'all'); EG.tts.stop();
  const need = g.needs;
  if ((need === 'words' && !P.words.length) || (need === 'phrases' && !P.phrases.length) || (need === 'dialogs' && !P.dialogs.length) || (need === 'any' && !P.words.length && !P.phrases.length)) {
    EG.toast('เนื้อหาที่เลือกไม่รองรับเกมนี้'); location.hash = '#/play'; return;
  }
  switch (id) {
    case 'match': return EG.games.match(P);
    case 'pmatch': return EG.games.match(P, true);
    case 'flip': return EG.games.flip(P);
    case 'flash': return EG.games.flash(P);
    case 'chat': return EG.games.chat(P);
    case 'read': return EG.games.read(P);
    case 'quiz': return EG.runQuiz(std(g, [['v_en2th', 3], ['v_th2en', 3], ['v_emoji', 1]], 10, P));
    case 'picture': { const P2 = Object.assign({}, P, { words: P.words.filter(w => w.pic) }); if (P2.words.length < 4) { EG.toast('หมวดนี้มีภาพไม่พอ ลองเลือกหมวดอื่นหรือ "ทั้งหมด"'); location.hash = '#/play'; return; } return EG.runQuiz(Object.assign(std(g, [['v_emoji', 1]], 10, P2), { title: g.name + ' · ' + P.label })); }
    case 'odd': return EG.runQuiz(std(g, [['odd', 1]], 10, P));
    case 'hang': return EG.runQuiz(std(g, [['v_hang', 1]], 8, P));
    case 'spell': return EG.runQuiz(std(g, [['v_spell', 3], ['v_scramble', 2]], 10, P));
    case 'order': return EG.runQuiz(std(g, [['p_order', 1]], 8, P));
    case 'dictation': return EG.runQuiz(std(g, [['p_dict', 1]], 8, P));
    case 'listen': return EG.runQuiz(std(g, [['v_listen', 2], ['v_listenth', 1], ['p_listen', 2], ['p_listenEn', 2]], 10, P));
    case 'fill': return EG.runQuiz(std(g, P.scope === 'all' || P.scope.startsWith('g:') ? [['p_fill', 3], ['g_fill', 2]] : [['p_fill', 1]], 10, P));
    case 'tf': return EG.runQuiz(std(g, [['p_tf', 1]], 12, P));
    case 'reply': return EG.runQuiz(std(g, [['d_reply', 1]], 8, P));
    case 'speak': return EG.runQuiz(std(g, [['p_speak', 3], ['v_speak', 1]], 8, P));
    case 'speed': return EG.runQuiz(std(g, [['v_en2th', 3], ['v_th2en', 3], ['v_listen', 1], ['p_en2th', 2], ['p_th2en', 1]], 120, P, { mode: 'speed', limit: 60 }));
    case 'review': {
      const W = EG.resolve('weak');
      if (W.words.length < 4) { EG.toast('ยังไม่มีคำที่ต้องทบทวน — เล่นเกมอื่นก่อนนะ 🙂'); location.hash = '#/play'; return; }
      return EG.runQuiz(std(g, [['v_en2th', 2], ['v_th2en', 2], ['v_spell', 1], ['v_listen', 1]], 12, W));
    }
  }
};
EG.startTest = function (id, scope) {
  const t = EG.TESTS.find(x => x.id === id); if (!t) { location.hash = '#/test'; return; }
  const sc = t.scope || scope || 'all'; const P = EG.resolve(sc); EG.tts.stop();
  const rng = t.daily ? EG.seedRng(EG.today() + '|' + EG.userKey) : null;
  const mk = () => ({ title: t.name + (t.scope ? '' : ' · ' + P.label), qs: EG.buildQs(t.spec, t.n, P, rng ? { rng } : {}), mode: 'test', testId: t.id, scope: sc, daily: !!t.daily, back: '#/test', again: t.daily ? null : mk });
  const cfg = mk(); if (cfg.qs.length < Math.min(5, t.n)) { EG.toast('โจทย์ในหมวดนี้ยังน้อยเกินไป ลองเลือกขอบเขตให้กว้างขึ้น'); location.hash = '#/test'; return; }
  EG.runQuiz(cfg);
};
EG.testPoolSize = function (t) { return t.n; };

/* ───── custom game helpers ───── */
EG.games = {};
function gHead(title, sub) { return `<div class="qhead"><button class="icon-btn" id="qx" aria-label="ออก">✕</button><div class="gtitle"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div><div class="qmeta" id="gtime">0:00</div></div>`; }
function exitBtn(cfg, st) {
  $('#qx').onclick = async () => { if (await EG.confirm('ออกจากเกมตอนนี้? ความคืบหน้ารอบนี้จะไม่ถูกบันทึก', 'ออก', true)) { st.done = true; location.hash = cfg.back; } };
}
function clock(st) {
  const iv = setInterval(() => { const t = $('#gtime'); if (t && !st.done) t.textContent = EG.fmtTime((Date.now() - st.t0) / 1000); }, 1000);
  EG.onLeave(() => { clearInterval(iv); st.done = true; });
}
const wAns = (w, ok) => ({ q: { skill: 'vocab', ref: w.id, prompt: w.en, correct: w.en + ' = ' + w.th, say: w.en }, ok, given: '' });

/* ───── จับคู่ ───── */
EG.games.match = function (P0, pic) {
  /* pic=true: จับคู่ภาพ(อีโมจิ) กับคำอังกฤษ — ใช้เฉพาะคำที่มีภาพเฉพาะตัว และไม่ซ้ำอีโมจิกัน; ปกติ: อังกฤษ ↔ ไทย (ไม่มีภาพ) */
  let P = P0;
  if (pic) {
    const seen = new Set(), ws = [];
    shuffle(P0.words.filter(w => w.pic)).forEach(w => { if (!seen.has(w.em)) { seen.add(w.em); ws.push(w); } });
    if (ws.length < 4) { EG.toast('หมวดนี้มีภาพไม่พอ ลองเลือกหมวดอื่นหรือ "ทั้งหมด"'); location.hash = '#/play'; return; }
    P = Object.assign({}, P0, { words: ws });
  }
  const gid = pic ? 'pmatch' : 'match', ttl = pic ? 'จับคู่ภาพ-อังกฤษ' : 'จับคู่คำศัพท์';
  const cfg = { title: ttl + ' · ' + P.label, mode: 'practice', gameId: gid, scope: P.scope, back: '#/play', again: () => (EG.games.match(P0, pic), null) };
  const per = Math.min(6, P.words.length), rounds = Math.min(3, Math.max(1, Math.floor(P.words.length / per)));
  const chosen = EG.weightedPick(P.words, per * rounds); const st = { t0: Date.now(), done: false, r: 0, miss: {}, sel: null, moves: 0 };
  EG.immersive(true); clock(st);
  const view = $('#view');
  function round() {
    const items = chosen.slice(st.r * per, st.r * per + per); if (!items.length) return end();
    const L = shuffle(items), R = shuffle(items); let left = items.length;
    view.innerHTML = `<div class="quiz page">${gHead(ttl, 'รอบ ' + (st.r + 1) + '/' + rounds)}<div class="pbar slim"><i style="width:${(st.r / rounds) * 100}%"></i></div><p class="muted center sm">${pic ? 'แตะภาพ แล้วแตะคำอังกฤษที่ตรงกัน' : 'แตะคำอังกฤษ แล้วแตะคำแปลไทยที่ตรงกัน'}</p>
    <div class="match"><div class="mcol">${L.map(w => pic ? `<button class="mt en" data-id="${esc(w.id)}" data-s="L" aria-label="ภาพ"><span class="e" style="font-size:2rem;margin:0">${w.em}</span></button>` : `<button class="mt en" data-id="${esc(w.id)}" data-s="L">${esc(w.en)}</button>`).join('')}</div>
    <div class="mcol">${R.map(w => `<button class="mt th" data-id="${esc(w.id)}" data-s="R">${esc(pic ? w.en : w.th)}</button>`).join('')}</div></div></div>`;
    $('#gtime').textContent = EG.fmtTime((Date.now() - st.t0) / 1000); exitBtn(cfg, st);
    let sel = null;
    $$('.mt').forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return;
      if (b.dataset.s === 'L') EG.tts.say(EG.WMAP[b.dataset.id].en);
      if (!sel) { sel = b; b.classList.add('sel'); EG.sfx.tap(); return; }
      if (sel === b) { b.classList.remove('sel'); sel = null; return; }
      if (sel.dataset.s === b.dataset.s) { sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      st.moves++;
      if (sel.dataset.id === b.dataset.id) {
        [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); }); EG.sfx.ok(); sel = null; left--;
        if (left === 0) setTimeout(() => { st.r++; st.r >= rounds ? end() : round(); }, 600);
      } else {
        const a = sel, c = b; st.miss[a.dataset.id] = 1; st.miss[c.dataset.id] = 1; EG.sfx.bad();
        [a, c].forEach(x => { x.classList.remove('sel'); x.classList.add('shake', 'bad'); }); sel = null;
        setTimeout(() => [a, c].forEach(x => x.classList.remove('shake', 'bad')), 450);
      }
    });
  }
  function end() { if (st.done) return; st.done = true; EG.finishSession(cfg, { answers: chosen.map(w => wAns(w, !st.miss[w.id])), secs: (Date.now() - st.t0) / 1000 }); }
  round();
};

/* ───── พลิกไพ่ ───── */
EG.games.flip = function (P) {
  const cfg = { title: 'พลิกไพ่จำคู่ · ' + P.label, mode: 'practice', gameId: 'flip', scope: P.scope, back: '#/play', again: () => (EG.games.flip(P), null) };
  const per = Math.min(6, P.words.length), rounds = Math.min(2, Math.max(1, Math.floor(P.words.length / per)));
  const chosen = EG.weightedPick(P.words, per * rounds); const st = { t0: Date.now(), done: false, r: 0, miss: {}, moves: 0 };
  EG.immersive(true); clock(st); const view = $('#view');
  function round() {
    const items = chosen.slice(st.r * per, st.r * per + per); if (!items.length) return end();
    const cards = shuffle(items.map(w => ({ id: w.id, s: 'en', w })).concat(items.map(w => ({ id: w.id, s: 'th', w }))));
    let open = [], left = items.length, lock = false;
    view.innerHTML = `<div class="quiz page">${gHead('พลิกไพ่จำคู่', 'รอบ ' + (st.r + 1) + '/' + rounds + ' · พลิก ' + st.moves + ' ครั้ง')}<div class="pbar slim"><i style="width:${(st.r / rounds) * 100}%"></i></div>
    <div class="flipgrid">${cards.map((c, i) => `<button class="fc" data-i="${i}"><span class="fi"><span class="ff front">?</span><span class="ff back ${c.s}">${c.s === 'en' ? esc(c.w.en) : esc(c.w.th)}</span></span></button>`).join('')}</div></div>`;
    $('#gtime').textContent = EG.fmtTime((Date.now() - st.t0) / 1000); exitBtn(cfg, st);
    $$('.fc').forEach(b => b.onclick = () => {
      if (lock || b.classList.contains('open') || b.classList.contains('matched')) return;
      b.classList.add('open'); const c = cards[+b.dataset.i]; if (c.s === 'en') EG.tts.say(c.w.en); else EG.sfx.tap(); open.push(b);
      if (open.length === 2) {
        st.moves++; const [a, d] = open, ca = cards[+a.dataset.i], cd = cards[+d.dataset.i];
        if (ca.id === cd.id && ca.s !== cd.s) { a.classList.add('matched'); d.classList.add('matched'); open = []; left--; EG.sfx.ok(); if (!left) setTimeout(() => { st.r++; st.r >= rounds ? end() : round(); }, 700); }
        else { lock = true; st.miss[ca.id] = 1; st.miss[cd.id] = 1; EG.sfx.bad(); setTimeout(() => { a.classList.remove('open'); d.classList.remove('open'); open = []; lock = false; }, 950); }
      }
    });
  }
  function end() { if (st.done) return; st.done = true; EG.finishSession(cfg, { answers: chosen.map(w => wAns(w, !st.miss[w.id])), secs: (Date.now() - st.t0) / 1000 }); }
  round();
};

/* ───── บัตรคำ ───── */
EG.games.flash = function (P) {
  const useP = !P.words.length; const pool = useP ? P.phrases : P.words;
  const cfg = { title: 'บัตรคำศัพท์ · ' + P.label, mode: 'practice', gameId: 'flash', scope: P.scope, back: '#/play', again: () => (EG.games.flash(P), null) };
  const deck = EG.weightedPick(pool, Math.min(12, pool.length)); const st = { t0: Date.now(), done: false, i: 0, res: [] };
  EG.immersive(true); clock(st); const view = $('#view');
  function show() {
    const c = deck[st.i], front = c.en, back = c.th; let flipped = false;
    view.innerHTML = `<div class="quiz page">${gHead('บัตรคำศัพท์', (st.i + 1) + '/' + deck.length)}<div class="pbar slim"><i style="width:${(st.i / deck.length) * 100}%"></i></div>
    <div class="fcard" id="fcard" tabindex="0"><div class="fside front">${c.em ? `<div class="qem huge">${c.em}</div>` : ''}<div class="fword ${useP ? 'sm' : ''}">${esc(front)}</div><button class="icon-btn" data-say="${esc(front)}" aria-label="ฟังเสียง">🔊</button><small class="muted">แตะการ์ดเพื่อดูคำแปล</small></div>
    <div class="fside back" hidden><div class="fword th ${useP ? 'sm' : ''}">${esc(back)}</div><div class="muted">${esc(front)}</div><button class="icon-btn" data-say="${esc(front)}" aria-label="ฟังเสียง">🔊</button></div></div>
    <div class="row gap center-row" id="fb" style="visibility:hidden"><button class="btn ghost" id="no">🤔 ยังไม่แม่น</button><button class="btn primary" id="yes">✓ จำได้</button></div></div>`;
    exitBtn(cfg, st); $('#gtime').textContent = EG.fmtTime((Date.now() - st.t0) / 1000);
    const fc = $('#fcard');
    const flip = () => { flipped = !flipped; $$('.fside', fc).forEach(s => s.hidden = (s.classList.contains('back') ? !flipped : flipped)); fc.classList.toggle('flipped', flipped); $('#fb').style.visibility = 'visible'; EG.sfx.tap(); if (flipped && !useP) EG.tts.say(front); };
    fc.onclick = e => { if (e.target.closest('[data-say]')) return; flip(); };
    fc.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    const nxt = ok => { st.res.push({ q: { skill: useP ? 'read' : 'vocab', ref: c.id, prompt: front, correct: front + ' = ' + back, say: front }, ok }); ok ? EG.sfx.ok() : EG.sfx.tap(); st.i++; st.i >= deck.length ? end() : show(); };
    $('#yes').onclick = () => nxt(true); $('#no').onclick = () => nxt(false);
  }
  function end() { if (st.done) return; st.done = true; EG.finishSession(cfg, { answers: st.res, secs: (Date.now() - st.t0) / 1000 }); }
  show();
};

/* ───── อ่านจับใจความ ───── */
EG.games.read = function (P) {
  const reads = shuffle(P.reads).slice(0, 2);
  const mk = () => { const rs = shuffle(P.reads).slice(0, 2); const qs = []; rs.forEach(r => r.qs.forEach((_, i) => qs.push(EG.Q.r_read(r, i)))); return { title: 'อ่านจับใจความ · ' + P.label, qs, mode: 'practice', gameId: 'read', scope: P.scope, back: '#/play', again: mk }; };
  EG.runQuiz(mk());
};

/* ───── แชทสนทนา ───── */
EG.games.chat = function (P, onlyDialog) {
  const d = onlyDialog || shuffle(P.dialogs)[0];
  const cfg = { title: 'แชทสนทนา · ' + d.t, mode: 'practice', gameId: 'chat', scope: P.scope, back: '#/play', again: () => (EG.games.chat(P), null) };
  const st = { t0: Date.now(), done: false, i: 0, res: [], miss: false }; const showTh = EG.D.settings.showTh;
  EG.immersive(true); clock(st); const view = $('#view');
  view.innerHTML = `<div class="quiz page chatpage">${gHead(d.t, d.th)}<div class="role">${esc(d.role)}</div><div class="chatlog" id="log"></div><div id="act"></div></div>`;
  exitBtn(cfg, st);
  const log = $('#log'), act = $('#act');
  const bub = (l, me) => { const el = document.createElement('div'); el.className = 'bub ' + (me ? 'me' : 'them') + ' pop'; el.innerHTML = `${esc(l.en)}${showTh ? `<small>${esc(l.th)}</small>` : ''}<button class="bsay" data-say="${esc(l.en)}" aria-label="ฟัง">🔊</button>`; log.appendChild(el); el.scrollIntoView({ block: 'end', behavior: 'smooth' }); return el; };
  async function step() {
    if (st.done) return;
    if (st.i >= d.lines.length) return end();
    const l = d.lines[st.i];
    if (l.w === 'o') { act.innerHTML = '<div class="typing"><i></i><i></i><i></i></div>'; await EG.sleep(450); if (st.done) return; bub(l, false); await Promise.race([EG.tts.say(l.en), EG.sleep(6000)]); if (st.done) return; st.i++; return step(); }
    const q = EG.Q.d_reply(d, st.i); st.miss = false;
    act.innerHTML = `<div class="sub-t">เลือกประโยคที่คุณจะพูด:</div><div class="opts">${q.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span><span class="t">${esc(o)}</span></button>`).join('')}</div><div class="row center-row"><button class="btn ghost sm" id="hint">💡 ดูคำใบ้ (ไทย)</button></div><div id="hintbox" class="muted center sm"></div>`;
    act.scrollIntoView({ block: 'end', behavior: 'smooth' });
    $('#hint').onclick = () => { $('#hintbox').textContent = l.th; st.miss = true; };
    $$('.opt', act).forEach(b => b.onclick = async () => {
      const i = +b.dataset.i; if (b.disabled) return;
      if (i === q.ans) {
        EG.sfx.ok(); $$('.opt', act).forEach(x => x.disabled = true); b.classList.add('right'); await EG.sleep(300);
        act.innerHTML = ''; bub(l, true); st.res.push({ q: { skill: 'talk', skills: ['talk', 'listen'], ref: q.ref, prompt: d.t, correct: l.en, say: l.en }, ok: !st.miss });
        await Promise.race([EG.tts.say(l.en), EG.sleep(5000)]); st.i++; step();
      } else { EG.sfx.bad(); b.disabled = true; b.classList.add('wrong'); st.miss = true; }
    });
  }
  function end() {
    if (st.done) return; st.done = true; clearInterval(0);
    EG.finishSession(cfg, { answers: st.res, secs: (Date.now() - st.t0) / 1000 });
  }
  step();
};
})();
