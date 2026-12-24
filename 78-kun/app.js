'use strict';
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const shuf = a => { a = [...a]; for (let i = a.length; i--;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SH = ['Ertalab', 'Kunduzi', 'Kechqurun'], SM = ['Ertalabki smena', 'Kunduzgi smena', 'Kechki smena'], KEY = 'kun78_v1', DAY = 864e5;

// ---- Ma'lumot ----
const W = [];                                            // hamma so'zlar
DAYS.forEach((d, i) => { d.n = i + 1; d.words = d.words.map(([en, uz, pic]) => { const w = { en, uz, pic, d: d.n, id: d.n + ':' + en }; W.push(w); return w; }); });
const byId = new Map(W.map(w => [w.id, w]));
const part = (d, s) => { const n = d.words.length, a = Math.ceil(n / 3); return d.words.slice(s * a, s === 2 ? n : (s + 1) * a); };

// ---- Saqlash ----  m: pul, d: {kun:[0/1,0/1,0/1]}, w: {id:[quti, qachon takror]}, own, ex: {hafta:1}
const fresh = () => ({ m: 0, d: {}, w: {}, own: [], ex: {}, st: 0, last: '', hi: 0, snd: 1, bad: {} });
let S = fresh();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ymd = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const did = (n, s) => !!(S.d[n] && S.d[n][s]), nDone = n => [0, 1, 2].filter(s => did(n, s)).length;
const curDay = () => DAYS.find(d => nDone(d.n) < 3) || DAYS[77];
const nextShift = n => { const s = [0, 1, 2].find(s => !did(n, s)); return s === undefined ? 0 : s; };
const GAP = [0, 1, 2, 4, 8, 16, 32];
function mark(w, good) {
  const o = S.w[w.id] || [0, 0], b = good ? Math.min(6, o[0] + 1) : 1;
  S.w[w.id] = [b, Date.now() + GAP[b] * DAY - DAY / 4];
  if (good) { if (S.bad[w.id] && b > 2) delete S.bad[w.id]; } else S.bad[w.id] = (S.bad[w.id] || 0) + 1;
  if (S.last !== ymd()) { S.st = S.last === ymd(Date.now() - DAY) ? S.st + 1 : 1; S.last = ymd(); }
  save(); me();
}
const due = () => Object.keys(S.w).filter(k => S.w[k][1] <= Date.now() && byId.has(k)).map(k => byId.get(k));

// ---- Ovoz ----
let voice = null;
const synth = window.speechSynthesis;
const pickV = () => { const v = synth.getVoices().filter(v => /^en/i.test(v.lang)); voice = v.find(v => /en.GB/i.test(v.lang)) || v[0] || null; };
if (synth) { pickV(); synth.onvoiceschanged = pickV; }
const canSay = () => !!(synth && S.snd && voice);
function say(t, rate = .9) { if (!canSay()) return; synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = voice.lang; u.rate = rate; synth.speak(u); }
let ac;
function beep(good) {
  if (!S.snd) return;
  try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.connect(g); g.connect(ac.destination);
    o.type = good ? 'triangle' : 'sawtooth'; o.frequency.setValueAtTime(good ? 520 : 170, t); if (good) o.frequency.setValueAtTime(780, t + .08);
    g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.start(t); o.stop(t + .25); } catch (e) {}
}

// ---- Rasmlar ----
window.picsReady = () => { if (!$('#day').hidden) renderDay(dayN); };
const pic = w => w.pic && window.PICS && PICS[w.pic] ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(PICS[w.pic]) : '';

// ---- Umumiy ----
let toT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toT); toT = setTimeout(() => e.hidden = true, 2600); }
function me() {
  $('#money').textContent = '$' + S.m; const alive = S.last === ymd() || S.last === ymd(Date.now() - DAY);
  $('#streak').textContent = S.st && alive ? S.st + ' kun uzluksiz' : '';
  $('#snd').textContent = S.snd ? 'Ovoz bor' : "Ovoz yo'q"; $('#snd').setAttribute('aria-pressed', !!S.snd);
}
let dayN = 1;
const VIEWS = ['uy', 'kunlar', 'taksi', 'takror', 'lugat'];
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  let h = location.hash.slice(1), m = /^kun-(\d+)$/.exec(h), v = 'uy';
  if (m && +m[1] >= 1 && +m[1] <= 78) { v = 'day'; dayN = +m[1]; } else if (VIEWS.includes(h)) v = h;
  $$('.view').forEach(e => e.hidden = e.id !== v);
  $$('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.go === (v === 'day' ? 'kunlar' : v)));
  if (v !== 'taksi') taxiStop();
  ({ uy: renderHome, kunlar: renderWeeks, day: () => renderDay(dayN), taksi: taxiIntro, takror: renderReview, lugat: () => { lim = 60; renderDict(); } })[v]();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); if (S.snd && !canSay()) toast('Bu brauzerda inglizcha ovoz topilmadi'); } });
