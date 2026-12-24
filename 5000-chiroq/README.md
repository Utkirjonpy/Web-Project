# 5000 chiroq

Ingliz tili so'zlarini mnemonika bilan yodlash o'yini. Har bir so'z shahardagi bitta deraza: so'zni o'rgansangiz, chirog'i yonadi. Jami 5 098 so'z, 51 ta bino, 28 ta tuman.

## Nimalar bor
- **Dars**: 5 tadan so'z. Avval o'xshash so'z va manzara, keyin 15 ta savol; xato qilingani to'g'ri topilguncha qaytadi.
- **Takrorlash**: 1, 4, 10, 25 va 60 kundan keyin.
- **8 ta o'yin**: Tezkor 60, So'z yomg'iri, Juftlik, Rostmi?, Harflar, Manzara, Noto'g'ri fe'llar, 80 000 so'z.
- **6 ta diqqat mashqi**: Schulte jadvali, Rang va so'z, Xotira zanjiri, Ikki qadam ortga, Farqni top, ko'z va qo'l tanaffusi.
- **Lug'at**: qidiruv, talaffuz, har bir so'zga o'z izohingiz.

## Ishga tushirish
```bash
cd 5000-chiroq
python3 -m http.server 8000
# brauzerda: http://localhost:8000
```
GitHub Pages: Settings → Pages → Branch `main`, manzil `https://<username>.github.io/Web-Project/5000-chiroq/`.

Natijalar brauzerning `localStorage` xotirasida saqlanadi.

## kitob.json
So'zlar va tarjimalar "5000 Words in a Month" kitobidan (Ayubxon A'zamov va hammualliflar) olingan. Kitobdagi assotsiatsiya hikoyalari va boblar matni mualliflarniki, shuning uchun ular bu ochiq repoda yo'q. Sizda `kitob.json` bo'lsa, uni shu papkaga qo'ying yoki ilovaning **Kitob** bo'limida tanlang. Fayl `.gitignore` ga kiritilgan. Usiz ham ilova ishlaydi: har bir so'zga o'z assotsiatsiyangizni yozasiz.

## Fayllar
`index.html` ko'rinish, `app.js` shahar, dars va lug'at, `oyin.js` o'yinlar va diqqat mashqlari, `malumot.js` fe'llar va ro'yxatlar, `words.json` so'zlar (`[raqam, inglizcha, o'qilishi, o'zbekcha]`).
