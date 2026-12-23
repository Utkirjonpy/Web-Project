// lessons-*.js matnini LINES va STATIONS ga aylantiradi
{
  const lines = [], stations = [];
  let L, S;
  for (const raw of window.LESSONS.join('\n').split('\n')) {
    const r = raw.trim(); if (!r) continue;
    const p = r.slice(1).split('|').map(x => x.trim());
    switch (r[0]) {
      case '@': L = { name: p[0], color: p[1], st: [] }; lines.push(L); break;
      case '#': S = { id: p[0], en: p[1], uz: p[2], line: lines.length - 1, rules: [], ex: [], gaps: [], bad: [] }; L.st.push(S); stations.push(S); break;
      case '!': S.rules.push({ t: r.slice(1).trim() }); break;
      case '~': S.rules.push({ t: r.slice(1).trim(), f: 1 }); break;
      case '=': S.ex.push({ en: p[0], uz: p[1] }); break;
      case '?': S.gaps.push({ s: p[0], a: p[1], o: p.slice(1) }); break;
      case 'x': S.bad.push({ w: p[0], r: p[1], why: p[2] }); break;
    }
  }
  window.LINES = lines; window.STATIONS = stations;
  for (const t of window.TABLES) t.rows = t.r.split('\n').map(x => x.split('|'));
}
