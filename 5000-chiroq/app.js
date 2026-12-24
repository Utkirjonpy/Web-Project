// 5000 chiroq: asosiy qism (holat, shahar, dars, takror, lug'at, kitob)
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rnd = n => Math.floor(Math.random() * n);
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayNo = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const M = $("#m"), KEY = "chiroq5000", KKEY = "chiroq5000-kitob";
const nf = n => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

let W = [], ID = new Map(), AS = new Map(), CH = [];           // so'zlar, assotsiatsiyalar, boblar
let S = { w: {}, n: {}, xp: 0, st: [0, 0], best: {}, goal: 20, d: [0, 0], b: 0 };
const GAP = [0, 1, 4, 10, 25, 60];                              // takrorlash oralig'i, kun ("96 soat qoidasi" ikkinchi qadamda)

/* ---------- saqlash ---------- */
function load() { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.w) S = { ...S, ...x }; } catch { } }
let cloud = null, sT = 0;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
  if (cloud) { clearTimeout(sT); sT = setTimeout(() => cloud.set({ json: JSON.stringify(S) }).catch(() => { }), 2500); }
}
function merge(o) {
  for (const k in o.w || {}) { const a = S.w[k], b = o.w[k]; if (!a || b[2] > a[2] || (b[2] === a[2] && b[0] > a[0])) S.w[k] = b; }
  S.n = { ...o.n, ...S.n }; S.xp = Math.max(S.xp, o.xp || 0);
  if (o.st && o.st[0] > S.st[0]) S.st = o.st; else if (o.st && o.st[0] === S.st[0]) S.st[1] = Math.max(S.st[1], o.st[1]);
  if (o.d && o.d[0] > S.d[0]) S.d = o.d; else if (o.d && o.d[0] === S.d[0]) S.d[1] = Math.max(S.d[1], o.d[1]);
  for (const k in o.best || {}) if (!(k in S.best) || (k.startsWith("t:") ? o.best[k] < S.best[k] : o.best[k] > S.best[k])) S.best[k] = o.best[k];
}
async function connect() {                                      // claude.ai ichida natija hisobingizda ham saqlanadi
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.collection("data/users/" + id).doc("holat"), sn = await ref.get();
    if (!sn.exists && sn.metadata?.fromCache) return;
    if (sn.exists) { merge(JSON.parse(sn.data().json)); if (!VIEW || VIEW === "shahar") route(); }
    cloud = ref; save();
  } catch { }
}

/* ---------- so'z holati ---------- */
const lvl = id => S.w[id]?.[0] || 0;
const litN = () => Object.keys(S.w).length;
const due = () => { const t = dayNo(); return W.filter(w => S.w[w[0]] && S.w[w[0]][1] <= t); };
function mark(id, ok, set) {
  const t = dayNo(), was = lvl(id), l = set ?? (ok ? Math.min(5, was + 1) : 1);
  S.w[id] = [l, t + GAP[l], t];
  if (!was) { if (S.d[0] !== t) S.d = [t, 0]; S.d[1]++; }
}
function touch(xp) {
  const t = dayNo(); S.xp += xp;
  if (S.st[0] !== t) S.st = [t, S.st[0] === t - 1 ? S.st[1] + 1 : 1];
  save();
}
const streak = () => S.st[0] >= dayNo() - 1 ? S.st[1] : 0;
const today = () => S.d[0] === dayNo() ? S.d[1] : 0;
const short = u => { let s = u.split(/;\s*\d\)|;/)[0].trim(); if (s.length > 46) { const p = s.split(/,\s*/); s = p[0]; for (const q of p.slice(1)) if ((s + ", " + q).length <= 46) s += ", " + q; else break; } return s; };
const block = b => W.slice(b * 100, b * 100 + 100), blocks = () => Math.ceil(W.length / 100);
const tumanOf = id => { let r = TUMAN[1][1]; if (id < 0) return TUMAN[0][1]; for (const [n, t] of TUMAN.slice(1)) if (id >= n) r = t; return r; };
const known = () => W.filter(w => S.w[w[0]]);
const pool = () => { const k = known(); return k.length >= 16 ? k : block(S.b); };
function others(w, n, src) {                                    // chalg'ituvchi javoblar
  const f = short(w[3]).toLowerCase(), out = [], seen = new Set([w[1].toLowerCase(), f]);
  const i = W.indexOf(w), near = src || W.slice(Math.max(0, i - 90), i + 90);
  for (const x of shuf(near).concat(shuf(W).slice(0, 60))) {
    const u = short(x[3]).toLowerCase();
    if (seen.has(u) || seen.has(x[1].toLowerCase()) || u.split(/, /).some(p => f.split(/, /).includes(p))) continue;
    seen.add(u); seen.add(x[1].toLowerCase()); out.push(x); if (out.length === n) break;
  }
  return out;
}

