// So'z o'yinlari va diqqat mashqlari
"use strict";
const best = (k, v, low) => { const o = S.best[k], n = o === undefined || (low ? v < o : v > o); if (n) { S.best[k] = v; save(); } return n && o !== undefined; };
const head = (r = "") => `<div class="top"><button id="x">Chiqish</button><div style="flex:1"></div>${r}</div>`;
function over(o) {                                              // natija ekrani
  touch(o.xp || 0);
  stage(`<h2 style="padding-top:36px">${esc(o.t)}</h2><p class="dim">${o.xp ? `+${o.xp} ball. ` : ""}${esc(o.s || "")}</p>${o.miss?.length ? `<p class="dim">Takrorlab oling:</p><div class="ls">${[...new Set(o.miss)].slice(0, 12).map(w => `<button data-w="${w[0]}"><i class="${lvl(w[0]) ? "l" : ""}"></i><b>${esc(w[1])}</b><span>${esc(short(w[3]))}</span></button>`).join("")}</div>` : ""}<div class="end"><button class="b" id="ag">Yana o'ynash</button><button class="b g" id="x">Orqaga</button></div>`);
  $("#ag").onclick = o.again; quit(o.back || "oyin");
}
const deck = src => { let d = []; return () => { if (!d.length) d = shuf(src); return d.pop(); }; };
function clock(sec, el, end) { const t0 = performance.now(); const f = () => { const l = Math.max(0, sec - (performance.now() - t0) / 1000); el.textContent = Math.ceil(l); if (l <= 0) end(); }; f(); return every(f, 200); }

