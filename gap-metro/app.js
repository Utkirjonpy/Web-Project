{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const md = s => esc(s).replace(/\*([^*]+)\*/g, '<b lang="en">$1</b>');
const shuf = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const byId = Object.fromEntries(STATIONS.map(s => [s.id, s]));
const inkOn = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) > 135 ? '#0b2a32' : '#fff'; };
const css = L => `--c:${L.color};--t:${inkOn(L.color)}`;

/* ---------- xotira ---------- */
const KEY = 'gapmetro1';
let P = { xp: 0, streak: 0, last: '', st: {}, term: {}, tab: {}, lost: [], ex: 0 };
try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const day = (d = 0) => { const t = new Date(); t.setDate(t.getDate() + d); return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate(); };
function gain(n) { P.xp += n; if (P.last !== day()) { P.streak = P.last === day(-1) ? P.streak + 1 : 1; P.last = day(); } save(); me(); }
const RANKS = [[0, "Yo'lovchi"], [300, 'Doimiy yo\'lovchi'], [1000, 'Nazoratchi'], [2500, 'Mashinist'], [5000, 'Dispetcher'], [9000, "Metro boshlig'i"]];
function me() {
  const live = P.last === day() || P.last === day(-1) ? P.streak : 0;
  $('#me').innerHTML = `<span><b>${RANKS.filter(r => P.xp >= r[0]).pop()[1]}</b></span><span><b>${P.xp}</b> ball</span><span><b>${live}</b> kun ketma-ket</span>`;
  $('#lostn').textContent = P.lost.length ? `(${P.lost.length})` : '';
}

/* ---------- ovoz ---------- */
const syn = window.speechSynthesis; let voice = null;
const pick = () => { const v = syn ? syn.getVoices().filter(v => /^en/i.test(v.lang)) : []; voice = v.find(v => /en.US/i.test(v.lang)) || v[0] || null; };
if (syn) { pick(); syn.addEventListener && syn.addEventListener('voiceschanged', pick); }
function say(t) { if (!syn || !voice) return; syn.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = voice; u.lang = voice.lang; u.rate = .92; syn.speak(u); }
let ac; function beep(ok) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    (ok ? [660, 880] : [220, 170]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .17); });
  } catch (e) {} }
const SAY = t => `<button class="say" data-say="${esc(t)}" aria-label="Tinglash"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9zM16 8q3 4 0 8l1.500 1.500q5-5.500 0-11z"/></svg></button>`;

