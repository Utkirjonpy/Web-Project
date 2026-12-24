// Insho turlari, 1-topshiriq tili, bog'lovchilar va matn tekshiruvchisi qoidalari
const TURLAR = {
  opinion: { n: 'Fikr inshosi', en: 'Opinion essay', bel: 'Savolda "Do you agree?" yoki bitta fikr turadi. Siz rozimisiz, yo\'qmi, shuni aytasiz.',
    reja: [['Kirish', 'Mavzuni o\'z so\'zingiz bilan ayting va fikringizni bildiring.', 'I completely agree that ... because ...'], ['1-asosiy abzats', 'Birinchi sabab, tushuntirish, misol.', 'The main reason is that ...'], ['2-asosiy abzats', 'Ikkinchi sabab, tushuntirish, misol.', 'Another important point is that ...'], ['Xulosa', 'Fikringizni boshqa so\'zlar bilan qaytaring.', 'In conclusion, I believe that ...']] },
  discussion: { n: 'Ikki fikr muhokamasi', en: 'Discussion essay', bel: '"Discuss both views" iborasi bor. Ikkala tomonni ham yozish shart, keyin o\'z fikringiz.',
    reja: [['Kirish', 'Ikki fikr borligini ayting va o\'zingiznikini bildiring.', 'Some people think that ..., while others believe that ...'], ['1-asosiy abzats', 'Birinchi tomon nima uchun shunday o\'ylaydi.', 'On the one hand, ...'], ['2-asosiy abzats', 'Ikkinchi tomon va siz nega shu fikrdasiz.', 'On the other hand, I believe that ...'], ['Xulosa', 'Ikkala tomonni bir gapda jamlang, fikringizni qaytaring.', 'In conclusion, although ..., I think that ...']] },
  adv: { n: 'Foyda zarardan ko\'pmi?', en: 'Do the advantages outweigh the disadvantages?', bel: '"Outweigh" yoki "more advantages or disadvantages" bor. Qaysi biri og\'irroq ekanini aytish shart.',
    reja: [['Kirish', 'Mavzu va qaysi tomon og\'irroq ekani.', 'Although there are some drawbacks, I think the benefits are greater.'], ['1-asosiy abzats', 'Kuchsizroq tomon.', 'Admittedly, there are some disadvantages.'], ['2-asosiy abzats', 'Kuchliroq tomon va nega u muhimroq.', 'However, the advantages are more important.'], ['Xulosa', 'Qaysi tomon og\'irroq, yana bir marta.', 'To sum up, the benefits outweigh the drawbacks because ...']] },
  advdis: { n: 'Afzallik va kamchilik', en: 'Advantages and disadvantages', bel: 'Ikkala tomonni sanab bering deyilgan, lekin o\'z fikringiz so\'ralmagan.',
    reja: [['Kirish', 'Mavzuni ayting, ikkala tomon borligini bildiring.', 'This choice has both benefits and drawbacks.'], ['1-asosiy abzats', 'Afzalliklari, misol bilan.', 'One clear advantage is that ...'], ['2-asosiy abzats', 'Kamchiliklari, misol bilan.', 'On the negative side, ...'], ['Xulosa', 'Ikkala tomonni qisqa jamlang.', 'In conclusion, ... has clear advantages, but ...']] },
  posneg: { n: 'Ijobiymi yoki salbiy?', en: 'Positive or negative development', bel: '"Positive or negative development" iborasi bor. Bir tomonni tanlab, himoya qilasiz.',
    reja: [['Kirish', 'O\'zgarishni ayting va bahoyingizni bering.', 'In my opinion, this is a mostly positive development.'], ['1-asosiy abzats', 'Birinchi asosiy sabab.', 'The first benefit is that ...'], ['2-asosiy abzats', 'Ikkinchi sabab yoki qarama-qarshi fikrga javob.', 'Some people worry that ... However, ...'], ['Xulosa', 'Bahoyingizni qaytaring.', 'Overall, I see this change as positive because ...']] },
  two: { n: 'Ikki savolli insho', en: 'Two-part question', bel: 'Ikkita alohida savol belgisi bor. Ikkalasiga ham to\'liq javob kerak.',
    reja: [['Kirish', 'Mavzu va ikkala savolga bir gapli javob.', 'This happens mainly because ..., and I think it is ...'], ['1-asosiy abzats', 'Birinchi savolga javob.', 'There are two main reasons for this.'], ['2-asosiy abzats', 'Ikkinchi savolga javob.', 'As for whether this is good or bad, ...'], ['Xulosa', 'Ikkala javobni jamlang.', 'In conclusion, ... is caused by ..., and ...']] },
  cause: { n: 'Sabab va ta\'sir', en: 'Causes and effects', bel: 'Nega shunday va bu nimaga olib keladi, shu ikki narsa so\'raladi.',
    reja: [['Kirish', 'Muammoni ayting.', 'In many countries, ... has become a problem.'], ['1-asosiy abzats', 'Sabablar.', 'There are two main causes of this problem.'], ['2-asosiy abzats', 'Ta\'sirlar.', 'This has serious effects on society.'], ['Xulosa', 'Sabab va ta\'sirni jamlang.', 'In conclusion, ... leads to ...']] },
  solution: { n: 'Sabab va yechim', en: 'Causes and solutions', bel: '"What can be done?" savoli bor. Har bir sababga mos yechim yozing.',
    reja: [['Kirish', 'Muammoni ayting va yechim borligini bildiring.', '... is a growing problem, but it can be solved.'], ['1-asosiy abzats', 'Sabablar.', 'The main cause of this problem is ...'], ['2-asosiy abzats', 'Yechimlar, kim nima qilishi kerak.', 'To solve this problem, governments should ...'], ['Xulosa', 'Asosiy sabab va eng yaxshi yechim.', 'In conclusion, the best solution is to ...']] },
};
const BOGLOVCHI = [
  ['Qo\'shimcha fikr', 'In addition=bundan tashqari; Furthermore=qolaversa; Moreover=ustiga-ustak; Another reason is that=yana bir sabab shuki'],
  ['Qarama-qarshi', 'However=biroq; On the other hand=boshqa tomondan; Although=garchi; While=vaholanki; In contrast=bunga qarama-qarshi'],
  ['Sabab va natija', 'As a result=natijada; Therefore=shuning uchun; Because=chunki; This means that=bu degani; Consequently=oqibatda'],
  ['Misol', 'For example=masalan; For instance=misol uchun; Such as=kabi'],
  ['Fikr', 'I believe that=ishonamanki; In my opinion=mening fikrimcha; It is clear that=aniqki'],
  ['Tartib va xulosa', 'Firstly=birinchidan; Secondly=ikkinchidan; Finally=nihoyat; In conclusion=xulosa qilib aytganda; To sum up=qisqasi; Overall=umuman olganda'],
];
const RAQAM_TILI = 'rise=oshmoq; fall=tushmoq; increase slightly=sal oshmoq; decline steadily=bir maromda pasaymoq; drop sharply=keskin tushmoq; soar=shiddat bilan oshmoq; plummet=qulab tushmoq; fluctuate=o\'zgarib turmoq; remain stable=o\'zgarmay turmoq; level off=barqarorlashmoq; reach a peak of=eng yuqori nuqtaga yetmoq; hit a low of=eng past nuqtaga tushmoq; overtake=quvib o\'tmoq; account for=ulushni tashkil qilmoq; the majority of=ko\'pchiligi; a small proportion of=kichik qismi; a gradual upward trend=asta-sekin o\'sish; twice as high as=dan ikki baravar yuqori; the opposite was true for=uchun aksi bo\'ldi; followed by=undan keyin turadi; respectively=mos ravishda; approximately=taxminan; just under=dan sal kam; just over=dan sal ko\'p; over the period=davr mobaynida; compared with=ga nisbatan; be replaced by=o\'rniga ... qurilmoq; remain unchanged=o\'zgarishsiz qolmoq; be converted into=ga aylantirilmoq; at the next stage=keyingi bosqichda; once this is done=bu tugagach; the final step is=oxirgi qadam bu';
// oddiy ibora | kuchliroq ibora | chalg'ituvchi | izoh
const KUCHLI = [
  ['very important', 'crucial', 'very much important', 'juda muhim'], ['a lot of problems', 'numerous problems', 'much problems', 'ko\'p muammo'],
  ['bad for health', 'harmful to health', 'badly for health', 'sog\'liqqa zararli'], ['good for people', 'beneficial for society', 'goodly for people', 'jamiyatga foydali'],
  ['get better', 'improve', 'become more good', 'yaxshilanmoq'], ['get bigger', 'expand', 'be more bigger', 'kengaymoq'],
  ['kids', 'children', 'childs', 'bolalar'], ['more and more people', 'an increasing number of people', 'an increasing people', 'tobora ko\'proq odam'],
  ['I think', 'In my view', 'According to me', 'mening fikrimcha'], ['fix the problem', 'address the problem', 'solve about the problem', 'muammoni hal qilmoq'],
  ['a big change', 'a significant change', 'a hugely change', 'katta o\'zgarish'], ['rich people', 'wealthy individuals', 'the rich peoples', 'badavlat kishilar'],
  ['need', 'require', 'requirement', 'talab qilmoq'], ['help people to do', 'enable people to do', 'enable people do', 'imkon bermoq'],
  ['a bad effect', 'a negative impact', 'a negatively affect', 'salbiy ta\'sir'], ['nowadays', 'in recent years', 'in nowadays', 'so\'nggi yillarda'],
  ['give money to schools', 'fund schools', 'finance to schools', 'maktabni pul bilan ta\'minlamoq'], ['things', 'factors', 'stuffs', 'omillar'],
  ['stop people from smoking', 'discourage people from smoking', 'discourage people to smoke', 'chekishdan qaytarmoq'], ['get a job', 'find employment', 'find a work', 'ish topmoq'],
  ['old people', 'elderly people', 'olds', 'keksalar'], ['a lot of money', 'a large amount of money', 'a large number of money', 'katta miqdordagi pul'],
  ['also', 'in addition', 'in additional', 'bundan tashqari'], ['so', 'therefore', 'so therefore', 'shuning uchun'],
];
// [regex, izoh]
const TEKSHIR = [
  [/\b\w+(n't|'re|'ve|'ll|'m)\b|\b(it|that|there|he|she)'s\b/gi, 'Qisqartma. Rasmiy inshoda to\'liq yoziladi: do not, it is.'],
  [/\b(kids?|gonna|wanna|stuff|guys?|cool|awesome|etc)\b/gi, 'So\'zlashuv uslubi. Rasmiyroq so\'z tanlang.'],
  [/\b(informations|advices|furnitures|equipments|knowledges|homeworks|researches|pollutions|traffics|moneys|peoples|childs|childrens)\b/gi, 'Bu so\'zning ko\'plik shakli noto\'g\'ri yoki kamdan-kam ishlatiladi. -s ni olib ko\'ring.'],
  [/\bdiscuss(ed|es)? about\b/gi, 'discuss dan keyin about kelmaydi.'],
  [/\b(should|must|can|could|may|might|will|would) to\b/gi, 'Modal fe\'ldan keyin to kelmaydi: should do.'],
  [/\b(more|most) (better|easier|bigger|faster|higher|cheaper|harder|worse|best)\b/gi, 'Ikki marta qiyoslash. Bittasini qoldiring.'],
  [/(?<!of )\b(people|children|men|women) (is|was|has|does)\b/gi, 'Bu otlar ko\'plikda: people are, children have.'],
  [/\bdepends? (from|of)\b/gi, 'depend ON.'], [/\b(i|we|they) (am|are) agree\b/gi, 'I agree, am kerak emas.'],
  [/\baccording to me\b/gi, 'In my opinion yozing.'], [/\bin nowadays\b/gi, 'Nowadays, oldida in kelmaydi.'],
  [/\b(he|she|it) (have|do|are|were)\b/gi, 'Birlikda: has, does, is, was.'], [/\b(many|few|these|those) (information|money|advice|water|time|child|person|problem|country)\b/gi, 'Ot shaklini tekshiring: sanalmaydigan ot yoki birlik turibdi.'],
  [/\ba (hour|honest|apple|important|old|easy|example|idea|essay|opinion|increase|effect)\b/gi, 'Unli tovushdan oldin an yoziladi.'],
  [/\b(every|each) (people|children|students|countries|days|years)\b/gi, 'every/each dan keyin birlik ot keladi.'],
  [/(^|[^a-zA-Z])i(?=[^a-zA-Z'.]|$)/g, 'I (men) doim katta harfda.'], [/[.!?]\s+[a-z]/g, 'Yangi gap katta harfdan boshlanadi.'],
  [/\b(\w+) \1\b/gi, 'So\'z ikki marta yozilgan.'], [/ ,|,(?=[a-zA-Z])/g, 'Vergul so\'zga yopishadi, undan keyin bo\'sh joy qoladi.'],
];
const MEZON = [
  ['Task Response', 'Savolning hamma qismiga javob berdingizmi, fikringiz aniqmi, misol bormi. 1-topshiriqda bu Task Achievement deyiladi.'],
  ['Coherence and Cohesion', 'Abzatslar, mantiqiy tartib, bog\'lovchilar. Har abzatsda bitta asosiy fikr.'],
  ['Lexical Resource', 'So\'z boyligi va aniqligi. Bir so\'zni qayta-qayta ishlatmaslik, imlo.'],
  ['Grammatical Range and Accuracy', 'Oddiy va murakkab gaplar aralash, xato kam.'],
];