/* ---------- ovoz ---------- */
let tts = null, voices = [];
const SP = window.speechSynthesis;
const gv = () => { voices = SP ? SP.getVoices().filter(v => /^en/i.test(v.lang)) : []; }; gv(); if (SP) SP.onvoiceschanged = gv;
function speak(t) {
  t = t.replace(/\//g, " or ");
  if (SP && voices.length) { SP.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = voices.find(v => /en-US/i.test(v.lang)) || voices[0]; u.lang = u.voice.lang; u.rate = .9; SP.speak(u); }
  else if (tts) tts.speak(t, { language: "en", rate: .9 }).catch(() => { });
  else if (SP) { const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; SP.speak(u); }
}
let AC; function beep(ok) {
  try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = "triangle"; o.frequency.setValueAtTime(ok ? 620 : 200, t); if (ok) o.frequency.setValueAtTime(930, t + .07); g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .21); } catch { }
}
const SAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9H3zm13-1.500v9a5 5 0 0 0 0-9zm0-4v2.200a8 8 0 0 1 0 12.600v2.200a10 10 0 0 0 0-17z"/></svg>';
let tT; function toast(t) { $(".toast")?.remove(); const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = t; document.body.append(d); clearTimeout(tT); tT = setTimeout(() => d.remove(), 2600); }