/* 1. Tezkor 60 */
function fast() {
  const P = pool(), nx = deck(P); let sc = 0, ok = 0, com = 0, lock = 0, w, op; const miss = [];
  stage(`${head(`<b id="cm"></b><b id="sc">0</b><b id="tm">60</b>`)}<div class="big" id="wd" style="min-height:2.200em;display:grid;align-items:end"></div><div class="ops" id="op"></div>`); quit("oyin");
  const next = () => { lock = 0; w = nx(); op = shuf([w, ...others(w, 3, P.length > 30 ? P : null)]); $("#wd").textContent = w[1]; $("#op").innerHTML = op.map((o, i) => `<button class="o" data-i="${i}">${esc(short(o[3]))}</button>`).join(""); };
  const pick = i => { if (lock || !op[i]) return; lock = 1; const y = op[i] === w; beep(y); if (y) { ok++; com++; sc += 10 * Math.min(5, 1 + Math.floor(com / 4)); } else { com = 0; miss.push(w); } $$("#op .o").forEach((b, j) => b.classList.add(op[j] === w ? "ok" : j === i ? "no" : "off")); $("#sc").textContent = sc; const m = Math.min(5, 1 + Math.floor(com / 4)); $("#cm").textContent = m > 1 ? "×" + m : ""; wait(next, y ? 220 : 900); };
  $("#op").onclick = e => { const b = e.target.closest(".o"); if (b) pick(+b.dataset.i); }; onkeydown = e => { if (/^[1-4]$/.test(e.key)) pick(e.key - 1); };
  next(); clock(60, $("#tm"), () => { const r = best("tezkor", sc); over({ t: `${sc} ochko${r ? ": yangi rekord!" : ""}`, s: `${ok} ta to'g'ri javob, ${miss.length} ta xato.`, xp: Math.round(ok * 1.5), miss, again: fast }); });
}
/* 2. So'z yomg'iri */
function rain() {
  const P = pool(), nx = deck(P); let hp = 3, sc = 0, y = 0, sp = 34, w, op, live = 0, last = 0, raf; const miss = [];
  stage(`${head(`<b id="hp" aria-label="Jon"></b><b id="sc">0</b>`)}<div class="rain" id="rn"><b></b><svg viewBox="0 0 400 74" preserveAspectRatio="none" aria-hidden="true"><path fill="#36112c" d="M0 74V30h34v14h20V12h38v30h16V26h44v22h22V4h26v36h18V22h40v26h16V14h34v30h22V28h42v14h28v32z"/></svg></div><p class="dim">So'z tomga tushmasidan tarjimasini bosing.</p><div class="ops two" id="op"></div>`); quit("oyin");
  const b = $("#rn b"), H = $("#rn").clientHeight - 74, hearts = () => $("#hp").textContent = "●".repeat(hp) + "○".repeat(3 - hp);
  const next = () => { w = nx(); op = shuf([w, ...others(w, 3)]); y = -10; b.textContent = w[1]; b.style.color = ""; const k = Math.min(1, ($("#rn").clientWidth - 24) / b.scrollWidth); b.dataset.k = k; $("#op").innerHTML = op.map((o, i) => `<button class="o" data-i="${i}">${esc(short(o[3]))}</button>`).join(""); live = 1; };
  const lose = () => { live = 0; hp--; beep(0); miss.push(w); hearts(); b.style.color = "#fff0e2"; $$("#op .o").forEach((q, j) => q.classList.add(op[j] === w ? "ok" : "off")); wait(hp > 0 ? next : end, 1100); };
  const pick = i => { if (!live || !op[i]) return; if (op[i] === w) { live = 0; beep(1); sc++; sp += 2.4; $("#sc").textContent = sc; $$("#op .o")[i].classList.add("ok"); wait(next, 200); } else { $$("#op .o")[i].classList.add("no"); lose(); } };
  const end = () => { const r = best("yomgir", sc); over({ t: `${sc} ta so'zni tutdingiz${r ? ": yangi rekord!" : ""}`, xp: sc * 2, miss, again: rain }); };
  const fr = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (live) { y += sp * dt; if (y > H - 26) lose(); } b.style.transform = `translate(-50%,${y}px) scale(${b.dataset.k || 1})`; raf = requestAnimationFrame(fr); };
  later(() => cancelAnimationFrame(raf)); hearts(); next(); raf = requestAnimationFrame(t => { last = t; fr(t); });
  $("#op").onclick = e => { const q = e.target.closest(".o"); if (q) pick(+q.dataset.i); }; onkeydown = e => { if (/^[1-4]$/.test(e.key)) pick(e.key - 1); };
}
/* 3. Juftlik */
function pairs() {
  const P = shuf(pool()), t0 = performance.now(); let rd = 0, err = 0; const miss = [];
  stage(`${head(`<b id="sc">1/4</b><b id="tm">0</b>`)}<div class="pr" id="pr"></div>`); quit("oyin"); every(() => $("#tm") && ($("#tm").textContent = Math.floor((performance.now() - t0) / 1000)), 250);
  const round = () => {
    if (rd === 4) { const s = Math.round((performance.now() - t0) / 1000) + err * 2, r = best("t:juft", s, 1); return over({ t: `${s} soniya${r ? ": yangi rekord!" : ""}`, s: `Har bir xato +2 soniya. Xatolar: ${err}.`, xp: 30, miss, again: pairs }); }
    const set = [P[rd * 5]]; for (const w of P.slice(rd * 5 + 1).concat(shuf(W))) { if (set.length === 6) break; if (!set.some(x => x[1] === w[1] || short(x[3]).split(", ").some(p => short(w[3]).split(", ").includes(p)))) set.push(w); }
    $("#sc").textContent = `${rd + 1}/4`; const a = shuf(set), b = shuf(set); let sel = null, left = 6;
    $("#pr").innerHTML = a.map((w, i) => `<button class="o" data-s="0" data-i="${set.indexOf(w)}">${esc(w[1])}</button><button class="o" data-s="1" data-i="${set.indexOf(b[i])}">${esc(short(b[i][3]))}</button>`).join("");
    $("#pr").onclick = e => { const q = e.target.closest(".o"); if (!q || q.classList.contains("gone")) return; if (q.dataset.s === "0") speak(set[q.dataset.i][1]);
      if (!sel || sel.dataset.s === q.dataset.s) { sel?.classList.remove("sel"); sel = q; q.classList.add("sel"); return; }
      const o = sel; sel = null; o.classList.remove("sel"); if (o.dataset.i === q.dataset.i) { beep(1); [o, q].forEach(z => { z.classList.add("ok"); wait(() => z.classList.add("gone"), 260); }); if (!--left) { rd++; wait(round, 450); } } else { beep(0); err++; miss.push(set[(o.dataset.s === "0" ? o : q).dataset.i]); [o, q].forEach(z => { z.classList.add("no"); wait(() => z.classList.remove("no"), 350); }); } };
  }; round();
}
/* 4. Rostmi? */
function truth() {
  const P = pool(), nx = deck(P); let sc = 0, w, yes, lock = 0, x0; const miss = [];
  stage(`${head(`<b id="sc">0</b><b id="tm">45</b>`)}<div class="link" id="cd" style="min-height:240px;align-content:center;text-align:center;touch-action:pan-y"><div class="big m" id="a"></div><div class="uz" id="b"></div></div><div class="ops two"><button class="o" id="n" style="text-align:center">Yolg'on</button><button class="o" id="y" style="text-align:center">Rost</button></div><p class="dim">Kartani chapga (yolg'on) yoki o'ngga (rost) surish ham mumkin.</p>`); quit("oyin");
  const next = () => { lock = 0; w = nx(); yes = Math.random() < .5; $("#a").textContent = w[1]; $("#b").textContent = short(yes ? w[3] : others(w, 1)[0][3]); $("#cd").style.background = ""; };
  const go = v => { if (lock) return; lock = 1; const ok = v === yes; beep(ok); ok ? sc++ : miss.push(w); $("#sc").textContent = sc; $("#cd").style.background = ok ? "var(--tile)" : "var(--bad)"; if (!ok) $("#b").textContent = short(w[3]); wait(next, ok ? 200 : 1000); };
  $("#n").onclick = () => go(false); $("#y").onclick = () => go(true); onkeydown = e => { if (e.key === "ArrowLeft") go(false); if (e.key === "ArrowRight") go(true); };
  $("#cd").onpointerdown = e => x0 = e.clientX; $("#cd").onpointerup = e => { const d = e.clientX - x0; if (Math.abs(d) > 45) go(d > 0); };
  next(); clock(45, $("#tm"), () => { const v = Math.max(0, sc - miss.length), r = best("rost", v); over({ t: `${v} ochko${r ? ": yangi rekord!" : ""}`, s: `${sc} to'g'ri, ${miss.length} xato.`, xp: sc, miss, again: truth }); });
}
/* umumiy: ketma-ket savollar */
function series(n, back, again, name, make) {
  let i = 0, good = 0; const miss = [];
  stage(`${head(`<b id="sc"></b>`)}<div id="q" style="display:flex;flex-direction:column;gap:16px;flex:1"></div>`); quit(back);
  (function step() { if (i === n) { const r = best(name, good); return over({ t: `${good} / ${n}${r ? ": yangi rekord!" : ""}`, xp: good * 2, miss, again, back }); } i++; $("#sc").textContent = `${i}/${n}`; make($("#q"), (ok, w) => { ok ? good++ : w && miss.push(w); step(); }, i); })();
}
function quizQ(box, title, big, opts, right, why, cb) {
  let d = 0; box.innerHTML = `<p class="dim">${esc(title)}</p>${big}<div class="ops">${opts.map((o, i) => `<button class="o" data-i="${i}">${esc(o)}</button>`).join("")}</div><div class="end" id="fb"></div>`;
  const pick = i => { if (d || opts[i] === undefined) return; d = 1; const ok = opts[i] === right; beep(ok); $$(".o", box).forEach((b, j) => b.classList.add(opts[j] === right ? "ok" : j === i ? "no" : "off")); if (ok) return wait(() => cb(true), 700); $("#fb").innerHTML = `<div class="hint">${why}</div><button class="b" id="nx">Davom</button>`; $("#nx").onclick = () => cb(false); };
  $$(".o", box).forEach(b => b.onclick = () => pick(+b.dataset.i)); onkeydown = e => { if (/^[1-4]$/.test(e.key)) pick(e.key - 1); else if (e.key === "Enter" && e.target.tagName !== "BUTTON") $("#nx")?.click(); };
}
/* 5. Harflar */
function letters() { const nx = deck(pool().filter(w => /^[A-Za-z]{3,11}$/.test(w[1]))); series(10, "oyin", letters, "harf", (q, cb) => { const w = nx(); spell(w, q, ok => cb(ok, w)); }); }
/* 6. Manzara: assotsiatsiyadan so'zni topish */
function scene() {
  const f = w => { const a = AS.get(w[0]); return a && a.k && a.s.length > 30; }; let P = pool().filter(f); if (P.length < 10) P = W.filter(f);
  if (P.length < 10) { toast("Avval Kitob bo'limida kitob.json faylini tanlang"); return; }
  const nx = deck(P); series(10, "oyin", scene, "manzara", (q, cb) => { const w = nx(), a = AS.get(w[0]), o = shuf([w, ...others(w, 3)]).map(x => x[1]); quizQ(q, "Bu manzara qaysi inglizcha so'zni eslatadi?", `<div class="link"><div class="eq"><span>${esc(a.k)}</span></div><p>${esc(a.s)}</p></div>`, o, w[1], `<b>${esc(w[1])}</b> (${esc(w[2])}) – ${esc(w[3])}`, ok => { cb(ok, w); }); });
}
/* 7. Fe'llar */
function verbs() {
  const all = FEL.flatMap(g => g.v.map(v => [g, v])), nx = deck(all), forms = i => all.map(([, v]) => v[i]);
  series(12, "oyin", verbs, "fel", (q, cb) => { const [g, v] = nx(), k = 2 + rnd(2), wr = new Set([v[1], v[k === 2 ? 3 : 2], v[1] + (v[1].endsWith("e") ? "d" : "ed")]); wr.delete(v[k]); for (const x of shuf(forms(k))) { if (wr.size >= 3) break; if (x !== v[k]) wr.add(x); } quizQ(q, k === 2 ? "V2 (o'tgan zamon) shakli?" : "V3 (Perfect, Passive) shakli?", `<div class="big">${v[1]}</div><p class="uz">${esc(v[0])}</p>`, shuf([v[k], ...[...wr].slice(0, 3)]), v[k], `<b>${v[1]} – ${v[2]} – ${v[3]}</b><br><span class="dim">${g.n}-guruh: ${esc(g.t)}</span>`, ok => { speak(`${v[1]}, ${v[2]}, ${v[3]}`); cb(ok); }); });
}
/* 8. 80 000 so'z */
function cognates() {
  const nx = deck(OXSHASH.flatMap(g => g.w.map(v => [g, v])));
  series(10, "oyin", cognates, "oxshash", (q, cb) => {
    const [g, [en, uz]] = nx(); q.innerHTML = `<p class="dim">Inglizchasini yozing. Qoida: ${esc(g.t)}</p><div class="big m">${esc(uz)}</div><form id="f" style="display:grid;gap:10px"><input type="text" id="ty" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Inglizcha so'z"><button class="b">Tekshirish</button></form><div class="end" id="fb"></div>`; $("#ty").focus();
    onkeydown = null; let d = 0; $("#f").onsubmit = e => { e.preventDefault(); if (d) return; const v = $("#ty").value.trim().toLowerCase(); if (!v) return; d = 1; const ok = v === en || (en === "center" && v === "centre"); beep(ok); speak(en); $("#ty").style.borderColor = ok ? "var(--tile)" : "var(--bad)"; if (ok) return wait(() => cb(true), 700); $("#fb").innerHTML = `<div class="hint">To'g'risi: <b>${en}</b></div><button class="b" id="nx">Davom</button>`; $("#nx").onclick = () => cb(false); $("#nx").focus(); };
  });
}

