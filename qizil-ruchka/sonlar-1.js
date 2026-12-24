// Har bir son: # sana|PDF beti|tur, G/P/M - 1-topshiriq, Q savol, Z tarjima, A/B g'oyalar, V iboralar, S gaplar, E xatolar
const SONLAR_1 = `
# 05/01|8|opinion
G bar t|People living in cities, towns and the countryside|city;town;countryside|1950;2010|10-80 %
Q Rich countries give money to poor countries, but poverty does not disappear. Should they give other kinds of help instead of money?
Z Boy davlatlar kambag'al davlatlarga pul beradi, lekin kambag'allik yo'qolmayapti. Pul o'rniga boshqa yordam berish kerakmi?
A Boshqa yordam yaxshiroq: Education gives people skills for life = Ta'lim odamga umrlik ko'nikma beradi | Modern tools help farmers grow more food = Zamonaviy texnika ko'proq hosil beradi
B Pul ham kerak: Every kind of help costs money anyway = Har qanday yordam baribir pul talab qiladi | Money lets a country choose what it needs most = Pul bo'lsa, davlat eng zarurini o'zi tanlaydi
V standard of living=yashash darajasi; access to clean water=toza suvga ega bo'lish; ward off hunger=ochlikning oldini olish; lift people out of poverty=odamlarni kambag'allikdan chiqarish; financial aid=moliyaviy yordam; take advantage of=foydalanib qolmoq; resilience=bardoshlilik; well off=badavlat
S Money alone rarely lifts people out of poverty.=Faqat pulning o'zi odamlarni kamdan-kam kambag'allikdan chiqaradi. | Farmers need training as well as new equipment.=Fermerlarga yangi uskuna bilan birga o'qitish ham kerak.
E Many poor countries still [needs>need] clean water. (Ko'plikdagi ega: need, -s qo'shilmaydi)
E Rich nations should provide farmers [by>with] modern tools. (provide somebody WITH something)

# 07/01|15|posneg
G line t|Overseas visitors to three areas of a European country|the coast;the mountains;the lakes|1987;1992;1997;2002;2007|10-75 thousand
Q Some countries build special sports centres only for top athletes, not for everyone. Is this a positive or negative development?
Z Ba'zi davlatlar hammaga emas, faqat eng kuchli sportchilarga maxsus sport markazlari quradi. Bu ijobiymi yoki salbiy?
A Ijobiy: Champions inspire children to start a sport = Chempionlar bolalarni sportga ilhomlantiradi | Medals improve the image of a country = Medallar davlat obro'sini oshiradi
B Salbiy: Ordinary people have fewer places to exercise = Oddiy odamlarga mashq joyi kam qoladi | Public money helps only a few people = Xalq puli ozchilikka xizmat qiladi
V cater to the general public=keng ommaga xizmat qilmoq; excel in sport=sportda ustun bo'lmoq; train at an elite level=eng yuqori darajada mashq qilmoq; well-being=sog'lom va baxtli holat; public facilities=jamoat inshootlari; limited benefits=cheklangan foyda; take pride in=faxrlanmoq; talented athlete=iqtidorli sportchi
S Public facilities give every child a chance to excel in sport.=Jamoat inshootlari har bir bolaga sportda ustun bo'lish imkonini beradi. | Winning medals makes people proud of their country.=Medal yutish odamlarda vatani bilan faxrlanish hissini uyg'otadi.
E The government should spend more money [for>on] public parks. (spend money ON something)
E Children who [does>do] sport are usually healthier. (children ko'plik, shuning uchun do)

# 12/01|22|two
G bar c|Hours taught per year by one teacher|primary;lower secondary;upper secondary|Japan;Spain;the USA;Iceland|500-1100 hours
Q Some old buildings should be protected more than others. Which ones? Are there more advantages or disadvantages in keeping them?
Z Ba'zi eski binolar boshqalardan ko'ra ko'proq asralishi kerak. Qaysilari? Ularni saqlashning foydasi ko'pmi yoki zarari?
A Foydasi: They show how people lived in the past = O'tmishda odamlar qanday yashaganini ko'rsatadi | Beautiful old streets attract tourists = Chiroyli eski ko'chalar sayyohlarni jalb qiladi
B Zarari: Repair work is slow and expensive = Ta'mirlash sekin va qimmat | Old buildings take space needed for new homes = Eski binolar yangi uylarga kerakli joyni egallaydi
V preserve=asrab-avaylamoq; historical value=tarixiy qiymat; aesthetic quality=estetik go'zallik; structurally safe=konstruksiyasi xavfsiz; hinder progress=rivojlanishga to'sqinlik qilmoq; restore=qayta tiklamoq; urban expansion=shaharning kengayishi; landmark=mashhur diqqatga sazovor joy
S Buildings with historical value should be preserved first.=Tarixiy qiymatga ega binolar birinchi bo'lib asralishi kerak. | A building must be structurally safe before people can use it.=Odamlar foydalanishidan oldin bino xavfsiz bo'lishi shart.
E Old buildings [is>are] an important part of a city. (buildings ko'plik: are)
E This building was [build>built] two hundred years ago. (Majhul nisbat: was + V3, build-built-built)

# 14/01|29|opinion
G line t|Workers absent for a day or more because of illness|Germany;France;Spain;the UK|1991;1995;1998;2001|10-60 %
Q Videos are a better way than written documents to learn how other people in the world live. Do you agree?
Z Dunyodagi boshqa odamlar hayotini o'rganishda video yozma manbadan yaxshiroq. Rozimisiz?
A Video yaxshiroq: You can see and hear real daily life = Haqiqiy kundalik hayotni ko'rib, eshitasiz | Video is easy even for people who read slowly = Sekin o'qiydiganlarga ham video oson
B Matn yaxshiroq: Books explain details more deeply = Kitob tafsilotni chuqurroq tushuntiradi | Reading keeps your mind active = O'qish miyani faol ushlab turadi
V reliable source=ishonchli manba; superior to=dan ustun; passive activity=passiv mashg'ulot; lose focus=diqqatni yo'qotmoq; unlimited access=cheksiz foydalanish imkoni; equally valuable=teng qimmatli; written record=yozma manba; daily customs=kundalik urf-odatlar
S Books are often a more reliable source than short videos.=Kitoblar ko'pincha qisqa videolardan ishonchliroq manba bo'ladi. | Watching a film can be a passive activity.=Film ko'rish passiv mashg'ulot bo'lishi mumkin.
E Videos are [more easy>easier] to understand than long texts. (easy qisqa sifat: easier, more qo'shilmaydi)
E People can learn [a lot of informations>a lot of information] from books. (information sanalmaydi, -s olmaydi)

# 19/01|36|opinion
P process|How rainwater becomes drinking water in a town|Rain falls on the roofs of houses;The water runs down through pipes;It is collected in a large drain;It is cleaned in a filter;It is kept in a storage tank;Chemicals are added to make it safe;The clean water is sent to homes
Q Team sports at school are the best way to teach children to work together. Do you agree?
Z Bolalarga hamkorlikni o'rgatishning eng yaxshi yo'li maktabdagi jamoaviy sport. Rozimisiz?
A Roziman: Players must talk to each other to win = Yutish uchun o'yinchilar gaplashishi shart | Children see the result of teamwork at once = Bolalar jamoaviy ish natijasini darrov ko'radi
B Rozi emasman: Some children do not enjoy sport at all = Ba'zi bolalar sportni umuman yoqtirmaydi | Losing can make players blame each other = Yutqazish bir-birini ayblashga olib keladi
V team spirit=jamoa ruhi; cooperation=hamkorlik; communication skills=muloqot ko'nikmalari; experience firsthand=o'z tajribasida his qilmoq; deal with pressure=bosimni yengmoq; blame somebody for=biror narsada ayblamoq; competitive=raqobatli; group project=guruh loyihasi
S Good communication is the basis of cooperation.=Yaxshi muloqot hamkorlikning asosidir. | Team sports teach children to deal with pressure.=Jamoaviy sport bolalarga bosimni yengishni o'rgatadi.
E Children learn [to working>to work] in a team. (learn TO + fe'lning 1-shakli)
E Team games [improves>improve] communication skills. (games ko'plik: improve)

# 28/01|43|cause
G pie t|How working adults spent their day|work;sleep;travel;family time;other|1958;2008|5-40 %
Q In many countries not enough students choose science at university. Why? How does this affect society?
Z Ko'p davlatlarda universitetda aniq fanlarni tanlaydiganlar kam. Nega? Bu jamiyatga qanday ta'sir qiladi?
A Sabab: Science subjects seem difficult and boring = Aniq fanlar qiyin va zerikarli ko'rinadi | Other jobs pay well after a shorter course = Boshqa kasblar qisqa o'qishdan keyin ham yaxshi haq to'laydi
B Ta'sir: There will be fewer doctors and engineers = Shifokor va muhandislar kamayadi | We may find fewer answers to climate problems = Iqlim muammolariga kam yechim topiladi
V respectable career=obro'li kasb; ever-evolving job market=doim o'zgaruvchi mehnat bozori; mundane=zerikarli, oddiy; long-term consequences=uzoq muddatli oqibatlar; environmental crisis=ekologik inqiroz; pose a problem=muammo tug'dirmoq; shortage of scientists=olimlar yetishmasligi; scientific research=ilmiy tadqiqot
S A shortage of scientists may have long-term consequences.=Olimlar yetishmasligi uzoq muddatli oqibatlarga olib kelishi mumkin. | Many teenagers think that laboratory work is mundane.=Ko'p o'smirlar laboratoriya ishini zerikarli deb o'ylaydi.
E There are [less>fewer] science students today. (Sanaladigan ot bilan: fewer)
E One reason is [because>that] science seems difficult. (One reason is THAT ...)

# 02/02|50|opinion
G table t|International travellers by region of the world|Europe;Asia;America;Africa|1990;1995;2000;2005|15-450 million
Q Many people go to university, but there are not enough electricians and plumbers. Should more people learn a practical trade?
Z Ko'pchilik universitetga boradi, lekin elektrik va santexniklar yetishmaydi. Ko'proq odam amaliy kasb o'rganishi kerakmi?
A Kasb o'rganish: Training is shorter and cheaper than a degree = Kasb kursi diplomdan qisqa va arzon | Skilled workers find a job quickly = Malakali ishchi tez ish topadi
B Universitet: A degree opens more career paths = Diplom ko'proq kasb yo'lini ochadi | Students develop critical thinking = Talabalarda tanqidiy fikrlash rivojlanadi
V vocational training=kasb-hunar ta'limi; qualified worker=malakali ishchi; academic study=nazariy o'qish; appealing=jozibali; tuition fees=o'qish to'lovi; apprenticeship=shogirdlik; beyond the scope of=doirasidan tashqarida; hands-on experience=amaliy tajriba
S Vocational training is far less expensive than university.=Kasb-hunar ta'limi universitetdan ancha arzon. | Apprenticeships give young people hands-on experience.=Shogirdlik yoshlarga amaliy tajriba beradi.
E There is a [lack from>lack of] qualified plumbers. (a lack OF something)
E Young people should be encouraged [learning>to learn] a trade. (be encouraged TO do)

# 04/02|57|discussion
G bar c|Women and men who do each home task|women;men|cooking;cleaning;pet care;house repairs|10-90 %
Q Some people want governments to ban dangerous sports. Others say everyone should be free to do any sport. Discuss both views and give your opinion.
Z Ba'zilar hukumat xavfli sportni taqiqlasin deydi. Boshqalar har kim xohlagan sporti bilan shug'ullansin deydi. Ikkala fikrni muhokama qiling.
A Taqiqlash kerak: Serious injuries cost hospitals a lot = Og'ir jarohatlar shifoxonalarga qimmatga tushadi | Children may copy dangerous stunts = Bolalar xavfli harakatlarni takrorlashi mumkin
B Erkinlik kerak: Adults can decide what risks to take = Kattalar qaysi xavfga borishni o'zi hal qiladi | Safety equipment reduces the danger = Himoya vositalari xavfni kamaytiradi
V outright ban=to'liq taqiq; infringement on freedom=erkinlikka tajovuz; reckless=ehtiyotsiz; worthwhile pursuit=arzigulik mashg'ulot; innocent bystander=begunoh o'tkinchi; imitate behaviour=xatti-harakatga taqlid qilmoq; end up=oxir-oqibat bo'lib qolmoq; safety measures=xavfsizlik choralari
S An outright ban would limit personal freedom.=To'liq taqiq shaxsiy erkinlikni cheklaydi. | Proper safety measures make extreme sports less risky.=To'g'ri xavfsizlik choralari ekstremal sport xavfini kamaytiradi.
E Governments should not [to ban>ban] all risky sports. (should dan keyin to ishlatilmaydi)
E People have the freedom [of choose>to choose] their hobbies. (the freedom TO do something)

# 11/02|64|opinion
G bar c|People who eat enough fruit and vegetables, by age|men;women|16-24;25-44;45-64;65+|12-40 %
Q When a country is already rich, more money does not make its people happier. Do you agree?
Z Davlat allaqachon boy bo'lsa, qo'shimcha boylik odamlarni baxtliroq qilmaydi. Rozimisiz?
A Baxt oshmaydi: Rich countries still have high rates of depression = Boy davlatlarda ham depressiya ko'p | Expensive things give only short happiness = Qimmat buyumlar qisqa quvonch beradi
B Baxt oshadi: Wealth pays for better hospitals and schools = Boylik yaxshi shifoxona va maktabga yetadi | Poor families in rich countries still need help = Boy davlatdagi kambag'allar ham yordamga muhtoj
V economic wealth=iqtisodiy boylik; material possessions=moddiy buyumlar; financial stability=moliyaviy barqarorlik; contribute significantly to=ga katta hissa qo'shmoq; detrimental=zararli; vary from culture to culture=madaniyatdan madaniyatga farq qilmoq; there is no evidence that=degan dalil yo'q; satisfied with life=hayotidan mamnun
S Material possessions do not guarantee happiness.=Moddiy buyumlar baxtni kafolatlamaydi. | Financial stability contributes significantly to a calm life.=Moliyaviy barqarorlik xotirjam hayotga katta hissa qo'shadi.
E Money does not always [makes>make] people happy. (does not dan keyin fe'lning 1-shakli)
E Rich people are not always satisfied [from>with] their lives. (satisfied WITH)

# 16/02|71|posneg
G line t|Enquiries received by a city tourist office|by phone;in person;by letter or email|January;February;March;April;May;June|300-1900 enquiries
Q Today we can shop, work and talk to people online without meeting anyone. Is this a positive or negative development?
Z Bugun hech kim bilan uchrashmay, internetda xarid qilish, ishlash va gaplashish mumkin. Bu ijobiymi yoki salbiy?
A Ijobiy: Online shopping saves time and travel costs = Onlayn xarid vaqt va yo'l pulini tejaydi | You can talk to family in any country = Istalgan davlatdagi oilangiz bilan gaplashasiz
B Salbiy: People can feel lonely without real contact = Jonli muloqotsiz odam yolg'izlanadi | Online buyers may be cheated = Onlayn xaridor aldanishi mumkin
V sheer convenience=mutlaq qulaylik; free up time=vaqt bo'shatmoq; feelings of loneliness=yolg'izlik hissi; social interaction=ijtimoiy muloqot; at risk=xavf ostida; countless hours=son-sanoqsiz soatlar; not to mention=... haqida gapirmasa ham bo'ladi; face-to-face contact=yuzma-yuz muloqot
S Working from home frees up time for family.=Uydan ishlash oila uchun vaqt bo'shatadi. | A lack of social interaction can cause anxiety.=Ijtimoiy muloqot yetishmasligi xavotirga sabab bo'lishi mumkin.
E People can buy [everythings>everything] online. (everything birlikda, -s olmaydi)
E Technology has changed the way [how we live>we live]. (the way we live: how bilan birga kelmaydi)

# 18/02|78|adv
G table t|Motor vehicles per 1,000 people|Japan;Italy;Poland;China|1990;2000|20-600 vehicles
Q New technology has changed how children spend their free time. Are there more advantages or disadvantages?
Z Yangi texnologiya bolalarning bo'sh vaqtini o'zgartirdi. Foydasi ko'pmi yoki zarari?
A Foydasi: Learning apps make difficult topics fun = O'quv ilovalari qiyin mavzuni qiziqarli qiladi | Children can stay in touch with relatives = Bolalar qarindoshlari bilan aloqada bo'ladi
B Zarari: Too much screen time harms sleep = Ekranga ko'p qarash uyquga zarar | Children move less and gain weight = Bolalar kam harakatlanib, vazn oladi
V a vast array of=juda ko'p turdagi; foster creativity=ijodkorlikni rivojlantirmoq; screen time=ekran qarshisidagi vaqt; cognitive development=aqliy rivojlanish; detrimental impact=zararli ta'sir; accessibility=qulay foydalanish imkoni; a far higher risk=ancha yuqori xavf; keep in touch=aloqada bo'lmoq
S Too much screen time has a detrimental impact on sleep.=Ekranga ko'p qarash uyquga zararli ta'sir qiladi. | Educational apps can foster creativity.=Ta'limiy ilovalar ijodkorlikni rivojlantirishi mumkin.
E Technology has a big [affect>effect] on children. (effect - ot, affect - fe'l)
E Children spend hours [to play>playing] video games. (spend time + V-ing)

# 25/02|85|two
G bar c|Rainy days per month in two Australian cities|Brisbane;Canberra|January;April;July;October|5-16 days
Q More people are having cosmetic surgery to look better. Why? Is this a positive or negative development?
Z Ko'proq odam chiroyli ko'rinish uchun plastik jarrohlikka bormoqda. Nega? Bu ijobiymi yoki salbiy?
A Sabab: Social media shows perfect faces every day = Ijtimoiy tarmoq har kuni mukammal yuzlarni ko'rsatadi | Some people want to feel more confident = Ba'zilar o'ziga ko'proq ishonishni xohlaydi
B Salbiy tomoni: Any operation can go wrong = Har qanday operatsiya xato ketishi mumkin | It teaches young people that looks are everything = Yoshlarga tashqi ko'rinish hamma narsa degan fikrni beradi
V undergo surgery=jarrohlikdan o'tmoq; lead a happier life=baxtliroq yashamoq; drive a trend=urfni kuchaytirmoq; a concerning trend=xavotirli holat; self-esteem=o'z-o'zini hurmat qilish; physical appearance=tashqi ko'rinish; put yourself in danger=o'zini xavfga qo'ymoq; as opposed to=dan farqli o'laroq
S Social media is driving this trend among young people.=Ijtimoiy tarmoq yoshlar orasida bu urfni kuchaytirmoqda. | Some people undergo surgery to raise their self-esteem.=Ba'zilar o'ziga ishonchini oshirish uchun jarrohlikdan o'tadi.
E The number of operations [are>is] growing. (The number OF ... : fe'l birlikda, is)
E Many people are not happy with [there>their] appearance. (their - ularning; there - u yerda)

# 02/03|93|discussion
G table t|Milk produced each year in four countries|Australia;Italy;Tanzania;Guatemala|1990;2000;2010|1-12 million tonnes
Q Some say parents should plan children's free time. Others say children should choose for themselves. Discuss both views and give your opinion.
Z Ba'zilar bolaning bo'sh vaqtini ota-ona rejalashtirsin deydi. Boshqalar bola o'zi tanlasin deydi. Ikkala fikrni muhokama qiling.
A Ota-ona rejalashtirsin: Parents can find safe and useful activities = Ota-ona xavfsiz va foydali mashg'ulot topadi | A plan stops children from wasting time = Reja vaqtni bekor o'tkazmaslikka yordam beradi
B Bola tanlasin: Choosing makes children independent = Tanlash bolani mustaqil qiladi | Children discover what they really enjoy = Bola nima yoqishini o'zi kashf qiladi
V unstructured time=erkin, rejasiz vaqt; sense of fulfilment=qoniqish hissi; cultivate a skill=ko'nikmani o'stirmoq; autonomy=mustaqillik; self-discovery=o'zini anglash; personal growth=shaxsiy o'sish; structured activity=rejali mashg'ulot; pastime=ermak, sevimli mashg'ulot
S Unstructured time helps children develop autonomy.=Erkin vaqt bolalarda mustaqillikni rivojlantiradi. | Structured activities can cultivate useful skills.=Rejali mashg'ulotlar foydali ko'nikmalarni o'stirishi mumkin.
E Parents should let children [to choose>choose] their hobbies. (let somebody DO, to ishlatilmaydi)
E Every [children need>child needs] some free time. (every dan keyin birlik ot)

# 04/03|100|advdis
G bar c|Weekly spending by age group in the UK|food and drink;restaurants;entertainment|under 30;31-50;51-65;over 65|10-90 pounds
Q Some students take a year off after school to work or travel. Discuss the advantages and disadvantages.
Z Ba'zi o'quvchilar maktabdan keyin bir yil ishlaydi yoki sayohat qiladi. Afzallik va kamchiliklarini muhokama qiling.
A Afzalligi: Travel teaches you about other cultures = Sayohat boshqa madaniyatlarni o'rgatadi | You can save money for your studies = O'qish uchun pul yig'ish mumkin
B Kamchiligi: Travelling for a year can lead to debt = Bir yillik sayohat qarzga botirishi mumkin | It is hard to return to study habits = O'qish odatiga qaytish qiyin bo'ladi
V broaden your horizons=dunyoqarashni kengaytirmoq; incur debt=qarzga botmoq; gain fresh insights=yangi tushunchalar orttirmoq; work experience=ish tajribasi; maintain motivation=ishtiyoqni saqlamoq; finance your education=o'qishni pul bilan ta'minlamoq; intercultural=madaniyatlararo; detract from=qiymatini pasaytirmoq
S A gap year can broaden your horizons.=Bo'sh yil dunyoqarashingizni kengaytirishi mumkin. | Students who travel without a budget may incur debt.=Byudjetsiz sayohat qilgan talabalar qarzga botishi mumkin.
E She has worked there [since two years>for two years]. (Davomiylik bilan FOR, boshlanish nuqtasi bilan SINCE)
E Travelling [help>helps] students grow up. (Gerundiy ega birlikda: travelling helps)

# 11/03|107|opinion
G table t|Exchange students between Europe and Australia|from Europe to Australia;from Australia to Europe|2007;2008;2009;2010|150-900 students
Q English is becoming a global language. Will its advantages always be greater than its disadvantages?
Z Ingliz tili jahon tiliga aylanmoqda. Uning foydasi doim zararidan ko'p bo'ladimi?
A Foydasi: People from different countries can share ideas = Turli davlat odamlari fikr almashadi | English opens doors to study and work = Ingliz tili o'qish va ishga yo'l ochadi
B Zarari: Small local languages may disappear = Kichik mahalliy tillar yo'qolishi mumkin | People may lose part of their culture = Odamlar madaniyatining bir qismini yo'qotishi mumkin
V cultural identity=madaniy o'zlik; indigenous language=mahalliy xalq tili; mutual understanding=o'zaro tushunish; exchange of ideas=fikr almashish; social mobility=ijtimoiy ko'tarilish; higher education=oliy ta'lim; practical repercussions=amaliy oqibatlar; primary language=asosiy til
S A shared language improves mutual understanding.=Umumiy til o'zaro tushunishni yaxshilaydi. | Many indigenous languages are at risk of disappearing.=Ko'p mahalliy tillar yo'qolib ketish xavfida.
E English is [speaked>spoken] in many countries. (speak-spoke-spoken)
E People should not forget [they>their] own language. (Egalik: their own)

# 18/03|114|opinion
G line t|Average house prices in three countries|the UK;the USA;Japan|1997;2002;2008;2014|80-300 thousand pounds
Q Computers and phones have a bad effect on young people's reading and writing. Do you agree?
Z Kompyuter va telefon yoshlarning o'qish va yozishiga yomon ta'sir qiladi. Rozimisiz?
A Roziman: Short messages ignore grammar and spelling = Qisqa xabarlarda grammatika va imloga e'tibor yo'q | Videos leave less time for books = Videolar kitobga vaqt qoldirmaydi
B Rozi emasman: E-books make reading cheap and easy = Elektron kitob o'qishni arzon va oson qiladi | Blogs invite young people to write more = Bloglar yoshlarni ko'proq yozishga undaydi
V widespread use=keng qo'llanish; overuse=haddan ortiq ishlatmoq; overlook mistakes=xatolarni e'tiborsiz qoldirmoq; attention to detail=mayda narsalarga e'tibor; engage with the content=mazmun bilan faol ishlamoq; in turn=o'z navbatida; engrossing=maroqli, o'ziga tortadigan; a broad range of=keng turdagi
S The widespread use of phones has changed how teenagers write.=Telefonlarning keng qo'llanishi o'smirlar yozishini o'zgartirdi. | Spell check makes people overlook their mistakes.=Imlo tekshiruvi odamlarni xatosini payqamaydigan qiladi.
E Young people read [fewer>less] than before. (Fe'lni aniqlaganda less ishlatiladi)
E Messages are written very [quick>quickly]. (Fe'l ravish bilan aniqlanadi: quickly)

# 25/03|121|adv
G line t|How long new immigrants planned to stay in the UK|under one year;one to two years;over four years|2000;2002;2004;2006;2008|40-220 thousand
Q Some cities have days without cars, when people use buses, taxis and the metro. Are there more advantages or disadvantages?
Z Ba'zi shaharlarda avtomobilsiz kunlar bor, odamlar avtobus, taksi va metroda yuradi. Foydasi ko'pmi yoki zarari?
A Foydasi: The air in the centre becomes cleaner = Markaz havosi tozalanadi | People get used to public transport = Odamlar jamoat transportiga ko'nikadi
B Zarari: Shops may lose customers on those days = O'sha kunlari do'konlar mijoz yo'qotishi mumkin | It is hard for old and disabled people = Keksalar va nogironlarga qiyin
V commuter=ishga qatnovchi; private vehicle=shaxsiy transport; source of air pollution=havo ifloslanishi manbai; reliance on fossil fuels=qazilma yoqilg'iga qaramlik; suffer financially=moliyaviy zarar ko'rmoq; traffic congestion=tirbandlik; reach your destination=manzilga yetmoq; exhaust fumes=chiqindi gazlar
S Private vehicles are a major source of air pollution.=Shaxsiy transport havo ifloslanishining asosiy manbaidir. | Small shops may suffer financially on car-free days.=Avtomobilsiz kunlarda kichik do'konlar zarar ko'rishi mumkin.
E Many people go to work [with bus>by bus]. (Transport bilan: by bus, by car)
E Car-free days [reduces>reduce] pollution. (days ko'plik: reduce)

# 01/04|129|posneg
M map|The ground floor of a building, before and now|shop>cafe;storeroom>meeting room;stairs=stairs;+lift;-fireplace
Q Fewer people read newspapers or watch TV news. They use the internet instead. Is this a positive or negative development?
Z Gazeta va TV yangiliklarini kam odam ko'radi, o'rniga internetdan foydalanadi. Bu ijobiymi yoki salbiy?
A Ijobiy: News is free and always up to date = Yangilik bepul va doim yangi | You can compare many sources = Ko'p manbani solishtirish mumkin
B Salbiy: False stories spread very fast = Yolg'on xabarlar juda tez tarqaladi | Bad news all day makes people anxious = Kun bo'yi yomon xabar odamni xavotirga soladi
V a multitude of sources=ko'plab manbalar; authenticity=haqiqiylik; amplify=kuchaytirmoq; constant exposure to=ga doimiy duch kelish; subscription fee=obuna to'lovi; one-size-fits-all=hammaga bir xil; misinformation=noto'g'ri ma'lumot; up to date=eng yangi
S Readers should check the authenticity of online news.=O'quvchilar onlayn yangiliklarning haqiqiyligini tekshirishi kerak. | Constant exposure to bad news can harm mental health.=Yomon xabarlarga doimiy duch kelish ruhiy salomatlikka zarar.
E The news [are>is] available at any time. (news birlikda: the news IS)
E Most [of people>people] read news on their phones. (most people yoki most of THE people)

# 08/04|135|discussion
G bar c|Weekly working hours in different jobs|working hours|nurse;teacher;engineer;chef;lawyer|34-56 hours
Q Some think teenagers should study all subjects equally. Others think they should study only the ones they like. Discuss both views and give your opinion.
Z Ba'zilar o'smir hamma fanni teng o'qisin deydi. Boshqalar faqat yoqqanini o'qisin deydi. Ikkala fikrni muhokama qiling.
A Hamma fan: Broad knowledge prepares you for any job = Keng bilim har qanday ishga tayyorlaydi | You learn what you are good at = Nimada kuchli ekaningizni bilasiz
B Yoqqan fan: Interest makes students work harder = Qiziqish ko'proq harakat qildiradi | Early focus helps build a career = Erta yo'nalish karyera qurishga yordam beradi
V well-rounded education=har tomonlama ta'lim; spark interest=qiziqish uyg'otmoq; have a deep grasp of=chuqur tushunmoq; be inclined to=moyil bo'lmoq; far-reaching=keng ta'sirli; devote time to=ga vaqt ajratmoq; core subject=asosiy fan; blossom into=gullab-yashnab ... ga aylanmoq
S A well-rounded education prepares teenagers for change.=Har tomonlama ta'lim o'smirlarni o'zgarishlarga tayyorlaydi. | Students devote more time to subjects they enjoy.=O'quvchilar yoqtirgan fanlariga ko'proq vaqt ajratadi.
E Students should concentrate [in>on] their studies. (concentrate ON)
E Teenagers who [likes>like] maths may become engineers. (teenagers ko'plik: like)

# 15/04|142|opinion
G line t|Production of timber, pulp and paper in a European country|timber;pulp;paper|1980;1985;1990;1995;2000|4-20 million tonnes
Q Schools should teach children good behaviour as well as academic subjects. Do you agree?
Z Maktab fanlardan tashqari yaxshi xulqni ham o'rgatishi kerak. Rozimisiz?
A Roziman: Children spend most of their day at school = Bolalar kunining ko'pini maktabda o'tkazadi | Clear rules can stop bullying = Aniq qoidalar bezorilikni to'xtatadi
B Qisman roziman: Parents are the first teachers of manners = Odobning birinchi o'qituvchisi ota-ona | Teachers already have too much work = O'qituvchining ishi shundoq ham ko'p
V code of conduct=xulq-atvor qoidalari; have a duty to=burchi bo'lmoq; mitigate=yumshatmoq, kamaytirmoq; pose a threat to=ga xavf solmoq; to some extent=ma'lum darajada; in charge of=mas'ul; moral values=axloqiy qadriyatlar; it stands to reason=mantiqan to'g'ri
S Every school needs a clear code of conduct.=Har bir maktabga aniq xulq qoidalari kerak. | Bullying poses a threat to students' mental health.=Bezorilik o'quvchilar ruhiy salomatligiga xavf soladi.
E Parents and teachers [is>are] both responsible. (Ikki ega = ko'plik: are)
E Teachers can [learn>teach] children good manners. (teach - o'rgatmoq, learn - o'rganmoq)

# 20/04|149|discussion
P process|How aluminium cans are recycled|Used cans are collected from special bins;They are taken to a factory and sorted;The cans are cleaned and cut into small pieces;The pieces are pressed into blocks;The blocks are heated until they melt;The metal is rolled into thin sheets;New cans are made and filled;The cans are sold in shops
Q Some say crime comes from social problems and poverty. Others say it comes from a person's bad nature. Discuss both views and give your opinion.
Z Ba'zilar jinoyat ijtimoiy muammo va kambag'allikdan deydi. Boshqalar inson tabiatidan deydi. Ikkala fikrni muhokama qiling.
A Ijtimoiy sabab: People without money may steal to survive = Puli yo'q odam tirik qolish uchun o'g'irlashi mumkin | Unfair treatment makes people angry = Adolatsizlik odamni g'azablantiradi
B Inson tabiati: Some criminals come from rich families = Ba'zi jinoyatchilar boy oiladan chiqadi | Some people act without thinking of others = Ba'zilar boshqalarni o'ylamay ish qiladi
V make ends meet=kunini zo'rg'a ko'rmoq; resort to crime=jinoyatga qo'l urmoq; moral compass=axloqiy mezon; impulsive=o'ylamay harakat qiladigan; commit a crime=jinoyat qilmoq; on the brink of=yoqasida; prompt somebody to=undamoq; means of survival=tirikchilik vositasi
S Some people resort to crime because they cannot make ends meet.=Ba'zilar kunini ko'ra olmagani uchun jinoyatga qo'l uradi. | Impulsive people are more likely to commit a crime.=O'ylamay harakat qiladiganlar jinoyat qilishga moyilroq.
E He [made>committed] a serious crime. (commit a crime - turg'un birikma)
E Poverty is one of the main [reason>reasons] for crime. (one of the + ko'plik ot)

# 22/04|156|discussion
G line t|Average number of museum visitors by time of day|summer;winter|10 am;12 pm;2 pm;4 pm;6 pm|60-520 visitors
Q Some say shops and factories must use less packaging. Others say customers should not buy goods with a lot of packaging. Discuss both views and give your opinion.
Z Ba'zilar do'kon va zavodlar qadoqni kamaytirsin deydi. Boshqalar xaridor ko'p qadoqli tovarni olmasin deydi. Ikkala fikrni muhokama qiling.
A Ishlab chiqaruvchi: Companies decide how goods are packed = Tovar qanday qadoqlanishini kompaniya hal qiladi | Less packaging also cuts their costs = Kam qadoq ularning xarajatini ham kamaytiradi
B Xaridor: Shops change when buyers change = Xaridor o'zgarsa, do'kon ham o'zgaradi | People can bring their own bags = Odamlar o'z sumkasini olib kelishi mumkin
V excessive packaging=ortiqcha qadoq; biodegradable=tabiatda parchalanadigan; eco-friendly=ekologik toza; environmentally conscious=ekologiyani o'ylaydigan; cut down on waste=chiqindini kamaytirmoq; manufacturer=ishlab chiqaruvchi; redundant=keraksiz, ortiqcha; reusable=qayta ishlatiladigan
S Manufacturers should replace plastic with biodegradable materials.=Ishlab chiqaruvchilar plastikni parchalanadigan materialga almashtirishi kerak. | Reusable bags help shoppers cut down on waste.=Qayta ishlatiladigan sumkalar chiqindini kamaytirishga yordam beradi.
E Plastic waste is [harm>harmful] for the sea. (is dan keyin sifat: harmful)
E Customers should avoid [to buy>buying] plastic bottles. (avoid + V-ing)

# 29/04|161|discussion
M map|A small theatre in 2010 and in 2012|box office>restaurant;office>media room;stage=stage;+hotel;-garden
Q Many companies pay for sports events to advertise themselves. Some think this is good for sport, others do not. Discuss both views and give your opinion.
Z Ko'p kompaniya reklama uchun sportga homiylik qiladi. Ba'zilar buni foydali, boshqalar zararli deydi. Ikkala fikrni muhokama qiling.
A Foydali: Teams get money for training and equipment = Jamoalar mashg'ulot va anjomga pul oladi | Bigger events attract more fans = Katta tadbirlar ko'proq muxlis yig'adi
B Zararli: Sport can become only a business = Sport faqat biznesga aylanishi mumkin | Fast food brands give children a bad message = Fastfud brendlari bolalarga yomon namuna
V sponsorship=homiylik; commercialised=tijoratlashgan; integrity=halollik; core values=asosiy qadriyatlar; media attention=OAV e'tibori; reach a wider audience=kengroq auditoriyaga chiqmoq; broadcasting rights=translyatsiya huquqi; backlash=keskin norozilik
S Sponsorship helps small teams reach a wider audience.=Homiylik kichik jamoalarga kengroq auditoriyaga chiqishga yordam beradi. | Some fans feel that football is too commercialised.=Ba'zi muxlislar futbol haddan tashqari tijoratlashgan deb hisoblaydi.
E Companies want to advertise [there>their] products. (their products - egalik)
E Sponsors [gives>give] money to teams. (sponsors ko'plik: give)

# 06/05|169|discussion
G line t|Overseas visitors to the UK by purpose|holiday;business;visiting friends|1989;1994;1999;2004;2009|2-12 million
Q Directors of big companies earn much more than ordinary workers. Some think it is necessary, others think it is unfair. Discuss both views and give your opinion.
Z Yirik kompaniya direktorlari oddiy ishchidan ancha ko'p oladi. Ba'zilar buni zarur, boshqalar adolatsiz deydi. Ikkala fikrni muhokama qiling.
A Zarur: Their decisions can save or destroy a company = Ularning qarori kompaniyani saqlashi yoki yo'q qilishi mumkin | High pay attracts talented leaders = Yuqori maosh iqtidorli rahbarni jalb qiladi
B Adolatsiz: Workers also create the company's profit = Foydani ishchilar ham yaratadi | A big pay gap lowers morale = Katta maosh farqi ruhiyatni tushiradi
V pay gap=maosh farqi; make or break=taqdirini hal qilmoq; commensurate with=ga mos, mutanosib; employee morale=xodimlar ruhiyati; negative publicity=yomon obro'; entrepreneur=tadbirkor; income inequality=daromad tengsizligi; play an instrumental role=hal qiluvchi rol o'ynamoq
S Pay should be commensurate with responsibility.=Maosh mas'uliyatga mos bo'lishi kerak. | A large pay gap can damage employee morale.=Katta maosh farqi xodimlar ruhiyatiga putur yetkazadi.
E Directors earn [more higher>higher] salaries. (Ikki marta qiyoslanmaydi: higher)
E He is responsible [of>for] the whole company. (responsible FOR)

# 11/05|176|posneg
G bar t|People living in one household in the UK|one person;two people;three people;four people|1981;2001|10-36 %
Q We see more and more advertising in daily life. Is this a positive or negative development?
Z Kundalik hayotda reklama tobora ko'paymoqda. Bu ijobiymi yoki salbiy?
A Ijobiy: Adverts tell buyers about new products = Reklama yangi mahsulotdan xabar beradi | They pay for free websites and TV = Bepul sayt va TV shu hisobiga ishlaydi
B Salbiy: Companies collect our personal data = Kompaniyalar shaxsiy ma'lumotimizni yig'adi | Pop-up ads interrupt what we are doing = Chiqib turuvchi reklama ishimizni bo'ladi
V ubiquitous=hamma yerda uchraydigan; intrusive=bezovta qiluvchi; make an informed decision=o'ylab qaror qilmoq; without consent=roziliksiz; interrupt=bo'lib qo'ymoq; prevalence=keng tarqalganlik; target audience=mo'ljaldagi auditoriya; consumer=iste'molchi
S Advertising has become ubiquitous in modern cities.=Reklama zamonaviy shaharlarda hamma yerda uchraydigan bo'ldi. | Good adverts help consumers make an informed decision.=Yaxshi reklama iste'molchiga o'ylab qaror qilishga yordam beradi.
E Advertisements [effect>affect] what we buy. (affect - fe'l, effect - ot)
E There are too [much>many] adverts online. (adverts sanaladi: many)

# 20/05|184|adv
M map|A school in 1985 and now|car park>science block;small library>computer room;main building=main building;+sports centre;-farmland
Q For many people social media is taking the place of meeting face to face. Are there more advantages or disadvantages?
Z Ko'pchilik uchun ijtimoiy tarmoq yuzma-yuz uchrashuv o'rnini egallamoqda. Foydasi ko'pmi yoki zarari?
A Foydasi: You can reach friends in a second = Do'stingizga bir soniyada yozasiz | Online groups join people with the same hobby = Onlayn guruhlar bir xil qiziqishdagilarni birlashtiradi
B Zarari: We miss body language and tone of voice = Tana tili va ovoz ohangini his qilmaymiz | Old friendships become weaker = Eski do'stliklar zaiflashadi
V reliance on=ga qaramlik; isolation=yolg'izlanib qolish; diminish=kamaytirmoq; instant connection=lahzali aloqa; body language=tana tili; genuine relationship=chin munosabat; fade=so'nmoq; replace=o'rnini egallamoq
S Heavy reliance on social media can lead to isolation.=Ijtimoiy tarmoqqa kuchli qaramlik yolg'izlanishga olib keladi. | Online messages cannot replace body language.=Onlayn xabarlar tana tilining o'rnini bosa olmaydi.
E I agree [to>with] this opinion. (agree WITH an opinion)
E Social media [have helped>has helped] people to stay in touch. (Bir hodisa sifatida ko'pincha birlikda olinadi)

# 27/05|194|opinion
G line t|Price of one kilogram of bananas|Japan;the USA;France;Germany|1994;1997;2000;2004|1-4 dollars
Q Some employers think good social skills are as important as good qualifications. Do you agree?
Z Ba'zi ish beruvchilar muloqot ko'nikmasini diplom bilan teng muhim deb biladi. Rozimisiz?
A Teng muhim: Clear communication prevents mistakes = Aniq muloqot xatoning oldini oladi | Friendly leaders build strong teams = Xushmuomala rahbar kuchli jamoa tuzadi
B Malaka muhimroq: A surgeon needs knowledge first = Jarrohga avvalo bilim kerak | A diploma proves technical skills = Diplom texnik bilimni isbotlaydi
V interpersonal skills=muomala ko'nikmalari; technical expertise=texnik mahorat; articulate ideas=fikrni aniq ifodalamoq; cohesive team=jipslashgan jamoa; paramount=eng muhim; convey a message=fikrni yetkazmoq; qualification=malaka, diplom; workplace=ish joyi
S Interpersonal skills are vital in a cohesive team.=Jipslashgan jamoada muomala ko'nikmalari juda muhim. | A good manager can articulate ideas clearly.=Yaxshi rahbar fikrini aniq ifodalay oladi.
E Social skills are as important [than>as] qualifications. (as ... AS)
E Good workers are able to [solving>solve] problems. (be able TO + 1-shakl)
`;
