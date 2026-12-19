# So'z Arena

Ingliz tili so'zlarini o'yin orqali yodlash uchun veb-ilova: 180 mavzu bo'yicha ~9 450 so'z, o'zbekcha tarjimasi bilan.

## O'yin rejimlari
- **Kartochka** — ag'daring, chapga/o'ngga suring
- **Test** — 10 soniya, 4 variant, kombo ×5 gacha
- **Juftlik** — inglizcha va o'zbekcha juftlarni toping
- **Yozish** — o'zbekchasini ko'rib, inglizchasini yozing
- **Tezkor 60** — 60 soniyada "to'g'ri / noto'g'ri"

Qo'shimcha: ~2 100 ta so'zga rasm, talaffuz (brauzer ovozi), XP va darajalar, kunlik streak, takrorlash tizimi (1, 2, 4, 8, 16 kun), qidiruv.

## Ishga tushirish
`index.html` so'zlarni `words.json` dan yuklaydi, shuning uchun uni oddiy veb-server orqali oching:

```bash
cd soz-arena
python3 -m http.server 8000
# brauzerda: http://localhost:8000
```

GitHub Pages: Settings → Pages → Branch `main`, so'ng `https://<username>.github.io/Web-Project/soz-arena/` manzilida ochiladi.

Natijalar brauzerning `localStorage` xotirasida saqlanadi.

## Rasmlar
So'zlar rasmlari [OpenMoji](https://openmoji.org) loyihasidan olingan (litsenziya: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). Ular `img/` papkasida bo'limlar bo'yicha to'plangan.
