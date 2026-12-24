{
const $ = s => document.querySelector(s), M = $('#m');
const par = s => s.split('; ').map(x => x.split('='));
const OY = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
const YUZ = ['05/01', '10/06', '01/07'];

// ---- mazmunni o'qish
const SON = (SONLAR_1 + SONLAR_2).split('\n# ').slice(1).map((b, n) => {
  const L = b.trim().split('\n'), [d, bet, tur] = L[0].split('|'), o = { n, d, bet, tur, id: 'son-' + d.replace('/', '-'), E: [], tur2: TURLAR[tur] };
  for (const l of L.slice(1)) {
    const k = l[0], t = l.slice(2);
    if (k === 'Q') o.q = t; if (k === 'Z') o.uz = t; if (k === 'V') o.V = par(t);
    if (k === 'S') o.S = t.split(' | ').map(x => x.split('='));
    if (k === 'A' || k === 'B') { const i = t.indexOf(': '); o[k] = { n: t.slice(0, i), g: t.slice(i + 2).split(' | ').map(x => x.split(' = ')) }; }
    if (k === 'E') { const m = t.match(/^(.*)\[(.+)>(.+)\](.*?) \((.*)\)$/); o.E.push({ id: d + '-' + o.E.length, a: m[1], x: m[2], y: m[3], b: m[4], why: m[5] }); }
    if (k === 'G') { const p = t.split('|'), [kind, v] = p[0].split(' '), r = p[4].match(/^([\d.]+)-([\d.]+) (.*)$/); o.T = { tip: 'grafik', kind, vaqt: v === 't', title: p[1], ser: p[2].split(';'), per: p[3].split(';'), range: [+r[1], +r[2]], unit: r[3], yuz: kind === 'pie' || YUZ.includes(d) }; }
    if (k === 'P') { const p = t.split('|'); o.T = { tip: 'jarayon', title: p[1], q: p[2].split(';') }; }
    if (k === 'M') { const p = t.split('|'); o.T = { tip: 'xarita', title: p[1], q: p[2].split(';') }; }
  }
  return o;
});
const LUG = [...SON.flatMap(s => s.V.map(([en, uz]) => ({ en, uz, s: s.id }))), ...par(RAQAM_TILI).map(([en, uz]) => ({ en, uz, s: 'raqam' })), ...BOGLOVCHI.flatMap(([, t]) => par(t).map(([en, uz]) => ({ en, uz, s: 'bog' })))];
const TOPIC = s => s.T.title;

// ---- xotira
const KEY = 'qizil-ruchka-1', NOL = () => ({ q: {}, w: {}, x: {}, art: {}, dr: {}, tiraj: 0, kun: [], rek: {} });
let H = NOL();
try { H = { ...H, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { }
const saqla = () => { try { localStorage.setItem(KEY, JSON.stringify(H)); } catch { } };
const bugun = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const faol = p => { H.tiraj += p; const b = bugun(); if (!H.kun.includes(b)) H.kun = [...H.kun, b].slice(-400); saqla(); };
const ketma = () => { let b = bugun(), n = 0; if (!H.kun.includes(b)) b--; while (H.kun.includes(b)) { n++; b--; } return n; };
const chop = s => !!H.art[s.id], chopSoni = () => SON.filter(chop).length;
const ORA = [1, 3, 7, 16, 35, 70];
const soz = (en, ok) => { const w = H.w[en] || [0, 0]; w[0] = ok ? Math.min(w[0] + 1, 6) : 1; w[1] = bugun() + ORA[w[0] - 1]; H.w[en] = w; };
const muddat = () => LUG.filter((w, i) => H.w[w.en] && H.w[w.en][1] <= bugun() && LUG.findIndex(q => q.en === w.en) === i);
const UNVON = () => { const n = chopSoni(); return n >= 40 ? 'Bosh muharrir' : n >= 20 ? 'Muharrir' : n >= 8 ? 'Katta muxbir' : n >= 2 ? 'Muxbir' : 'Stajyor'; };

let tt; const toast = t => { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 2600); };
const ayt = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .9; speechSynthesis.speak(u); } catch { } };
const SAY = t => `<button class="say" data-say="${esc(t)}" aria-label="Tinglash: ${esc(t)}"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) ayt(b.dataset.say); });
const nusxa = async t => { try { await navigator.clipboard.writeText(t); toast('Nusxa olindi'); } catch { toast('Nusxa olinmadi. Matnni belgilab oling.'); } };

// ---- savol yuritgich
let tozala = null;
const norm = s => s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim();
function yurit({ title, items, qayt, vaqt, tugadi }) {
  if (tozala) tozala();
  const jami = items.length; let q = [...items], ok = 0, hal = 0, birinchi = 0, tim, tugash = vaqt ? Date.now() + vaqt * 1000 : 0;
  M.innerHTML = `<div class="quiz"><div class="row" style="flex-wrap:nowrap"><a class="back" href="#${qayt}" aria-label="Chiqish">✕</a><div class="bar"><i style="width:0"></i></div><b id="hs"></b></div><p class="dim">${esc(title)}</p><div id="it"></div></div>`;
  const key = e => { if (e.target.matches('input,textarea')) return; const n = +e.key; if (n) { const o = document.querySelectorAll('#it .opt:enabled')[n - 1]; if (o) o.click(); } };
  document.addEventListener('keydown', key);
  tozala = () => { clearInterval(tim); document.removeEventListener('keydown', key); tozala = null; };
  const yakun = () => { tozala(); tugadi(ok, vaqt ? hal : jami); };
  if (vaqt) tim = setInterval(() => { const s = Math.ceil((tugash - Date.now()) / 1000); if (s <= 0) return yakun(); $('#hs').textContent = s + ' s'; $('.bar i').style.width = s / vaqt * 100 + '%'; }, 200);
  const keyingi = () => {
    if (!q.length) return yakun();
    const it = q.shift(), box = $('#it'); box.innerHTML = '';
    if (!vaqt) $('#hs').textContent = `${hal}/${jami}`;
    let bir = false;
    it.chiz(box, (yaxshi, izoh) => {
      if (bir) return; bir = true;
      if (it.karta) { hal++; ok++; return davom(); }
      if (it.natija && !it.q2) it.natija(yaxshi);
      if (yaxshi) { hal++; if (!it.q2) ok++; } else if (vaqt) hal++; else { it.q2 = true; q.splice(Math.min(3, q.length), 0, it); }
      if (!vaqt) $('.bar i').style.width = hal / jami * 100 + '%';
      if (vaqt) return setTimeout(() => tozala && davom(), yaxshi ? 180 : 900);
      const f = document.createElement('div'); f.className = 'fb' + (yaxshi ? ' ok' : ''); f.setAttribute('role', 'status');
      f.innerHTML = `<b>${yaxshi ? 'To\'g\'ri' : 'Xato. Bu savol yana qaytadi'}</b>${izoh ? `<span>${izoh}</span>` : ''}<button class="b">Davom etish</button>`;
      box.append(f); const b = f.querySelector('.b'); b.onclick = davom; b.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest' });
    });
  };
  const davom = () => { if (tozala) keyingi(); };
  keyingi(); scrollTo(0, 0);
}
const tanla = (ask, ok, no, izoh, o = {}) => ({ ...o, chiz(b, done) {
  b.innerHTML = `${o.ust || ''}<div class="row" style="flex-wrap:nowrap"><p class="ask ${o.big ? 'big' : ''}">${esc(ask)}</p>${o.say ? SAY(o.say) : ''}</div>${o.ost ? `<p class="dim">${esc(o.ost)}</p>` : ''}<div class="opts">${aral([ok, ...no]).map(x => `<button class="opt">${esc(x)}</button>`).join('')}</div>`;
  b.querySelectorAll('.opt').forEach(e => e.onclick = () => { const y = e.textContent === ok; b.querySelectorAll('.opt').forEach(k => { k.disabled = true; if (k.textContent === ok) k.classList.add('ok'); }); if (!y) e.classList.add('no'); done(y, izoh ? esc(izoh) : ''); });
} });
const terish = (ask, ans, izoh, o = {}) => ({ ...o, chiz(b, done) {
  const niq = n => ans.split(' ').map(w => w.slice(0, n) + (w.length > n ? '_'.repeat(w.length - n) : '')).join(' '); let h = 1;
  b.innerHTML = `<p class="ask">${esc(ask)}</p><p class="dim" id="nq" style="font:500 18px ui-monospace,monospace;overflow-wrap:break-word"></p><form><input class="in" id="jv" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Inglizcha yozing"><div class="row" style="margin-top:12px"><button class="b">Tekshirish</button><button type="button" class="b g" id="yr">Harf ochish</button></div></form>`;
  const i = b.querySelector('input'), nq = b.querySelector('#nq'); nq.textContent = niq(h); i.focus({ preventScroll: true });
  b.querySelector('#yr').onclick = () => { nq.textContent = niq(++h); i.focus(); };
  b.querySelector('form').onsubmit = e => { e.preventDefault(); if (!i.value.trim()) return; const y = norm(i.value) === norm(ans); i.disabled = true; b.querySelectorAll('form .b').forEach(k => k.disabled = true); done(y, (y ? '' : `To'g'risi: <b>${esc(ans)}</b>. `) + (izoh ? esc(izoh) : '')); };
} });
const yigish = (uz, en) => ({ chiz(b, done) {
  const w = en.replace(/\.$/, '').split(' '), p = aral(w.map((t, i) => ({ t: i ? t : t[0].toLowerCase() + t.slice(1), i }))), tan = [];
  const ch = () => {
    b.innerHTML = `<p class="ask">${esc(uz)}</p><p class="dim">So'zlarni bosib, inglizcha gap yig'ing.</p><div class="tiles t">${tan.map((k, j) => `<button data-o="${j}">${esc(p[k].t)}</button>`).join('')}</div><div class="tiles">${p.map((x, k) => `<button data-k="${k}" ${tan.includes(k) ? 'disabled style="visibility:hidden"' : ''}>${esc(x.t)}</button>`).join('')}</div><button class="b" id="tk" style="margin-top:16px" ${tan.length < w.length ? 'disabled' : ''}>Tekshirish</button>`;
    b.querySelectorAll('[data-k]').forEach(e => e.onclick = () => { tan.push(+e.dataset.k); ch(); });
    b.querySelectorAll('[data-o]').forEach(e => e.onclick = () => { tan.splice(+e.dataset.o, 1); ch(); });
    b.querySelector('#tk').onclick = () => { const y = norm(tan.map(k => p[k].t).join(' ')) === norm(en); b.querySelectorAll('button').forEach(k => k.disabled = true); done(y, `<b>${esc(en)}</b>`); ayt(en); };
  }; ch();
} });
const xatoTop = e => ({ natija: ok => { ok ? delete H.x[e.id] : H.x[e.id] = 1; }, chiz(b, done) {
  const wr = (t, x) => t.split(' ').filter(Boolean).map(w => `<button data-x="${x}">${esc(w)}</button>`).join(' '); let u = 0;
  b.innerHTML = `<p class="ask">Bitta xato bor. Uni qizil ruchka bilan belgilang.</p><p class="sent">${wr(e.a, 0)} ${wr(e.x, 1)} ${wr(e.b, 0)}</p><div id="tz"></div>`;
  const izoh = `<b>${esc(e.a + e.y + e.b)}</b><br>${esc(e.why)}`, qot = () => b.querySelectorAll('.sent button').forEach(k => k.disabled = true);
  const och = () => { qot(); b.querySelectorAll('[data-x="1"]').forEach(k => k.classList.add('x')); };
  b.querySelectorAll('.sent button').forEach(k => k.onclick = () => {
    if (k.dataset.x === '0') { k.classList.add('miss'); if (++u >= 2) { och(); done(false, izoh); } else toast('Bu so\'z joyida. Yana qarang.'); return; }
    och(); const z = b.querySelector('#tz');
    z.innerHTML = `<form style="margin-top:16px"><label for="tj">Endi to'g'risini yozing (<s>${esc(e.x)}</s> o'rniga)</label><input class="in" id="tj" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:8px"><button class="b" style="margin-top:12px">Tuzatish</button></form>`;
    const i = z.querySelector('input'); i.focus({ preventScroll: true });
    z.querySelector('form').onsubmit = v => { v.preventDefault(); if (!i.value.trim()) return; i.disabled = true; z.querySelector('.b').disabled = true; done(norm(i.value) === norm(e.y), izoh); };
  });
} });
const tartib = (ask, qat, izoh) => ({ chiz(b, done) {
  const p = aral(qat.map((t, i) => ({ t, i }))); let k = 0, x = 0;
  b.innerHTML = `<p class="ask">${esc(ask)}</p><p class="dim">Birinchisidan boshlab tartib bilan bosing.</p><div class="opts">${p.map(q => `<button class="opt" data-i="${q.i}">${esc(q.t)}</button>`).join('')}</div>`;
  b.querySelectorAll('.opt').forEach(e => e.onclick = () => {
    if (+e.dataset.i !== k) { x++; e.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 180); return; }
    k++; e.disabled = true; e.classList.add('ok'); e.textContent = k + '. ' + e.textContent; e.style.order = k - 99;
    if (k === qat.length) done(x <= 2, (x ? `Noto'g'ri bosish: ${x}. ` : '') + (izoh || ''));
  });
} });
const boshqa = (en, f, n = 3) => aral(LUG.filter(w => w.en !== en && f(w) !== f(LUG.find(q => q.en === en)))).slice(0, n).map(f);
const enUz = w => tanla(w.en, w.uz, boshqa(w.en, q => q.uz), '', { big: true, say: w.en, natija: ok => soz(w.en, ok) });
const uzEn = w => terish(w.uz, w.en, '', { natija: ok => soz(w.en, ok) });