/* ---------- ko'rinishlar ---------- */
let view = 'map', G = null;
function show(v) { view = v; $$('.view').forEach(e => e.hidden = e.id !== v); scrollTo(0, 0); }
function nav(k) { $$('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.go === k)); }
function route() {
  stop();
  const h = location.hash.slice(1);
  if (h.startsWith('b-') && byId[h.slice(2)]) return station(byId[h.slice(2)]);
  if (h === 'jadvallar') return tables();
  if (h.startsWith('jadval-')) { const t = TABLES.find(t => 'jadval-' + t.id === h); if (t) return table(t); }
  if (h === 'ekspress') return expIntro();
  if (h === 'topilma') return lost();
  map();
}
const go = h => { if (location.hash.slice(1) === h) route(); else location.hash = h; };

const nextSt = () => STATIONS.find(s => !P.st[s.id]) || STATIONS.reduce((a, b) => P.st[b.id] < P.st[a.id] ? b : a);
function map() {
  show('map'); nav('map'); me();
  const n = nextSt(), L = LINES[n.line];
  $('#next').style.cssText = css(L);
  $('#next').innerHTML = `<small>${Object.keys(P.st).length ? 'Keyingi bekat' : 'Birinchi bekat'}, ${esc(L.name)} yo'nalishi</small><h2 lang="en">${esc(n.en)}</h2><p style="margin:0">${esc(n.uz)}</p><button class="btn hot" data-go="b-${n.id}">Bekatga borish</button>`;
  drawMap();
}
function drawMap() {
  const q = $('#q').value.trim().toLowerCase().replace(/[‘’ʻ`]/g, "'");
  const h = LINES.map((L, i) => {
    const hit = !q || L.name.toLowerCase().includes(q), st = L.st.filter(s => hit || (s.en + ' ' + s.uz + ' ' + s.id).toLowerCase().includes(q));
    if (!st.length) return '';
    return `<section class="ln" style="${css(L)}"><h3><i>${i + 1}</i>${esc(L.name)}<span>${L.st.filter(s => P.st[s.id]).length} / ${L.st.length}</span></h3><ol>${st.map(s => `<li class="${P.st[s.id] ? 'done' : ''}"><button data-go="b-${s.id}"><i class="dot"></i><span><b lang="en">${esc(s.en)}</b><em>${esc(s.uz)}</em></span>${P.st[s.id] ? `<span class="stars" aria-label="${P.st[s.id]} yulduz">${'★'.repeat(P.st[s.id])}</span>` : ''}</button></li>`).join('')}${q ? '' : `<li class="term ${P.term[i] >= 80 ? 'done' : ''}"><button data-term="${i}"><i class="dot"></i><span><b>Yo'nalish imtihoni</b><em>15 savol${P.term[i] ? `, eng yaxshi natija ${P.term[i]}%` : ''}</em></span></button></li>`}</ol></section>`;
  }).join('');
  $('#lines').innerHTML = h; $('#noq').hidden = !!h;
}
$('#q').addEventListener('input', drawMap);

function station(s) {
  const L = LINES[s.line]; show('station'); nav(''); me();
  $('#sbody').innerHTML = `<div class="band" style="${css(L)}"><div class="wrap"><button data-go="map">${esc(L.name)} yo'nalishi</button><h1 lang="en">${esc(s.en)}</h1><p>${esc(s.uz)}</p></div></div>
  <div class="wrap two"><section><h2>Qoida</h2><ul class="rules">${s.rules.map(r => `<li class="${r.f ? 'f' : ''}">${md(r.t)}</li>`).join('')}</ul></section>
  <section><h2>Misollar</h2><ul class="exs">${s.ex.map(x => `<li>${SAY(x.en)}<div><b lang="en">${esc(x.en)}</b><span>${esc(x.uz)}</span></div></li>`).join('')}</ul>
  <h2>Ko'p uchraydigan xatolar</h2><div class="badl">${s.bad.map(b => `<p lang="en"><s>${esc(b.w)}</s><br><b>${esc(b.r)}</b><span lang="uz">${esc(b.why)}</span></p>`).join('')}</div></section></div>
  <div class="go"><div class="wrap"><button class="btn hot" data-ride="${s.id}">Poyezdga chiqish</button><button class="btn" data-go="map">Xarita</button></div></div>`;
}

/* ---------- savollar ---------- */
const norm = s => s.replace(/[.,!?;:]+$/, '');
function diff(b) { const a = b.w.split(' '), c = b.r.split(' '); if (a.length !== c.length) return -1; const d = a.map((x, i) => x !== c[i] ? i : -1).filter(i => i >= 0); return d.length === 1 ? d[0] : -1; }
const canBuild = x => { const n = x.en.split(' ').length; return n > 3 && n < 11 && !/[.?!"].+/.test(x.en); };
// kalit: tur:bekat:raqam — topilmalarda saqlanadi
function mk(key) {
  const [k, id, i] = key.split(':'), s = byId[id]; if (!s) return null;
  if (k === 'g') { const g = s.gaps[i]; return g && { key, s, k, g, full: g.s.replace('___', g.a === 'Ø' ? '' : g.a).replace(/\s+/g, ' ').trim(), why: s.rules[0].t }; }
  if (k === 'x') { const b = s.bad[i]; return b && { key, s, k, b, full: b.r, why: b.why, at: diff(b) }; }
  const x = s.ex[i]; return x && { key, s, k, x, full: x.en, why: x.uz };
}
const all = (s, k) => (k === 'g' ? s.gaps : k === 'x' ? s.bad : s.ex).map((_, i) => `${k}:${s.id}:${i}`);
function ride(s) {
  const b = shuf(all(s, 'b').filter(k => canBuild(s.ex[k.split(':')[2]]))), ex = shuf(all(s, 't')), g = shuf(all(s, 'g'));
  const l = voice ? ['l' + ex[1].slice(1)] : [];
  const mix = [g[0], ex[0], ...shuf([...g.slice(1), ...b.slice(0, 2), ...all(s, 'x').slice(0, 2), ...l])];
  start({ title: s.en, L: LINES[s.line], qs: mix.map(mk), back: 'b-' + s.id, done: r => { const st = r >= .9 ? 3 : r >= .7 ? 2 : 1; P.st[s.id] = Math.max(P.st[s.id] || 0, st); return { st, next: STATIONS[STATIONS.indexOf(s) + 1] }; } });
}
function term(i) {
  const L = LINES[i], pool = L.st.flatMap(s => [...all(s, 'g'), ...all(s, 'x')]);
  start({ title: L.name + " imtihoni", L, exam: 1, qs: shuf(pool).slice(0, 15).map(mk), back: 'map', done: r => { const p = Math.round(r * 100); P.term[i] = Math.max(P.term[i] || 0, p); return { st: p >= 95 ? 3 : p >= 80 ? 2 : p >= 60 ? 1 : 0, note: p >= 80 ? "Imtihondan o'tdingiz." : "O'tish uchun 80% kerak. Xatolar Topilmalar bo'limida kutib turadi." }; } });
}
function lost() {
  P.lost = P.lost.filter(mk); save(); show('page'); nav('topilma'); me();
  const by = {}; P.lost.forEach(k => { const s = k.split(':')[1]; by[s] = (by[s] || 0) + 1; });
  $('#pbody').innerHTML = `<h1>Topilmalar byurosi</h1>` + (P.lost.length ? `<p>Xato qilgan savollaringiz shu yerda saqlanadi. To'g'ri javob bersangiz, savol ro'yxatdan chiqadi.</p><div class="bar"><button class="btn hot" id="fix">${Math.min(12, P.lost.length)} ta savolni takrorlash</button></div><div class="tl">${Object.entries(by).map(([s, n]) => `<button data-go="b-${s}"><span><b lang="en">${esc(byId[s].en)}</b>${esc(byId[s].uz)}</span><b>${n}</b></button>`).join('')}</div>` : `<p>Hozircha bo'sh. Mashqda xato qilsangiz, savol shu yerga tushadi va uni keyin takrorlay olasiz.</p><button class="btn hot" data-go="map">Xaritaga o'tish</button>`);
  const f = $('#fix'); if (f) f.onclick = () => start({ title: 'Takrorlash', L: { color: '#ff6a2b' }, qs: shuf(P.lost).slice(0, 12).map(mk), back: 'topilma', done: r => ({ st: r >= .9 ? 3 : r >= .7 ? 2 : 1 }) });
}

/* ---------- jadvallar ---------- */
const clean = s => s.replace(/\[.*?\]|\(.*?\)/g, '').split('/').map(x => x.trim().toLowerCase()).filter(Boolean);
const clash = (a, b) => { const A = clean(a), B = clean(b); return A.length && B.length ? A.some(x => B.includes(x)) : a === b; };
const PREP_OK = { good: 'for with to', bad: 'for', disappointed: 'in by about', excited: 'by at for', tired: 'from', ready: 'to with', similar: 'in', listen: 'for in', wait: 'on in with', relationship: 'to of', damage: 'from of in', increase: 'of on', need: 'of to', advantage: 'to in for', believe: 'of', succeed: 'at with', demand: 'of on', photo: 'for from', suffer: 'with', consist: 'in', solution: 'for of', reason: 'of to with', apologize: 'to', belong: 'with in on', famous: 'in', responsible: 'to', jealous: 'about', afraid: 'for', concentrate: 'in', aware: '', interested: '', married: '', full: '', proud: '' };
const PL = { fish: ['fishs', 'fishies', 'feesh'], cactus: ['cactas', 'cactuss', 'cactum'], person: ['peoples', 'persones', 'personen'], phenomenon: ['phenomenas', 'phenomenones', 'phenomenum'] };
function tq(t, r, a) {
  const [qi, ai, label] = a, ans = r[ai]; let w = [];
  if (t.id === 'irregular' && ai && qi === 0) {
    const v = r[0], reg = /e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed';
    w = [r[3 - ai], v]; if (!/^(hang|shine|light|lie|be|show)$/.test(v)) w.push(reg);
  }
  if (t.id === 'plurals') { const s = r[0]; w = PL[s] || [s + 's', s + 'es', s, s + 'en']; }
  const same = t.rows.filter(x => x[qi] === r[qi]).map(x => x[ai]);
  w = [...w, ...shuf(t.rows.map(x => x[ai]))].filter((x, i, A) => !clash(x, ans) && !same.includes(x) && A.indexOf(x) === i);
  if (t.id === 'adj-prep') w = w.filter(x => !(PREP_OK[r[0]] || '').split(' ').includes(x));
  const uniq = []; for (const x of w) if (!uniq.some(u => clash(u, x))) uniq.push(x);
  const hint = t.id === 'irregular' && qi === 0 ? r[3] : t.id === 'adj-prep' || t.id === 'patterns' || t.id === 'plurals' ? r[2] : '';
  return { k: 'q', label, q: r[qi], hint, a: ans, o: shuf([ans, ...uniq.slice(0, 3)]), full: r.join('  |  '), why: '' };
}
function tables() {
  show('page'); nav('jadvallar'); me();
  $('#pbody').innerHTML = `<h1>Jadvallar</h1><p>Yodlash kerak bo'lgan ro'yxatlar. Har birini ko'rib chiqing, keyin 12 savollik mashqda sinang.</p><div class="tl">${TABLES.map(t => `<button data-go="jadval-${t.id}"><span><b>${esc(t.t)}</b>${esc(t.d)}</span><span>${P.tab[t.id] ? P.tab[t.id] + '%' : t.rows.length + ' ta'}</span></button>`).join('')}</div>`;
}
function table(t) {
  show('page'); nav('jadvallar'); me();
  $('#pbody').innerHTML = `<h1>${esc(t.t)}</h1><p>${esc(t.d)}</p><div class="bar"><button class="btn hot" id="tgo">12 savollik mashq</button><input id="tf" type="search" placeholder="Jadvaldan qidirish" aria-label="Jadvaldan qidirish"><button class="btn" data-go="jadvallar">Hamma jadvallar</button></div><table><thead><tr>${t.h.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
  const draw = () => { const q = $('#tf').value.trim().toLowerCase(); $('#pbody tbody').innerHTML = t.rows.filter(r => r.join(' ').toLowerCase().includes(q)).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${t.h.length}">Hech narsa topilmadi.</td></tr>`; };
  $('#tf').oninput = draw; draw();
  $('#tgo').onclick = () => start({ title: t.t, L: { color: '#0b6470' }, back: 'jadval-' + t.id, qs: shuf(t.rows).slice(0, 12).map((r, i) => tq(t, r, t.ask[i % t.ask.length])), done: r => { P.tab[t.id] = Math.max(P.tab[t.id] || 0, Math.round(r * 100)); return { st: r >= .9 ? 3 : r >= .7 ? 2 : 1 }; } });
}

/* ---------- mashq ---------- */
function start(o) {
  G = Object.assign(o, { i: 0, ok: 0, n: o.qs.length, combo: 0, pts: 0, miss: [], again: 0 });
  show('game'); nav(''); $('#game').style.setProperty('--c', o.L.color); $('#rail').hidden = false; ask();
}
function stop() { if (G && G.tm) clearInterval(G.tm); G = null; if (syn) syn.cancel(); }
function rail() { const p = G.i / G.qs.length * 100; $('#rail i').style.width = p + '%'; $('#rail svg').style.left = p + '%'; $('#combo').textContent = G.combo > 1 ? '×' + Math.min(G.combo, 5) : ''; }
const opts = (o, one) => `<div class="opts ${one ? 'one' : ''}">${o.map((x, i) => `<button class="opt" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
function ask() {
  const q = G.q = G.qs[G.i]; G.locked = 0; $('#fb').innerHTML = ''; rail();
  const near = q.s && LINES[q.s.line].st.flatMap(s => s.ex.map(x => x.en)); let h;
  const three = () => shuf([q.x.en, ...shuf([...q.s.ex.map(x => x.en).filter(e => e !== q.x.en)]).slice(0, 1), ...shuf(near.filter(e => !q.s.ex.some(x => x.en === e))).slice(0, 1)]);
  if (q.k === 'g') { q.a = q.g.a; h = `<p class="k">Bo'sh joyga mosini tanlang${q.g.o.includes('Ø') ? ' (Ø — artikl kerak emas)' : ''}</p><p class="big" lang="en">${esc(q.g.s).replace('___', '<u>&nbsp;</u>')}</p>${opts(shuf(q.g.o))}`; }
  else if (q.k === 'q') h = `<p class="k">${esc(q.label)}</p><p class="big">${esc(q.q)}${q.hint ? ` <span class="k" style="font-size:20px">${esc(q.hint)}</span>` : ''}</p>${opts(q.o)}`;
  else if (q.k === 't') { q.a = q.x.en; h = `<p class="k">Inglizchasi qaysi?</p><p class="big">${esc(q.x.uz)}</p>${opts(three(), 1)}`; }
  else if (q.k === 'l') { q.a = q.x.en; h = `<p class="k">Tinglang va eshitgan gapingizni tanlang</p><div>${SAY(q.x.en)}</div>${opts(three(), 1)}`; setTimeout(() => say(q.x.en), 250); }
  else if (q.k === 'x' && q.at >= 0) { q.a = String(q.at); h = `<p class="k">Bitta so'z xato. Uni bosing</p><div class="tap" lang="en">${q.b.w.split(' ').map((w, i) => `<button class="opt" data-v="${i}">${esc(w)}</button>`).join('')}</div>`; }
  else if (q.k === 'x') { q.a = q.b.r; h = `<p class="k">Qaysi gap to'g'ri?</p>${opts(shuf([q.b.w, q.b.r]), 1)}`; }
  else {
    const w = norm(q.x.en).split(' '); q.w = w; q.put = []; q.sh = shuf(w.map((_, i) => i).slice(1));
    h = `<p class="k">So'zlardan gap tuzing</p><p class="big" style="font-size:26px">${esc(q.x.uz)}</p><div class="tray" id="tray" lang="en"></div><div class="tiles" id="tiles" lang="en">${q.sh.map(i => `<button class="w" data-w="${i}">${esc(w[i])}</button>`).join('')}</div><button class="btn hot" id="chk" disabled style="align-self:start">Tekshirish</button>`;
  }
  $('#qa').className = 'wrap qa'; $('#qa').innerHTML = h; if (q.k === 'b') tray();
}
function tray() {
  const q = G.q; $('#tray').innerHTML = `<span class="w fix">${esc(q.w[0])}</span>` + q.put.map(i => `<button class="w" data-un="${i}">${esc(q.w[i])}</button>`).join('');
  $$('#tiles .w').forEach(b => { const u = q.put.includes(+b.dataset.w); b.classList.toggle('used', u); b.disabled = u; });
  $('#chk').disabled = q.put.length < q.w.length - 1;
}
function answer(v, el) {
  if (!G || G.locked) return; G.locked = 1; const q = G.q, ok = v === q.a; beep(ok);
  $$('#qa button:not(.say)').forEach(b => { b.disabled = true; if (b.dataset.v === q.a) b.classList.add('y'); }); if (!ok && el) el.classList.add('n');
  const u = $('#qa .big u'); if (u) u.textContent = q.a;
  if (ok) { G.combo++; const p = 10 * Math.min(G.combo, 5) / (q.re ? 2 : 1) | 0; G.pts += p; if (!q.re) G.ok++; gain(p); if (q.key) P.lost = P.lost.filter(k => k !== q.key || q.re); }
  else { G.combo = 0; if (!q.re) G.miss.push(q); if (q.key && !P.lost.includes(q.key)) P.lost.push(q.key); if (!G.exam && !q.re) G.qs.push(Object.assign({}, q, { re: 1 })); }
  save(); me(); G.i++; rail(); G.i--;
  $('#fb').innerHTML = `<div class="fb ${ok ? '' : 'bad'}"><div class="wrap">${q.k === 'q' ? '' : SAY(q.full)}<div class="tx"><h3>${ok ? (G.combo > 2 ? `To'g'ri, ketma-ket ${G.combo} ta!` : "To'g'ri!") : 'Xato'}</h3><p><b lang="en">${esc(q.full)}</b></p>${q.why && (!ok || q.k === 'x' || q.k === 'l') ? `<p>${md(q.why)}</p>` : ''}</div><button class="btn hot" id="nx">Davom etish</button></div></div>`;
  $('#nx').focus({ preventScroll: true }); $('#fb').scrollIntoView({ block: 'nearest' });
}
function nextQ() { if (!G || !G.locked) return; G.i++; G.i < G.qs.length ? ask() : finish(); }
function finish() {
  const r = G.ok / G.n, d = G.done(r), g = G; save(); me(); $('#fb').innerHTML = ''; $('#combo').textContent = '';
  $('#qa').className = 'wrap qa end';
  $('#qa').innerHTML = `<div class="st" aria-label="${d.st} yulduz">${'★'.repeat(d.st)}${'☆'.repeat(3 - d.st)}</div><h1>${r >= .9 ? "Zo'r natija" : r >= .7 ? 'Bekatga yetdingiz' : "Yo'l oxirigacha bosildi"}</h1><p>${G.n} savoldan ${G.ok} tasi birinchi urinishda to'g'ri. +${G.pts} ball.${d.note ? ' ' + d.note : ''}</p>${G.miss.length ? `<ul>${G.miss.map(q => `<li lang="en"><b>${esc(q.full)}</b></li>`).join('')}</ul>` : ''}<div class="row">${d.next ? `<button class="btn hot" data-go="b-${d.next.id}">Keyingi: ${esc(d.next.en)}</button>` : ''}<button class="btn" data-go="${g.back}">${g.back === 'map' ? 'Xarita' : 'Orqaga'}</button>${g.back !== 'map' ? '<button class="btn" data-go="map">Xarita</button>' : ''}</div>`;
  G = { over: 1, back: g.back }; scrollTo(0, 0);
}

/* ---------- ekspress 60 ---------- */
function expIntro() {
  show('page'); nav('ekspress'); me();
  $('#pbody').innerHTML = `<h1>Ekspress 60</h1><p>60 soniya. Gap chiqadi: grammatikasi to'g'rimi yoki xatomi? Har uch ketma-ket to'g'ri javob vaqtga 2 soniya qo'shadi. ${Object.keys(P.st).length >= 6 ? "Savollar siz o'tgan bekatlardan olinadi." : "6 ta bekatdan o'tsangiz, savollar faqat o'zingiz o'rgangan mavzulardan chiqadi."}</p>${P.ex ? `<p><b>Rekordingiz: ${P.ex}</b></p>` : ''}<button class="btn hot" id="ego">Boshlash</button>`;
  $('#ego').onclick = express;
}
function express() {
  const own = STATIONS.filter(s => P.st[s.id]), src = own.length >= 6 ? own : STATIONS;
  const pool = shuf(src.flatMap(s => s.bad)); let i = 0, n = 0, c = 0, left = 60, cur, lock = 0; const miss = [];
  G = { back: 'ekspress', exp: 1 }; show('game'); nav(''); $('#game').style.setProperty('--c', '#ff6a2b'); $('#rail').hidden = true; $('#combo').textContent = '';
  const mine = G;
  $('#fb').innerHTML = ''; $('#qa').className = 'wrap qa';
  $('#qa').innerHTML = `<p class="clock" id="ck">60</p><p class="big" id="es" lang="en" style="min-height:3.8em"></p><p id="ew" style="min-height:3em" aria-live="polite"></p><div class="opts"><button class="opt" data-e="1">To'g'ri</button><button class="opt" data-e="0">Xato</button></div>`;
  const nx = () => { if (G !== mine) return; lock = 0; const b = pool[i++ % pool.length], g = Math.random() < .5; cur = { b, g }; $('#es').textContent = g ? b.r : b.w; $('#ew').textContent = ''; };
  mine.e = v => { if (lock) return; lock = 1; const ok = v === cur.g; beep(ok);
    if (ok) { n++; c++; if (c % 3 === 0) left += 2; } else { c = 0; miss.push(cur.b); $('#ew').innerHTML = `<b style="color:var(--no)">${esc(cur.b.r)}</b> — ${esc(cur.b.why)}`; }
    $('#combo').textContent = n; setTimeout(nx, ok ? 180 : 1900); };
  nx();
  mine.tm = setInterval(() => { left--; if ($('#ck')) $('#ck').textContent = left; if (left > 0) return; clearInterval(mine.tm); const rec = n > P.ex; if (rec) P.ex = n; gain(n * 5);
    $('#qa').className = 'wrap qa end'; $('#combo').textContent = ''; $('#qa').innerHTML = `<h1>${n} ta to'g'ri</h1><p>${rec ? 'Yangi rekord! ' : `Rekord: ${P.ex}. `}+${n * 5} ball.</p>${miss.length ? `<ul>${[...new Set(miss)].map(b => `<li><b lang="en">${esc(b.r)}</b><br>${esc(b.why)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="btn hot" id="ea">Yana bir marta</button><button class="btn" data-go="map">Xarita</button></div>`; $('#ea').onclick = express; G = { over: 1, back: 'ekspress' };
  }, 1000);
}

/* ---------- hodisalar ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.say) return say(d.say); if (d.go) return go(d.go);
  if (d.ride) return ride(byId[d.ride]); if (d.term) return term(+d.term);
  if (b.id === 'quit') return go(G ? G.back : 'map'); if (b.id === 'nx') return nextQ();
  if (d.e && G && G.e) return G.e(d.e === '1');
  if (d.v !== undefined) return answer(d.v, b);
  if (G && G.q && !G.locked) {
    if (d.w) { G.q.put.push(+d.w); tray(); } else if (d.un) { G.q.put = G.q.put.filter(i => i !== +d.un); tray(); }
    else if (b.id === 'chk') { const q = G.q; q.a = q.w.join(' '); answer([0, ...q.put].map(i => q.w[i]).join(' ')); }
  }
});
document.addEventListener('keydown', e => {
  if (view !== 'game' || !G || e.target.tagName === 'INPUT') return;
  if (/^[1-9]$/.test(e.key)) { const b = $$('#qa .opt')[e.key - 1]; if (b && !b.disabled) b.click(); }
});
addEventListener('hashchange', route);

/* poyezd rasmi */
$('#cars').innerHTML = [0, 1, 2, 3].map(i => { const x = 40 + i * 640, f = i === 0;
  const face = (cx, h, c, s) => `<g><path d="M${cx - 26} 112q0-34 26-34t26 34z" fill="${c}"/><circle cx="${cx}" cy="62" r="17" fill="${s}"/><path d="M${cx - 18} 62q-2-22 18-22t18 22q-6-12-18-12t-18 12z" fill="${h}"/></g>`;
  const win = (wx, w, p) => `<svg x="${wx}" y="0" width="${w}" height="112" viewBox="${wx} 0 ${w} 112"><rect x="${wx}" y="34" width="${w}" height="78" fill="#ffe9b0"/>${p}</svg>`;
  return `<path d="M${x + (f ? 60 : 0)} 12H${x + 620}V162H${x}${f ? `V110Q${x + 8} 30 ${x + 60} 12` : 'V12'}Z" fill="#f3f7f7"/><path d="M${x} 126h620v18H${x}z" fill="#ff6a2b"/><path d="M${x} 162h620v10H${x}z" fill="#24464e"/>` +
    (f ? `<path d="M${x + 14} 108Q${x + 22} 42 ${x + 62} 30h22v78z" fill="#0b2a32"/><circle cx="${x + 18}" cy="152" r="8" fill="#ffd23e"/>` : win(x + 20, 80, face(x + 58, '#2b1a12', '#7b3f98', '#e2b08c'))) +
    win(x + 190, 130, face(x + 226, '#1d1410', '#00843d', '#d9a07a') + face(x + 284, '#5a2d16', '#0072ce', '#f0c4a0')) + win(x + 420, 110, face(x + 474, '#111', '#c1007c', '#c98d66')) +
    [x + 110, x + 340, x + 545].map(dx => `<path d="M${dx} 26h60v136h-60z" fill="#d5e2e3"/><path d="M${dx + 29} 26h2v136h-2z" fill="#24464e"/><path d="M${dx + 7} 40h17v62h-17zM${dx + 36} 40h17v62h-17z" fill="#0b6470"/>`).join('');
}).join('');
route();
}