$('#snd').onclick = () => { S.snd = S.snd ? 0 : 1; save(); me(); };

// ---- Uy ----
const shiftBtns = (n, el) => { const nx = nDone(n) < 3 ? nextShift(n) : -1; el.innerHTML = SH.map((t, s) => `<button data-s="${s}" class="${did(n, s) ? 'done' : s === nx ? 'next' : ''}">${t}<b>${did(n, s) ? 'Tugadi' : part(DAYS[n - 1], s).length + " so'z" + (s === 2 ? ' + suhbat' : '')}</b></button>`).join(''); el.querySelectorAll('button').forEach(b => b.onclick = () => shift(n, +b.dataset.s)); };
function renderHome() {
  const d = curDay(), s = nextShift(d.n), all = nDone(78) === 3 && nDone(d.n) === 3;
  $('#room').innerHTML = drawRoom(S.own, s);
  $('#tTitle').textContent = all ? "78 kun o'tdi. Endi bu shahar sizniki!" : `${d.n}-kun: ${d.uz}`;
  $('#tScene').textContent = d.n === 1 && !nDone(1) ? "Yangi shahar, bitta chamadon, bo'sh xona. Avval kvartiradoshingiz bilan tanishing." : d.scene;
  shiftBtns(d.n, $('#tShifts')); $('#tGo').textContent = SM[s] + 'ni boshlash'; $('#tGo').onclick = () => shift(d.n, s);
  $('#shop').innerHTML = ITEMS.map(([id, n, p, , svg]) => { const o = S.own.includes(id), box = ITEMS.find(x => x[0] === id)[3]; return `<button data-i="${id}" class="${o ? 'own' : S.m >= p ? 'can' : ''}" ${o ? 'disabled' : ''}><svg viewBox="${box}" aria-hidden="true" style="background:#a51d45;border-radius:8px">${svg}</svg>${n}<span>${o ? 'Xonada turibdi' : S.m >= p ? '$' + p + ', sotib olish' : '$' + p + ', yana $' + (p - S.m)}</span></button>`; }).join('');
  $$('#shop button').forEach(b => b.onclick = () => {
    const it = ITEMS.find(x => x[0] === b.dataset.i);
    if (S.m < it[2]) return toast(`Yana $${it[2] - S.m} kerak. Smenada ishlab toping!`);
    S.m -= it[2]; S.own.push(it[0]); save(); me(); beep(true); renderHome(); toast(it[1] + ' endi xonangizda'); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
}
$('#cpy').onclick = async () => { const c = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('#code').value = c; try { await navigator.clipboard.writeText(c); toast('Kod nusxalandi'); } catch (e) { $('#code').select(); toast('Kodni maydondan belgilab nusxalang'); } };
$('#imp').onclick = () => {
  try { const o = JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim())))), f = fresh();
    const obj = x => x && typeof x === 'object' && !Array.isArray(x);
    if (![o.m, o.st, o.hi].every(Number.isFinite) || ![o.d, o.w, o.ex, o.bad].every(obj) || !Array.isArray(o.own)) throw 0;
    if (!Object.values(o.w).every(v => Array.isArray(v) && v.every(Number.isFinite))) throw 0;
    for (const k in f) if (k in o) f[k] = o[k]; f.last = String(f.last); S = f; save(); me(); renderHome(); toast('Natija tiklandi');
  } catch (e) { toast("Kod noto'g'ri. Uni to'liq nusxalab qo'ying."); }
};