// ---- son bosqichlari
const BOS = [
  ['soz', 'Iboralar', '8 ta ibora: tanlash va yozish', '<path d="M10 14h32v24H10zM16 22h20M16 30h13"/>'],
  ['savol', 'Savol tahlili', 'Insho turi, g\'oyalar, reja', '<path d="M18 20a8 8 0 1 1 11 8c-2 1-3 2-3 5M26 40v1"/>'],
  ['xato', 'Qizil ruchka', 'Xatoni toping va tuzating', '<path d="M12 40l3-10 20-20 7 7-20 20zM31 14l7 7"/>'],
  ['gap', 'Gap yig\'ish', 'Kuchli gaplarni so\'zlardan tuzing', '<path d="M8 16h14v9H8zM26 16h18v9H26zM8 30h20v9H8zM32 30h12v9H32z"/>'],
  ['raqam', '1-topshiriq', 'Grafik, jarayon yoki xarita tili', '<path d="M10 10v32h34M18 36V26M27 36V16M36 36V22"/>'],
];
const xaritaSavol = T => {
  const q = [], of = /typical/.test(T.title), A = 'the Japanese office', B = 'the American office';
  T.q.forEach(x => {
    if (x[0] === '+') { const t = x.slice(1); of ? q.push(tanla('Rasmga mos gapni tanlang', `Only ${B} has a ${t}.`, [`Only ${A} has a ${t}.`, `Both offices have a ${t}.`], 'only = faqat, both = ikkalasi ham')) : q.push(tanla('Rasmga mos gapni tanlang', `A new ${t} was built.`, [`The ${t} was removed.`, `The ${t} remained unchanged.`], 'be built = qurilmoq. Xaritada kim qurgani muhim emas, shuning uchun majhul nisbat.')); }
    else if (x[0] === '-') { const t = x.slice(1); of ? q.push(tanla('Rasmga mos gapni tanlang', `Only ${A} has a ${t}.`, [`Only ${B} has a ${t}.`, `Neither office has a ${t}.`], 'neither = hech biri')) : q.push(tanla('Rasmga mos gapni tanlang', `The ${t} was removed.`, [`A new ${t} was added.`, `The ${t} was made larger.`], 'be removed = olib tashlanmoq')); }
    else if (x.includes('=')) { const t = x.split('=')[0]; q.push(of ? tanla('Rasmga mos gapni tanlang', `Both offices have a ${t}.`, [`Only ${A} has a ${t}.`, `Neither office has a ${t}.`], 'both = ikkalasi ham') : tanla('Rasmga mos gapni tanlang', `The ${t} remained unchanged.`, [`The ${t} was replaced.`, `The ${t} was knocked down.`], 'remain unchanged = o\'zgarishsiz qolmoq')); }
    else { const [a, b] = x.split('>'), ko = /s$/.test(a) ? 'were' : 'was'; q.push(of ? tanla('Rasmga mos gapni tanlang', `The Japanese plan shows ${a}, while the American plan shows ${b}.`, [`The Japanese plan shows ${b}, while the American plan shows ${a}.`, `Both plans show ${a}.`], 'while ikki narsani solishtiradi') : tanla('Rasmga mos gapni tanlang', `The ${a} ${ko} replaced by ${/s$/.test(b) ? '' : 'a '}${b}.`, [`The ${b} ${/s$/.test(b) ? 'were' : 'was'} replaced by ${/s$/.test(a) ? '' : 'a '}${a}.`, `The ${a} ${ko} not changed.`], 'A was replaced by B = A o\'rniga B keldi')); }
  });
  const ch = (k) => T.q.map(x => { let t, g = 0; if (x[0] === '+') { t = k ? x.slice(1) : ''; g = 1; } else if (x[0] === '-') t = k ? '' : x.slice(1); else if (x.includes('=')) t = x.split('=')[0]; else { t = x.split('>')[k]; g = k; } return t ? `<span class="${g && !of ? 'g' : ''}">${esc(t)}</span>` : ''; }).join('');
  const ust = `<p class="dim" style="margin-top:12px">${esc(T.title)}</p><div class="map"><div><b>${of ? 'Japan' : 'Avval'}</b>${ch(0)}</div><div><b>${of ? 'USA' : 'Keyin'}</b>${ch(1)}</div></div>`;
  return q.map(x => { const c = x.chiz; x.chiz = (b, d) => { c(b, d); b.insertAdjacentHTML('afterbegin', ust); }; return x; });
};
const jarayonSavol = T => {
  const V = T.q.map(s => s.match(/^(.*?) (is|are) ([a-z]+(?:ed|en|un|ut|pt|ld))\b(.*)$/)).filter(Boolean);
  return [tartib(T.title, T.q, ''), ...aral(V).slice(0, 4).map(m => tanla(`${m[1]} ___${m[4]}.`, `${m[2]} ${m[3]}`, [`has ${m[3]}`, `${m[2]} being`], `Jarayonda ish-harakatni kim qilgani aytilmaydi: ${m[2]} + V3 (Present Simple Passive).`))];
};
const raqamSavol = (T, seed) => {
  if (T.tip === 'xarita') return xaritaSavol(T); if (T.tip === 'jarayon') return jarayonSavol(T);
  const d = grafikYasa(T, seed), ust = `<p class="ask">${esc(T.title)}</p>${grafikChiz(T, d)}<p class="dim" style="font-size:14px">Raqamlar mashq uchun o'ylab topilgan.</p>`;
  const Q = grafikSavol(T, d), over = Q.filter(q => /overview/.test(q.ask)), rest = aral(Q.filter(q => !/overview/.test(q.ask)));
  return aral([...over, ...rest].slice(0, 5)).map(q => { const [a, o] = q.ask.split('|'); return tanla(o || a, q.ok, q.no, q.why, { ust, ost: o ? a : '' }); });
};
const savollar = (s, k) => {
  if (k === 'soz') {
    const W = s.V.map(([en, uz]) => ({ en, uz })), kar = g => ({ karta: 1, chiz(b, done) { b.innerHTML = `<p class="ask">Avval o'qing va tinglang</p>${g.map(w => `<div class="wd"><div><b>${esc(w.en)}</b><span class="dim">${esc(w.uz)}</span></div>${SAY(w.en)}</div>`).join('')}<button class="b" style="margin-top:18px">Tayyorman</button>`; b.querySelector('.b').onclick = () => done(true); } });
    return [kar(W.slice(0, 4)), ...aral(W.slice(0, 4)).map(enUz), kar(W.slice(4)), ...aral(W.slice(4)).map(enUz), ...aral(W).map(w => uzEn(w))];
  }
  if (k === 'savol') {
    const T = s.tur2, bt = aral(Object.values(TURLAR).filter(t => t !== T && !(/Causes/.test(t.en) && /Causes/.test(T.en)) && !(/dvantage/.test(t.en) && /dvantage/.test(T.en)) && !(s.tur === 'two' || t.en === 'Two-part question' && /cause|solution/.test(s.tur)) || (s.tur === 'two' && ['Opinion essay', 'Discussion essay', 'Advantages and disadvantages'].includes(t.en)))).slice(0, 3).map(t => t.n);
    return [tanla(s.q, T.n, bt, T.bel, { ost: 'Bu qaysi turdagi insho?' }),
      ...aral(['A', 'B'].flatMap(z => s[z].g.map(g => [z, g]))).map(([z, [en, uz]]) => tanla(en, s[z].n, [s[z === 'A' ? 'B' : 'A'].n], uz, { ost: 'Bu g\'oya qaysi tomonga kiradi?', say: en })),
      tartib('Inshoni to\'g\'ri tartibda joylang', T.reja.map(r => r[2]), T.reja.map(r => esc(r[0])).join(', '))];
  }
  if (k === 'xato') return s.E.map(xatoTop).concat(aral(SON.flatMap(x => x.E).filter(e => !s.E.includes(e))).slice(0, 3).map(xatoTop));
  if (k === 'gap') return s.S.map(([en, uz]) => yigish(uz, en)).concat(aral([...s.A.g, ...s.B.g]).slice(0, 2).map(([en, uz]) => yigish(uz, en)));
  return raqamSavol(s.T, s.n * 97 + 13);
};