/* ---------- yo'nalish ---------- */
let VIEW = "", clean = [];                                      // clean: taymerlarni to'xtatish
const later = f => clean.push(f);
const wait = (f, ms) => { const t = setTimeout(f, ms); later(() => clearTimeout(t)); return t; };
const every = (f, ms) => { const t = setInterval(f, ms); later(() => clearInterval(t)); return t; };
function V(html) { clean.forEach(f => f()); clean = []; M.innerHTML = html; }
function stage(html) { VIEW = "sahna"; V(`<div class="st">${html}</div>`); scrollTo(0, 0); }
const quit = to => $("#x")?.addEventListener("click", () => { if (location.hash === "#" + to) route(); else location.hash = to; });
const PAGES = { shahar: home, oyin: () => games(), diqqat: () => focusPage(), lugat: lex, kitob: book };
function route() {
  const h = location.hash.slice(1); VIEW = PAGES[h] ? h : "shahar"; onkeydown = null;
  $$("#nv a").forEach(a => { const on = a.hash === "#" + VIEW; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  PAGES[VIEW](); if (VIEW !== "shahar") scrollTo(0, 0);
}
addEventListener("hashchange", route);
$("#nv").addEventListener("click", e => { const a = e.target.closest("a"); if (a && a.hash === location.hash) route(); });

/* ---------- shahar ---------- */
const SH = [[5, 20], [10, 10], [7, 15], [4, 25], [8, 13], [6, 17], [10, 10], [5, 20]], CW = 10, RH = 13, CHT = 386;
let GEO = [];
function geo() { let x = 24; GEO = Array.from({ length: blocks() }, (_, b) => { const [c, r] = SH[(b * 5 + (b >> 2)) % SH.length], g = { x, c, r, w: c * CW + 14, h: r * RH + 20 }; x += g.w + (b % 3 ? 9 : 22); return g; }); return x + 24; }
const COL = ["#36112c", "#451838", "#521d3c", "#3d1535"];
function drawCity() {
  const cv = $("#cv"); if (!cv) return; const w = geo(), dp = Math.min(2, devicePixelRatio || 1), g = cv.getContext("2d");
  cv.width = w * dp; cv.height = CHT * dp; cv.style.width = w + "px"; cv.style.height = CHT + "px"; g.scale(dp, dp);
  const base = CHT - 16;
  GEO.forEach((q, b) => {
    const top = base - q.h, mid = q.x + q.w / 2, k = b % 7; g.fillStyle = COL[b % 4];
    if (k === 0) { g.fillStyle = "#25b9ab"; g.beginPath(); g.moveTo(q.x + 4, top + 1); g.bezierCurveTo(q.x + 2, top - q.w * .5, mid - 3, top - q.w * .52, mid, top - q.w * .72); g.bezierCurveTo(mid + 3, top - q.w * .52, q.x + q.w - 2, top - q.w * .5, q.x + q.w - 4, top + 1); g.fill(); g.fillStyle = COL[b % 4]; }
    else if (k === 2) { g.fillRect(mid - 1.5, top - 38, 3, 40); g.fillRect(mid - 7, top - 20, 14, 3); }
    else if (k === 3) { g.fillRect(q.x + 9, top - 11, q.w - 18, 12); g.fillRect(q.x + 18, top - 20, q.w - 36, 10); }
    else if (k === 5) { g.beginPath(); g.moveTo(q.x, top + 1); g.lineTo(q.x + q.w, top - 20); g.lineTo(q.x + q.w, top + 1); g.fill(); }
    else if (k === 6) { g.fillRect(mid + 2, top - 15, 15, 12); g.fillRect(mid + 4, top - 4, 2, 5); g.fillRect(mid + 13, top - 4, 2, 5); }
    g.fillRect(q.x, top, q.w, q.h + 1);
    block(b).forEach((wd, i) => { const l = lvl(wd[0]); g.fillStyle = l ? (l > 2 ? "#fff6dc" : "#ffd57e") : "#6d3355"; g.fillRect(q.x + 9 + (i % q.c) * CW, top + 9 + Math.floor(i / q.c) * RH, 6, 8); });
    if (b === S.b) { g.fillStyle = "#fff0e2"; g.fillRect(q.x, base + 5, q.w, 5); }
  });
  g.fillStyle = "#2b0f25"; g.fillRect(0, base, w, 5); g.fillRect(0, base + 10, w, 8);
}
function home() {
  const n = litN(), D = due().length, t = today(), pct = Math.min(1, t / S.goal);
  V(`<section class="sky"><div class="sun" style="top:${70 + pct * 190}px"></div>
  <svg class="mt" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><path fill="#d9503f" d="M0 260V120l130-70 90 60 150-100 120 90 110-50 160 110 130-90 120 60 190-80v210z"/><path fill="#a93a45" d="M0 260v-80l180-50 160 60 170-90 180 90 190-60 150 50 170-40v120z"/></svg>
  <div class="w"><div><h1>5000 chiroq</h1><p class="num">${n ? `${nf(n)} ta deraza yondi, ${nf(W.length - n)} tasi kutyapti` : "Har bir deraza bitta inglizcha so'z. Yodlasangiz, chirog'i yonadi."}</p></div>
  <div class="stat"><div><b>${streak()}</b><span>kun ketma-ket</span></div><div><b>${nf(S.xp)}</b><span>ball</span></div></div></div>
  <div class="city" id="ct"><canvas id="cv" role="img" aria-label="Shahar: ${n} ta yongan deraza, jami ${W.length}. Bino tanlash uchun pastdagi ro'yxat ham bor."></canvas></div></section>
  <div class="w panel"><div id="lf"></div><div id="rt"></div></div>`);
  drawCity(); const c = $("#ct"), foc = s => { const q = GEO[S.b]; c.scrollTo({ left: q.x + q.w / 2 - c.clientWidth / 2, behavior: s ? "smooth" : "auto" }); }; foc();
  $("#cv").onclick = e => { const x = e.offsetX, b = GEO.findIndex(q => x >= q.x - 5 && x <= q.x + q.w + 5); if (b >= 0) { S.b = b; save(); drawCity(); foc(1); side(); } };
  side();
  function side() {
    const B = block(S.b), k = B.filter(w => lvl(w[0])).length, next = B.length - k;
    $("#lf").innerHTML = `<div class="row" style="justify-content:space-between"><h2>${esc(tumanOf(B[0][0]))}</h2></div>
    <p class="dim">${S.b + 1}-bino: <b style="color:var(--ink)">${esc(B[0][1])}</b> dan <b style="color:var(--ink)">${esc(B[B.length - 1][1])}</b> gacha. ${k} / ${B.length} chiroq yongan.</p>
    <div class="bar"><i style="width:${k / B.length * 100}%"></i></div>
    <div class="row"><button class="b" id="go">${next ? `${Math.min(5, next)} ta so'z o'rganish` : "Bino to'la yondi, keyingisi"}</button>${D ? `<button class="b t" id="rv">Takrorlash: ${D}</button>` : ""}</div>
    <p class="dim">Bugun ${t} / <select id="gl" aria-label="Kunlik maqsad" style="width:auto;display:inline-block;padding:4px 8px;min-height:38px">${[10, 20, 50, 100, 170].map(g => `<option ${g === S.goal ? "selected" : ""}>${g}</option>`).join("")}</select> so'z. ${n < W.length ? `Shu sur'atda shahar ${nf(Math.ceil((W.length - n) / S.goal))} kunda to'liq yonadi.` : "Shahar to'liq yondi!"}</p>`;
    $("#rt").innerHTML = `<label for="tm" class="dim">Boshqa tumanga o'tish</label><select id="tm">${TUMAN.map(([n], i) => { const b = Math.floor(W.findIndex(w => w[0] === (n === -100 ? -1 : n)) / 100); return `<option value="${b}" ${TUMAN[i][1] === tumanOf(B[0][0]) ? "selected" : ""}>${esc(TUMAN[i][1])}</option>`; }).join("")}</select>
    <div class="words">${B.slice(0, 40).map(w => `<button data-w="${w[0]}" class="${lvl(w[0]) ? "l" : ""}">${esc(w[1])}</button>`).join("")}</div>`;
    $("#go").onclick = () => { if (!next) { let b = S.b; do b = (b + 1) % blocks(); while (b !== S.b && block(b).every(w => lvl(w[0]))); S.b = b; save(); home(); } else lesson(); };
    $("#rv")?.addEventListener("click", review);
    $("#gl").onchange = e => { S.goal = +e.target.value; save(); home(); };
    $("#tm").onchange = e => { S.b = +e.target.value; save(); drawCity(); foc(1); side(); };
  }
}
M.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (b) card(+b.dataset.w); const s = e.target.closest("[data-say]"); if (s) speak(s.dataset.say); });