/* ---------- diqqat ---------- */
const NUM = n => { const a = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), t = ["", "", "twenty", "thirty"]; return n < 20 ? a[n] : t[Math.floor(n / 10)] + (n % 10 ? "-" + a[n % 10] : ""); };
let schN = 4;
function schulte() {
  const N = schN, G = shuf(Array.from({ length: N * N }, (_, i) => i + 1)); let k = 1, err = 0, t0 = performance.now();
  stage(`${head(`<b id="tm">0.0</b>`)}<div class="seg" id="sg">${[3, 4, 5].map(n => `<button class="${n === N ? "on" : ""}" data-n="${n}">${n}×${n}</button>`).join("")}</div><p class="dim">Nigohingizni markazda ushlab, sonlarni tartib bilan toping. Hozir:</p><div class="big m" id="nw" style="color:var(--lit)">one</div><div class="sch" style="grid-template-columns:repeat(${N},1fr)">${G.map(n => `<button>${n}</button>`).join("")}</div>`); quit("diqqat");
  every(() => $("#tm") && ($("#tm").textContent = ((performance.now() - t0) / 1000).toFixed(1)), 100);
  $("#sg").onclick = e => { const n = +e.target.dataset.n; if (n) { schN = n; schulte(); } };
  $(".sch").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (+b.textContent === k) { b.classList.add("hit"); wait(() => b.classList.remove("hit"), 180); k++; if (k > N * N) { const s = +((performance.now() - t0) / 1000).toFixed(1), r = best("t:schulte" + N, s, 1); beep(1); return over({ t: `${s} soniya${r ? ": yangi rekord!" : ""}`, s: `${N}×${N} jadval, xatolar: ${err}. Rekord: ${S.best["t:schulte" + N]} s.`, xp: N * 3, again: schulte, back: "diqqat" }); } $("#nw").textContent = NUM(k); } else { err++; beep(0); b.classList.add("err"); wait(() => b.classList.remove("err"), 250); } };
}
function stroop() {
  const C = [["red", "qizil", "#ff6f5e"], ["blue", "ko'k", "#7db4ff"], ["green", "yashil", "#5fd38a"], ["yellow", "sariq", "#ffd94a"], ["pink", "pushti", "#ff9fd0"], ["white", "oq", "#ffffff"]]; let sc = 0, bad = 0, c, lock = 0;
  stage(`${head(`<b id="sc">0</b><b id="tm">45</b>`)}<p>So'zni o'qimang. Harflar <b>qaysi rangda</b> yozilganini bosing.</p><div class="big" id="wd" style="text-align:center;padding:40px 0;font-size:clamp(44px,14vw,76px)"></div><div class="ops two">${C.map((x, i) => `<button class="o" data-i="${i}">${x[0]} <span class="dim">${x[1]}</span></button>`).join("")}</div>`); quit("diqqat");
  const next = () => { lock = 0; let a = rnd(6), b = rnd(6); if (Math.random() < .8) while (b === a) b = rnd(6); c = b; $("#wd").textContent = C[a][0]; $("#wd").style.color = C[b][2]; };
  const pick = (i, b) => { if (lock) return; lock = 1; const ok = i === c; beep(ok); ok ? sc++ : bad++; $("#sc").textContent = sc; b.classList.add(ok ? "ok" : "no"); wait(() => { b.classList.remove("ok", "no"); next(); }, ok ? 110 : 550); };
  $$(".ops .o").forEach((b, i) => b.onclick = () => pick(i, b)); next();
  clock(45, $("#tm"), () => { const v = Math.max(0, sc - bad), r = best("stroop", v); over({ t: `${v} ochko${r ? ": yangi rekord!" : ""}`, s: `${sc} to'g'ri, ${bad} xato.`, xp: Math.round(sc / 2), again: stroop, back: "diqqat" }); });
}
function chain(z = 0) {
  const L = ZANJIR[z], t0 = performance.now();
  stage(`${head(`<b id="tm">0</b>`)}<div class="seg" id="sg">${ZANJIR.map((q, i) => `<button class="${i === z ? "on" : ""}" data-i="${i}">${q.w.length}${i === 1 ? "+" : ""}</button>`).join("")}</div><p>Har bir so'zni keyingisiga ulab, bitta kulgili hikoya tuzing: obrazlar katta va harakatda bo'lsin.</p><div class="chain">${L.w.map((w, i) => `<div>${i + 1}. ${esc(w)}</div>`).join("")}</div><div class="end"><button class="b" id="rd">Hikoya tayyor, tekshir</button></div>`); quit("diqqat");
  every(() => $("#tm") && ($("#tm").textContent = Math.floor((performance.now() - t0) / 1000)), 500); $("#sg").onclick = e => { const i = e.target.dataset.i; if (i) chain(+i); };
  $("#rd").onclick = () => {
    let k = 0, err = 0; const G = shuf(L.w);
    stage(`${head(`<b id="sc">0/${G.length}</b>`)}<p>Endi so'zlarni tartib bilan bosing. Keyingisi: <b id="kn">1</b>-so'z</p><div class="chain">${G.map(w => `<button class="cb">${esc(w)}</button>`).join("")}</div>`); quit("diqqat");
    $(".chain").onclick = e => { const b = e.target.closest(".cb"); if (!b || b.classList.contains("ok")) return; if (b.textContent === L.w[k]) { b.classList.add("ok"); k++; $("#sc").textContent = `${k}/${G.length}`; $("#kn").textContent = k + 1; beep(1); if (k === G.length) { const g = G.length - Math.min(G.length, err), r = best("zanjir" + z, g); wait(() => over({ t: `${g} / ${G.length} bexato${r ? ": yangi rekord!" : ""}`, s: `Xatolar: ${err}.`, xp: g, again: () => chain(z), back: "diqqat" }), 500); } } else { err++; beep(0); b.classList.add("no"); wait(() => b.classList.remove("no"), 400); } };
  };
}
function nback() {
  const P = shuf(pool()).slice(0, 7), N = 24, seq = []; for (let i = 0; i < N; i++) { const hit = i > 1 && Math.random() < .35; let w = hit ? seq[i - 2] : P[rnd(P.length)]; if (!hit) while (i > 1 && w === seq[i - 2]) w = P[rnd(P.length)]; seq.push(w); }
  let i = -1, hits = 0, fa = 0, done = 1; const tot = seq.filter((w, j) => j > 1 && w === seq[j - 2]).length;
  stage(`${head(`<b id="sc"></b>`)}<p>So'z <b>ikki qadam oldingisi</b> bilan bir xil bo'lsa, tugmani bosing.</p><div class="link" style="min-height:210px;align-content:center;text-align:center"><div class="big m" id="wd">Tayyor…</div><div id="uz" style="font-weight:600"></div></div><div class="end"><button class="b" id="hit" style="padding:22px">Bir xil!</button></div>`); quit("diqqat");
  const press = () => { if (done || i < 0) return; done = 1; const ok = i > 1 && seq[i] === seq[i - 2]; ok ? hits++ : fa++; beep(ok); };
  $("#hit").onclick = press; onkeydown = e => { if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); press(); } };
  const step = () => { i++; if (i === N) { const s = Math.max(0, hits - fa), r = best("nback", tot ? Math.round(s / tot * 100) : 0); return over({ t: `${hits} / ${tot} ta moslik topildi${r ? ": yangi rekord!" : ""}`, s: `Ortiqcha bosish: ${fa}.`, xp: s * 2, again: nback, back: "diqqat" }); } done = 0; $("#sc").textContent = `${i + 1}/${N}`; $("#wd").textContent = seq[i][1]; $("#uz").textContent = short(seq[i][3]); wait(() => { if ($("#wd")) $("#wd").textContent = " "; if ($("#uz")) $("#uz").textContent = " "; }, 1900); wait(step, 2300); }; wait(step, 1300);
}
const TWIN = "quiet:quite,desert:dessert,form:from,three:there,angel:angle,loose:lose,diary:dairy,trial:trail,casual:causal,affect:effect,then:than,brake:break,sweet:sweat,soar:sour,crumble:crumple,adapt:adopt,except:expect,thorough:through".split(",").map(x => x.split(":"));
function odd() {
  const nx = deck(TWIN); let k = 0, sc = 0, a, t0 = performance.now();
  stage(`${head(`<b id="sc">0</b><b id="tm">60</b>`)}<p>Bitta so'z boshqacha yozilgan. Toping!</p><div class="sch" id="gr" style="grid-template-columns:repeat(3,1fr)"></div>`); quit("diqqat");
  const next = () => { a = nx(); if (Math.random() < .5) a = [a[1], a[0]]; const n = Math.min(24, 9 + k * 3), at = rnd(n); $("#gr").innerHTML = Array.from({ length: n }, (_, i) => `<button style="aspect-ratio:auto;min-height:46px;font:600 16px 'Golos Text',sans-serif">${i === at ? a[1] : a[0]}</button>`).join(""); };
  $("#gr").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.textContent === a[1]) { beep(1); sc++; k++; $("#sc").textContent = sc; next(); } else { beep(0); sc = Math.max(0, sc - 1); $("#sc").textContent = sc; b.classList.add("err"); wait(() => b.classList.remove("err"), 250); } };
  next(); clock(60, $("#tm"), () => { const r = best("farq", sc); over({ t: `${sc} ta farq topildi${r ? ": yangi rekord!" : ""}`, xp: sc, again: odd, back: "diqqat" }); });
}
function rest() {
  const R = [["Ko'z: tepaga va pastga", "Bosh va qosh qimirlamaydi, nuqtani faqat ko'zingiz bilan kuzating.", t => [50, 50 + 40 * Math.sin(t * 1.6)]], ["Ko'z: o'ngga aylana", "Nuqta ortidan doira chizing.", t => [50 + 36 * Math.cos(t * 1.3), 50 + 36 * Math.sin(t * 1.3)]], ["Ko'z: chapga aylana", "Endi teskari tomonga.", t => [50 + 36 * Math.cos(t * 1.3), 50 - 36 * Math.sin(t * 1.3)]], ["Ko'z: u yon, bu yon", "Boshni burmay, chetdan chetga qarang.", t => [50 + 44 * Math.sin(t * 1.5), 50]],
  ["Barmoqlar", "Ikkala qo'lning bosh barmog'idan boshlab hamma barmoqni ishqalang.", 0], ["Bosh barmoq va ko'rsatkich", "Chap qo'l «zo'r!» belgisini, o'ng qo'l cho'zilgan ko'rsatkich barmoqni ko'rsatadi. Tez almashtiring.", 0], ["Ikki va ikki", "Bir qo'lda ko'rsatkich va o'rta, ikkinchisida nomsiz va jimjiloq barmoqni cho'zing. Tez almashtiring.", 0], ["Kaftlar va quloqlar", "Kaftlarni tez-tez ishqalab, qarsak chaling, so'ng quloqlarni ohista massaj qiling.", 0]];
  let i = 0; (function step() {
    if (i === R.length) return over({ t: "Dam olindi", s: "Yana yarim soat o'qishga tayyorsiz.", xp: 10, again: rest, back: "diqqat" });
    const [t, d, f] = R[i]; stage(`${head(`<b>${i + 1}/${R.length}</b><b id="tm"></b>`)}<h2>${esc(t)}</h2><p>${esc(d)}</p>${f ? `<div class="eye"><i id="dt"></i></div>` : `<div class="eye" style="display:grid;place-items:center"><div class="big" id="bt">1</div></div>`}<div class="end"><button class="b g" id="nx">Keyingisi</button></div>`); quit("diqqat");
    const go = () => { i++; beep(1); step(); }; $("#nx").onclick = go; const t0 = performance.now(); let raf;
    if (f) { const fr = n => { const [x, y] = f((n - t0) / 1000); $("#dt").style.left = x + "%"; $("#dt").style.top = y + "%"; raf = requestAnimationFrame(fr); }; raf = requestAnimationFrame(fr); later(() => cancelAnimationFrame(raf)); } else { let c = 1; every(() => { c++; $("#bt").textContent = c; }, 1000); }
    clock(15, $("#tm"), go);
  })();
}

