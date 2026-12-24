// Kitobdagi yordamchi ro'yxatlar: zanjirlar, noto'g'ri fe'llar, o'xshash so'zlar.
const ZANJIR = [
  ["20 ta so'z", "Banan,Ruchka,O'rmon,Muzlatgich,Gilam,Oshpaz,Osmon,Yog',Mashina,Stadion,Bodring,Ayiq,Bulut,Qulupnay,Kompyuter,Non,Maktab,Televizor,Piyoz,O'rdak"],
  ["Yana 20 ta", "Telefon,Qovun,Uy,Quyon,Olma,Mars sayyorasi,Tog',Robot,Ko'zoynak,Uzum,Oyna,Konditsioner,Bo'ri,Yo'lbars,Tuxum,Yer,Dala,Poyezd,Qalam,Limon"],
  ["30 ta so'z", "O'rik,Sandiq,Kosmonavt,Tog',Poyezd,Sigir,Kalamush,Ko'zoynak,Qulupnay,Televizor,Raqamlar,Shaftoli,Rasm,Baraban,Stul,Mars,Xurmo,Bozor,Gullar,Matematika,Qatiq,Yelpig'ich,Ko'ylak,Yulduzlar,Samolyot,Direktor,Kasalxona,Piyola,Limon,Musiqa"],
  ["40 ta so'z", "Muzlatgich,Mushuk,Shox,Kolbasa,Nemis,Qasr,Tez yordam,Otlar,Televizor,Soqol,Tilla tish,Telefon trubkasi,Diplomat,O'g'ri,Mo'ylab,Aktrisa,Mashina,Chamadon,Daryo,Vaqt mashinasi,Jinnixona,Militsiya,Eshik,Ananas,Multfilm,Lift,Qovurilgan baliq,Cherkov,Askarlar,Kamalak,Nayzalar,Stakan,Gilam,Taxt,Shahar,Bo'ri,Magazin,Taqinchoqlar,Tish doktori,Kreslo"],
  ["50 ta so'z", "Gips,Kema,Shlyapa,Pistolet,Pul,Palto,Bolg'a,Qo'l,Olma,Restoran,Osmon,Qushlar,Fil,Sahro,Cho'chqa,Sharbat,Banan,Dollar,Yo'lbars,Hakker,Kitob,O'qituvchi,Temir,Palov,Bedana,Choyxona,Texnologiya,Kutubxona,Orol,Kosmos,Miya,Non,Kalamush,Pishloq,Fotoapparat,Ko'prik,Til,Qizlar,Kabutar,Gitara,Universitet,Pomidor,Jarlik,Eshak,Devor,Soch,Qabr,Yurak,Dev,Skripka"]
].map(([t, s]) => ({ t, w: s.split(",") }));