/* ---------- so'z kartasi ---------- */
function link(w, edit) {
  const a = AS.get(w[0]) || {}, n = S.n[w[0]];
  const own = `<label for="nt"><small>O'zingiz o'ylab topgan bog'lanish (eng kuchlisi shu)</small></label><textarea id="nt" data-n="${w[0]}" placeholder="«${esc(w[2] || w[1])}» sizga qaysi so'zni eslatadi? Kulgili manzara o'ylab toping.">${esc(n)}</textarea>`;
  return `<div class="link">${a.k ? `<div class="eq"><span>${esc(w[2] || w[1])}</span><em>≈</em><span>${esc(a.k)}</span></div>` : ""}${a.s ? `<p>${esc(a.s)}</p>` : ""}${n && !edit ? `<p>${esc(n)}</p>` : ""}${edit || !(a.s || n) ? own : `<button id="own" style="justify-self:start;font-weight:700;text-decoration:underline;padding:0">O'zimnikini yozaman</button>`}</div>`;
}
function bindLink(w, root) {
  const o = $("#own", root); if (o) o.onclick = () => { const d = o.closest(".link"); d.outerHTML = link(w, 1); bindLink(w, root); $("#nt", root).focus(); };
  const t = $("#nt", root); if (t) t.oninput = () => { const v = t.value.trim(); v ? S.n[w[0]] = v : delete S.n[w[0]]; save(); };
}
function card(id) {
  const w = ID.get(id), d = $("#dg"), s = S.w[id];
  d.innerHTML = `<div><div class="big m">${esc(w[1])}</div><button class="say" id="ds" style="justify-self:start">${SAY}${esc(w[2]) || "Eshitish"}</button><p class="uz">${esc(w[3])}</p>${link(w)}
  <p class="dim">${s ? `Chirog'i yongan, ${s[0]}-daraja. Keyingi takror: ${s[1] <= dayNo() ? "bugun" : s[1] - dayNo() + " kundan keyin"}.` : "Chirog'i hali yonmagan."}</p>
  <div class="row">${s ? `<button class="b g" id="du">Chirog'ini o'chirish</button>` : `<button class="b t" id="du">Buni bilaman, yoqilsin</button>`}<button class="b" id="dc">Yopish</button></div></div>`;
  $("#ds").onclick = () => speak(w[1]); bindLink(w, d);
  $("#du").onclick = () => { if (s) delete S.w[id]; else mark(id, 1, 3); save(); d.close(); const y = scrollY; route(); scrollTo(0, y); };
  $("#dc").onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };
  d.showModal();
}

/* ---------- savollar (dars, takror) ---------- */
// tur: 0 en→uz, 1 uz→en, 2 eshitib topish, 3 harflardan yig'ish
function ask(w, tur, box, done, src) {
  if (tur === 3 && !/^[A-Za-z]{3,11}$/.test(w[1])) tur = 2;
  if (tur === 3) return spell(w, box, done);
  const opt = shuf([w, ...others(w, 3, src)]), up = tur === 1;
  box.innerHTML = `<p class="dim">${["Tarjimasi qaysi?", "Inglizchasi qaysi?", "Eshiting va tarjimasini toping"][tur]}</p>
  ${tur === 2 ? `<button class="say big m" data-say="${esc(w[1])}" style="justify-content:flex-start">${SAY} Yana eshitish</button>` : `<div class="${up ? "big m" : "big"}">${esc(up ? w[3] : w[1])}</div>`}
  <div class="ops">${opt.map((o, i) => `<button class="o" data-i="${i}">${esc(up ? o[1] : short(o[3]))}</button>`).join("")}</div><div class="end" id="fb"></div>`;
  if (tur !== 1) speak(w[1]);
  const pick = i => {
    if (!opt[i] || box.dataset.d) return; box.dataset.d = 1; const ok = opt[i] === w; beep(ok);
    $$(".o", box).forEach((b, j) => { b.classList.add(opt[j] === w ? "ok" : j === i ? "no" : "off"); });
    if (up || tur === 2) speak(w[1]); after(w, ok, box, done);
  };
  $$(".o", box).forEach(b => b.onclick = () => pick(+b.dataset.i));
  onkeydown = e => { if (/^[1-4]$/.test(e.key)) pick(e.key - 1); else if (e.key === "Enter" && e.target.tagName !== "BUTTON") $("#nx")?.click(); };
}
function after(w, ok, box, done) {
  const go = () => { delete box.dataset.d; done(ok); };
  if (ok) return wait(go, 750);
  const a = AS.get(w[0]) || {}, s = S.n[w[0]] || a.s;
  $("#fb", box).innerHTML = `<div class="hint"><b>${esc(w[1])}</b> – ${esc(w[3])}${a.k ? `<br>≈ ${esc(a.k)}` : ""}${s ? `<br><span class="dim">${esc(s)}</span>` : ""}</div><button class="b" id="nx">Esladim, davom</button>`;
  $("#nx").onclick = go; $("#nx").scrollIntoView({ block: "nearest" });
}
function spell(w, box, done) {
  const word = w[1].toLowerCase(), L = shuf([...word]); let got = [], miss = 0, end = 0;
  box.innerHTML = `<p class="dim">Harflardan inglizchasini yig'ing</p><div class="uz">${esc(w[3])}</div><div class="slot">${[...word].map(() => "<i></i>").join("")}</div><div class="ltr">${L.map((c, i) => `<button data-i="${i}">${c}</button>`).join("")}</div><div class="end" id="fb"></div>`;
  const put = i => {
    const b = $$(".ltr button", box)[i]; if (end || !b || b.disabled) return;
    if (L[i] !== word[got.length]) { miss++; beep(0); b.style.background = "var(--bad)"; wait(() => b.style.background = "", 260); if (miss >= 3) fin(false); return; }
    b.disabled = true; $$(".slot i", box)[got.length].textContent = L[i]; got.push(i); if (got.length === word.length) fin(true);
  };
  const fin = ok => { end = 1; const s = $(".slot", box); s.classList.add(ok ? "ok" : "no"); $$("i", s).forEach((x, i) => x.textContent = word[i]); if (ok) beep(1); speak(w[1]); after(w, ok, box, done); };
  $$(".ltr button", box).forEach((b, i) => b.onclick = () => put(i));
  onkeydown = e => { if (e.key === "Enter" && e.target.tagName !== "BUTTON") return $("#nx")?.click(); if (/^[a-z]$/i.test(e.key)) { const c = e.key.toLowerCase(), B = $$(".ltr button", box); let i = L.findIndex((x, j) => x === c && !B[j].disabled); if (i < 0) i = B.findIndex(b => !b.disabled); put(i); } };
}

