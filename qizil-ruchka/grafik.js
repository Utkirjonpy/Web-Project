// 1-topshiriq: o'ylab topilgan raqamlar bilan grafik chizadi va savol tuzadi
const RANG = ['#e3122b', '#0a84d8', '#e0a800', '#7a4bc0', '#e2703a'];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
function tasodif(seed) { let a = seed; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const aral = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function grafikYasa(g, seed) {
  const r = tasodif(seed), [lo, hi] = g.range, kasr = hi - lo < 10;
  const yax = v => kasr ? Math.round(v * 10) / 10 : Math.round(v);
  const n = g.per.length, yol = aral(['up', 'down', 'flat', 'up', 'down'], r);
  let d = g.ser.map((_, i) => {
    if (!g.vaqt) return g.per.map(() => yax(lo + r() * (hi - lo)));
    const w = hi - lo, y = yol[i];
    const a = lo + w * (y === 'up' ? r() * .3 : y === 'down' ? .65 + r() * .35 : .3 + r() * .4);
    const b = y === 'up' ? lo + w * (.55 + r() * .45) : y === 'down' ? lo + w * r() * .35 : a;
    return g.per.map((_, k) => yax(k === 0 ? a : k === n - 1 ? b : a + (b - a) * k / (n - 1) + (r() - .5) * w * (y === 'flat' ? .03 : .1)));
  });
  if (g.yuz) g.per.forEach((_, k) => {
    const s = d.reduce((x, q) => x + q[k], 0); let q = 0;
    d.forEach((x, i) => { x[k] = i === d.length - 1 ? 100 - q : Math.round(x[k] / s * 100); q += x[k]; });
  });
  return d;
}
function grafikChiz(g, d) {
  if (g.kind === 'table') return `<table><thead><tr><th></th>${g.per.map(p => `<th>${esc(p)}</th>`).join('')}</tr></thead><tbody>${g.ser.map((s, i) => `<tr><td>${esc(s)}</td>${d[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="dim">${esc(g.unit)}</p>`;
  const tor = innerWidth < 640, W = tor ? 440 : 640, tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${esc(s)}</text>`;
  if (g.kind === 'pie') {
    const k = g.per.length, cols = Math.min(k, 2), H = Math.ceil(k / cols) * 230, R0 = tor ? 72 : 82; let o = '';
    g.per.forEach((p, j) => {
      const cx = (j % cols + .5) * W / cols, cy = Math.floor(j / cols) * 230 + 125; let a = -Math.PI / 2;
      g.ser.forEach((s, i) => {
        const f = d[i][j] / 100 * 2 * Math.PI, b = a + f, m = a + f / 2, P = (t, R) => `${(cx + R * Math.cos(t)).toFixed(1)} ${(cy + R * Math.sin(t)).toFixed(1)}`;
        o += `<path d="M${cx} ${cy}L${P(a, R0)}A${R0} ${R0} 0 ${f > Math.PI ? 1 : 0} 1 ${P(b, R0)}Z" fill="${RANG[i]}" stroke="var(--bg)" stroke-width="2"/>`;
        o += tx(cx + (R0 + 17) * Math.cos(m), cy + (R0 + 13) * Math.sin(m) + 5, d[i][j]); a = b;
      });
      o += tx(cx, cy - 108, p);
    });
    return kalit(g) + `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.title)}">${o}</svg>`;
  }
  const H = 300, L = 44, B = 34, T = 14, mx = Math.max(...d.flat()) * 1.1, kasr = mx < 12;
  const Y = v => H - B - v / mx * (H - B - T); let o = '';
  for (let i = 0; i <= 4; i++) { const v = mx * i / 4; o += `<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>` + tx(L - 8, Y(v) + 4, kasr ? v.toFixed(1) : Math.round(v), 'end'); }
  const n = g.per.length;
  if (g.kind === 'line') {
    const X = k => L + 24 + k * (W - L - 54) / Math.max(1, n - 1);
    g.ser.forEach((s, i) => { o += `<polyline points="${d[i].map((v, k) => X(k) + ',' + Y(v)).join(' ')}" fill="none" stroke="${RANG[i]}" stroke-width="4" stroke-linejoin="round"/>` + d[i].map((v, k) => `<circle cx="${X(k)}" cy="${Y(v)}" r="5" fill="${RANG[i]}"/>`).join(''); });
    g.per.forEach((p, k) => o += tx(X(k), H - 10, p.length > 7 && n > 5 ? p.slice(0, 3) : p));
  } else {
    const gw = (W - L) / n, bw = Math.min(46, gw * .78 / g.ser.length);
    g.per.forEach((p, k) => {
      const x0 = L + gw * (k + .5) - bw * g.ser.length / 2;
      g.ser.forEach((s, i) => o += `<rect x="${x0 + i * bw}" y="${Y(d[i][k])}" width="${bw - 3}" height="${H - B - Y(d[i][k])}" fill="${RANG[i]}"/>` + tx(x0 + i * bw + bw / 2 - 1, Y(d[i][k]) - 4, d[i][k]));
      o += tx(L + gw * (k + .5), H - 10, p);
    });
  }
  return kalit(g) + `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.title)}">${o}</svg>`;
}
const kalit = g => `<div class="chips">${g.ser.map((s, i) => `<span class="row" style="gap:6px;font-weight:600;font-size:14px"><svg width="14" height="14"><rect width="14" height="14" fill="${RANG[i]}"/></svg>${esc(s)}</span>`).join('')}<span class="dim" style="font-size:14px">${esc(g.unit)}</span></div>`;

function grafikSavol(g, d) {
  const q = [], P = g.per, S = g.ser, z = P.length - 1, bosh = s => s[0].toUpperCase() + s.slice(1);
  const birl = g.unit === '%' ? '%' : ' ' + g.unit, eng = (a, f) => { const m = f(...a); return a.filter(v => v === m).length === 1 ? a.indexOf(m) : -1; };
  const add = (ask, ok, no, why) => q.push({ ask, ok, no: no.slice(0, 2), why });
  if (g.vaqt) {
    const tr = S.map((_, i) => { const a = d[i][0], b = d[i][z], c = (b - a) / a; return Math.abs(c) < .06 ? 'flat' : c > 0 ? 'up' : 'down'; });
    const soz = { up: 'rose', down: 'fell', flat: 'remained stable' };
    S.forEach((s, i) => { const a = d[i][0], b = d[i][z], c = Math.abs((b - a) / a), adv = tr[i] === 'flat' ? '' : c < .2 ? ' slightly' : c > .45 ? ' significantly' : '';
      const gap = k => `The figure for ${s} ${soz[k]}${k === tr[i] ? adv : ''} between ${P[0]} and ${P[z]}.`;
      add('Grafikka mos gapni tanlang', gap(tr[i]), ['up', 'down', 'flat'].filter(k => k !== tr[i]).map(gap), `${s}: ${a} dan ${b} ga. rise-rose oshmoq, fall-fell tushmoq, remain stable o'zgarmay turmoq.`);
      if (tr[i] !== 'flat') add('Bo\'sh joyga qaysi predlog mos?|The figure for ' + s + ' ' + soz[tr[i]] + ' ___ ' + b + birl + ' in ' + P[z] + '.', 'to', ['by', 'at'], `rise/fall TO = yakuniy raqam (${b}). BY = farqning o'zi (${Math.round(Math.abs(b - a) * 10) / 10}).`);
    });
    if (S.length > 1) {
      const up = S.filter((_, i) => tr[i] === 'up'), dn = S.filter((_, i) => tr[i] === 'down');
      const det = i => `In ${P[i]}, the figure for ${S[0]} was ${d[0][i]}${birl}.`;
      if (up.length && dn.length) add('Qaysi gap umumiy xulosa (overview) uchun mos?', `Overall, the figure for ${up[0]} rose, while the figure for ${dn[0]} fell.`, [det(0), det(z)], 'Overview asosiy yo\'nalishni aytadi. Aniq raqam va yil keyingi abzatslarda beriladi.');
    }
  } else if (S.length > 1) P.forEach((p, k) => { const a = d[0][k], b = d[1][k]; if (Math.abs(a - b) / Math.max(a, b) < .06) return;
      const t = (x, y, w) => `In the "${p}" category, the figure for ${x} was ${w} than that for ${y}.`;
      add('Grafikka mos gapni tanlang', t(S[0], S[1], a > b ? 'higher' : 'lower'), [t(S[0], S[1], a > b ? 'lower' : 'higher'), `In the "${p}" category, the two figures were the same.`], `${S[0]}: ${a}, ${S[1]}: ${b}. "that for" takror so'z (the figure) o'rnida turadi.`); });
  if (S.length > 2) [0, z].forEach(k => { const col = d.map(x => x[k]), i = eng(col, Math.max); if (i < 0) return;
      add('Grafikka mos gapni tanlang', `${bosh(S[i])} had the highest figure${g.vaqt ? ' in ' + P[k] : ` in the "${P[k]}" category`}.`, S.filter((_, j) => j !== i).map(s => `${bosh(s)} had the highest figure${g.vaqt ? ' in ' + P[k] : ` in the "${P[k]}" category`}.`), `Eng katta raqam: ${S[i]}, ${col[i]}.`); });
  if (!g.vaqt) S.forEach((s, i) => { const x = eng(d[i], Math.max), y = eng(d[i], Math.min); if (x < 0 || y < 0) return;
      add('Grafikka mos gapni tanlang', `For ${s}, the figure was highest in "${P[x]}" and lowest in "${P[y]}".`, [`For ${s}, the figure was highest in "${P[y]}" and lowest in "${P[x]}".`, `For ${s}, all the figures were almost equal.`], `Eng yuqori: ${P[x]} (${d[i][x]}). Eng past: ${P[y]} (${d[i][y]}).`); });
  return q;
}