// ---- Taqvim ----
function renderWeeks() {
  const now = curDay().n; let h = '';
  for (let w = 0; w < 12; w++) {
    const ds = DAYS.slice(w * 7, w * 7 + 7), ready = ds.every(d => nDone(d.n) === 3);
    h += `<div class="week"><div><h3>${w === 11 ? 'Final' : w + 1 + '-hafta'}</h3>${w < 11 ? `<button class="btn ${ready && !S.ex[w] ? 'sun' : ''}" data-w="${w}">${S.ex[w] ? 'Ijara yopilgan' : 'Ijara imtihoni'}</button>` : ''}</div><div class="ds">${ds.map(d => `<button data-go="kun-${d.n}" class="${d.n === now ? 'now' : ''}" aria-label="${d.n}-kun: ${esc(d.uz)}, ${nDone(d.n)}/3 smena"><b>${d.n}</b>${esc(d.uz)}<i>${[0, 1, 2].map(s => `<u class="${did(d.n, s) ? 'f' : ''}"></u>`).join('')}</i></button>`).join('')}</div></div>`;
  }
  $('#weeks').innerHTML = h; $$('#weeks [data-w]').forEach(b => b.onclick = () => exam(+b.dataset.w));
}
const wordRow = (w, x = '') => `<button data-say="${esc(w.en)}">${pic(w) ? `<img src="${pic(w)}" alt="">` : ''}<b>${esc(w.en)}</b><span>${esc(w.uz)}${x}</span></button>`;
function renderDay(n) { const d = DAYS[n - 1]; $('#dTitle').textContent = `${n}-kun: ${d.uz}`; $('#dScene').textContent = d.scene; shiftBtns(n, $('#dShifts')); $('#dWords').innerHTML = d.words.map(w => wordRow(w)).join(''); }

