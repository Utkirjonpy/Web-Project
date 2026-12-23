// Ma'lumotnoma: jadvallar. Har bir jadval mashq ham bo'ladi.
window.TABLES = [
{id:'irregular',t:"Noto'g'ri fe'llar",d:"V1, V2, V3 shakllari",h:["V1","V2","V3","Tarjima"],ask:[[0,1,"Past simple (V2) shakli"],[0,2,"V3 shakli"],[3,0,"Inglizchasi"]],r:`be|was / were|been|bo'lmoq
become|became|become|aylanmoq, bo'lmoq
begin|began|begun|boshlamoq
bite|bit|bitten|tishlamoq
blow|blew|blown|puflamoq
break|broke|broken|sindirmoq
bring|brought|brought|olib kelmoq
build|built|built|qurmoq
burn|burned / burnt|burned / burnt|yondirmoq
buy|bought|bought|sotib olmoq
catch|caught|caught|tutmoq
choose|chose|chosen|tanlamoq
come|came|come|kelmoq
cost|cost|cost|turmoq (narx)
cut|cut|cut|kesmoq
dig|dug|dug|qazimoq
do|did|done|qilmoq
draw|drew|drawn|chizmoq
dream|dreamed / dreamt|dreamed / dreamt|tush ko'rmoq
drink|drank|drunk|ichmoq
drive|drove|driven|haydamoq
eat|ate|eaten|yemoq
fall|fell|fallen|yiqilmoq
feed|fed|fed|ovqatlantirmoq
feel|felt|felt|his qilmoq
fight|fought|fought|urishmoq
find|found|found|topmoq
fly|flew|flown|uchmoq
forbid|forbade|forbidden|taqiqlamoq
forget|forgot|forgotten|unutmoq
forgive|forgave|forgiven|kechirmoq
freeze|froze|frozen|muzlamoq
get|got|gotten (US) / got (UK)|olmoq
give|gave|given|bermoq
go|went|gone|bormoq
grow|grew|grown|o'smoq
hang|hung|hung|osmoq
have|had|had|ega bo'lmoq
hear|heard|heard|eshitmoq
hide|hid|hidden|yashirmoq
hit|hit|hit|urmoq
hold|held|held|ushlab turmoq
hurt|hurt|hurt|og'ritmoq
keep|kept|kept|saqlamoq
know|knew|known|bilmoq
lay|laid|laid|qo'ymoq, yotqizmoq
lead|led|led|boshlab bormoq
learn|learned / learnt|learned / learnt|o'rganmoq
leave|left|left|ketmoq, qoldirmoq
lend|lent|lent|qarz bermoq
let|let|let|ruxsat bermoq
lie|lay|lain|yotmoq
light|lit|lit|yoqmoq
lose|lost|lost|yo'qotmoq
make|made|made|yasamoq
mean|meant|meant|anglatmoq
meet|met|met|uchrashmoq
pay|paid|paid|to'lamoq
put|put|put|qo'ymoq
read|read [red]|read [red]|o'qimoq
ride|rode|ridden|minmoq
ring|rang|rung|jiringlamoq
rise|rose|risen|ko'tarilmoq
run|ran|run|yugurmoq
say|said|said|demoq
see|saw|seen|ko'rmoq
sell|sold|sold|sotmoq
send|sent|sent|yubormoq
set|set|set|o'rnatmoq
shake|shook|shaken|silkitmoq
shine|shone|shone|porlamoq
shoot|shot|shot|otmoq
show|showed|shown|ko'rsatmoq
shut|shut|shut|yopmoq
sing|sang|sung|kuylamoq
sink|sank|sunk|cho'kmoq
sit|sat|sat|o'tirmoq
sleep|slept|slept|uxlamoq
speak|spoke|spoken|gapirmoq
spend|spent|spent|sarflamoq
spread|spread|spread|yoymoq
stand|stood|stood|turmoq (tik)
steal|stole|stolen|o'g'irlamoq
stick|stuck|stuck|yopishtirmoq
swear|swore|sworn|qasam ichmoq
swim|swam|swum|suzmoq
take|took|taken|olmoq, olib ketmoq
teach|taught|taught|o'qitmoq
tear|tore|torn|yirtmoq
tell|told|told|aytib bermoq
think|thought|thought|o'ylamoq
throw|threw|thrown|otmoq, uloqtirmoq
understand|understood|understood|tushunmoq
wake|woke|woken|uyg'onmoq
wear|wore|worn|kiymoq
win|won|won|yutmoq
write|wrote|written|yozmoq`},
{id:'phrasal',t:"Frazali fe'llar",d:"Ajraladigan va ajralmaydigan",h:["Fe'l","Ma'nosi","Turi","Misol"],ask:[[1,0,"Inglizchasi"],[0,1,"Ma'nosi"],[0,2,"Turi"]],r:`give up|voz kechmoq|ajraladi|I gave sweets up.
turn off|o'chirmoq|ajraladi|Turn the heater off.
turn on|yoqmoq (asbob)|ajraladi|Turn the lamp on.
put on|kiymoq|ajraladi|Put your boots on.
take off|yechmoq|ajraladi|He took his hat off.
throw away|tashlab yubormoq|ajraladi|Throw that box away.
fill out|to'ldirmoq (anketa)|ajraladi|Fill the form out.
look up|lug'atdan qidirmoq|ajraladi|Look the word up.
pick up|yerdan olmoq, kutib olmoq|ajraladi|She picked the coin up.
put off|kechiktirmoq|ajraladi|Don't put it off.
bring up|tarbiyalamoq|ajraladi|Her aunt brought her up.
call off|bekor qilmoq|ajraladi|They called the game off.
find out|bilib olmoq|ajraladi|I found the truth out.
let down|umidini puchga chiqarmoq|ajraladi|You let me down.
pay back|qarzini qaytarmoq|ajraladi|I'll pay you back.
set up|tashkil qilmoq|ajraladi|We set a club up.
try on|kiyib ko'rmoq|ajraladi|Try this shirt on.
work out|yechimini topmoq|ajraladi|I worked the answer out.
turn down|rad etmoq|ajraladi|He turned the offer down.
hand in|topshirmoq|ajraladi|Hand your essay in.
get up|o'rnidan turmoq|ajralmaydi|I got up late.
look after|g'amxo'rlik qilmoq|ajralmaydi|She looks after cats.
look for|qidirmoq|ajralmaydi|I'm looking for work.
run into|tasodifan uchratmoq|ajralmaydi|I ran into my teacher.
get over|o'ziga kelmoq|ajralmaydi|He got over the flu.
go over|ko'rib chiqmoq|ajralmaydi|Let's go over the plan.
come across|duch kelmoq|ajralmaydi|I came across a coin.
get along with|til topishmoq|ajralmaydi|I get along with him.
look forward to|intizor kutmoq|ajralmaydi|I look forward to it.
put up with|chidamoq|ajralmaydi|I put up with noise.
run out of|tugab qolmoq|ajralmaydi|We ran out of gas.
keep up with|orqada qolmaslik|ajralmaydi|Keep up with me!
look up to|havas qilmoq|ajralmaydi|I look up to her.
break down|buzilib qolmoq|ajralmaydi|The bus broke down.
grow up|ulg'aymoq|ajralmaydi|I grew up here.
show up|paydo bo'lmoq|ajralmaydi|He didn't show up.
go on|davom etmoq|ajralmaydi|The show went on.
hang out|birga vaqt o'tkazmoq|ajralmaydi|We hang out a lot.`},
{id:'adj-prep',t:"Sifat, ot, fe'l + predlog",d:"Birga yodlanadigan juftlar",h:["So'z","Predlog","Tarjima","Turi"],ask:[[0,1,"Mos predlog"]],r:`afraid|of|qo'rqmoq|sifat
good|at|usta|sifat
bad|at|uquvi yo'q|sifat
interested|in|qiziquvchan|sifat
proud|of|faxrlanuvchi|sifat
famous|for|mashhur|sifat
responsible|for|mas'ul|sifat
married|to|turmush qurgan|sifat
tired|of|jonga tekkan|sifat
excited|about|hayajonlangan|sifat
ready|for|tayyor|sifat
jealous|of|rashkchi|sifat
similar|to|o'xshash|sifat
full|of|to'la|sifat
aware|of|xabardor|sifat
addicted|to|mukkasidan ketgan|sifat
disappointed|with|hafsalasi pir bo'lgan|sifat
depend|on|bog'liq bo'lmoq|fe'l
belong|to|tegishli bo'lmoq|fe'l
listen|to|tinglamoq|fe'l
wait|for|kutmoq|fe'l
apologize|for|uzr so'ramoq (nima uchun)|fe'l
believe|in|ishonmoq|fe'l
concentrate|on|diqqatini jamlamoq|fe'l
succeed|in|muvaffaqiyat qozonmoq|fe'l
suffer|from|aziyat chekmoq|fe'l
insist|on|turib olmoq|fe'l
consist|of|tashkil topmoq|fe'l
reason|for|sabab|ot
demand|for|talab|ot
advantage|of|afzallik|ot
increase|in|o'sish|ot
solution|to|yechim|ot
damage|to|zarar|ot
relationship|with|munosabat|ot
need|for|ehtiyoj|ot
photo|of|surat|ot`},
{id:'patterns',t:"Fe'l + to / -ing",d:"Qaysi shakl keladi?",h:["Fe'l","Shakl","Tarjima"],ask:[[0,1,"Undan keyin"]],r:`agree|to + fe'l|rozi bo'lmoq
aim|to + fe'l|maqsad qilmoq
arrange|to + fe'l|kelishib qo'ymoq
choose|to + fe'l|tanlamoq
decide|to + fe'l|qaror qilmoq
expect|to + fe'l|kutmoq
fail|to + fe'l|uddalay olmaslik
hope|to + fe'l|umid qilmoq
learn|to + fe'l|o'rganmoq
manage|to + fe'l|uddalamoq
offer|to + fe'l|taklif qilmoq
plan|to + fe'l|rejalashtirmoq
promise|to + fe'l|va'da bermoq
refuse|to + fe'l|rad etmoq
threaten|to + fe'l|tahdid qilmoq
want|to + fe'l|xohlamoq
avoid|-ing|qochmoq, chetlab o'tmoq
consider|-ing|o'ylab ko'rmoq
deny|-ing|inkor etmoq
dislike|-ing|yoqtirmaslik
enjoy|-ing|zavqlanmoq
finish|-ing|tugatmoq
imagine|-ing|tasavvur qilmoq
keep|-ing|davom ettirmoq
mind|-ing|qarshi bo'lmoq
miss|-ing|sog'inmoq
practice|-ing|mashq qilmoq
risk|-ing|tavakkal qilmoq
suggest|-ing|taklif etmoq
begin|ikkalasi ham|boshlamoq
continue|ikkalasi ham|davom etmoq
hate|ikkalasi ham|yomon ko'rmoq
like|ikkalasi ham|yoqtirmoq
prefer|ikkalasi ham|afzal ko'rmoq
start|ikkalasi ham|boshlamoq`},
{id:'state',t:"Holat fe'llari",d:"Odatda -ing olmaydi",h:["Fe'l","Tarjima","Misol"],ask:[[1,0,"Inglizchasi"],[0,1,"Tarjimasi"]],r:`believe|ishonmoq|I believe her.
belong|tegishli bo'lmoq|It belongs to us.
contain|o'z ichiga olmoq|It contains nuts.
cost|(narxi) turmoq|It costs a lot.
hate|yomon ko'rmoq|I hate Mondays.
know|bilmoq|He knows Tashkent well.
like|yoqtirmoq|We like your idea.
love|sevmoq|She loves her job.
matter|ahamiyatli bo'lmoq|It matters to me.
mean|anglatmoq|What does it mean?
need|muhtoj bo'lmoq|You need rest.
own|egalik qilmoq|They own a farm.
prefer|afzal ko'rmoq|I prefer tea.
realize|anglab yetmoq|I realize that now.
recognize|tanimoq|I recognize him.
remember|eslamoq|I remember you.
seem|…ga o'xshamoq|You seem sad.
understand|tushunmoq|I understand.
want|xohlamoq|He wants a dog.`},
{id:'confused',t:"Adashtiriladigan so'zlar",d:"O'xshash, ammo boshqa",h:["So'z","Ma'nosi","Misol"],ask:[[1,0,"Qaysi so'z?"],[0,1,"Ma'nosi"]],r:`accept|qabul qilmoq|I accept your offer.
except|…dan tashqari|All came except Ali.
advice|maslahat (ot)|He gave me advice.
advise|maslahat bermoq (fe'l)|I advise you to wait.
affect|ta'sir qilmoq (fe'l)|Smoking affects health.
effect|ta'sir, natija (ot)|It had no effect.
borrow|qarzga olmoq|Can I borrow a pen?
lend|qarzga bermoq|Lend me a pen.
lose|yo'qotmoq|Don't lose the key.
loose|bo'sh, keng|These trousers are loose.
beside|yonida|Sit beside me.
besides|bundan tashqari|Besides, it's late.
quiet|sokin|A quiet street.
quite|ancha|It's quite cold.
than|…dan ko'ra|Older than me.
then|keyin, o'shanda|Then we left.
bring|olib kelmoq|Bring it here.
take|olib ketmoq|Take it there.
desert|cho'l|The desert is hot.
dessert|shirinlik|Ice cream is my dessert.
economic|iqtisodiy|Economic growth.
economical|tejamli|An economical car.
historic|tarixiy ahamiyatga ega|A historic day.
sensible|aqlli, oqilona|A sensible plan.
sensitive|ta'sirchan, sezgir|Sensitive skin.
principal|asosiy; maktab direktori|The school principal.
principle|tamoyil|It's against my principles.
hear|eshitmoq|I hear music.
listen|tinglamoq|Listen to me.
weather|ob-havo|Nice weather!
whether|…mi yoki yo'qmi|I don't know whether he'll come.`},
{id:'plurals',t:"Noto'g'ri ko'plik",d:"-s emas",h:["Birlik","Ko'plik","Tarjima"],ask:[[0,1,"Ko'pligi"]],r:`man|men|erkak
woman|women|ayol
child|children|bola
person|people|odam
foot|feet|oyoq
tooth|teeth|tish
goose|geese|g'oz
mouse|mice|sichqon
ox|oxen|ho'kiz
sheep|sheep|qo'y
fish|fish|baliq
deer|deer|bug'u
knife|knives|pichoq
wife|wives|xotin
leaf|leaves|barg
life|lives|hayot
half|halves|yarim
wolf|wolves|bo'ri
potato|potatoes|kartoshka
tomato|tomatoes|pomidor
crisis|crises|inqiroz
analysis|analyses|tahlil
phenomenon|phenomena|hodisa
cactus|cacti|kaktus`},
{id:'affixes',t:"Old va orqa qo'shimchalar",d:"So'z yasash",h:["Qo'shimcha","Ma'nosi","Misol"],ask:[[0,1,"Ma'nosi"],[1,0,"Qo'shimcha"]],r:`un-|inkor (sifatlarga)|unfair, unlucky
re-|qayta|redo, reopen
mis-|noto'g'ri|misread
over-|haddan ortiq|overeat
under-|yetarli emas, kam|underpaid
pre-|oldindan|prepay
post-|keyingi|postwar
anti-|qarshi|antivirus
co-|birgalikda|cooperate
ex-|sobiq|ex-boss
inter-|orasida, -aro|international
sub-|ostida|submarine
semi-|yarim|semicircle
super-|juda kuchli, ustun|superhuman
-able|qilsa bo'ladigan|washable
-ful|…ga to'la|hopeful
-less|…siz|homeless
-er / -or|ish bajaruvchi|baker, actor
-ness|holat (ot yasaydi)|darkness
-ment|jarayon, natija (ot)|payment
-ish|…roq, …ga o'xshash|childish
-ist|kasb yoki qarash egasi|pianist
-ism|g'oya, oqim|realism
-ly|ravish yasaydi|slowly
-en|…lashtirmoq (fe'l)|shorten
-hood|davr, holat|childhood`},
{id:'forms',t:"Zamonlar jadvali",d:"play fe'li misolida",h:["Zamon","Tasdiq","Inkor","Savol"],ask:[[1,0,"Qaysi zamon?"],[0,1,"Mos gap"]],r:`Present simple|She plays.|She doesn't play.|Does she play?
Present continuous|She is playing.|She isn't playing.|Is she playing?
Present perfect|She has played.|She hasn't played.|Has she played?
Present perfect continuous|She has been playing.|She hasn't been playing.|Has she been playing?
Past simple|She played.|She didn't play.|Did she play?
Past continuous|She was playing.|She wasn't playing.|Was she playing?
Past perfect|She had played.|She hadn't played.|Had she played?
Past perfect continuous|She had been playing.|She hadn't been playing.|Had she been playing?
Future (will)|She will play.|She won't play.|Will she play?
Future (going to)|She is going to play.|She isn't going to play.|Is she going to play?
Future continuous|She will be playing.|She won't be playing.|Will she be playing?
Future perfect|She will have played.|She won't have played.|Will she have played?
Future perfect continuous|She will have been playing.|She won't have been playing.|Will she have been playing?`},
{id:'pos',t:"So'z turkumlari",d:"Grammatik atamalar",h:["Atama","O'zbekcha","Misol"],ask:[[0,1,"O'zbekchasi"],[2,0,"Bu qaysi turkum?"]],r:`noun|ot|river, honesty
verb|fe'l|carry, think
adjective|sifat|green, clever
adverb|ravish|quickly, often
pronoun|olmosh|she, them
preposition|predlog|under, during
conjunction|bog'lovchi|and, although
article|artikl|a, the
determiner|aniqlovchi|this, every
number|son|nine, third
interjection|undov so'z|ouch, wow
phrasal verb|frazali fe'l|set off, give in`},
{id:'linking',t:"Bog'lovchilar",d:"Ma'nosi bo'yicha",h:["So'z","Vazifasi","Misol"],ask:[[0,1,"Vazifasi"]],r:`moreover|qo'shimcha qilish|It's cheap; moreover, it's fast.
in addition|qo'shimcha qilish|In addition, lunch is free.
however|qarama-qarshilik|I tried. However, I failed.
although|qarama-qarshilik|Although tired, she smiled.
whereas|qarama-qarshilik|I'm tall, whereas he's short.
because|sabab|I left because I was bored.
since|sabab|Since you're here, help me.
therefore|natija|It rained; therefore, we stayed.
as a result|natija|As a result, he was late.
so that|maqsad|Speak up so that I can hear.
in order to|maqsad|I ran in order to win.
for example|misol keltirish|For example, apples.
such as|misol keltirish|Pets such as cats.
if|shart|If you go, I'll go.
unless|shart|Unless you go, I'll stay.
as long as|shart|You can stay as long as you're quiet.
while|vaqt|He slept while I drove.
as soon as|vaqt|Call as soon as you can.
in conclusion|xulosa|In conclusion, I agree.
to sum up|xulosa|To sum up, we need time.`}
];
