// Xona rasmi. Har bir buyum: id, nom, narx, xonadagi SVG va do'kon uchun kesim (viewBox).
const ITEMS = [
['lamp','Chiroq',40,'615 215 110 215',`<path d="M668 268v148" stroke="#3a0719" stroke-width="7"/><path d="M640 418h56v8h-56z" fill="#3a0719"/><path d="M642 222h52l22 52h-96z" fill="#ffdf3d"/>`],
['plant',"O'simlik",60,'20 285 120 145',`<path d="M80 372c-6-40-46-46-48-74 30 2 46 24 48 50 0-32 14-54 44-58 0 34-34 48-40 82z" fill="#1f8a68"/><path d="M80 372c-22-14-42-8-50-26 24-6 42 4 50 18 10-18 26-20 46-16-8 20-28 18-42 28z" fill="#35b088"/><path d="M52 368h58l-8 56H60z" fill="#ff8fa6"/>`],
['rug','Gilam',80,'215 415 370 80',`<ellipse cx="400" cy="455" rx="175" ry="32" fill="#ffdf3d"/><ellipse cx="400" cy="455" rx="138" ry="23" fill="#ff8fa6"/><ellipse cx="400" cy="455" rx="92" ry="13" fill="#fff"/>`],
['poster','Plakat',90,'25 90 130 170',`<path d="M38 100h104v148H38z" fill="#fff"/><path d="M46 108h88v132H46z" fill="#2a6fdb"/><circle cx="90" cy="160" r="30" fill="#ffdf3d"/><path d="M46 240v-34l30-24 22 20 16-12 20 18v32z" fill="#3a0719"/>`],
['coffee','Kofe mashinasi',120,'490 295 105 95',`<path d="M505 305h74v18h-74zM505 305h22v78h-22zM505 370h74v13h-74z" fill="#dfe6ee"/><path d="M548 323h16v8h-16z" fill="#3a0719"/><path d="M542 348h28v22h-28z" fill="#fff"/><path d="M570 352c10 0 10 13 0 13" fill="none" stroke="#fff" stroke-width="4"/><circle cx="516" cy="340" r="4" fill="#ff4d6d"/>`],
['cat','Mushuk',150,'330 385 130 80',`<path d="M352 456c-8-34 14-52 44-50 12 0 22 4 30 10l4-16 12 12h12l8-12 4 22c2 16-8 24-18 26v8z" fill="#f28a2e"/><path d="M356 452c-22 2-24-22-10-30" fill="none" stroke="#f28a2e" stroke-width="10" stroke-linecap="round"/><path d="M440 424v5M454 424v5" stroke="#3a0719" stroke-width="4" stroke-linecap="round"/><path d="M445 434l3 3 3-3" fill="none" stroke="#3a0719" stroke-width="2"/><path d="M380 408v14M394 407v14M408 409v12" stroke="#c9651a" stroke-width="5"/>`],
['guitar','Gitara',180,'725 225 75 210',`<path d="M758 236h12v96h-12z" fill="#5a2d14"/><path d="M752 226h24v18h-24z" fill="#3a0719"/><path d="M764 322c26 0 22 24 18 34 16 14 14 62-18 62s-34-48-18-62c-4-10-8-34 18-34z" fill="#e59a3c"/><circle cx="764" cy="362" r="10" fill="#3a0719"/><path d="M750 392h28" stroke="#3a0719" stroke-width="5"/>`],
['shelf','Kitob tokchasi',220,'595 75 180 110',`<path d="M605 164h160v10H605z" fill="#5a2d14"/><path d="M616 108h18v56h-18z" fill="#ffdf3d"/><path d="M636 96h14v68h-14z" fill="#fff"/><path d="M652 112h20v52h-20z" fill="#2a6fdb"/><path d="M674 100h14v64h-14z" fill="#ff8fa6"/><path d="M692 112l14-4 14 54-14 4z" fill="#35b088"/><circle cx="744" cy="148" r="16" fill="#ff4d6d"/>`],
['neon','Neon yozuv',260,'225 20 350 60',`<text x="400" y="66" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="800" font-size="44" fill="none" stroke="#ff6f91" stroke-width="7" opacity=".45">hello, city</text><text x="400" y="66" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="800" font-size="44" fill="#fff">hello, city</text>`],
['vinyl','Plastinka pleyeri',300,'595 185 0 0',''],
['scope','Teleskop',380,'125 255 150 175',`<path d="M200 330l-34 94M200 330l34 94M200 330v94" stroke="#3a0719" stroke-width="7" stroke-linecap="round"/><path d="M144 338l100-54 14 26-100 54z" fill="#dfe6ee"/><path d="M240 280l16-8 18 34-16 8z" fill="#ffdf3d"/>`],
['bike','Velosiped',450,'20 385 230 110',`<g fill="none" stroke-linecap="round"><circle cx="74" cy="450" r="34" stroke="#fff" stroke-width="6"/><circle cx="192" cy="450" r="34" stroke="#fff" stroke-width="6"/><path d="M74 450l32-46h62l24 46M106 404l26 46h-58M132 450l36-46M100 392h20M168 404l-6-18h20" stroke="#35d0a0" stroke-width="7"/></g>`]
].filter(x => x[0] !== 'vinyl');