// ---- O'yin sahnasi ----
let G = null;   // {q: navbat, done, total, combo, ok, bad, cash, end}
const stage = $('#stage');
function open(q, end) {
  G = { q, done: 0, total: q.length, combo: 0, ok: 0, bad: 0, cash: 0, end, miss: new Set(), h: S.w ? Object.keys(S.w).length : 0 };
  $('#play').hidden = false; document.body.style.overflow = 'hidden'; $('#quit').focus(); step();
}
function close() { G = null; if (synth) synth.cancel(); $('#play').hidden = true; $('#fb').hidden = true; document.body.style.overflow = ''; route(); }
$('#quit').onclick = close;
let onKey = null, locked = false, tm;
function step() {
  if (!G) return; clearTimeout(tm); $('#fb').hidden = true; locked = false; onKey = null;
  $('#pb').style.width = 100 * G.done / Math.max(1, G.done + G.q.length) + '%'; $('#combo').textContent = G.combo > 1 ? '×' + Math.min(G.combo, 5) : '';
  const t = G.q.shift(); if (!t) return G.end(); $('#play').scrollTop = 0; T[t.k](t);
}
function next(delay) { G.done++; if (delay) tm = setTimeout(step, delay); else step(); }
function result(t, good, note) {   // bitta so'zli topshiriq natijasi
  if (locked || !G) return; locked = true; beep(good); if (!t.re || !good) mark(t.w, good);
  if (good) { G.combo++; if (!t.re) { G.ok++; G.cash += 1 + (G.combo >= 5 ? 1 : 0); } }
  else { G.combo = 0; G.bad++; G.miss.add(t.w); G.q.splice(Math.min(3, G.q.length), 0, { ...t, k: t.k === 'type' ? 'spell' : t.k, re: 1 }); }
  if (t.k !== 'listen' || !good) say(t.w.en);
  $('#combo').textContent = G.combo > 1 ? '×' + Math.min(G.combo, 5) : '';
  if (good && !note) return next(750);
  const f = $('#fb'); f.className = good ? 'ok' : 'no'; $('#fbT').innerHTML = (note ? esc(note) + ' ' : '') + `<b>${esc(t.w.en)}</b>: ${esc(t.w.uz)}`; f.hidden = false; $('#fbN').onclick = () => next(); $('#fbN').focus();
}
const others = (w, n, key) => { const seen = new Set([w[key]]), out = [], near = shuf(DAYS[w.d - 1].words), far = shuf(W); for (const x of [...near, ...far]) { if (out.length === n) break; if (!seen.has(x[key]) && x.en !== w.en && x.uz !== w.uz) { seen.add(x[key]); out.push(x); } } return out; };
function choices(t, key, head) {
  const o = shuf([t.w, ...others(t.w, 3, key)]);
  stage.innerHTML = head + `<div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}">${esc(x[key])}</button>`).join('')}</div>`;
  const bs = $$('#stage .opt'), hit = i => { if (locked || !bs[i]) return; const g = o[i] === t.w; bs[i].classList.add(g ? 'ok' : 'no'); if (!g) bs[o.indexOf(t.w)].classList.add('ok'); result(t, g); };
  bs.forEach((b, i) => b.onclick = () => hit(i)); onKey = k => { if (/^[1-4]$/.test(k)) hit(k - 1); };
}
const norm = s => s.toLowerCase().replace(/[’']/g, '').replace(/[-\s]+/g, ' ').trim();
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; let x = a.length, y = b.length; while (x > i && y > i && a[x - 1] === b[y - 1]) x--, y--; return x - i <= 1 && y - i <= 1; };
const img = w => pic(w) ? `<img class="pic" src="${pic(w)}" alt="">` : '';
const T = {
  intro(t) {
    const w = t.w; stage.innerHTML = `<p class="ask">Yangi so'z</p>${img(w)}<p class="big" lang="en">${esc(w.en)}</p><p style="font-size:22px">${esc(w.uz)}</p><div class="row"><button class="btn sun" id="a">Yodlayman</button><button class="btn" id="b">Buni bilaman</button><button class="btn" data-say="${esc(w.en)}">Eshitish</button></div>`;
    say(w.en); $('#a').onclick = () => next(); $('#b').onclick = () => { const i = G.q.findIndex(x => x.w === w && x.easy); if (i >= 0) G.q.splice(i, 1); next(); }; $('#a').focus({ preventScroll: true });
  },
  uz(t) { choices(t, 'uz', `<p class="ask">Tarjimasini tanlang</p><p class="big" lang="en">${esc(t.w.en)}</p>`); say(t.w.en); },
  en(t) { choices(t, 'en', `<p class="ask">Inglizchasini tanlang</p><p class="big">${esc(t.w.uz)}</p>`); },
  pic(t) { if (!pic(t.w)) return T.en(t); choices(t, 'en', `<p class="ask">Bu nima?</p>${img(t.w)}`); },
  listen(t) { if (!canSay()) return T.uz(t); choices(t, 'uz', `<p class="ask">Eshiting va ma'nosini toping</p><div class="row"><button class="btn sun" data-say="${esc(t.w.en)}">Yana eshitish</button></div>`); say(t.w.en); },
  spell(t) {  // harflardan yoki so'zlardan terish
    const w = t.w, ph = w.en.includes(' '), P = ph ? w.en.split(' ') : [...w.en]; let til = shuf(P); if (P.length > 1) for (let i = 0; i < 9 && til.join() === P.join(); i++) til = shuf(P);
    const got = []; stage.innerHTML = `<p class="ask">${ph ? "So'zlarni tartib bilan tering" : 'Harflardan yig\'ing'}</p><p class="big">${esc(w.uz)}</p><div class="slot" lang="en"></div><div class="tiles">${til.map((c, i) => `<button data-i="${i}">${esc(c)}</button>`).join('')}</div><div class="row"><button class="btn" id="bk">Oxirgisini o'chirish</button></div>`;
    const bs = $$('#stage .tiles button'), sl = $('#stage .slot'), draw = () => { sl.innerHTML = ph ? got.map(i => `<span>${esc(til[i])}</span>`).join('') : esc(got.map(i => til[i]).join('')); bs.forEach((b, i) => b.disabled = got.includes(i)); };
    const add = i => { if (locked || got.includes(i)) return; got.push(i); draw(); if (got.length === P.length) result(t, got.map(i => til[i]).join(ph ? ' ' : '') === w.en); };
    const back = () => { if (!locked) { got.pop(); draw(); } };
    bs.forEach((b, i) => b.onclick = () => add(i)); $('#bk').onclick = back;
    onKey = k => { if (k === 'Backspace') return back(); if (!ph && k.length === 1) { const i = til.findIndex((c, i) => c.toLowerCase() === k.toLowerCase() && !got.includes(i)); if (i >= 0) add(i); } };
  },
  type(t) {
    const w = t.w; stage.innerHTML = `<p class="ask">Inglizcha yozing. Birinchi harfi: <b>${esc(w.en[0])}</b>, ${w.en.replace(/[^a-z]/gi, '').length} ta harf</p><p class="big">${esc(w.uz)}</p><form><input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en" aria-label="Javob"><div class="row" style="margin-top:12px"><button class="btn sun">Tekshirish</button><button type="button" class="btn" id="idk">Bilmayman</button></div></form>`;
    const f = $('#stage form'), a = $('#ans'); a.focus({ preventScroll: true });
    f.onsubmit = e => { e.preventDefault(); const v = norm(a.value), c = norm(w.en); if (!v) return a.focus(); if (v === c) result(t, true); else if (c.length > 4 && near(v, c)) result(t, true, "Deyarli! To'g'ri yozilishi:"); else result(t, false); };
    $('#idk').onclick = () => result(t, false);
  },
  pairs(t) {
    const ws = t.ws, L = shuf(ws), R = shuf(ws); let a = null, left = ws.length;
    stage.innerHTML = `<p class="ask">Juftlarini toping</p><div class="opts">${L.map((x, i) => `<button class="opt" data-l="${i}" lang="en">${esc(x.en)}</button><button class="opt" data-r="${i}">${esc(R[i].uz)}</button>`).join('')}</div>`;
    $$('#stage .opt').forEach(b => b.onclick = () => {
      if (!G || b.classList.contains('gone')) return; const side = 'l' in b.dataset ? 'l' : 'r', w = side === 'l' ? L[b.dataset.l] : R[b.dataset.r]; if (side === 'l') say(w.en);
      if (!a || a.side === side) { if (a) a.b.classList.remove('sel'); a = { b, side, w }; b.classList.add('sel'); return; }
      const p = a; a = null; p.b.classList.remove('sel');
      if (p.w === w) { beep(true); [b, p.b].forEach(e => { e.classList.add('gone'); e.disabled = true; }); if (!--left) { G.cash += 2; next(300); } }
      else { beep(false); [b, p.b].forEach(e => { e.classList.add('no'); setTimeout(() => e.classList.remove('no'), 400); }); }
    });
  },
  chat(t) {
    const d = t.d, NAME = { M: 'Maya', T: 'Tom', L: 'Leo', R: 'Mrs. Reed', Y: 'Siz' }, COL = { M: '#ffdf3d', T: '#8fd0f5', L: '#6fe3bb', R: '#ffb59e' };
    stage.style.justifyContent = 'flex-start'; stage.innerHTML = `<p class="ask">${esc(d.scene)}</p><div class="chat"></div><div id="ca"></div>`;
    const box = $('#stage .chat'), ca = $('#ca'); let i = 0;
    const line = () => {
      if (!G) return; ca.innerHTML = ''; onKey = null;
      if (i === d.chat.length) { ca.innerHTML = '<button class="btn sun" id="cd">Kunni yakunlash</button>'; $('#cd').onclick = () => { stage.style.justifyContent = ''; next(); }; $('#cd').focus(); $('#cd').scrollIntoView({ block: 'nearest' }); return; }
      const [who, txt] = d.chat[i++], bits = txt.split(/\[(.*?)\]/), full = bits.join(''), n = NAME[who] || who, mine = who === 'Y';
      const m = document.createElement('div'); m.className = 'msg' + (mine ? ' me2' : '');
      m.innerHTML = (mine ? '' : `<span class="av" aria-hidden="true" style="background:${COL[who] || '#ffc4d0'}">${esc(n[0])}</span>`) + `<p lang="en"><small>${esc(n)}</small>${bits.map((b, k) => k % 2 ? `<span class="gap">${esc(find(d, b).uz)}</span>` : esc(b)).join('')}</p>`; box.append(m);
      const gaps = bits.filter((_, k) => k % 2); let g = 0;
      const ask = () => {
        if (g === gaps.length) { say(full, .95); ca.innerHTML = '<button class="btn sun" id="cn">Davom</button>'; $('#cn').onclick = line; $('#cn').focus(); $('#cn').scrollIntoView({ block: 'nearest' }); return; }
        const w = find(d, gaps[g]), o = shuf([w, ...others(w, 2, 'en')]); let first = true;
        ca.innerHTML = `<div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${o.map(x => `<button class="opt">${esc(x === w ? gaps[g] : x.en)}</button>`).join('')}</div>`;
        const bs = [...ca.querySelectorAll('button')], hit = k => { const b = bs[k]; if (!b || b.disabled) return; if (o[k] === w) { beep(true); if (first) { G.cash += 2; G.ok++; mark(w, true); } const s = m.querySelector('.gap'); s.className = 'fil'; s.textContent = gaps[g++]; ask(); } else { beep(false); b.classList.add('no'); b.disabled = true; if (first) { first = false; G.bad++; G.miss.add(w); mark(w, false); } } };
        bs.forEach((b, k) => b.onclick = () => hit(k)); onKey = k => { if (/^[1-3]$/.test(k)) hit(k - 1); }; ca.scrollIntoView({ block: 'nearest' });
      }; ask();
    }; line();
  }
};
const find = (d, en) => d.words.find(w => w.en.toLowerCase() === en.toLowerCase());
addEventListener('keydown', e => { if ($('#play').hidden) return; if (e.key === 'Escape') return close(); if (e.key === 'Tab') { const f = $$('#play button:not(:disabled),#play input').filter(x => x.offsetParent), i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); } return; } if (onKey && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== 'INPUT') onKey(e.key); });