/* ---------- dars: 5 so'z ---------- */
let since = 0;                                                  // oxirgi tanaffusdan beri darslar
function lesson() {
  const B = block(S.b).filter(w => !lvl(w[0])), set = B.slice(0, 5); let rest = B.slice(5), i = 0, skipped = 0;
  const top = n => `<div class="top"><button id="x">Chiqish</button><div class="pips" aria-hidden="true">${set.map((_, j) => `<i class="${j < n ? "on" : j === n ? "now" : ""}"></i>`).join("")}</div><b>${Math.min(n + 1, set.length)}/${set.length}</b></div>`;
  function show() {
    if (!set.length) { S.b = (S.b + 1) % blocks(); save(); location.hash = "shahar"; return route(); }
    if (i >= set.length) return drill();
    const w = set[i];
    stage(`${top(i)}<div><div class="big">${esc(w[1])}</div><button class="say" data-say="${esc(w[1])}">${SAY}${esc(w[2]) || "Eshitish"}</button><p class="uz">${esc(w[3])}</p></div>${link(w)}
    <div class="end"><button class="b" id="ok">Ko'z oldimga keltirdim</button><button class="b g" id="kn">Bu so'zni bilaman</button></div>`);
    quit("shahar"); bindLink(w, M); speak(w[1]);
    $("#ok").onclick = () => { i++; show(); };
    $("#kn").onclick = () => { mark(w[0], 1, 3); skipped++; save(); rest.length ? set.splice(i, 1, rest.shift()) : set.splice(i, 1); show(); };
    onkeydown = e => { if (e.key === "Enter" && !/BUTTON|TEXTAREA/.test(e.target.tagName)) $("#ok")?.click(); };
  }
  function drill() {                                            // Tornado: xato qolmaguncha aylanadi
    const q = [...shuf(set).map(w => [w, 0]), ...shuf(set).map(w => [w, 1]), ...shuf(set).map((w, j) => [w, j % 2 ? 2 : 3])], all = q.length; let good = 0, bad = 0;
    stage(`<div class="top"><button id="x">Chiqish</button><div class="bar"><i id="pb" style="width:0"></i></div><b id="ps">0/${all}</b></div><div id="q" style="display:flex;flex-direction:column;gap:16px;flex:1"></div>`); quit("shahar");
    (function step() {
      $("#pb").style.width = good / all * 100 + "%"; $("#ps").textContent = `${good}/${all}`;
      if (!q.length) return fin(bad); const [w, t] = q.shift();
      ask(w, t, $("#q"), ok => { if (ok) good++; else { bad++; q.splice(Math.min(q.length, 3), 0, [w, t]); } step(); });
    })();
  }
  function fin(bad) {
    set.forEach(w => mark(w[0], 1, 1)); const xp = set.length * 10 + Math.max(0, 25 - bad * 5); touch(xp); since++;
    const left = block(S.b).filter(w => !lvl(w[0])).length;
    stage(`<div class="lit5" aria-hidden="true">${set.map(() => "<i></i>").join("")}</div><h2 style="text-align:center">${set.length} ta chiroq yondi</h2><p class="dim" style="text-align:center">+${xp} ball. ${bad ? `${bad} ta xato bo'ldi, hammasi qayta so'raldi.` : "Bitta ham xato yo'q!"} Bu so'zlar ertaga, keyin 4 kundan so'ng qaytadi.</p>
    <div class="ls">${set.map(w => `<button data-w="${w[0]}"><i class="l"></i><b>${esc(w[1])}</b><span>${esc(short(w[3]))}</span></button>`).join("")}</div>
    <div class="end">${left ? `<button class="b" id="mo">Yana ${Math.min(5, left)} ta so'z</button>` : ""}<button class="b ${since >= 3 ? "t" : "g"}" id="br">${since >= 3 ? "3 dars bo'ldi: diqqat mashqi" : "Diqqat mashqi"}</button><button class="b g" id="x">Shaharga qaytish</button></div>`);
    quit("shahar"); $("#mo")?.addEventListener("click", lesson); $("#br").onclick = () => { since = 0; location.hash = "diqqat"; };
  }
  show();
}
function review() {
  const D = shuf(due()).slice(0, 20), q = D.map(w => [w, lvl(w[0]) > 1 ? rnd(4) : rnd(3)]), all = q.length, wrong = new Set(); let good = 0;
  stage(`<div class="top"><button id="x">Chiqish</button><div class="bar"><i id="pb" style="width:0"></i></div><b id="ps"></b></div><div id="q" style="display:flex;flex-direction:column;gap:16px;flex:1"></div>`); quit("shahar");
  (function step() {
    $("#pb").style.width = good / all * 100 + "%"; $("#ps").textContent = `${good}/${all}`;
    if (!q.length) {
      touch(all * 5); const r = due().length;
      stage(`<h2 style="padding-top:40px">${all - wrong.size} / ${all} ta so'z esda qolgan</h2><p class="dim">+${all * 5} ball. ${wrong.size ? "Quyidagilar ertaga yana so'raladi:" : "Hammasi keyingi darajaga o'tdi."}</p><div class="ls">${[...wrong].map(w => `<button data-w="${w[0]}"><i class="l"></i><b>${esc(w[1])}</b><span>${esc(short(w[3]))}</span></button>`).join("")}</div><div class="end">${r ? `<button class="b" id="mo">Yana takrorlash: ${r}</button>` : ""}<button class="b g" id="x">Shaharga qaytish</button></div>`);
      quit("shahar"); $("#mo")?.addEventListener("click", review); return;
    }
    const [w, t] = q.shift();
    ask(w, t, $("#q"), ok => { if (ok) { good++; if (!wrong.has(w)) mark(w[0], 1); } else { wrong.add(w); mark(w[0], 0); q.push([w, 0]); } save(); step(); });
  })();
}

/* ---------- lug'at ---------- */
let lexQ = "", lexF = 0, lexN = 60;
function lex() {
  V(`<div class="w pg"><h2>${nf(W.length)} ta so'z</h2><input type="search" id="sq" placeholder="Inglizcha yoki o'zbekcha qidiring" aria-label="Qidirish" value="${esc(lexQ)}" autocomplete="off">
  <div class="seg" id="sf">${["Hammasi", "Yongan", "Yonmagan", "O'z izohim bor"].map((t, i) => `<button class="${i === lexF ? "on" : ""}">${t}</button>`).join("")}</div><p class="dim" id="sc" role="status"></p><div class="ls" id="sl"></div><button class="b g" id="sm">Yana ko'rsatish</button></div>`);
  const norm = s => s.toLowerCase().replace(/[‘’`ʻʼ]/g, "'");
  const run = () => {
    const q = norm(lexQ.trim()); let R = W.filter(w => [1, S.w[w[0]], !S.w[w[0]], S.n[w[0]]][lexF]);
    if (q) { R = R.map(w => { const e = w[1].toLowerCase(), u = norm(w[3]); return [w, e === q ? 0 : e.startsWith(q) ? 1 : u.startsWith(q) ? 2 : u.includes(" " + q) ? 3 : e.includes(q) || u.includes(q) ? 4 : 9]; }).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1]).map(x => x[0]); }
    $("#sc").textContent = R.length ? `${nf(R.length)} ta topildi` : "Hech narsa topilmadi. Boshqacha yozib ko'ring.";
    $("#sl").innerHTML = R.slice(0, lexN).map(w => `<button data-w="${w[0]}"><i class="${lvl(w[0]) ? "l" : ""}"></i><b>${esc(w[1])}</b><span>${esc(w[3])}</span></button>`).join(""); $("#sm").hidden = R.length <= lexN;
  };
  $("#sq").oninput = e => { lexQ = e.target.value; lexN = 60; run(); }; $("#sm").onclick = () => { lexN += 100; run(); };
  $("#sf").onclick = e => { const i = $$("button", e.currentTarget).indexOf(e.target); if (i >= 0) { lexF = i; lexN = 60; lex(); } }; run();
}

/* ---------- kitob ---------- */
function book() {
  V(`<div class="w pg"><h2>Kitobdagi texnikalar</h2>
  ${CH.length ? `<p class="dim" style="max-width:66ch">Boblar kitobdagidek berilgan. «1 oyda 5000 so'z» yoki «chap miya 10%, o'ng miya 90%» kabi raqamlar mualliflarning da'vosi, ilmiy jihatdan tasdiqlanmagan. Obrazli bog'lash va vaqti-vaqti bilan takrorlash esa haqiqatan yordam beradi.</p>` : `<div class="hint"><p>Assotsiatsiyalar va boblar matni alohida <b>kitob.json</b> faylida turadi. Uni bir marta tanlang, shu brauzerda saqlanib qoladi.</p><p style="margin-top:10px"><input type="file" id="kf" accept=".json,application/json" aria-label="kitob.json faylini tanlash"></p></div>`}
  <div>${CH.map(c => `<details><summary>${esc(c.ch)}</summary><div>${c.t.map(p => `<p>${esc(p)}</p>`).join("")}</div></details>`).join("")}
  <details><summary>Noto'g'ri fe'llar: 13 guruh</summary><div>${FEL.map(g => `<h3 style="margin-top:10px">${g.n}-guruh: ${esc(g.t)}</h3><table>${g.v.map(v => `<tr><td>${esc(v[0])}<td>${v[1]}<td>${v[2]}<td>${v[3]}`).join("")}</table>`).join("")}</div></details>
  <details><summary>80 000 so'z: tayyor o'xshash so'zlar</summary><div>${OXSHASH.map(g => `<h3 style="margin-top:10px">${esc(g.t)}</h3><table>${g.w.map(v => `<tr><td>${esc(v[1])}<td>${v[0]}`).join("")}</table>`).join("")}</div></details>
  <details><summary>Bitta so'z, ikki vazifa: ot va fe'l</summary><div><table>${OTFEL.map(v => `<tr><td>${v[0]}<td>${esc(v[1])}<td>${esc(v[2])}`).join("")}</table></div></details></div>
  <div class="row"><button class="b t" data-g="fel">Fe'llar o'yini</button><button class="b" data-g="oxshash">80 000 so'z o'yini</button></div></div>`);
  $$("[data-g]", M).forEach(b => b.onclick = () => GAMES.find(g => g.id === b.dataset.g).run());
  $("#kf")?.addEventListener("change", async e => { try { const t = await e.target.files[0].text(); useBook(JSON.parse(t)); try { localStorage.setItem(KKEY, t); } catch { toast("Yuklandi, lekin brauzerda saqlash uchun joy yetmadi"); } book(); } catch { toast("Bu fayl o'qilmadi. kitob.json ni tanlang."); } });
}
function useBook(a) { AS = new Map(); CH = []; for (const x of a) x.ch ? CH.push(x) : AS.set(x.id, x); }

/* ---------- boshlash ---------- */
const getJ = async u => { const r = await fetch(u); if (!r.ok) throw 0; return r.json(); };
(async () => {
  load();
  try { W = await getJ("words.json"); } catch { $("#ld").textContent = "So'zlar yuklanmadi. Sahifani yangilang (kompyuterda ochgan bo'lsangiz, oddiy veb-server kerak)."; return; }
  ID = new Map(W.map(w => [w[0], w])); if (S.b >= blocks()) S.b = 0;
  try { useBook(await getJ("kitob.json")); } catch { try { const t = localStorage.getItem(KKEY); if (t) useBook(JSON.parse(t)); } catch { } }
  route(); connect(); try { tts = await window.claude?.use?.("tts") || null; } catch { }
})();
