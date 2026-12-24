#!/usr/bin/env python3
"""src/days-*.txt dan data.js va pics.js yasaydi.  Ishga tushirish: python3 build.py"""
import json, re, glob, os
here = os.path.dirname(os.path.abspath(__file__))
days, cur, err = [], None, []
for f in sorted(glob.glob(here + '/src/days-*.txt')):
    for line in open(f, encoding='utf-8').read().splitlines():
        if not line.strip(): continue
        if line[0] == '#':
            en, uz = line[1:].split('|'); cur = dict(en=en, uz=uz, scene='', chat=[], words=[]); days.append(cur)
        elif line[0] == '>': cur['scene'] = line[1:]
        elif re.match(r"^[^=;]{1,20}:", line): w, t = line.split(':', 1); cur['chat'].append([w, t])
        else:
            for p in line.split(';'):
                a, b = p.split('='); cur['words'].append([a.strip(), b.strip()])
for i, d in enumerate(days, 1):
    en = [w[0].lower() for w in d['words']]; uz = [w[1] for w in d['words']]
    for l in (en, uz):
        for x in {x for x in l if l.count(x) > 1}: err.append(f'{i}: takror {x}')
    for _, t in d['chat']:
        for g in re.findall(r'\[(.*?)\]', t):
            if g.lower() not in en: err.append(f"{i}: lug'atda yo'q: {g}")
print(len(days), 'kun,', sum(len(d['words']) for d in days), "so'z"); print('\n'.join(err))
# Rasmlar: So'z Arena'dagi OpenMoji to'plamidan (bo'lsa)
arena = here + '/../soz-arena/'
if os.path.exists(arena + 'words.json'):
    skip = set(open(here + '/src/no-pics.txt').read().split('\n')) if os.path.exists(here + '/src/no-pics.txt') else set()
    svgs = {}
    for f in glob.glob(arena + 'img/s*.json'): svgs.update(json.load(open(f)))
    m = {}
    for u in json.load(open(arena + 'words.json'))['units']:
        for e in u:
            if len(e) > 3 and e[3] in svgs:
                for k in e[0].lower().split(','): m.setdefault((k.strip(), re.sub(r'\W', '', e[2].lower())[:4]), e[3])
    use = {}
    for i, d in enumerate(days, 1):
        for w in d['words']:
            for v in (w[0].lower(), w[0].lower().rstrip('s')):
                h = m.get((v, re.sub(r'\W', '', w[1].lower())[:4]))
                if h and f'{i}:{w[0]}' not in skip: w.append(h); use[h] = svgs[h]; break
    open(here + '/pics.js', 'w').write('// OpenMoji (openmoji.org), CC BY-SA 4.0\nwindow.PICS = {\n' + ',\n'.join(json.dumps(k) + ':' + json.dumps(v) for k, v in use.items()) + '\n}\n')
    print(len(use), 'rasm,', sum(len(w) > 2 for d in days for w in d['words']), "so'zda")
open(here + '/data.js', 'w', encoding='utf-8').write('window.DAYS = [\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in days) + '\n]\n')