// guruh | tarjima:V1 (o'qilishi):V2:V3
const FEL = [
  ["-ought · -ought", "o'ylamoq:think:thought:thought,tutmoq:catch:caught:caught,olib kelmoq:bring:brought:brought,sotib olmoq:buy:bought:bought,urushmoq:fight:fought:fought,o'rgatmoq:teach:taught:taught,qidirmoq:seek:sought:sought"],
  ["-t · -t", "orzu qilmoq:dream:dreamt:dreamt,uxlamoq:sleep:slept:slept,saqlamoq:keep:kept:kept,taqsimlamoq:deal:dealt:dealt,ma'no bildirmoq:mean:meant:meant,tark etmoq:leave:left:left,his qilmoq:feel:felt:felt,supurmoq:sweep:swept:swept,egmoq:bend:bent:bent,qurmoq:build:built:built,qarz bermoq:lend:lent:lent,yo'qotmoq:lose:lost:lost,jo'natmoq:send:sent:sent,sarflamoq:spend:spent:spent"],
  ["-u · -u", "yopishtirmoq:stick:stuck:stuck,kavlamoq:dig:dug:dug,chaqmoq:sting:stung:stung,tebratmoq:swing:swung:swung,osib qo'ymoq:hang:hung:hung,urmoq:strike:struck:struck"],
  ["Uchalasi bir xil", "kesmoq:cut:cut:cut,qo'ymoq:put:put:put,tashlab ketmoq:quit:quit:quit,garov o'ynamoq:bet:bet:bet,(narx) turmoq:cost:cost:cost,terlamoq:sweat:sweat:sweat,tarqalmoq:spread:spread:spread,ruxsat bermoq:let:let:let,teleko'rsatuvlarni uzatmoq:broadcast:broadcast:broadcast,zarba bermoq:hit:hit:hit,zarar yetmoq:hurt:hurt:hurt,o'qimoq:read:read:read,o'rnatmoq:set:set:set,berkitmoq:shut:shut:shut,tilmoq:split:split:split,yorilmoq:burst:burst:burst,to'g'ri kelmoq:fit:fit:fit"],
  ["-a- · -u-", "qo'ng'iroq qilmoq:ring:rang:rung,kuylamoq:sing:sang:sung,cho'kmoq:sink:sank:sunk,ichmoq:drink:drank:drunk,suzmoq:swim:swam:swum,boshlamoq:begin:began:begun,yugurmoq:run:ran:run,qisqarmoq:shrink:shrank:shrunk,sakramoq:spring:sprang:sprung,sasimoq:stink:stank:stunk"],
  ["-o- · -en", "suhbatlashmoq:speak:spoke:spoken,tanlamoq:choose:chose:chosen,sindirmoq:break:broke:broken,haydamoq:drive:drove:driven,muzlatmoq:freeze:froze:frozen,o'g'irlamoq:steal:stole:stolen,uyg'otmoq:wake:woke:woken,yozmoq:write:wrote:written,ko'tarilmoq:rise:rose:risen,minmoq:ride:rode:ridden"],
  ["V3 da -en", "urmoq:beat:beat:beaten,tishlamoq:bite:bit:bitten,yashirmoq:hide:hid:hidden,ta'qiqlamoq:forbid:forbade:forbidden,unutmoq:forget:forgot:forgotten,olmoq:get:got:gotten,qulamoq:fall:fell:fallen,yemoq:eat:ate:eaten,qaltiramoq:shake:shook:shaken,olmoq:take:took:taken"],
  ["V3 = V1", "bo'lmoq:become:became:become,kelmoq:come:came:come"],
  ["-ew · -own", "esmoq, puflamoq:blow:blew:blown,chizmoq:draw:drew:drawn,uchmoq:fly:flew:flown,o'smoq:grow:grew:grown,bilmoq:know:knew:known,otmoq:throw:threw:thrown,ko'rsatmoq:show:showed:shown,tikmoq:sew:sewed:sewn"],
  ["V2 = V3", "boqmoq:feed:fed:fed,topmoq:find:found:found,ega bo'lmoq:have:had:had,eshitmoq:hear:heard:heard,ushlamoq:hold:held:held,qo'ymoq, joylamoq:lay:laid:laid,olib bormoq:lead:led:led,yoqmoq:light:lit:lit,qilmoq:make:made:made,uchrashmoq:meet:met:met,to'lamoq:pay:paid:paid,gapirmoq:say:said:said,sotmoq:sell:sold:sold,nur sochmoq:shine:shone:shone,otib tashlamoq:shoot:shot:shot,o'tirmoq:sit:sat:sat,turmoq:stand:stood:stood,aytib bermoq:tell:told:told,tushunmoq:understand:understood:understood,yutmoq:win:won:won"],
  ["Alohida shakllar", "bo'lmoq:be:was/were:been,qilmoq:do:did:done,bormoq:go:went:gone,ko'rmoq:see:saw:seen,yotmoq:lie:lay:lain"],
  ["-ave · -iven", "kechirmoq:forgive:forgave:forgiven,bermoq:give:gave:given"],
  ["-ore · -orn", "so'kinmoq, qasam ichmoq:swear:swore:sworn,yirtmoq:tear:tore:torn,kiyib yurmoq:wear:wore:worn"]
].map(([t, s], i) => ({ t, n: i + 1, v: s.split(/,(?=[^:,]*:|[^:,]*,[^:,]*:[^:]*:[^:]*:)/) }));
// vergulli tarjimalar ("esmoq, puflamoq") uchun xavfsiz ajratish
for (const g of FEL) {
  const out = []; let hold = "";
  for (const p of g.v) { const q = (hold ? hold + "," : "") + p; if (q.split(":").length === 4) { out.push(q.split(":")); hold = ""; } else hold = q; }
  g.v = out;
}