function natija(n, j, tkst, tugma) {
  M.innerHTML = `<div class="w end"><b>${n}/${j}</b><h2>${esc(tkst)}</h2><p class="dim">Tiraj: ${H.tiraj.toLocaleString('ru')} nusxa</p><div class="row">${tugma}</div></div>`; scrollTo(0, 0);
}
function bosqich(s, k) {
  const i = BOS.findIndex(b => b[0] === k);
  yurit({ title: `${s.d} soni, ${BOS[i][1]}`, items: savollar(s, k), qayt: s.id, tugadi: (n, j) => {
    const y = Math.round(n / j * 100); H.q[s.id] = { ...H.q[s.id], [k]: Math.max(y, H.q[s.id]?.[k] || 0) }; faol(n * 10);
    const kq = BOS.find(b => !(b[0] in H.q[s.id]));
    natija(n, j, y >= 80 ? 'Sahifa tayyor' : 'Sahifa yopildi, xatolar takrorga tushdi', `<button class="b" id="kd">${kq ? kq[1] : 'Maqola yozish'}</button><a class="b g" href="#${s.id}" style="text-decoration:none">Songa qaytish</a>`);
    $('#kd').onclick = () => kq ? bosqich(s, kq[0]) : yozuv(s);
  } });
}

// ---- sahifalar
const RUCHKA = '<svg viewBox="0 0 300 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 78c50-22 90 12 150-6s90-20 150-4v36H0z" fill="#e3b800"/><path d="M34 74c18-16 26 12 44-2s22 10 40-3 20 8 36-1" fill="none" stroke="#e3122b" stroke-width="5" stroke-linecap="round"/><g transform="translate(157 66) rotate(-32)"><path d="M0 0l20-10v20z" fill="#f3d9c4"/><path d="M0 0l8-4v8z" fill="#e3122b"/><path d="M20-10h108v20H20z" fill="#e3122b"/><path d="M20 3h108v7H20z" fill="#a80a1e"/><path d="M20-7h108v3H20z" fill="#ff6a76"/><path d="M112-10h16v20h-16z" fill="#1a0f10"/></g></svg>';
function bosh() {
  const s = SON.find(x => !chop(x)) || SON[0], bn = Object.keys(H.q[s.id] || {}).length, md = muddat().length;
  M.innerHTML = `<section class="hero"><div class="w"><div class="l"><h1>Qizil ruchka</h1><p>Siz ingliz gazetasining muharririsiz. IELTS Writing bo'yicha 56 ta son bor: iborani o'rganasiz, xatoni tuzatasiz, maqolani o'zingiz yozasiz.</p>
  <div class="st"><div><b>${chopSoni()}/56</b><span>chop etilgan</span></div><div><b>${H.tiraj.toLocaleString('ru')}</b><span>tiraj</span></div><div><b>${ketma()}</b><span>kun ketma-ket</span></div><div><b>${UNVON()}</b><span>lavozim</span></div></div>
  <div class="row"><a class="b" href="#${s.id}" style="text-decoration:none">${bn ? 'Davom etish' : 'Ishni boshlash'}: ${s.d}</a>${md ? `<button class="b" style="background:#1a0f10;color:#fff" id="tk">Takror: ${md} ibora</button>` : ''}</div></div>
  <div class="press"><svg viewBox="0 0 520 130" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="r" x2="0" y2="1"><stop stop-color="#6b5a5c"/><stop offset=".35" stop-color="#3a2a2c"/><stop offset="1" stop-color="#120809"/></linearGradient></defs><path d="M0 0h34v130H0zM486 0h34v130h-34z" fill="#1a0f10"/><path d="M22 6h476v52H22z" fill="url(#r)"/><path d="M22 66h476v44H22z" fill="url(#r)"/><path d="M22 58h476v8H22z" fill="#0b0405"/><circle cx="17" cy="32" r="9" fill="#ffd91a"/><circle cx="503" cy="32" r="9" fill="#ffd91a"/><circle cx="17" cy="88" r="9" fill="#ffd91a"/><circle cx="503" cy="88" r="9" fill="#ffd91a"/></svg>
  <div class="sheet"><div class="m"><span>${s.d} soni</span><span>${esc(s.tur2.en)}</span></div><h2>${esc(s.q)}</h2><div class="ph">${RUCHKA}</div><div class="cols"><div>${'<div class="ln"></div>'.repeat(9)}</div><div>${'<div class="ln"></div>'.repeat(9)}</div></div></div></div></div></section>
  <section class="w band"><h2>Barcha sonlar</h2><p class="dim">Har bir son kitobdagi bitta 2023-yil imtihoniga mos. Xohlaganidan boshlang.</p>${OY.map((o, i) => { const l = SON.filter(x => +x.d.slice(3) === i + 1); return `<div class="mon"><h3>${o}</h3><div class="kiosk">${l.map(x => { const q = H.q[x.id] || {}; return `<a class="iss ${chop(x) ? 'pub' : ''}" href="#${x.id}"><i><span>${x.d}</span>${chop(x) ? '<span>chop etildi</span>' : ''}</i><b>${esc(qisqa(x.uz))}</b><small>${esc(x.tur2.n)}</small><div class="pips">${BOS.map(b => `<u class="${b[0] in q ? 'f' : ''}"></u>`).join('')}<u class="${chop(x) ? 'f' : ''}"></u></div></a>`; }).join('')}</div></div>`; }).join('')}</section>`;
  if (md) $('#tk').onclick = () => oyin('takror');
}
const qisqa = t => t.length > 74 ? t.slice(0, t.lastIndexOf(' ', 72)) + ' ...' : t;
function son(s) {
  const q = H.q[s.id] || {}, kn = SON[s.n + 1];
  M.innerHTML = `<section class="qbox"><div class="w band" style="padding-top:10px"><a class="back" href="#bosh">‹ Sonlar</a><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><h1>${esc(s.q)}</h1>${SAY(s.q)}</div><p class="uz">${esc(s.uz)}</p></div></section>
  <section class="w band"><div class="row sp"><h2>${s.d} soni</h2><span class="dim">${esc(s.tur2.n)}. Kitobdagi to'liq tahlil va namuna: ${s.bet}-bet</span></div>
  <div class="steps">${BOS.map(b => `<button class="step" data-b="${b[0]}"><svg viewBox="0 0 52 52" fill="none" stroke="var(--redt)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b[3]}</svg><div><b>${b[1]}</b><span>${b[0] === 'raqam' ? esc(TOPIC(s)) : b[2]}</span></div><em>${b[0] in q ? q[b[0]] + '%' : ''}</em></button>`).join('')}
  <button class="step" id="yz" style="background:var(--yel);color:#1a0f10"><svg viewBox="0 0 52 52" fill="none" stroke="#1a0f10" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M10 8h32v36H10zM16 16h20M16 24h20M16 32h12"/></svg><div><b>Maqola yozish</b><span style="color:#1a0f10">${chop(s) ? 'Chop etilgan. Yangi nashr yozish mumkin' : 'O\'z inshongizni yozing va chop eting'}</span></div><em></em></button></div>
  <div style="margin-top:34px" class="wl"><div><h3>Iboralar</h3>${s.V.map(([e, u]) => `<div class="wd"><div><b>${esc(e)}</b><span class="dim">${esc(u)}</span></div>${SAY(e)}</div>`).join('')}</div>
  <div><h3>G'oyalar</h3>${['A', 'B'].map(z => `<p style="margin-top:12px;font-weight:700;color:var(--redt)">${esc(s[z].n)}</p>${s[z].g.map(g => `<div class="wd"><div><b>${esc(g[0])}</b><span class="dim">${esc(g[1])}</span></div>${SAY(g[0])}</div>`).join('')}`).join('')}</div></div>
  ${kn ? `<p style="margin-top:26px"><a class="back" href="#${kn.id}">Keyingi son: ${kn.d} ›</a></p>` : ''}</section>`;
  M.querySelectorAll('[data-b]').forEach(e => e.onclick = () => bosqich(s, e.dataset.b)); $('#yz').onclick = () => yozuv(s);
}

// ---- muharrir stoli
const sozlar = t => (t.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []);
const BOG = BOGLOVCHI.flatMap(([, t]) => par(t).map(x => x[0]));
const TOXT = new Set('that this with from they their them have been more many some people because should would could which when there these those will also other what your about than into like very only most such over just being were does make'.split(' '));
const bormi = (t, en) => { const T = ' ' + norm(t).replace(/[^a-z' -]/g, ' ') + ' '; const w = norm(en).split(' ').filter(x => !['a', 'the', 'to', 'of', 'for', 'on', 'in', 'with', 'be', 'somebody', 'your'].includes(x)); return w.every(x => T.includes(' ' + x.slice(0, Math.max(4, x.length - 3)))); };
function tahlil(t, s) {
  const w = sozlar(t), g = t.split(/[.!?]+/).filter(x => sozlar(x).length), low = t.toLowerCase();
  const san = {}; w.forEach(x => { x = x.toLowerCase(); if (x.length > 3 && !TOXT.has(x)) san[x] = (san[x] || 0) + 1; });
  const izoh = []; TEKSHIR.forEach(([r, n]) => { const m = [...new Set((t.match(r) || []).map(x => x.trim()))]; if (m.length) izoh.push([m.slice(0, 4), n]); });
  const uzun = g.find(x => sozlar(x).length > 38); if (uzun) izoh.push([[uzun.trim().split(/\s+/).slice(0, 6).join(' ') + ' ...'], 'Bu gap juda uzun. Ikkiga bo\'lib ko\'ring.']);
  return { n: w.length, g: g.length, ort: g.length ? Math.round(w.length / g.length) : 0, ab: t.split(/\n+/).filter(x => x.trim()).length, bog: BOG.filter(b => new RegExp('\\b' + b.toLowerCase() + '\\b').test(low)), v: s.V.filter(v => bormi(t, v[0])).map(v => v[0]), tak: Object.entries(san).filter(x => x[1] >= Math.max(5, w.length / 40)).sort((a, b) => b[1] - a[1]).slice(0, 4), izoh };
}
const OLCH = [['Qisqa xabar', 50], ['Maqola', 150], ['To\'liq insho', 250]];
function yozuv(s) {
  if (tozala) tozala();
  const D = H.dr[s.id] || { t: '', h: '', o: 0 }, R = s.tur2.reja; let tim, qol = 0;
  M.innerHTML = `<div class="w" style="padding-top:8px"><a class="back" href="#${s.id}">‹ ${s.d} soni</a><h2 style="font-size:clamp(23px,3.6vw,32px)">${esc(s.q)}</h2><p class="dim" style="margin-top:6px">${esc(s.uz)}</p>
  <div class="edit"><div><div class="row sp"><div class="chips" role="group" aria-label="Hajm">${OLCH.map((o, i) => `<button class="chip" data-o="${i}">${o[0]}, ${o[1]}+ so'z</button>`).join('')}</div><button class="chip" id="vq">40 daqiqa</button></div>
  <input class="in" id="sarlavha" maxlength="90" placeholder="Sarlavha (inglizcha)" aria-label="Sarlavha" style="margin:12px 0"><textarea id="matn" spellcheck="false" aria-label="Maqola matni" placeholder="Yozishni boshlang. Abzatslar orasida qator tashlang."></textarea>
  <div class="row" style="margin-top:10px"><div class="bar"><i></i></div><b id="son"></b></div><div class="row" style="margin-top:14px"><button class="b r" id="chop">Chop etish</button><button class="b g" id="nus">Claude tekshirishi uchun nusxa</button></div></div>
  <div class="side"><div><h3>Reja</h3><p class="dim" style="font-size:14px">Gap boshini bosing, matnga qo'shiladi.</p>${R.map((r, i) => `<div class="note"><b>${r[0]}</b><br><span class="dim">${r[1]}</span><div class="chips"><button class="chip" data-g="${i}">${esc(r[2])}</button></div></div>`).join('')}</div>
  <div><h3>Son iboralari</h3><div class="chips" id="ib"></div></div><div><h3>Qizil ruchka izohlari</h3><div id="iz" aria-live="polite"></div></div></div></div></div>`;
  const tx = $('#matn'), sh = $('#sarlavha'); tx.value = D.t; sh.value = D.h;
  const yangi = () => {
    const a = tahlil(tx.value, s), o = OLCH[D.o];
    $('#son').textContent = `${a.n} / ${o[1]}`; $('.bar i').style.width = Math.min(100, a.n / o[1] * 100) + '%'; $('#chop').disabled = a.n < o[1];
    M.querySelectorAll('[data-o]').forEach((e, i) => { e.classList.toggle('on', i === D.o); e.setAttribute('aria-pressed', i === D.o); });
    $('#ib').innerHTML = s.V.map(v => `<span class="chip ${a.v.includes(v[0]) ? 'f' : ''}" title="${esc(v[1])}">${a.v.includes(v[0]) ? '✓ ' : ''}${esc(v[0])}</span>`).join('');
    const q = a.izoh.map(([m, n]) => `<div class="note"><mark>${m.map(esc).join('</mark>, <mark>')}</mark><br>${esc(n)}</div>`);
    if (a.tak.length) q.push(`<div class="note"><mark>${a.tak.map(x => esc(x[0]) + ' ×' + x[1]).join(', ')}</mark><br>Ko'p takrorlangan. Sinonim qidiring.</div>`);
    if (a.n >= 40 && a.bog.length < 2) q.push('<div class="note">Bog\'lovchi kam. However, For example, As a result kabi so\'z qo\'shing.</div>');
    if (a.n >= 120 && a.ab < 3) q.push('<div class="note">Abzatslarga bo\'ling: kirish, asosiy qism, xulosa.</div>');
    $('#iz').innerHTML = (a.n ? `<div class="note">${a.g} gap, o'rtacha ${a.ort} so'z, ${a.ab} abzats${a.bog.length ? '. Bog\'lovchilar: ' + a.bog.map(esc).join(', ') : ''}</div>` : '<p class="dim">Yozganingiz sari izohlar shu yerda chiqadi.</p>') + q.join('') + (a.n ? '<p class="dim" style="font-size:14px;margin-top:8px">Bu oddiy tekshiruv, hamma xatoni topmaydi va ball qo\'ymaydi.</p>' : '');
    return a;
  };
  const yoz = () => { D.t = tx.value; D.h = sh.value; H.dr[s.id] = D; saqla(); };
  tx.oninput = () => { yoz(); yangi(); }; sh.oninput = yoz;
  M.querySelectorAll('[data-o]').forEach(e => e.onclick = () => { D.o = +e.dataset.o; yoz(); yangi(); });
  M.querySelectorAll('[data-g]').forEach(e => e.onclick = () => { const g = R[e.dataset.g][2].replace(/\s*\.\.\..*$/, ''); tx.value += (tx.value.trim() ? '\n\n' : '') + g + ' '; tx.focus(); yoz(); yangi(); });
  $('#vq').onclick = e => { const b = e.currentTarget; if (tim) { clearInterval(tim); tim = 0; b.textContent = '40 daqiqa'; tozala = null; return; } qol = Date.now() + 24e5; const y = () => { const q = Math.max(0, Math.ceil((qol - Date.now()) / 1000)); b.textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')} (to'xtatish)`; if (!q) { clearInterval(tim); toast('Vaqt tugadi'); } }; y(); tim = setInterval(y, 1000); tozala = () => { clearInterval(tim); tozala = null; }; };
  $('#nus').onclick = () => nusxa(`Men IELTS Writing Task 2 inshosini yozdim. Uni 4 ta mezon bo'yicha tekshirib, xatolarni oddiy o'zbek tilida tushuntir, taxminiy band ayt va 3 ta aniq maslahat ber.\n\nSavol: ${s.q}\n\nInsho:\n${tx.value}`);
  $('#chop').onclick = () => {
    if (tozala) tozala(); const a = yangi(), bir = !chop(s), p = a.n * 5 + a.v.length * 50 + a.bog.length * 20;
    H.art[s.id] = { t: tx.value.trim(), h: sh.value.trim(), n: a.n, k: bugun() }; delete H.dr[s.id]; faol(p);
    M.innerHTML = `<div class="w band"><h2>${bir ? 'Son chop etildi' : 'Yangi nashr chiqdi'}</h2><p class="dim">Tirajga +${p}. ${a.n} so'z, ${a.v.length} ta son iborasi, ${a.bog.length} ta bog'lovchi.</p>${qogoz(s)}<div class="row" style="margin-top:18px"><a class="b" href="#bosh" style="text-decoration:none">Barcha sonlar</a>${SON[s.n + 1] ? `<a class="b g" href="#${SON[s.n + 1].id}" style="text-decoration:none">Keyingi son</a>` : ''}</div></div>`; scrollTo(0, 0);
  };
  if (!D.t && chop(s)) { tx.value = H.art[s.id].t; sh.value = H.art[s.id].h; }
  yangi(); scrollTo(0, 0);
}
const qogoz = s => { const a = H.art[s.id]; return `<article class="paper"><div class="m"><span>${s.d} soni</span><span>${a.n} so'z</span></div><h3>${esc(a.h || s.q)}</h3><div class="tx">${esc(a.t)}</div></article>`; };

// ---- mashqlar
const OYIN = {
  dedlayn: ['Dedlayn 60', '60 soniyada nechta ibora topasiz', () => ({ vaqt: 60, items: aral(LUG).slice(0, 90).map(w => tanla(w.en, w.uz, boshqa(w.en, q => q.uz), '', { big: true })) })],
  xato: ['Xato ovi', '10 ta gap, har birida bitta xato. Avval o\'zingiz adashganlari chiqadi', () => { const E = SON.flatMap(s => s.E); return { items: [...aral(E.filter(e => H.x[e.id])), ...aral(E.filter(e => !H.x[e.id]))].slice(0, 10).map(xatoTop) }; }],
  kuchli: ['Kuchli so\'z', 'Oddiy so\'zni rasmiyroq va aniqroq so\'zga almashtiring', () => ({ items: aral(KUCHLI).slice(0, 12).map(([a, b, c, u]) => tanla(a, b, [c], u, { big: true, ost: 'Inshoda qaysi biri to\'g\'ri va kuchliroq?' })) })],
  gap: ['Gap ustaxonasi', '8 ta gapni so\'zlardan yig\'ing', () => ({ items: aral(SON.flatMap(s => s.S)).slice(0, 8).map(([e, u]) => yigish(u, e)) })],
  grafik: ['Grafik o\'qish', 'Har safar yangi raqamlar, 1-topshiriq tili', () => { const s = aral(SON.filter(x => x.T.tip === 'grafik'))[0]; return { items: raqamSavol(s.T, Math.floor(Math.random() * 1e6)) }; }],
  raqamtil: ['Raqamlar tili', 'Oshdi, tushdi, barqaror: grafik iboralari', () => ({ items: aral(LUG.filter(w => w.s === 'raqam')).slice(0, 12).map((w, i) => i % 2 ? uzEn(w) : enUz(w)) })],
  bog: ['Bog\'lovchilar', 'Fikrlarni ulaydigan so\'zlar', () => ({ items: aral(LUG.filter(w => w.s === 'bog')).slice(0, 12).map((w, i) => i % 2 ? uzEn(w) : enUz(w)) })],
  takror: ['Takror', 'Muddati kelgan iboralar', () => ({ items: aral(muddat()).slice(0, 20).map(w => H.w[w.en][0] > 1 ? uzEn(w) : enUz(w)) })],
};
function oyin(k) {
  const o = OYIN[k], c = o[2](); if (!c.items.length) return toast('Hozircha takror yo\'q. Avval bitta son iboralarini o\'rganing.');
  yurit({ title: o[0], ...c, qayt: 'mashq', tugadi: (n, j) => {
    const r = c.vaqt ? n : Math.round(n / Math.max(1, j) * 100), yangi = r > (H.rek[k] || 0); if (yangi) H.rek[k] = r; faol(n * 10);
    natija(n, j, yangi ? 'Yangi rekord' : 'Mashq tugadi', '<button class="b" id="yn">Yana</button><a class="b g" href="#mashq" style="text-decoration:none">Mashqlar</a>'); $('#yn').onclick = () => oyin(k);
  } });
}
function mashq() {
  const md = muddat().length, xs = Object.keys(H.x).length;
  M.innerHTML = `<section class="w band"><h2>Mashq xonasi</h2><p class="dim">5 daqiqalik o'yinlar. Hammasi tirajga qo'shiladi.</p><div class="games">${['takror', ...Object.keys(OYIN).filter(k => k !== 'takror')].map(k => `<button class="game ${k === 'takror' && md ? 'hot' : ''}" data-k="${k}"><b>${OYIN[k][0]}</b><span>${OYIN[k][1]}</span><small>${k === 'takror' ? md + ' ta kutmoqda' : k === 'xato' && xs ? xs + ' ta eski xato bor' : H.rek[k] ? 'Rekord: ' + H.rek[k] + (k === 'dedlayn' ? '' : '%') : 'Hali o\'ynalmagan'}</small></button>`).join('')}</div></section>`;
  M.querySelectorAll('[data-k]').forEach(e => e.onclick = () => oyin(e.dataset.k));
}
function lugat() {
  let f = '', t = 'hammasi', n = 60;
  M.innerHTML = `<section class="w band"><h2>Lug'at</h2><p class="dim">${LUG.length} ta ibora. Yonidagi belgi: necha marta to'g'ri topganingiz.</p><input class="in" id="qd" type="search" placeholder="Inglizcha yoki o'zbekcha qidiring" aria-label="Qidirish" style="margin-top:14px"><div class="chips">${[['hammasi', 'Hammasi'], ['bilgan', 'O\'rganilayotgan'], ['raqam', 'Grafik tili'], ['bog', 'Bog\'lovchilar']].map(x => `<button class="chip" data-t="${x[0]}">${x[1]}</button>`).join('')}</div><div class="wl" id="ro" style="margin-top:14px"></div><button class="b g" id="yn" style="margin-top:16px">Yana ko'rsatish</button></section>`;
  const ch = () => {
    const l = LUG.filter(w => (t === 'hammasi' || (t === 'bilgan' ? H.w[w.en] : w.s === t)) && (!f || (w.en + ' ' + w.uz).toLowerCase().includes(f)));
    $('#ro').innerHTML = l.slice(0, n).map(w => `<div class="wd"><div><b>${esc(w.en)}</b><span class="dim">${esc(w.uz)}</span></div>${H.w[w.en] ? `<span class="dim">${H.w[w.en][0]}/6</span>` : ''}${SAY(w.en)}</div>`).join('') || '<p>Topilmadi.</p>'; $('#yn').hidden = l.length <= n;
    M.querySelectorAll('[data-t]').forEach(e => e.classList.toggle('on', e.dataset.t === t));
  };
  $('#qd').oninput = e => { f = e.target.value.toLowerCase().replace(/[’`]/g, "'").trim(); n = 60; ch(); }; M.querySelectorAll('[data-t]').forEach(e => e.onclick = () => { t = e.dataset.t; n = 60; ch(); }); $('#yn').onclick = () => { n += 60; ch(); }; ch();
}
function qollanma() {
  M.innerHTML = `<section class="w band"><h2>Qo'llanma</h2><p class="dim">Imtihonda 60 daqiqa bor: 1-topshiriqqa 20 daqiqa (150+ so'z), 2-topshiriqqa 40 daqiqa (250+ so'z). 2-topshiriq ikki baravar ko'p ball beradi.</p>
  <h3 style="margin-top:28px">Insho turlari</h3>${Object.values(TURLAR).map((t, i) => `<details ${i ? '' : 'open'}><summary>${t.n}</summary><div><p><b>${t.en}.</b> ${t.bel}</p>${t.reja.map(r => `<div class="plan"><b>${r[0]}</b><span>${r[1]}</span><i>${esc(r[2])}</i></div>`).join('')}</div></details>`).join('')}
  <h3 style="margin-top:30px">1-topshiriq rejasi</h3><details><summary>Grafik, jadval, diagramma</summary><div><div class="plan"><b>Kirish</b><span>Savolni o'z so'zingiz bilan ayting.</span><i>The chart compares ... in ... between ... and ...</i></div><div class="plan"><b>Umumiy xulosa (overview)</b><span>Ikki eng katta o'zgarish yoki farq, raqamsiz.</span><i>Overall, ... rose, while ... fell.</i></div><div class="plan"><b>Ikki tafsilot abzatsi</b><span>O'xshash ma'lumotni guruhlang, aniq raqam bering, solishtiring.</span><i>In 2010, the figure was 45%, compared with 20% in 1950.</i></div></div></details>
  <details><summary>Jarayon va xarita</summary><div><div class="plan"><b>Jarayon</b><span>Bosqichlar soni, birinchi va oxirgi bosqich. Majhul nisbat ishlating.</span><i>First, the cans are collected. After that, they are cleaned.</i></div><div class="plan"><b>Xarita</b><span>Nima qo'shildi, olib tashlandi, o'zgarmadi.</span><i>The shop was replaced by a cafe.</i></div></div></details>
  <h3 style="margin-top:30px">Baholash mezonlari</h3>${MEZON.map(m => `<div class="note"><b>${m[0]}</b><br>${m[1]}</div>`).join('')}
  <h3 style="margin-top:30px">Bog'lovchilar</h3><div class="wl">${BOGLOVCHI.map(([n, t]) => `<div style="margin-top:12px"><b style="color:var(--redt)">${n}</b>${par(t).map(x => `<div class="wd"><div><b>${esc(x[0])}</b><span class="dim">${esc(x[1])}</span></div>${SAY(x[0])}</div>`).join('')}</div>`).join('')}</div>
  <h3 style="margin-top:30px">Haftalik tartib</h3><div class="note">Har kuni 20-30 daqiqa: bitta sonning iboralari va savol tahlili, ertasiga xato va gap, uchinchi kuni maqola. Haftada 2 son chop etilsa, 56 son 28 haftada tugaydi.</div><div class="note">Boshida 50 so'zlik xabar yozing. 10-sondan keyin 150, 25-sondan keyin 250 so'zga o'ting.</div></section>`;
}
function arxiv() {
  const l = SON.filter(chop).reverse();
  M.innerHTML = `<section class="w band"><h2>Arxiv</h2><p class="dim">${l.length ? l.length + ' ta maqola' : 'Birinchi maqolangizni chop etsangiz, u shu yerda gazeta bo\'lib turadi.'}</p>${l.map(s => qogoz(s) + `<div class="row"><a class="back" href="#${s.id}">Songa o'tish ›</a></div>`).join('')}
  <h3 style="margin-top:34px">Natijani boshqa qurilmaga ko'chirish</h3><p class="dim">Natija shu brauzerda saqlanadi. Kodni oling va boshqa qurilmada shu yerga qo'ying.</p><div class="row" style="margin:12px 0"><button class="b" id="ko">Kodni nusxalash</button></div><input class="in" id="kd" placeholder="Kodni qo'ying" aria-label="Kod"><button class="b g" id="kt" style="margin-top:10px">Tiklash</button></section>`;
  $('#ko').onclick = () => nusxa(btoa(unescape(encodeURIComponent(JSON.stringify(H)))));
  $('#kt').onclick = () => { try { const x = JSON.parse(decodeURIComponent(escape(atob($('#kd').value.trim())))); if (!x || typeof x.q !== 'object' || typeof x.art !== 'object' || !Array.isArray(x.kun)) throw 0; H = { ...NOL(), ...x, tiraj: +x.tiraj || 0 }; saqla(); toast('Natija tiklandi'); arxiv(); } catch { toast('Kod noto\'g\'ri'); } };
}
function yol() {
  if (tozala) tozala(); const h = location.hash.slice(1) || 'bosh', s = SON.find(x => x.id === h);
  document.querySelectorAll('nav a').forEach(a => { const on = a.hash === '#' + (s ? 'bosh' : h); a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  s ? son(s) : ({ mashq, lugat, qollanma, arxiv }[h] || bosh)(); scrollTo(0, 0);
}
addEventListener('hashchange', yol);
// Bir xil manzilga bosilganda ham sahifa yangilansin (masalan, mashq ichidan chiqish)
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === (location.hash || '#bosh')) { e.preventDefault(); yol(); } });
yol();
}