function drawRoom(own, t) { // t: 0 tong, 1 kunduz, 2 oqshom
  const sky = ['#ffb59e', '#8fd0f5', '#2b1140'][t], far = ['#e88b83', '#6fb1da', '#4a1d5e'][t], near = ['#b9566a', '#4288b8', '#1b0a2b'][t], win = ['#ffe9c9', '#cdeaff', '#ffdf3d'][t];
  const b = [[238,60,70],[300,44,120],[350,56,84],[412,40,140],[458,58,96],[522,46,60]], f = [[238,48,40],[292,60,66],[360,38,50],[404,66,74],[476,44,46],[526,40,88]];
  const has = i => own.includes(i), it = i => has(i) ? ITEMS.find(x => x[0] === i)[4] : '';
  let lights = '';
  f.forEach(([x, w, h], k) => { for (let i = 0; i < 3; i++) for (let j = 0; j < h / 22 - 1; j++) if ((i * 7 + j * 5 + k) % 3) lights += `<rect x="${x + 7 + i * (w - 14) / 3}" y="${310 - h + 8 + j * 20}" width="7" height="9"/>`; });
  return `<path d="M0 0h800v500H0z" fill="#a51d45"/><path d="M0 0h800v14H0z" fill="#6d0f2b"/>
<path d="M0 420h800v80H0z" fill="#4d0a1f"/><path d="M0 412h800v10H0z" fill="#6d0f2b"/>
<path d="M226 88h348v234H226z" fill="#fff"/><svg x="238" y="100" width="324" height="210" viewBox="238 100 324 210"><path d="M238 100h324v210H238z" fill="${sky}"/>
${t === 2 ? '<circle cx="500" cy="142" r="20" fill="#fff"/><g fill="#fff"><circle cx="270" cy="130" r="2"/><circle cx="330" cy="150" r="2"/><circle cx="380" cy="120" r="2"/><circle cx="440" cy="135" r="2"/><circle cx="540" cy="180" r="2"/></g>' : `<circle cx="${t ? 470 : 320}" cy="${t ? 145 : 215}" r="26" fill="#fff3b0"/>` + (t ? '<path d="M268 160c0-16 24-18 28-6 14-8 28 4 20 14h-46z" fill="#fff"/>' : '')}
<g fill="${far}">${b.map(([x, w, h]) => `<rect x="${x}" y="${310 - h}" width="${w}" height="${h}"/>`).join('')}</g><g fill="${near}">${f.map(([x, w, h]) => `<rect x="${x}" y="${310 - h}" width="${w}" height="${h}"/>`).join('')}</g><g fill="${win}">${lights}</g></svg>
<path d="M395 100h10v210h-10z" fill="#fff"/><path d="M214 318h372v14H214z" fill="#ffc4d0"/>
${it('neon')}${it('poster')}${it('shelf')}
<path d="M470 384h170v12H470z" fill="#5a2d14"/><path d="M482 396h10v36h-10zM618 396h10v36h-10z" fill="#5a2d14"/>${it('coffee')}
${has('lamp') ? '<path d="M620 274h96l70 146H550z" fill="#ffdf3d" opacity=".16"/>' : ''}${it('lamp')}${it('guitar')}${it('scope')}${it('plant')}${it('rug')}
<g><path d="M290 360h96v62h-96z" fill="#2a6fdb"/><path d="M322 360v-14h32v14" fill="none" stroke="#3a0719" stroke-width="7"/><path d="M306 360v62M370 360v62" stroke="#ffdf3d" stroke-width="6"/><circle cx="338" cy="392" r="9" fill="#fff"/></g>
${it('bike')}${it('cat')}`;
}
