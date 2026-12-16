/* ───────── UI: หน้าเข้าสู่ระบบ, แอพหลัก, หน้าจอต่าง ๆ, ตัวนำทาง ───────── */
(function () {
'use strict';
const EG = window.EG; const { $, $$, esc } = EG;
EG.theme.init(); EG.tts.init();

const ICON = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h4.5v-6h4v6h4.5V10"/></svg>',
  learn: '<svg viewBox="0 0 24 24"><path d="M2.5 4h6a3.5 3.5 0 0 1 3.5 3.5V20a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 4h-6A3.5 3.5 0 0 0 12 7.5V20a2.5 2.5 0 0 1 2.5-2.5h7z"/></svg>',
  play: '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/></svg>',
  test: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4.5"/></svg>',
  me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>'
};
const TABS = [['home', 'หน้าหลัก'], ['learn', 'เรียนรู้'], ['play', 'เล่นเกม'], ['test', 'ทดสอบ'], ['me', 'ฉัน']];

/* ═════════ AUTH ═════════ */
const A = { mode: 'login', step: 'name', pin: '', pin1: '', name: '', busy: false, lockTimer: null };
function authShell() {
  const el = $('#auth'); el.hidden = false; $('#app').hidden = true; $('#boot').hidden = true;
  el.innerHTML = `<div class="auth-wrap"><div class="auth-top"><button class="icon-btn" id="a-theme" aria-label="เปลี่ยนธีม" title="ธีม">${EG.theme.icon()}</button></div>
  <div class="auth-card"><div class="logo-mark">EQ</div><h1>English Quest</h1><p class="muted center">ฝึกภาษาอังกฤษครบทุกทักษะ — อ่าน ฟัง เขียน สนทนา<br>สำหรับวัยทำงานและสายสุขภาพ</p>
  <div class="seg" id="atabs"><button data-m="login">เข้าสู่ระบบ</button><button data-m="reg">สมัครใช้งาน</button></div><div id="aform"></div></div>
  <p class="foot muted sm center">ข้อมูลและ PIN เก็บในเครื่องของคุณเท่านั้น</p></div>`;
  $('#a-theme').onclick = () => { EG.theme.cycle(); $('#a-theme').textContent = EG.theme.icon(); EG.toast('ธีม: ' + EG.theme.label()); };
  $$('#atabs button').forEach(b => b.onclick = () => { A.mode = b.dataset.m; A.step = 'name'; A.pin = A.pin1 = ''; renderAuth(); });
  renderAuth();
}
function dots() { return `<div class="pindots" id="dots">${[0, 1, 2, 3].map(i => `<i class="${i < A.pin.length ? 'on' : ''}"></i>`).join('')}</div>`; }
function keypad() { return `<div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-d="${n}">${n}</button>`).join('')}<button class="ghost" data-d="clr" aria-label="ล้าง">C</button><button data-d="0">0</button><button class="ghost" data-d="bk" aria-label="ลบ">⌫</button></div>`; }
function renderAuth() {
  $$('#atabs button').forEach(b => b.classList.toggle('on', b.dataset.m === A.mode));
  const f = $('#aform'); clearInterval(A.lockTimer);
  if (A.mode === 'login') {
    f.innerHTML = `<label class="fld"><span>ชื่อผู้เล่น</span><input id="nm" type="text" maxlength="24" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="พิมพ์ชื่อของคุณ" value="${esc(A.name)}"></label>
    <div class="pinlabel">PIN 4 หลัก <small class="muted">(ใส่ครบแล้วเข้าระบบอัตโนมัติ)</small></div>${dots()}<div id="amsg" class="amsg" role="alert"></div>${keypad()}
    <p class="muted sm center">พิมพ์ชื่อเสร็จแล้วกด Enter จากนั้นพิมพ์ PIN ได้เลย</p>`;
    const nm = $('#nm'); nm.oninput = () => { A.name = nm.value; checkLock(); };
    nm.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); nm.blur(); } };
    checkLock();
    if (!A.name) setTimeout(() => nm.focus(), 50);
  } else if (A.step === 'name') {
    f.innerHTML = `<label class="fld"><span>ตั้งชื่อผู้เล่น</span><input id="nm" type="text" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="เช่น สมชาย, Mali, Nurse Ann" value="${esc(A.name)}"></label>
    <div id="nmsg" class="amsg"></div><ul class="rules muted sm"><li>ภาษาไทย: อย่างน้อย 2 ตัวอักษร และต้องเป็นชื่อที่อ่านออก</li><li>ภาษาอังกฤษ: อย่างน้อย 1 ตัวอักษร</li><li>ห้ามซ้ำกับผู้ใช้คนอื่น</li></ul>
    <button class="btn primary block" id="nxt" disabled>ถัดไป: ตั้ง PIN</button>`;
    const nm = $('#nm'), nx = $('#nxt'); let tm;
    const chk = () => {
      const v = EG.validateName(nm.value), msg = $('#nmsg'); nx.disabled = true;
      if (!nm.value.trim()) { msg.textContent = ''; msg.className = 'amsg'; return; }
      if (!v.ok) { msg.textContent = '✗ ' + v.msg; msg.className = 'amsg bad'; return; }
      if (EG.auth.exists(v.name)) { msg.textContent = '✗ ชื่อนี้มีผู้ใช้งานแล้ว กรุณาใช้ชื่ออื่น'; msg.className = 'amsg bad'; return; }
      msg.textContent = '✓ ใช้ชื่อนี้ได้'; msg.className = 'amsg good'; nx.disabled = false;
    };
    nm.oninput = () => { A.name = nm.value; clearTimeout(tm); tm = setTimeout(chk, 120); };
    const go = () => { chk(); if (!nx.disabled) { A.name = EG.normName(nm.value); A.step = 'pin1'; A.pin = ''; renderAuth(); } };
    nx.onclick = go; nm.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    chk(); setTimeout(() => nm.focus(), 50);
  } else {
    const first = A.step === 'pin1';
    f.innerHTML = `<div class="who">ผู้เล่น: <b>${esc(A.name)}</b> <button class="link" id="back">แก้ไข</button></div>
    <div class="pinlabel big">${first ? 'ตั้ง PIN 4 หลัก' : 'ยืนยัน PIN อีกครั้ง'}</div><div class="steps"><i class="${first ? 'on' : 'ok'}"></i><i class="${first ? '' : 'on'}"></i></div>${dots()}<div id="amsg" class="amsg" role="alert"></div>${keypad()}`;
    $('#back').onclick = () => { A.step = 'name'; A.pin = A.pin1 = ''; renderAuth(); };
  }
  $$('.keypad button').forEach(b => b.onclick = () => { const d = b.dataset.d; EG.sfx.tap(); pinKey(d); });
}
function setMsg(t, cls) { const m = $('#amsg'); if (m) { m.textContent = t || ''; m.className = 'amsg ' + (cls || ''); } }
function fmtLock(ms) { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + EG.pad2(s % 60); }
function checkLock() {
  clearInterval(A.lockTimer); const name = A.name;
  const tick = () => {
    const left = EG.auth.lockLeft(name); const pad = $('.keypad');
    if (left > 0) { setMsg('🔒 ล็อกชั่วคราว กรุณารอ ' + fmtLock(left) + ' นาที', 'bad'); if (pad) pad.classList.add('disabled'); A.locked = true; }
    else { if (pad) pad.classList.remove('disabled'); if (A.locked) { setMsg('', ''); A.locked = false; } clearInterval(A.lockTimer); }
  };
  if (EG.auth.lockLeft(name) > 0) { tick(); A.lockTimer = setInterval(tick, 500); } else tick();
}
function updDots() { $$('#dots i').forEach((d, i) => d.classList.toggle('on', i < A.pin.length)); }
function shakeDots() { const d = $('#dots'); if (d) { d.classList.add('shake'); setTimeout(() => d.classList.remove('shake'), 450); } }
async function pinKey(k) {
  if (A.busy || $('.keypad.disabled')) return;
  if (k === 'bk') A.pin = A.pin.slice(0, -1); else if (k === 'clr') A.pin = ''; else if (/^\d$/.test(k) && A.pin.length < 4) A.pin += k;
  updDots(); if (A.pin.length < 4) return;
  A.busy = true;
  try {
    if (A.mode === 'login') {
      if (!EG.normName(A.name)) { setMsg('กรุณากรอกชื่อผู้เล่นก่อน', 'bad'); shakeDots(); A.pin = ''; await EG.sleep(300); updDots(); const nm = $('#nm'); nm && nm.focus(); return; }
      const r = await EG.auth.login(A.name, A.pin);
      if (r.ok) { setMsg('✓ กำลังเข้าสู่ระบบ…', 'good'); EG.loadUser(r.key, r.name); EG.sfx.ok(); A.pin = ''; A.name = ''; await EG.sleep(250); enterApp(); return; }
      EG.sfx.bad(); shakeDots(); A.pin = '';
      if (r.reason === 'locked') setMsg('🔒 ล็อกชั่วคราว กรุณารอ ' + fmtLock(r.ms), 'bad');
      else if (r.ms) setMsg('🔒 ใส่ผิด ' + r.fails + ' ครั้ง ล็อก ' + (r.ms >= 900000 ? '15' : '3') + ' นาที', 'bad');
      else setMsg('✗ ชื่อหรือ PIN ไม่ถูกต้อง — เหลืออีก ' + (r.fails < 3 ? 3 - r.fails : 5 - r.fails) + ' ครั้งก่อนถูกล็อก', 'bad');
      await EG.sleep(350); updDots(); if (r.ms || r.reason === 'locked') checkLock();
    } else if (A.step === 'pin1') {
      A.pin1 = A.pin; A.pin = ''; await EG.sleep(180); A.step = 'pin2'; renderAuth();
    } else {
      if (A.pin !== A.pin1) { EG.sfx.bad(); shakeDots(); setMsg('✗ PIN ทั้งสองครั้งไม่ตรงกัน กรุณาตั้ง PIN ใหม่', 'bad'); A.pin = ''; A.pin1 = ''; await EG.sleep(900); A.step = 'pin1'; renderAuth(); return; }
      const r = await EG.auth.register(A.name, A.pin);
      if (!r.ok) { setMsg('✗ ' + r.msg, 'bad'); A.pin = ''; A.pin1 = ''; await EG.sleep(1200); A.step = 'name'; renderAuth(); return; }
      EG.loadUser(r.key, r.name); EG.sfx.win(); setMsg('✓ สมัครสำเร็จ! กำลังเข้าสู่ระบบ…', 'good'); A.pin = ''; A.pin1 = ''; A.name = ''; await EG.sleep(700); enterApp(true);
    }
  } finally { A.busy = false; }
}
document.addEventListener('keydown', e => {
  if ($('#auth').hidden) return; const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && t.id !== 'nopin') return;
  if (A.mode === 'reg' && A.step === 'name') return;
  if (/^\d$/.test(e.key)) { e.preventDefault(); pinKey(e.key); } else if (e.key === 'Backspace') { e.preventDefault(); pinKey('bk'); } else if (e.key === 'Escape') pinKey('clr');
});

/* ═════════ APP SHELL ═════════ */
let currentTab = 'home';
function enterApp(isNew) {
  $('#auth').hidden = true; $('#boot').hidden = true; const app = $('#app'); app.hidden = false;
  $('#nav').innerHTML = TABS.map(([id, label]) => `<a href="#/${id}" data-tab="${id}"><span class="ic">${ICON[id]}</span><span>${label}</span></a>`).join('');
  renderTop();
  if (!location.hash || /^#\/?$/.test(location.hash) || isNew) { if (location.hash !== '#/home') { history.replaceState(null, '', '#/home'); } }
  route();
  if (isNew) setTimeout(() => EG.toast('ยินดีต้อนรับ ' + EG.userName + '! เริ่มจากภารกิจประจำวันในหน้าหลักได้เลย 🎉', 4000), 400);
}
function renderTop() {
  const D = EG.D;
  $('#topr').innerHTML = `<span class="chip fire" title="ฝึกติดต่อกัน">🔥 ${D.streak || 0}</span><button class="icon-btn" id="t-share" aria-label="แชร์ให้เพื่อน" title="แชร์ให้เพื่อน"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg></button><button class="icon-btn" id="t-theme" aria-label="เปลี่ยนธีม" title="ธีม: ${EG.theme.label()}">${EG.theme.icon()}</button><a class="avatar" href="#/me" aria-label="โปรไฟล์">${esc(Array.from(EG.userName)[0] || '?').toUpperCase()}</a>`;
  $('#t-share').onclick = () => EG.share();
  $('#t-theme').onclick = () => { EG.theme.cycle(); renderTop(); EG.toast('ธีม: ' + EG.theme.label()); };
}
function setView(html, tab) {
  currentTab = tab || currentTab; const v = $('#view'); v.innerHTML = html; window.scrollTo(0, 0); v.scrollTop = 0;
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.tab === currentTab));
}
function go(h) { if (location.hash === h) route(); else location.hash = h; }
EG.go = go;

/* ═════════ HELPERS ═════════ */
const catStat = c => { const m = c.words.filter(w => EG.isMastered(w.id)).length; return { m, n: c.words.length, p: Math.round(m * 100 / c.words.length) }; };
const bar = p => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
const back = (href, title) => `<div class="pagehead"><a class="icon-btn" href="${href}" aria-label="ย้อนกลับ">‹</a><h2>${esc(title)}</h2></div>`;
function scopeSheet(opt, title, key) {
  return new Promise(res => {
    const last = key && EG.D.settings.lastScope[key];
    let h = `<h3>${esc(title)}</h3><p class="muted sm">เลือกเนื้อหาที่ต้องการฝึก</p>`;
    if (last) h += `<button class="listbtn hl" data-sc="${last}">⏮ ล่าสุด: ${esc(EG.resolve(last).label)}</button>`;
    if (opt.all) h += `<button class="listbtn" data-sc="all">✨ ทั้งหมด <small>สุ่มจากทุกหมวด</small></button>`;
    if (opt.groups) h += EG.GROUPS.map(g => `<button class="listbtn" data-sc="g:${g.id}">${g.icon} ${esc(g.name)}</button>`).join('');
    if (opt.cats) { h += '<h4>หมวดคำศัพท์</h4>'; EG.GROUPS.forEach(g => { h += `<div class="gh">${g.icon} ${esc(g.name)}</div>` + EG.CATS.filter(c => c.grp === g.id).map(c => `<button class="listbtn" data-sc="c:${c.id}">${c.icon} ${esc(c.name)} <small>${c.words.length} คำ</small></button>`).join(''); }); }
    if (opt.sits) { h += '<h4>สถานการณ์</h4>'; EG.GROUPS.forEach(g => { const ss = EG.SITS.filter(s => s.grp === g.id); if (ss.length) h += `<div class="gh">${g.icon} ${esc(g.name)}</div>` + ss.map(s => `<button class="listbtn" data-sc="s:${s.id}">${s.icon} ${esc(s.name)}</button>`).join(''); }); }
    const s = EG.sheet(h, { cls: 'tall', onClose: () => res(null) });
    s.$$('[data-sc]').forEach(b => b.onclick = () => { res(b.dataset.sc); s.close(); });
  });
}
const NEEDOPT = { words: { all: 1, groups: 1, cats: 1 }, phrases: { all: 1, groups: 1, sits: 1 }, dialogs: { all: 1, groups: 1, sits: 1 }, any: { all: 1, groups: 1, cats: 1, sits: 1 }, reads: { all: 1, groups: 1 } };
async function openGame(id) {
  const g = EG.GMAP[id]; if (id === 'review') return go('#/run/review/weak');
  const sc = await scopeSheet(NEEDOPT[g.needs], g.icon + ' ' + g.name, id); if (!sc) return;
  EG.D.settings.lastScope[id] = sc; EG.save(); go('#/run/' + id + '/' + sc);
}
const SKILLSPEC = {
  vocab: [['v_en2th', 2], ['v_th2en', 2], ['v_emoji', 1], ['v_listen', 1]], read: [['r_read', 3], ['g_fill', 2], ['p_fill', 2], ['p_en2th', 2]],
  listen: [['v_listen', 2], ['p_listen', 3], ['p_listenEn', 2], ['p_dict', 1]], write: [['v_spell', 2], ['p_order', 3], ['p_dict', 1], ['v_scramble', 1]], talk: [['d_reply', 4], ['p_th2en', 2], ['p_tf', 1]]
};
function startSkill(s, scope) {
  const P = EG.resolve(scope || 'all'); const mk = () => ({ title: 'ฝึกทักษะ' + EG.SKILLS[s].name, qs: EG.buildQs(SKILLSPEC[s], 10, P), mode: 'practice', gameId: 'skill-' + s, scope: P.scope, back: '#/home', again: mk });
  EG.runQuiz(mk());
}
function wordRow(w) {
  const m = EG.isMastered(w.id), st = EG.wStat(w.id);
  return `<div class="wrow">${w.em ? `<div class="we">${w.em}</div>` : ''}<div class="wt"><b>${esc(w.en)}</b><span>${esc(w.th)}</span></div><span class="mdot ${m ? 'm' : st.c + st.w ? 'p' : ''}" title="${m ? 'จำได้แล้ว' : st.c + st.w ? 'กำลังฝึก' : 'ยังไม่เคยฝึก'}"></span><button class="icon-btn sm" data-say="${esc(w.en)}" aria-label="ฟังเสียง">🔊</button></div>`;
}
function phraseRow(p) { return `<div class="prow"><div class="pt"><b>${esc(p.en)}</b><span>${esc(p.th)}</span></div><button class="icon-btn sm" data-say="${esc(p.en)}" aria-label="ฟังเสียง">🔊</button></div>`; }
function gameChips(ids, scope) { return `<div class="chips">${ids.map(id => { const g = EG.GMAP[id]; return `<a class="chip2 sk-${g.skill}" href="#/run/${id}/${scope}">${g.icon} ${esc(g.name)}</a>`; }).join('')}</div>`; }

/* ═════════ HOME ═════════ */
function home() {
  const D = EG.D, lv = EG.levelOf(D.xp), today = EG.today(), dd = D.days[today] || { xp: 0, q: 0 }, goal = D.settings.goal;
  const gp = Math.min(1, dd.xp / goal), done = !!D.daily[today];
  const mastered = EG.WORDS.filter(w => EG.isMastered(w.id)).length;
  const wotd = (() => { const r = EG.seedRng('wotd' + today); const ws = EG.WORDS.filter(w => w.pic); return ws[Math.floor(r() * ws.length)]; })();
  const hh = new Date().getHours(), greet = hh < 12 ? 'อรุณสวัสดิ์' : hh < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น';
  const weak = EG.weakWords(60).length;
  const hist = D.hist.slice(0, 3);
  const fav = ['m-draw', 'm-iv', 'm-inj', 'm-hx'].map(id => EG.SMAP[id]);
  setView(`<div class="page home">
  <section class="hero card"><div class="hero-l"><p class="muted sm">${greet}</p><h1>${esc(EG.userName)} 👋</h1><div class="lvl"><span class="chip">เลเวล ${lv.level}</span><span class="muted sm">${D.xp - lv.lo}/${lv.hi - lv.lo} XP</span></div>${bar(lv.pct * 100)}<p class="muted sm">เรียนคำศัพท์แล้ว ${mastered}/${EG.WORDS.length} คำ</p></div>
  <div class="hero-r">${EG.ring(gp, dd.xp + '', 'เป้า ' + goal + ' XP')}</div></section>
  <a class="card daily ${done ? 'done' : ''}" href="#/runtest/daily/all"><span class="big">📅</span><div><b>ภารกิจประจำวัน</b><p class="muted sm">${done ? 'วันนี้ทำสำเร็จแล้ว — เล่นซ้ำเพื่อฝึกเพิ่มได้' : 'โจทย์ใหม่ 10 ข้อ รับโบนัส +50 XP'}</p></div><span class="go">${done ? '✓' : '›'}</span></a>
  <h3 class="sec">ฝึกตามทักษะ</h3><div class="tiles">${Object.keys(EG.SKILLS).map(s => { const k = D.skills[s]; const p = k.t ? Math.round(k.c * 100 / k.t) : null; return `<a class="tile sk-${s}" href="#/skill/${s}"><span class="ti">${EG.SKILLS[s].icon}</span><b>${EG.SKILLS[s].name}</b><small>${p == null ? 'เริ่มเลย' : 'แม่น ' + p + '%'}</small></a>`; }).join('')}</div>
  ${wotd ? `<h3 class="sec">คำศัพท์ประจำวัน</h3><div class="card wotd"><div class="qem huge">${wotd.em}</div><div><b class="wd">${esc(wotd.en)}</b><p class="muted">${esc(wotd.th)}</p></div><button class="icon-btn" data-say="${esc(wotd.en)}" aria-label="ฟังเสียง">🔊</button></div>` : ''}
  <h3 class="sec">สำหรับสายสุขภาพ 🩺</h3><div class="hscroll">${fav.map(s => `<a class="mini card" href="#/sit/${s.id}"><span class="big">${s.icon}</span><b>${esc(s.name)}</b><small class="muted">${s.phrases.length} ประโยค</small></a>`).join('')}<a class="mini card" href="#/learn/sits"><span class="big">➕</span><b>ดูทั้งหมด</b></a></div>
  <div class="row gap wrap quick"><a class="btn soft" href="#/run/review/weak">🔁 ทบทวนคำที่พลาด${weak ? ' (' + weak + ')' : ''}</a><a class="btn soft" href="#/run/match/all">🧩 จับคู่คำศัพท์</a><a class="btn soft" href="#/run/speed/all">⚡ สปีดราวด์</a></div>
  ${hist.length ? `<h3 class="sec">เล่นล่าสุด</h3><div class="card list">${hist.map(h => `<div class="hrow"><div><b>${esc(h.title)}</b><small class="muted">${new Date(h.t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })}</small></div><span class="chip ${h.total && h.correct / h.total >= .7 ? 'okc' : ''}">${h.correct}/${h.total}</span></div>`).join('')}</div>` : ''}
  </div>`, 'home');
}

/* ═════════ LEARN ═════════ */
function learn(tab) {
  tab = tab || 'words';
  const seg = `<div class="seg"><a href="#/learn/words" class="${tab === 'words' ? 'on' : ''}">คำศัพท์</a><a href="#/learn/sits" class="${tab === 'sits' ? 'on' : ''}">สถานการณ์</a><a href="#/learn/read" class="${tab === 'read' ? 'on' : ''}">บทอ่าน</a></div>`;
  let body = '';
  if (tab === 'words') body = EG.GROUPS.map(g => `<h3 class="sec">${g.icon} ${esc(g.name)}</h3><div class="grid">${EG.CATS.filter(c => c.grp === g.id).map(c => { const s = catStat(c); return `<a class="card cat" href="#/cat/${c.id}"><span class="big">${c.icon}</span><div class="ct"><b>${esc(c.name)}</b><small class="muted">${esc(c.en)} · ${s.n} คำ</small>${bar(s.p)}</div></a>`; }).join('')}</div>`).join('');
  else if (tab === 'sits') body = EG.GROUPS.map(g => { const ss = EG.SITS.filter(s => s.grp === g.id); return ss.length ? `<h3 class="sec">${g.icon} ${esc(g.name)}</h3><div class="grid">${ss.map(s => `<a class="card cat" href="#/sit/${s.id}"><span class="big">${s.icon}</span><div class="ct"><b>${esc(s.name)}</b><small class="muted">${esc(s.en)}</small><small class="muted">${s.phrases.length} ประโยค · ${s.dialogs.length} บทสนทนา</small></div></a>`).join('')}</div>` : ''; }).join('');
  else body = `<div class="grid">${EG.READS.map(r => `<a class="card cat" href="#/read/${r.id}"><span class="big">📖</span><div class="ct"><b>${esc(r.title)}</b><small class="muted">${esc(r.th)}</small><small class="muted">${esc(EG.GNAME[r.grp].name)} · ${r.qs.length} คำถาม</small></div></a>`).join('')}</div>`;
  setView(`<div class="page"><h2 class="ptitle">เรียนรู้</h2><div class="searchbox"><input id="q" type="search" placeholder="ค้นหาคำศัพท์หรือประโยค (อังกฤษ/ไทย)" autocomplete="off"></div>${seg}<div id="lbody">${body}</div></div>`, 'learn');
  const q = $('#q'); let tm;
  q.oninput = () => {
    clearTimeout(tm); tm = setTimeout(() => {
      const v = q.value.trim().toLowerCase(); const box = $('#lbody');
      if (v.length < 2) { box.innerHTML = body; return; }
      const ws = EG.WORDS.filter(w => w.en.toLowerCase().includes(v) || w.th.includes(v)).slice(0, 40);
      const ps = EG.PHRASES.filter(p => p.en.toLowerCase().includes(v) || p.th.includes(v)).slice(0, 25);
      box.innerHTML = `<h3 class="sec">คำศัพท์ (${ws.length})</h3><div class="card list">${ws.map(w => wordRow(w)).join('') || '<p class="muted pad">ไม่พบ</p>'}</div><h3 class="sec">ประโยค (${ps.length})</h3><div class="card list">${ps.map(phraseRow).join('') || '<p class="muted pad">ไม่พบ</p>'}</div>`;
    }, 180);
  };
}
function catPage(id) {
  const c = EG.CMAP[id]; if (!c) return go('#/learn'); const s = catStat(c);
  setView(`<div class="page">${back('#/learn/words', c.icon + ' ' + c.name)}<p class="muted">${esc(c.en)} · ${c.words.length} คำ · จำได้แล้ว ${s.m} คำ</p>${bar(s.p)}
  <h3 class="sec">เล่นกับหมวดนี้</h3>${gameChips(['flash', 'match', 'flip', 'quiz', 'picture', 'odd', 'hang', 'spell', 'listen', 'speak', 'speed'], 'c:' + id)}
  <div class="row gap wrap"><a class="btn primary" href="#/runtest/vocab/c:${id}">📝 ทดสอบหมวดนี้</a></div>
  <h3 class="sec">คำศัพท์ทั้งหมด <button class="link" id="sayall">🔊 ฟังต่อเนื่อง</button></h3><div class="card list">${c.words.map(wordRow).join('')}</div></div>`, 'learn');
  let playing = false;
  $('#sayall').onclick = async () => { if (playing) { playing = false; EG.tts.stop(); return; } playing = true; EG.onLeave(() => playing = false); $('#sayall').textContent = '⏹ หยุด'; for (const w of c.words) { if (!playing) break; await EG.tts.say(w.en); await EG.sleep(250); } playing = false; const b = $('#sayall'); if (b) b.textContent = '🔊 ฟังต่อเนื่อง'; };
}
function sitPage(id, tab) {
  const s = EG.SMAP[id]; if (!s) return go('#/learn/sits'); tab = tab || 'ph';
  const dl = s.dialogs.map((d, di) => `<div class="card dlg"><div class="dh"><div><b>${esc(d.t)}</b><small class="muted">${esc(d.th)} · ${esc(d.role)}</small></div><div class="row gap"><button class="btn soft sm" data-playdlg="${di}">▶ ฟังทั้งหมด</button><a class="btn primary sm" href="#/chat/${s.id}/${di}">💬 เล่นแชท</a></div></div><div class="chat static">${d.lines.map(l => `<div class="bub ${l.w === 'y' ? 'me' : 'them'}"><span>${esc(l.en)}</span><small>${esc(l.th)}</small><button class="bsay" data-say="${esc(l.en)}" aria-label="ฟัง">🔊</button></div>`).join('')}</div></div>`).join('');
  setView(`<div class="page">${back('#/learn/sits', s.icon + ' ' + s.name)}<p class="muted">${esc(s.en)}</p>
  <h3 class="sec">เล่น/ฝึกสถานการณ์นี้</h3>${gameChips(['flash', 'order', 'dictation', 'fill', 'tf', 'listen', 'speak', 'reply'], 's:' + id)}<div class="row gap wrap"><a class="btn primary" href="#/runtest/sit/s:${id}">📝 ทดสอบสถานการณ์นี้</a></div>
  <div class="seg"><button data-t="ph" class="${tab === 'ph' ? 'on' : ''}">ประโยคที่ใช้บ่อย (${s.phrases.length})</button><button data-t="dl" class="${tab === 'dl' ? 'on' : ''}">บทสนทนา (${s.dialogs.length})</button></div>
  <div id="sbody">${tab === 'ph' ? `<div class="card list">${s.phrases.map(phraseRow).join('')}</div>` : dl}</div></div>`, 'learn');
  $$('.seg button[data-t]').forEach(b => b.onclick = () => sitPage(id, b.dataset.t));
  $$('[data-playdlg]').forEach(b => b.onclick = async () => {
    const d = s.dialogs[+b.dataset.playdlg]; const bs = $$('.bub', b.closest('.dlg')); b.disabled = true; let stop = false; EG.onLeave(() => stop = true);
    for (let i = 0; i < d.lines.length && !stop; i++) { bs[i].classList.add('speaking'); bs[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); await EG.tts.say(d.lines[i].en); bs[i].classList.remove('speaking'); await EG.sleep(250); }
    b.disabled = false;
  });
}
function readPage(id) {
  const r = EG.READS.find(x => x.id === id); if (!r) return go('#/learn/read');
  setView(`<div class="page">${back('#/learn/read', r.title)}<div class="card passage big"><div class="ptitle"><b>${esc(r.title)}</b><button class="icon-btn" data-say="${esc(r.text)}" aria-label="ฟังบทความ">🔊</button></div><p>${esc(r.text)}</p><details><summary>ดูสรุปภาษาไทย</summary><p class="muted">${esc(r.th)}</p></details></div>
  <p class="muted sm">เคล็ดลับ: ลองฟังเสียงอ่านก่อน แล้วอ่านตามเสียง จากนั้นทำแบบทดสอบ</p>
  <button class="btn primary block" id="doq">📝 ทำแบบทดสอบบทความนี้ (${r.qs.length} ข้อ)</button></div>`, 'learn');
  $('#doq').onclick = () => { const mk = () => ({ title: 'อ่านจับใจความ · ' + r.title, qs: r.qs.map((_, i) => EG.Q.r_read(r, i)), mode: 'practice', gameId: 'read', scope: 'all', back: '#/read/' + id, again: mk }); EG.runQuiz(mk()); };
}

/* ═════════ PLAY ═════════ */
function play() {
  const tags = [['คำศัพท์', 'vocab'], ['อ่าน', 'read'], ['ฟัง', 'listen'], ['เขียน', 'write'], ['สนทนา', 'talk']];
  const order = ['vocab', 'listen', 'read', 'write', 'talk'];
  setView(`<div class="page"><h2 class="ptitle">เล่นเกม</h2><p class="muted">เลือกเกม แล้วเลือกเนื้อหา — มี ${EG.GAMES.length} เกม และสร้างโจทย์ใหม่ทุกครั้ง</p>
  ${order.map(sk => { const gs = EG.GAMES.filter(g => g.skill === sk); return `<h3 class="sec">${EG.SKILLS[sk].icon} ${EG.SKILLS[sk].name}</h3><div class="grid">${gs.map(g => `<button class="card game sk-${g.skill}" data-game="${g.id}"><span class="gi">${g.icon}</span><div class="ct"><b>${esc(g.name)}</b><small class="muted">${esc(g.desc)}</small></div></button>`).join('')}</div>`; }).join('')}</div>`, 'play');
  $$('[data-game]').forEach(b => b.onclick = () => openGame(b.dataset.game));
}

/* ═════════ TEST ═════════ */
async function openTest(id) {
  const t = EG.TESTS.find(x => x.id === id); if (!t) return;
  if (!t.pick) return go('#/runtest/' + id + '/' + (t.scope || 'all'));
  const opt = t.pick === 'words' ? { all: 1, groups: 1, cats: 1 } : t.pick === 'sits' ? { sits: 1, groups: 1 } : { all: 1, groups: 1, cats: 1, sits: 1 };
  const sc = await scopeSheet(opt, t.icon + ' ' + t.name, 't-' + id); if (!sc) return;
  EG.D.settings.lastScope['t-' + id] = sc; EG.save(); go('#/runtest/' + id + '/' + sc);
}
function test() {
  const D = EG.D; const best = id => { const a = D.tests.filter(x => x.id === id); return a.length ? Math.max(...a.map(x => x.pct)) : null; };
  const today = !!D.daily[EG.today()];
  setView(`<div class="page"><h2 class="ptitle">ทดสอบ</h2><p class="muted">ข้อสอบสร้างใหม่อัตโนมัติจากคลังกว่า ${EG.WORDS.length} คำ ${EG.PHRASES.length} ประโยค และ ${EG.DIALOGS.length} บทสนทนา — ไม่เฉลยระหว่างทำ สรุปผลตอนท้าย</p>
  <div class="grid">${EG.TESTS.map(t => { const b = best(t.id); return `<button class="card game" data-test="${t.id}"><span class="gi">${t.icon}</span><div class="ct"><b>${esc(t.name)}</b><small class="muted">${esc(t.desc)}</small><small class="muted">${t.n} ข้อ${t.daily && today ? ' · ✓ ทำแล้ววันนี้' : ''}</small></div>${b != null ? `<span class="chip ${b >= 70 ? 'okc' : ''}">สูงสุด ${b}%</span>` : ''}</button>`; }).join('')}</div>
  ${D.tests.length ? `<h3 class="sec">ผลสอบล่าสุด</h3><div class="card list">${D.tests.slice(0, 8).map(t => `<div class="hrow"><div><b>${esc(t.title)}</b><small class="muted">${new Date(t.t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })} · ${EG.fmtTime(t.secs)}</small></div><span class="chip ${t.pct >= 70 ? 'okc' : ''}">${t.correct}/${t.total} · ${t.pct}%</span></div>`).join('')}</div>` : ''}</div>`, 'test');
  $$('[data-test]').forEach(b => b.onclick = () => openTest(b.dataset.test));
}

/* ═════════ ME ═════════ */
function me() {
  const D = EG.D, lv = EG.levelOf(D.xp), S = D.settings;
  const acc = D.qTotal ? Math.round(D.qCorrect * 100 / D.qTotal) : 0;
  const days = []; for (let i = 13; i >= 0; i--) { const d = EG.addDays(EG.today(), -i); days.push([d, (D.days[d] || {}).xp || 0]); }
  const mx = Math.max(30, ...days.map(x => x[1]));
  const mastered = EG.WORDS.filter(w => EG.isMastered(w.id)).length;
  const dow = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  setView(`<div class="page me">
  <section class="card prof"><div class="avatar xl">${esc(Array.from(EG.userName)[0] || '?').toUpperCase()}</div><div class="pf"><h2>${esc(EG.userName)}</h2><p class="muted">เลเวล ${lv.level} · ${D.xp} XP</p>${bar(lv.pct * 100)}<small class="muted">อีก ${lv.hi - D.xp} XP ถึงเลเวล ${lv.level + 1}</small></div></section>
  <div class="stats4"><div><b>${D.streak || 0}</b><small>🔥 วันต่อเนื่อง</small></div><div><b>${D.best || 0}</b><small>สถิติสูงสุด</small></div><div><b>${acc}%</b><small>ความแม่นยำ</small></div><div><b>${mastered}</b><small>คำที่จำได้</small></div><div><b>${D.sessions}</b><small>รอบที่เล่น</small></div><div><b>${Math.round(D.time / 60)}</b><small>นาทีที่ฝึก</small></div><div><b>${D.qTotal}</b><small>ข้อที่ตอบ</small></div><div><b>${D.tests.length}</b><small>ครั้งที่สอบ</small></div></div>
  <h3 class="sec">ทักษะของคุณ</h3><div class="card">${Object.keys(EG.SKILLS).map(s => { const k = D.skills[s], p = k.t ? Math.round(k.c * 100 / k.t) : 0; return `<div class="barrow"><span>${EG.SKILLS[s].icon} ${EG.SKILLS[s].name}</span>${bar(p)}<b>${k.t ? p + '%' : '-'}</b></div>`; }).join('')}<small class="muted">คำนวณจากคำตอบทั้งหมดที่ผ่านมา</small></div>
  <h3 class="sec">XP 14 วันล่าสุด</h3><div class="card"><div class="chart">${days.map(([d, x]) => { const dt = new Date(d + 'T00:00:00'); return `<div class="cb ${d === EG.today() ? 'today' : ''}" title="${d}: ${x} XP"><i style="height:${Math.max(2, x / mx * 100)}%"></i><small>${dow[dt.getDay()]}</small></div>`; }).join('')}</div></div>
  <h3 class="sec">ความคืบหน้าตามหมวด</h3><div class="card"><details><summary>ดูทุกหมวด (${EG.CATS.length})</summary>${EG.CATS.map(c => { const s = catStat(c); return `<a class="barrow lnk" href="#/cat/${c.id}"><span>${c.icon} ${esc(c.name)}</span>${bar(s.p)}<b>${s.m}/${s.n}</b></a>`; }).join('')}</details></div>
  <h3 class="sec">เหรียญรางวัล (${Object.keys(D.badges).length}/${EG.BADGES.length})</h3><div class="badges">${EG.BADGES.map(b => `<div class="badge ${D.badges[b.id] ? 'on' : ''}" title="${esc(b.desc)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>
  <h3 class="sec">ตั้งค่า</h3><div class="card settings">
   <div class="set"><div><b>ธีม</b><small class="muted">เลือกให้สบายตา</small></div><div class="seg sm" id="s-theme">${[['light', '☀️ สว่าง'], ['dark', '🌙 มืด'], ['auto', '🌓 อัตโนมัติ']].map(([v, l]) => `<button data-v="${v}" class="${EG.theme.mode === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <div class="set"><div><b>ขนาดตัวอักษร</b></div><div class="seg sm" id="s-fs">${[[0.92, 'เล็ก'], [1, 'ปกติ'], [1.12, 'ใหญ่'], [1.25, 'ใหญ่มาก']].map(([v, l]) => `<button data-v="${v}" class="${S.fs === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <div class="set"><div><b>ความเร็วเสียงอ่าน</b><small class="muted">${EG.tts.ok ? '' : 'อุปกรณ์นี้ไม่รองรับเสียงอ่าน'}</small></div><div class="seg sm" id="s-rate">${[[0.7, 'ช้า'], [0.9, 'ปกติ'], [1.1, 'เร็ว']].map(([v, l]) => `<button data-v="${v}" class="${S.rate === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   ${EG.tts.voices.length ? `<div class="set"><div><b>เสียงผู้อ่าน</b></div><select id="s-voice"><option value="">อัตโนมัติ</option>${EG.tts.voices.map(v => `<option value="${esc(v.voiceURI)}" ${S.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>` : ''}
   <div class="set"><div><b>เป้าหมายรายวัน</b></div><div class="seg sm" id="s-goal">${[50, 100, 200, 300].map(v => `<button data-v="${v}" class="${S.goal === v ? 'on' : ''}">${v} XP</button>`).join('')}</div></div>
   <div class="set"><div><b>เสียงเอฟเฟกต์</b></div><label class="sw"><input type="checkbox" id="s-sfx" ${S.sfx ? 'checked' : ''}><i></i></label></div>
   <div class="set"><div><b>แสดงคำแปลไทยในบทสนทนา</b></div><label class="sw"><input type="checkbox" id="s-th" ${S.showTh ? 'checked' : ''}><i></i></label></div>
   <div class="row gap wrap"><button class="btn soft sm" id="s-test">🔊 ทดลองเสียง</button></div></div>
  <h3 class="sec">บัญชี</h3><div class="card acct"><div class="row gap wrap"><button class="btn soft" id="a-pin">🔑 เปลี่ยน PIN</button><button class="btn soft" id="a-exp">⬇️ สำรองข้อมูล</button><button class="btn soft" id="a-imp">⬆️ กู้คืนข้อมูล</button><button class="btn soft" id="a-share"><svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-3px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg> แชร์ให้เพื่อน</button><input type="file" id="a-file" accept="application/json" hidden></div>
   <div class="row gap wrap"><button class="btn ghost" id="a-reset">🧹 ล้างสถิติทั้งหมด</button><button class="btn ghost danger-t" id="a-del">🗑️ ลบบัญชี</button></div><button class="btn danger block" id="a-out">ออกจากระบบ</button></div>
  <p class="muted sm center">English Quest · ข้อมูลทั้งหมดเก็บในเครื่องนี้</p></div>`, 'me');
  const segSet = (id, key, num) => $$('#' + id + ' button').forEach(b => b.onclick = () => { const v = num ? +b.dataset.v : b.dataset.v; S[key] = v; EG.save(); if (key === 'rate') EG.tts.rate = v; if (key === 'fs') document.documentElement.dataset.fs = v; $$('#' + id + ' button').forEach(x => x.classList.toggle('on', x === b)); });
  segSet('s-rate', 'rate', 1); segSet('s-fs', 'fs', 1); segSet('s-goal', 'goal', 1);
  $$('#s-theme button').forEach(b => b.onclick = () => { EG.theme.set(b.dataset.v); $$('#s-theme button').forEach(x => x.classList.toggle('on', x === b)); renderTop(); });
  const vs = $('#s-voice'); if (vs) vs.onchange = () => { S.voice = vs.value; EG.tts.voiceURI = vs.value; EG.save(); EG.tts.say('Hello, nice to meet you.'); };
  $('#s-sfx').onchange = e => { S.sfx = e.target.checked; EG.sfx.on = S.sfx; EG.save(); EG.sfx.ok(); };
  $('#s-th').onchange = e => { S.showTh = e.target.checked; EG.save(); };
  $('#s-test').onclick = () => EG.tts.say('Hello! Welcome to English Quest. How are you today?');
  $('#a-out').onclick = async () => { if (await EG.confirm('ออกจากระบบ?', 'ออกจากระบบ')) { EG.logout(); location.hash = ''; A.mode = 'login'; A.name = ''; authShell(); } };
  $('#a-share').onclick = () => EG.share();
  $('#a-pin').onclick = changePin; $('#a-exp').onclick = exportData; $('#a-imp').onclick = () => $('#a-file').click(); $('#a-file').onchange = importData;
  $('#a-reset').onclick = async () => { if (!await EG.confirm('ล้างสถิติ XP เลเวล ความคืบหน้า และเหรียญทั้งหมดของบัญชีนี้? ย้อนกลับไม่ได้', 'ล้างสถิติ', true)) return; const pin = await askPin('ยืนยันด้วย PIN เพื่อล้างสถิติ'); if (pin == null) return; if (!await EG.auth.verifyPin(EG.userKey, pin)) return EG.toast('PIN ไม่ถูกต้อง'); const s = EG.D.settings; EG.D = Object.assign(EG.newData(), { settings: s }); EG.save(); EG.toast('ล้างสถิติแล้ว'); me(); renderTop(); };
  $('#a-del').onclick = async () => { if (!await EG.confirm('ลบบัญชี <b>' + esc(EG.userName) + '</b> และข้อมูลทั้งหมดถาวร? ย้อนกลับไม่ได้', 'ลบบัญชี', true)) return; const pin = await askPin('ยืนยันด้วย PIN เพื่อลบบัญชี'); if (pin == null) return; if (!await EG.auth.verifyPin(EG.userKey, pin)) return EG.toast('PIN ไม่ถูกต้อง'); EG.auth.remove(EG.userKey); EG.logout(); location.hash = ''; A.mode = 'login'; A.name = ''; authShell(); EG.toast('ลบบัญชีแล้ว'); };
}
function askPin(title) {
  return new Promise(res => {
    const s = EG.sheet(`<h3>${esc(title)}</h3><input id="pp" class="ans-input center" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="PIN 4 หลัก"><div class="row end gap"><button class="btn ghost" data-no>ยกเลิก</button><button class="btn primary" data-ok>ตกลง</button></div>`, { sticky: true });
    const pp = s.$('#pp'); pp.oninput = () => pp.value = pp.value.replace(/\D/g, ''); setTimeout(() => pp.focus(), 80);
    const ok = () => { if (pp.value.length === 4) { s.close(); res(pp.value); } else EG.toast('กรุณาใส่ PIN 4 หลัก'); };
    s.$('[data-ok]').onclick = ok; pp.onkeydown = e => { if (e.key === 'Enter') ok(); }; s.$('[data-no]').onclick = () => { s.close(); res(null); };
  });
}
async function changePin() {
  const s = EG.sheet(`<h3>เปลี่ยน PIN</h3><label class="fld"><span>PIN เดิม</span><input class="pn" id="p0" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><label class="fld"><span>PIN ใหม่ (4 หลัก)</span><input class="pn" id="p1" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><label class="fld"><span>ยืนยัน PIN ใหม่</span><input class="pn" id="p2" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><div id="pm" class="amsg"></div><div class="row end gap"><button class="btn ghost" data-close>ยกเลิก</button><button class="btn primary" id="psave">บันทึก</button></div>`, { sticky: true });
  s.$$('.pn').forEach(i => i.oninput = () => i.value = i.value.replace(/\D/g, ''));
  s.$('#psave').onclick = async () => {
    const [a, b, c] = ['#p0', '#p1', '#p2'].map(x => s.$(x).value), m = s.$('#pm');
    if (a.length !== 4 || b.length !== 4) { m.textContent = 'PIN ต้องเป็นตัวเลข 4 หลัก'; m.className = 'amsg bad'; return; }
    if (b !== c) { m.textContent = 'PIN ใหม่ทั้งสองครั้งไม่ตรงกัน'; m.className = 'amsg bad'; return; }
    if (!await EG.auth.verifyPin(EG.userKey, a)) { m.textContent = 'PIN เดิมไม่ถูกต้อง'; m.className = 'amsg bad'; return; }
    await EG.auth.changePin(EG.userKey, b); s.close(); EG.toast('เปลี่ยน PIN เรียบร้อย ✓');
  };
}
function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'english-quest', v: 1, name: EG.userName, exported: new Date().toISOString(), data: EG.D }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'english-quest-' + EG.today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  EG.toast('สร้างไฟล์สำรองข้อมูลแล้ว');
}
function importData(e) {
  const f = e.target.files[0]; if (!f) return; const r = new FileReader();
  r.onload = async () => {
    try { const j = JSON.parse(r.result); if (j.app !== 'english-quest' || !j.data) throw 0; if (!await EG.confirm('กู้คืนข้อมูลจากไฟล์นี้? สถิติปัจจุบันของบัญชีนี้จะถูกแทนที่', 'กู้คืน', true)) return; const s = EG.D.settings; EG.D = Object.assign(EG.newData(), j.data); EG.D.settings = Object.assign(EG.newData().settings, j.data.settings || {}, { theme: s.theme }); EG.save(); EG.toast('กู้คืนข้อมูลแล้ว'); me(); renderTop(); }
    catch (err) { EG.toast('ไฟล์ไม่ถูกต้อง'); }
  }; r.readAsText(f); e.target.value = '';
}

/* ═════════ ROUTER ═════════ */
function route() {
  if (!EG.D) return;
  EG.runCleanups(); EG.immersive(false); renderTop();
  const parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent); const [name, a, b] = parts;
  const tm = { run: 'play', runtest: 'test', skill: 'home', chat: 'learn' };
  if (tm[name]) { currentTab = tm[name]; $$('#nav a').forEach(x => x.classList.toggle('on', x.dataset.tab === currentTab)); }
  switch (name) {
    case '': case 'home': return home();
    case 'learn': return learn(a);
    case 'cat': return catPage(a);
    case 'sit': return sitPage(a);
    case 'read': return readPage(a);
    case 'play': return play();
    case 'test': return test();
    case 'me': return me();
    case 'skill': return EG.SKILLS[a] ? startSkill(a) : go('#/home');
    case 'run': return EG.startGame(a, parts.slice(2).join('/') || 'all');
    case 'runtest': return EG.startTest(a, parts.slice(2).join('/') || 'all');
    case 'chat': { const s = EG.SMAP[a]; if (!s) return go('#/learn/sits'); return EG.games.chat(EG.resolve('s:' + a), s.dialogs[+b || 0]); }
    default: return home();
  }
}
window.addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const say = e.target.closest('[data-say]'); if (say) { e.preventDefault(); EG.tts.say(say.dataset.say); return; }
  const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
});

/* ═════════ BOOT ═════════ */
window.addEventListener('DOMContentLoaded', () => {
  $('#top-home').onclick = e => { e.preventDefault(); go('#/home'); };
  const sess = EG.sessionUser();
  if (sess) { EG.loadUser(sess.key, sess.name); enterApp(); } else authShell();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
});
})();