/* ---------- ro'yxat sahifalari ---------- */
const P1 = "#36112c", P2 = "#ffe3a3", P3 = "#25b9ab", P4 = "#fff0e2", art = (bg, s) => `<svg viewBox="0 0 250 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="250" height="112" fill="${bg}"/>${s}</svg>`;
const tx = (x, y, s, t, c = P1, a = "middle") => `<text x="${x}" y="${y}" font-family="Unbounded,sans-serif" font-weight="700" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`;
const GAMES = [
  { id: "tezkor", t: "Tezkor 60", d: "Bir daqiqa, to'rt variant, ketma-ket to'g'ri javobga ×5 gacha.", run: fast, a: art("#f26b4b", `<circle cx="125" cy="60" r="38" fill="${P4}"/><path d="M125 60V32M125 60l20 12" stroke="${P1}" stroke-width="7" stroke-linecap="round"/><path d="M117 12h16v10h-16z" fill="${P1}"/><path d="M20 44h44M10 62h50M26 80h36" stroke="${P1}" stroke-width="6" stroke-linecap="round"/>`) },
  { id: "yomgir", t: "So'z yomg'iri", d: "So'z tomga tushguncha tarjimasini toping. Uchta joningiz bor.", run: rain, a: art("#a93a45", `${tx(70, 40, 19, "cloud", P4)}${tx(170, 62, 19, "snow", P2)}<path fill="${P1}" d="M0 112V84h30v10h18V72h30v22h22V80h34v16h20V66h22v26h24V82h50v30z"/><path d="M110 12v14M30 20v12M222 20v14M205 60v8" stroke="${P4}" stroke-width="4" stroke-linecap="round"/>`) },
  { id: "juft", k: "t:juft", t: "Juftlik", d: "Inglizcha va o'zbekcha juftlarni vaqtga qarshi toping.", run: pairs, a: art("#25b9ab", `<rect x="34" y="26" width="84" height="60" rx="12" fill="${P1}"/><rect x="132" y="26" width="84" height="60" rx="12" fill="${P4}"/>${tx(76, 64, 20, "moon", P2)}${tx(174, 64, 20, "oy")}<path d="M112 56h26" stroke="#f26b4b" stroke-width="8"/>`) },
  { id: "rost", t: "Rostmi?", d: "Tarjima to'g'rimi yoki aldayaptimi? Kartani suring.", run: truth, a: art("#ffe3a3", `<g transform="rotate(-9 125 60)"><rect x="82" y="16" width="86" height="88" rx="12" fill="${P1}"/>${tx(125, 56, 17, "lake", P2)}${tx(125, 80, 15, "ko'l?", P4)}</g><path d="m40 44 24 24M64 44 40 68" stroke="#c9443f" stroke-width="8" stroke-linecap="round"/><path d="m190 58 11 12 20-26" stroke="#0f8378" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) },
  { id: "harf", t: "Harflar", d: "Aralashgan harflardan so'zni qayta yig'ing.", run: letters, a: art("#521d3c", ["b", "r", "i", "d", "g", "e"].map((c, i) => `<g transform="translate(${20 + i * 36} ${40 + (i % 2 ? -12 : 10)}) rotate(${i * 7 - 16})"><rect width="31" height="35" rx="7" fill="${i % 3 ? P2 : P3}"/>${tx(15.5, 25, 19, c)}</g>`).join("")) },
  { id: "manzara", t: "Manzara", d: "Assotsiatsiya hikoyasini o'qib, so'zning o'zini eslang.", run: scene, a: art("#f58a5e", `<path d="M50 74c0-26 34-36 70-36 44 0 66 14 72 30l24-18-4 34c-22 22-150 24-162-10z" fill="${P1}"/><circle cx="76" cy="66" r="4" fill="${P4}"/><path d="M112 38v-18l9 9h14l9-9v18c0 12-32 12-32 0z" fill="${P4}"/><path d="M121 34h2M133 34h2" stroke="${P1}" stroke-width="4" stroke-linecap="round"/><path d="M0 92c30-10 40 8 70 0s40 8 70 0 40 8 70 0 30 4 40 0v20H0z" fill="${P3}"/>`) },
  { id: "fel", t: "Noto'g'ri fe'llar", d: "13 guruhdagi 114 ta fe'lning V2 va V3 shakllari.", run: verbs, a: art("#25b9ab", `${tx(52, 66, 22, "go")}${tx(120, 66, 22, "went", P4)}${tx(202, 66, 22, "gone")}<path d="M74 58h12M156 58h10" stroke="${P1}" stroke-width="5"/>`) },
  { id: "oxshash", t: "80 000 so'z", d: "Bilgan so'zingizni inglizchaga aylantiring: ambitsiya → ambition.", run: cognates, a: art("#36112c", `${tx(125, 50, 19, "-tsiya", "#f58a5e")}<path d="M125 58v14m-7-6 7 7 7-7" stroke="${P4}" stroke-width="4" fill="none"/>${tx(125, 97, 23, "-tion", P2)}`) }
];
const FOC = [
  { t: "Schulte jadvali", d: "Sonlarni tartib bilan toping. Ko'rish maydonini kengaytiradi, sonlarni inglizcha o'rgatadi.", k: "t:schulte4", run: schulte, a: art("#f26b4b", [7, 2, 5, 9, 1, 4, 3, 8, 6].map((n, i) => `<rect x="${78 + i % 3 * 33}" y="${8 + (i / 3 | 0) * 33}" width="29" height="29" rx="5" fill="${n === 1 ? P2 : P1}"/>${tx(92.5 + i % 3 * 33, 29 + (i / 3 | 0) * 33, 15, n, n === 1 ? P1 : P4)}`).join("")) },
  { t: "Rang va so'z", d: "Miya so'zni o'qigisi keladi, siz esa rangini aytasiz.", k: "stroop", run: stroop, a: art("#36112c", tx(74, 50, 24, "red", "#7db4ff") + tx(172, 50, 24, "blue", "#ffd94a") + tx(125, 90, 24, "green", "#ff9fd0")) },
  { t: "Xotira zanjiri", d: "Kitobdagi 20, 30, 40 va 50 talik ro'yxatlar: hikoya tuzib, tartibini eslang.", k: "zanjir0", run: () => chain(0), a: art("#25b9ab", [0, 1, 2, 3].map(i => `<rect x="${22 + i * 52}" y="${i % 2 ? 48 : 34}" width="62" height="32" rx="16" fill="none" stroke="${i % 2 ? P4 : P1}" stroke-width="9"/>`).join("")) },
  { t: "Ikki qadam ortga", d: "So'z ikki qadam oldingisiga tengmi? Ishchi xotira mashqi.", k: "nback", u: "%", run: nback, a: art("#ffe3a3", [["rain", "#c9443f"], ["sun", P1], ["rain", "#c9443f"]].map(([w, c], i) => `<rect x="${12 + i * 78}" y="34" width="70" height="46" rx="10" fill="${c}"/>${tx(47 + i * 78, 63, 17, w, P4)}`).join("") + `<path d="M203 28C190 6 60 6 48 28" stroke="${P1}" stroke-width="5" fill="none"/>`) },
  { t: "Farqni top", d: "Quiet orasida quite yashiringan. Imloni ko'z bilan yodlatadi.", k: "farq", run: odd, a: art("#a93a45", [0, 1, 2, 3, 4, 5].map(i => tx(66 + i % 2 * 118, 34 + (i / 2 | 0) * 31, 18, i === 3 ? "quite" : "quiet", i === 3 ? P2 : P4)).join("")) },
  { t: "Ikki daqiqa tanaffus", d: "Kitobdagi ko'z va qo'l gimnastikasi. Har 30 daqiqada bir marta qiling.", run: rest, a: art("#f58a5e", `<path d="M40 56c40-46 130-46 170 0-40 46-130 46-170 0z" fill="${P4}"/><circle cx="125" cy="56" r="27" fill="${P3}"/><circle cx="125" cy="56" r="13" fill="${P1}"/><circle cx="134" cy="47" r="5" fill="${P4}"/>`) }
];
const cards = L => `<div class="gm">${L.map((g, i) => { const k = g.k || g.id, v = S.best[k]; return `<button data-i="${i}">${g.a}<h3>${esc(g.t)}</h3><p>${esc(g.d)}</p>${v !== undefined ? `<span>Rekord: ${v}${g.u || (k.startsWith("t:") ? " s" : "")}</span>` : ""}</button>`; }).join("")}</div>`;
function games() {
  const k = known().length;
  V(`<div class="w pg"><h2>O'yinlar</h2><p class="dim">${k >= 16 ? `So'zlar siz yoqqan ${nf(k)} ta chiroqdan olinadi.` : `Hozircha so'zlar tanlangan binodan (${esc(tumanOf(block(S.b)[0][0]))}) olinadi. 16 ta chiroq yonganda faqat o'zingiz o'rgangan so'zlar chiqadi.`}</p>${cards(GAMES)}</div>`);
  $(".gm").onclick = e => { const b = e.target.closest("button"); if (b) GAMES[b.dataset.i].run(); };
}
let pomo = 0, pomoT;
function focusPage() {
  V(`<div class="w pg"><h2>Diqqat mashqlari</h2><div class="row"><button class="b t" id="pm"></button><p class="dim">Yarim soat o'qing, 5 daqiqa dam oling: kitobdagi ritm.</p></div>${cards(FOC)}</div>`);
  $(".gm").onclick = e => { const b = e.target.closest("button"); if (b) FOC[b.dataset.i].run(); };
  const f = () => { const l = pomo - Date.now(); $("#pm").textContent = l > 0 ? `${Math.floor(l / 6e4)}:${String(Math.floor(l / 1e3) % 60).padStart(2, "0")} qoldi, to'xtatish` : "30 daqiqalik taymer"; }; f(); every(f, 500);
  $("#pm").onclick = () => { clearTimeout(pomoT); if (pomo > Date.now()) pomo = 0; else { pomo = Date.now() + 18e5; pomoT = setTimeout(() => { pomo = 0; beep(1); toast("30 daqiqa o'tdi. Diqqat bo'limida 2 daqiqalik tanaffus kutyapti."); }, 18e5); } f(); };
}