const hard = w => { const n = w.en.length, sp = w.en.split(' ').length; const o = sp > 2 ? ['spell', 'spell', 'en'] : sp === 2 ? ['type', 'spell', 'en', 'listen'] : n <= 9 ? ['spell', 'type', 'listen'] : ['type', 'listen', 'en']; return { k: o[Math.random() * o.length | 0], w }; };
const easy = w => ({ k: pic(w) && Math.random() < .6 ? 'pic' : Math.random() < .5 ? 'uz' : 'en', w, easy: 1 });
function shift(n, s) {
  const d = DAYS[n - 1], ws = shuf(part(d, s)), again = did(n, s), q = [];
  for (let i = 0; i < ws.length; i += 3) { const g = ws.slice(i, i + 3); if (!again) g.forEach(w => q.push({ k: 'intro', w })); shuf(g).forEach(w => q.push(easy(w))); }
  q.push({ k: 'pairs', ws: ws.slice(0, 5) }); shuf(ws).forEach(w => q.push(hard(w))); if (s === 2) q.push({ k: 'chat', d });
  open(q, () => {
    const was = nDone(n); (S.d[n] = S.d[n] || [0, 0, 0])[s] = 1; let cash = G.cash + 10; const full = was < 3 && nDone(n) === 3; if (full) cash += 20;
    const more = nDone(n) < 3, wk = (n - 1) / 7 | 0, rent = full && n % 7 === 0 && !S.ex[wk], win = n === 78 && full;
    finish(cash, win ? "78-kun yakunlandi. Siz uddaladingiz!" : full ? `${n}-kun yakunlandi` : `${SM[s]} tugadi`, rent ? ['Ijara imtihoniga', () => exam(wk)] : more ? [SM[nextShift(n)], () => shift(n, nextShift(n))] : n < 78 ? [n + 1 + '-kunni boshlash', () => shift(n + 1, nextShift(n + 1))] : null);
  });
}
function finish(cash, title, nextB) {
  S.m += cash; save(); me(); const g = G, miss = [...g.miss], pct = g.ok + g.bad ? Math.round(100 * g.ok / (g.ok + g.bad)) : 100; $('#pb').style.width = '100%'; onKey = null;
  stage.innerHTML = `<p class="big">${title}</p><div class="rs"><span><b>+$${cash}</b>ishlab topildi</span><span><b>${pct}%</b>aniqlik</span></div>${miss.length ? `<div><p class="ask">Bularni yana ko'rib chiqing, takrorda chiqadi:</p><div class="wl" style="padding:0">${miss.map(w => wordRow(w)).join('')}</div></div>` : ''}<div class="row">${nextB ? `<button class="btn sun" id="nb">${nextB[0]}</button>` : ''}<button class="btn" id="hb">Xonaga qaytish</button></div>`;
  if (nextB) $('#nb').onclick = nextB[1]; $('#hb').onclick = () => { close(); go('uy'); }; ($('#nb') || $('#hb')).focus({ preventScroll: true });
}
function exam(w) {
  const ws = shuf(DAYS.slice(w * 7, w * 7 + 7).flatMap(d => shuf(d.words).slice(0, 3))).slice(0, 20);
  open(ws.map((x, i) => i % 2 ? hard(x) : { k: Math.random() < .5 ? 'uz' : 'en', w: x }), () => {
    const pass = G.miss.size <= 5, first = pass && !S.ex[w]; if (pass) S.ex[w] = 1;
    finish(G.cash + (first ? 60 : 0), pass ? "Mrs. Reed mamnun: ijara yopildi!" : `Hali erta: ${G.miss.size} ta xato. O'tish uchun ko'pi bilan 5 ta.`, pass ? null : ['Qayta topshirish', () => exam(w)]);
  });
}