const OXSHASH = [
  ["-tsiya / -siya → -tion / -sion", "ambition ambitsiya,portion portsiya,coalition koalitsiya,concentration konsentratsiya,delegation delegatsiya,illustration illyustratsiya,intonation intonatsiya,conservation konservatsiya,convention konventsiya,sanction sanktsiya,coronation koronatsiya,dissertation dissertatsiya,innovation innovatsiya,pension pensiya,profession professiya,intuition intuitsiya,radiation radiatsiya,sensation sensatsiya,vaccination vaktsinatsiya,mission missiya,session sessiya,motivation motivatsiya,stagnation stagnatsiya,transplantation transplantatsiya,reputation reputatsiya"],
  ["Istisnolar", "commerce kommertsiya,correspondence korrespondentsiya,distance distantsiya,gravity gravitatsiya,police politsiya"],
  ["-giya → -gy", "ecology ekologiya,analogy analogiya,cardiology kardiologiya,dermatology dermatologiya,energy energiya,morphology morfologiya,oncology onkologiya,philology filologiya,physiology fiziologiya,strategy strategiya,terminology terminologiya,typology tipologiya"],
  ["Oxirgi -a / -ya tushadi", "problem problema,agony agoniya,army armiya,assembly assambleya,academy akademiya,amnesty amnistiya,artery arteriya,atrophy atrofiya,attack ataka,axiom aksioma,ballad ballada,banknote banknota,battery batareya,lottery lotereya,brochure broshura,bronze bronza,cigarette sigareta,comedy komediya,conservatory konservatoriya,copy kopiya,culinary kulinariya,elite elita,emblem emblema,epilepsy epilepsiya,epopee epopeya,mosaic mozaika,philosophy filosofiya,petard petarda,symphony simfoniya,terrace terrasa,vase vaza,diaspora diaspora,hyena giyena"],
  ["Faqat aksent o'zgaradi", "global global,massive massiv,brutal brutal,elegant elegant,local lokal,progressive progressiv,grandiose grandioz,absolute absolyut,formal formal,mental mental,radical radikal,crystal kristal,abstract abstrakt,effective effektiv,liberal liberal,parallel parallel,aggressive agressiv,romantic romantik,aristocratic aristokratik,asymmetric asimmetrik,catastrophic katastrofik,democratic demokratik,egocentric egotsentrik,epic epik,exotic ekzotik,fantastic fantastik,organic organik,patriotic patriotik,poetic poetik,pragmatic pragmatik,systematic sistematik"],
  ["-i- «ay» deb o'qiladi", "appetite appetit,bison bizon,client kliyent,compromise kompromis,diagram diagramma,dialogue dialog,dialect dialekt,diameter diametr,diaphragm diafragma,final final,icon ikona,meteorite meteorit,microscope mikroskop,microphone mikrofon,mile mil,minus minus,pirate pirat,vampire vampir,virus virus,triumph triumf,style stil,textile tekstil,pantomime pantomima"],
  ["-ts- «s» deb o'qiladi", "center tsentr,cement tsement,citrus tsitrus,concept kontsept,cylinder tsilindr,discipline distsiplina,cistern tsisterna,vaccine vaktsina,accent aktsent"],
  ["-g- → -h-", "alcohol alkogol,alcoholic alkogolik,alcoholism alkogolizm,formaldehyde formaldegid,harmony garmoniya,hymn gimn,humanism gumanizm,hospital gospital,hypermarket gipermarket"],
  ["Tayyor so'zlar", "football futbol,acrobat akrobat,admiral admiral,alibi alibi,amphora amfora,amulet amulet,antiseptic antiseptik,aphorism aforizm,antidepressant antidepressant,aqualung akvalang,argument argument,aquarium akvarium,aristocrat aristokrat,aspirin aspirin,asteroid asteroid,avenue avenyu,avocado avokado,balance balans,bandit bandit,banquet banket,barometer barometr,bedouin beduin,shaman shaman,bracelet braslet,broccoli brokkoli,calendar kalendar,calculator kalkulyator,caramel karamel,catalog katalog,censor senzor,chauvinist shovinist,cliche klishe,clip klip,donor donor,cocktail kokteyl,detective detektiv,extract ekstrakt,fact fakt"]
].map(([t, s]) => ({ t, w: s.split(",").map(x => x.split(" ")) }));

// Bitta so'z: ham ot, ham fe'l
const OTFEL = "work ish/ishlamoq,hope umid/umid qilmoq,kiss bo'sa/o'pishmoq,talk suhbat/suhbatlashmoq,milk sut/sut sog'moq,water suv/sug'ormoq,eye ko'z/ko'z tashlamoq,help yordam/yordam bermoq,try urinish/urinib ko'rmoq,copy nusxa/ko'chirmoq,film film/suratga olmoq,drink ichimlik/ichmoq,promise va'da/va'da bermoq,answer javob/javob bermoq,love sevgi/sevmoq,pedal pedal/pedalni aylantirmoq"
  .split(",").map(x => { const i = x.indexOf(" "); return [x.slice(0, i), ...x.slice(i + 1).split("/")]; });

// Tumanlar: [birinchi raqam, nomi]. Manfiy raqamlar kitobdagi "100 ta so'z" isinish ro'yxati.
const TUMAN = [
  [-100, "Isinish: birinchi 100 so'z"], [1, "Olmoshlar"], [21, "Hayvonlar"], [40, "Taomlar"], [116, "Odamlar va oila"], [154, "Kasblar"],
  [172, "Shahar va tabiat"], [228, "Asosiy fe'llar"], [325, "Sifatlar"], [369, "Vaqt va fasllar"], [413, "Muomala va davlatlar"], [421, "Uy va oshxona"],
  [482, "Transport va anketa"], [503, "Kundalik buyumlar"], [572, "Kiyimlar"], [601, "Tana va salomatlik"], [647, "Voqealar va ob-havo"], [670, "San'at va xarid"],
  [700, "His va tushunchalar"], [770, "Predloglar va ranglar"], [807, "Daraja va ravishlar"], [834, "Kichik, lekin muhim so'zlar"], [891, "IELTS lug'ati"],
  [1384, "Frazali fe'llar"], [1554, "IELTS band 9"], [1800, "Akademik so'zlar"], [1895, "Katta lug'at A–Z"], [4948, "Foydali iboralar"]
];