// ---- Takror ----
function renderReview() {
  const n = due().length, seen = Object.keys(S.w).length; $('#rvGo').disabled = !n;
  $('#rvTxt').textContent = !seen ? "Hali so'z o'rganmadingiz. Birinchi smenadan keyin so'zlar bu yerga 1, 2, 4, 8, 16 va 32 kunlik oraliq bilan qaytadi." : n ? `Bugun ${n} ta so'z esdan chiqishga yaqin. Bir turda 15 tasi chiqadi.` : `Hozircha hammasi joyida. O'rganilgan ${seen} ta so'z o'z vaqtida qaytadi.`;
  const b = Object.keys(S.bad).filter(k => byId.has(k)).sort((a, b) => S.bad[b] - S.bad[a]).slice(0, 30).map(k => byId.get(k));
  $('#rvHard').innerHTML = b.length ? "<h3 style='margin-bottom:8px'>Eng ko'p adashgan so'zlaringiz</h3>" + b.map(w => wordRow(w)).join('') : '';
}
$('#rvGo').onclick = () => { const L = due().sort((a, b) => S.w[a.id][1] - S.w[b.id][1]).slice(0, 15); open(shuf(L).map(hard), () => { const n = due().length; finish(G.cash + 5, 'Takror tugadi', n ? ['Yana ' + Math.min(15, n) + ' ta', () => $('#rvGo').onclick()] : null); }); };

// ---- Lug'at ----
let lim = 60;
function renderDict() {
  const q = norm($('#q').value), k = s => norm(s), L = q ? W.filter(w => k(w.en).includes(q) || k(w.uz).includes(q)).sort((a, b) => (k(b.en).startsWith(q) || k(b.uz).startsWith(q)) - (k(a.en).startsWith(q) || k(a.uz).startsWith(q))) : W;
  $('#lgT').textContent = q ? `${L.length} ta so'z topildi` : `Lug'at: ${W.length} ta so'z va ibora`;
  $('#lgL').innerHTML = L.length ? L.slice(0, lim).map(w => wordRow(w, ` (${w.d}-kun)`)).join('') : "<p>Bunday so'z yo'q. Boshqacha yozib ko'ring.</p>"; $('#lgM').hidden = L.length <= lim;
}
$('#q').oninput = () => { lim = 60; renderDict(); }; $('#lgM').onclick = () => { lim += 60; renderDict(); };

// ---- Tungi taksi ----
const cv = $('#cv'), cx = cv.getContext('2d'); let X = null, raf = 0;
function taxiStop() { cancelAnimationFrame(raf); X = null; }
function taxiIntro() { taxiStop(); drawTaxi(null); over(`<h3 style="font-size:30px">Yo'lga tayyormisiz?</h3><p>Uchta jon bor, tezlik oshib boradi. ${Object.keys(S.w).length > 20 ? "Faqat o'rganilgan so'zlar chiqadi." : "Hozircha boshlang'ich kunlar so'zlari chiqadi."}</p>${S.hi ? `<p>Rekordingiz: <b>${S.hi}</b></p>` : ''}`, 'Haydash'); }
function over(h, b) { const o = $('#txOver'); o.innerHTML = h + `<button class="btn sun">${b}</button>`; o.hidden = false; o.querySelector('button.sun').onclick = taxiStart; }
function taxiStart() {
  const ok = w => w.en.length <= 13 && w.uz.length <= 34; let pool = Object.keys(S.w).map(k => byId.get(k)).filter(w => w && ok(w)); if (pool.length < 20) pool = W.filter(w => w.d <= 6 && ok(w));
  $('#txOver').hidden = true; X = { pool, lane: 1, x: 1, y: -.1, v: .2, sc: 0, hp: 3, road: 0, miss: [], fl: 0, last: 0 }; gate(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
}
function gate() { const w = X.pool[Math.random() * X.pool.length | 0]; X.w = w; X.o = shuf([w, ...others(w, 40, 'en').filter(x => x.en.length <= 13).slice(0, 2)]); while (X.o.length < 3) X.o.push(X.pool.find(x => !X.o.includes(x))); X.y = -.02; X.hit = 0; }
function tick(t) {
  if (!X) return; const dt = Math.min(.05, (t - (X.last || t)) / 1000); X.last = t; X.y += X.v * dt; X.road = (X.road + X.v * dt * 1.6) % 1; X.x += (X.lane - X.x) * Math.min(1, dt * 14); X.fl = Math.max(0, X.fl - dt);
  if (!X.hit && X.y > .74) { X.hit = 1; const g = X.o[X.lane] === X.w; beep(g); mark(X.w, g); say(X.w.en); X.good = g; X.fl = .5; if (g) { X.sc++; X.v = Math.min(.5, X.v + .008); } else { X.hp--; X.miss.push(X.w); } }
  if (X.y > 1.02) { if (X.hp <= 0) return taxiEnd(); gate(); }
  drawTaxi(X); raf = requestAnimationFrame(tick);
}
function taxiEnd() { const x = X; X = null; const rec = x.sc > S.hi; if (rec) S.hi = x.sc; S.m += x.sc; save(); me(); over(`<h3 style="font-size:32px">${rec ? 'Yangi rekord: ' : ''}${x.sc} ta manzil</h3><p>+$${x.sc} ishlab topdingiz.</p><p>${x.miss.map(w => `<b>${esc(w.en)}</b>: ${esc(w.uz)}`).join('<br>')}</p>`, 'Yana haydash'); }
const move = d => { if (X && !X.hit) X.lane = Math.max(0, Math.min(2, X.lane + d)); };
addEventListener('keydown', e => { if (!X) return; if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } });
cv.onpointerdown = e => { if (X && !X.hit) { const r = cv.getBoundingClientRect(); X.lane = Math.max(0, Math.min(2, Math.floor((e.clientX - r.left) / r.width * 3))); } };
document.addEventListener('visibilitychange', () => { if (X) X.last = 0; });
function fit(t, max, size, x, y) { let s = size; do { cx.font = `800 ${s}px Figtree,system-ui,sans-serif`; } while (cx.measureText(t).width > max && --s > 9); cx.fillText(t, x, y); }
function drawTaxi(g) {
  const r = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth || 500, h = cv.clientHeight || 620; if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
  cx.setTransform(r, 0, 0, r, 0, 0); cx.textAlign = 'center'; cx.textBaseline = 'middle'; const L = w / 3;
  cx.fillStyle = '#3b2a33'; cx.fillRect(0, 0, w, h); cx.fillStyle = '#ffc4d0'; for (let k = 1; k < 3; k++) for (let i = -1; i < 8; i++) cx.fillRect(k * L - 3, ((i + (g ? g.road * 7 % 1 : 0)) / 7) * h, 6, h / 14);
  if (!g) return;
  g.o.forEach((o, i) => { const y = g.y * h, right = g.hit && o === g.w, wrong = g.hit && i === g.lane && o !== g.w; cx.fillStyle = right ? '#6fe3bb' : wrong ? '#ff4d6d' : '#fff'; cx.beginPath(); cx.roundRect(i * L + 7, y - 27, L - 14, 54, 10); cx.fill(); cx.fillStyle = '#3a0719'; fit(o.en, L - 26, 21, i * L + L / 2, y + 1); });
  const x = (g.x + .5) * L, y = h * .84, c = Math.min(62, L * .5); cx.save(); cx.translate(x, y); cx.rotate((g.lane - g.x) * .18);
  cx.fillStyle = 'rgba(255,243,176,.22)'; cx.beginPath(); cx.moveTo(-c * .4, -c * .8); cx.lineTo(-c * .9, -c * 2.6); cx.lineTo(c * .9, -c * 2.6); cx.lineTo(c * .4, -c * .8); cx.fill();
  cx.fillStyle = '#1b0a12'; for (const [a, b] of [[-.56, -.62], [.42, -.62], [-.56, .3], [.42, .3]]) cx.fillRect(a * c, b * c, c * .14, c * .34);
  cx.fillStyle = '#ffdf3d'; cx.beginPath(); cx.roundRect(-c / 2, -c * .86, c, c * 1.72, c * .24); cx.fill(); cx.fillStyle = '#2b1140'; cx.beginPath(); cx.roundRect(-c * .38, -c * .44, c * .76, c * .32, 5); cx.roundRect(-c * .36, c * .4, c * .72, c * .2, 5); cx.fill();
  cx.fillStyle = '#fff'; cx.fillRect(-c * .3, -.02 * c, c * .6, c * .24); cx.fillStyle = '#3a0719'; cx.font = `800 ${c * .2}px Figtree,sans-serif`; cx.fillText('TAXI', 0, c * .11); cx.fillStyle = '#fff3b0'; cx.fillRect(-c * .42, -c * .86, c * .2, c * .1); cx.fillRect(c * .22, -c * .86, c * .2, c * .1); cx.restore();
  cx.fillStyle = '#8a1538'; cx.fillRect(0, 0, w, 78); cx.fillStyle = '#ffdf3d'; fit(g.w.uz, w - 24, 26, w / 2, 28); cx.fillStyle = '#fff'; cx.font = '600 16px Figtree,sans-serif'; cx.textAlign = 'left'; cx.fillText('Manzil: ' + g.sc, 12, 60); cx.textAlign = 'right'; cx.fillText('Jon: ' + g.hp, w - 12, 60);
}
me(); route();
}
