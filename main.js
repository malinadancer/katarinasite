/* ===== ДАННЫЕ ===== */
// Чтобы подключить настоящие фото, добавьте поле src: "img/название.jpg" (маленькое превью, ≤ 900px).
// Поля: id, название, серия, год, размер, цена в EUR, продано?, цвета плейсхолдера
const W = [
 {"id": 1, "t": "Denizens of Carcosa", "s": "", "y": 2026, "z": "70×70", "p": 3000, "m": "Acrylic on canvas", "a": 1.0087, "src": "img/denizens_of_carcosa.jpg"},
 {"id": 2, "t": "Diagonal", "s": "", "y": 2026, "z": "100×40", "p": 2500, "m": "Acrylic on canvas", "a": 0.4, "src": "img/diagonal.jpg", "pr": 1},
 {"id": 3, "t": "Autumn", "s": "UTC", "y": 2025, "z": "80×80", "p": 2000, "m": "Gouache, tempera on canvas", "a": 0.9969, "src": "img/autumn.jpg"},
 {"id": 4, "t": "Point of Assembly", "s": "", "y": 2026, "z": "50×40", "p": 2000, "m": "Acrylic on canvas", "a": 1.2549, "src": "img/point_of_assembly.jpg", "pr": 1},
 {"id": 5, "t": "Who Am I?", "s": "WBL", "y": 2026, "z": "40×50", "p": 2000, "m": "Acrylic on canvas", "a": 1.25, "src": "img/who_am_i.jpg", "sold": 1},
 {"id": 6, "t": "Extraterrestrial 2", "s": "COS", "y": 2026, "z": "40×30", "p": 1700, "m": "Acrylic on canvas and cardboard", "a": 0.757, "src": "img/extraterrestrial_2.jpg"},
 {"id": 7, "t": "Extraterrestrial", "s": "COS", "y": 2026, "z": "40×30", "p": 1700, "m": "Acrylic on canvas and cardboard", "a": 0.7492, "src": "img/extraterrestrial.jpg"},
 {"id": 8, "t": "A Cloud in Trousers", "s": "", "y": 2026, "z": "30×20", "p": 1500, "m": "Acrylic on canvas and cardboard", "a": 0.6516, "src": "img/a_cloud_in_trousers.jpg", "pr": 1},
 {"id": 9, "t": "Hope", "s": "UTC", "y": 2026, "z": "60×60", "p": 1000, "m": "Gouache, tempera on canvas", "a": 0.9969, "src": "img/hope.jpg"},
 {"id": 10, "t": "Trace", "s": "UTC", "y": 2026, "z": "50×70", "p": 1000, "m": "Gouache, tempera on canvas", "a": 1.4081, "src": "img/trace.jpg", "tx": {"en": "A Mark Left Before Meaning\n\nTo the caves\nwhere we saw\nthe bear’s mark\nwe go.\n\nSmall are we.\nNo claws have we.\nOne are we.\n\nTo the caves we return,\nother marks we set.\nNow our own.", "ru": "След, оставленный до смысла\n\nК пещерам,\nгде видали\nмедведя знак,\nпойдём мы.\n\nМалы мы.\nИ когтей нет.\nЕдины мы.\n\nК пещерам возвратимся,\nдругие знаки ставим.\nТеперь уже свои."}},
 {"id": 11, "t": "Horizon 1", "s": "", "y": 2026, "z": "25×70", "p": 1000, "m": "Acrylic on canvas", "a": 2.8764, "src": "img/horizon_1.jpg"},
 {"id": 12, "t": "Structures of Infinity", "s": "UTC", "y": 2026, "z": "40×40", "p": 800, "m": "Gouache, tempera on canvas", "a": 1.0071, "src": "img/structures_of_infinity.jpg"},
 {"id": 13, "t": "Stained Glass", "s": "", "y": 2026, "z": "30×20", "p": 500, "m": "Acrylic on cardboard and canvas", "a": 0.6547, "src": "img/stained_glass.jpg"},
 {"id": 14, "t": "First After", "s": "UTC", "y": 2025, "z": "80×80", "p": 0, "m": "Gouache, tempera on canvas", "a": 0.993, "src": "img/first_after.jpg", "sold": 1, "pr": 1},
 {"id": 15, "t": "Relief", "s": "", "y": 2026, "z": "50×50", "p": 0, "m": "Acrylic on canvas", "a": 1.0047, "src": "img/relief.jpg", "sold": 1, "pr": 1},
 {"id": 16, "t": "Unfolded", "s": "AO", "y": 2026, "z": "40×40", "p": 0, "m": "Acrylic on canvas", "a": 0.9891, "src": "img/unfolded.jpg", "sold": 1},
 {"id": 17, "t": "Tram 1", "s": "", "y": 2026, "z": "30×24", "p": 0, "m": "Acrylic on canvas", "a": 0.8211, "src": "img/tram_1.jpg", "sold": 1, "pr": 1},
 {"id": 18, "t": "Tram 2", "s": "", "y": 2026, "z": "30×20", "p": 0, "m": "Acrylic on canvas", "a": 0.6719, "src": "img/tram_2.jpg", "sold": 1, "pr": 1},
 {"id": 19, "t": "Lightness", "s": "FF", "y": 2026, "z": "50×40", "p": 0, "m": "Acrylic on canvas", "a": 0.7992, "src": "img/lightness.jpg", "sold": 1},
 {"id": 20, "t": "Among the Dense Reeds", "s": "", "y": 2026, "z": "100×40", "p": 900, "m": "Acrylic on canvas", "a": 0.3945, "src": "img/among_the_dense_reeds.jpg"},
 {"id": 21, "t": "Imprint", "s": "FF", "y": 2026, "z": "40×40", "p": 1500, "m": "Acrylic on canvas and cardboard", "a": 0.9969, "src": "img/imprint.jpg"},
 {"id": 22, "t": "Rebirth of the Phoenix (No One Said It Would Be Easy!)", "s": "WBL", "y": 2026, "z": "70×50", "p": 1500, "m": "Acrylic and metallized paste on canvas", "a": 0.7039, "src": "img/rebirth_of_the_phoenix.jpg"},
 {"id": 23, "t": "Ray of Light", "s": "WBL", "y": 2026, "z": "70×50", "p": 900, "m": "Acrylic on canvas", "a": 0.7039, "src": "img/ray_of_light.jpg"},
 {"id": 24, "t": "Red Pines (The Last Session at Summer Camp)", "s": "", "y": 2026, "z": "70×50", "p": 2500, "m": "Acrylic on canvas and cardboard", "a": 0.6992, "src": "img/red_pines.jpg"},
 {"id": 25, "t": "Thank You, Yves!", "s": "", "y": 2026, "z": "50×40", "p": 300, "m": "Gouache on canvas", "a": 0.807, "src": "img/thank_you__yves_.jpg"},
 {"id": 26, "t": "Flock", "s": "WIT", "y": 2026, "z": "100×100", "p": 0, "m": "Gouache, tempera on canvas", "a": 1.0023, "src": "img/flock.jpg", "sold": 1, "pr": 1, "tx": {"en": "Birds suddenly take flight.\nPetals settle silently.\nIn a single glance.", "ru": "Птицы резко взмыли.\nЛепестки беззвучно оседают.\nВ одном взгляде."}},
 {"id": 27, "t": "Horizon 2", "s": "", "y": 2026, "z": "25×70", "p": 1000, "m": "Acrylic on canvas", "a": 2.87, "src": "img/horizon_2.jpg"},
 {"id": 28, "t": "The Other Side", "s": "", "y": 2026, "z": "100×70", "p": 1700, "m": "Acrylic on canvas", "a": 0.7023, "src": "img/the_other_side.jpg"},
 {"id": 29, "t": "Clacking", "s": "FF", "y": 2026, "z": "40×30", "p": 1700, "m": "Acrylic on canvas and cardboard", "a": 0.7188, "src": "img/clacking.jpg"},
 {"id": 30, "t": "Zones of Contact", "s": "UTC", "y": 2026, "z": "70×50", "p": 1000, "m": "Gouache, tempera on canvas", "a": 0.7086, "src": "img/zones_of_contact.jpg"},
 {"id": 31, "t": "Co-co-co", "s": "", "y": 2026, "z": "40×50", "p": 1500, "m": "Acrylic on canvas", "a": 1.2598, "src": "img/co-co-co.jpg"},
 {"id": 32, "t": "Heart in the Clouds", "s": "", "y": 2026, "z": "50×40", "p": 900, "m": "Acrylic on canvas", "a": 0.7937, "src": "img/heart_in_the_clouds.jpg"},
 {"id": 33, "t": "Density", "s": "FF", "y": 2026, "z": "50×70", "p": 2300, "m": "Acrylic and gouache on canvas", "a": 1.4144, "src": "img/density.jpg", "pr": 1},
 {"id": 34, "t": "Gathered", "s": "AO", "y": 2026, "z": "40×40", "p": 0, "m": "Acrylic on canvas", "a": 1.0055, "src": "img/gathered.jpg", "sold": 1},
 {"id": 35, "t": "Wordless", "s": "WIT", "y": 2026, "z": "100×100", "p": 0, "m": "Acrylic on canvas", "a": 0.9977, "src": "img/wordless.jpg", "sold": 1, "pr": 1}
];
const HERO = [1,9,3,10,13,6];            // какие работы в hero-слайдере
// ===== Подключение: заполнить перед запуском =====
const FORM = {endpoint:"https://api.web3forms.com/submit", key:"69cab499-c8cf-46e1-9028-a6805188cd68", email:"dika.melodika@gmail.com"};   // Web3Forms: key — ключ доступа (создаётся на web3forms.com по почте Катарины); пока ключа нет, письмо открывается через почтовую программу
const METRIKA_ID = 115113256;                         // номер счётчика Яндекс Метрики; пока null — Метрика и баннер cookie отключены
const CONTACTS = {   // прямые ссылки для связи; пустые поля на сайте не показываются
  instagram:"https://www.instagram.com/katarinas_art_space/",
  whatsapp:"",   // номер в международном формате без + и пробелов, например "37120000000"
  telegram:"KatarinaFainveits",   // имя пользователя без @
  other:[]       // например [{label:"Facebook", url:"https://..."}]
};
function msgLinks(text){
  const L = [];
  if(CONTACTS.whatsapp) L.push(["WhatsApp",`https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(text||"")}`]);   // WhatsApp не используется (оставлено на случай, если появится номер)
  L.push(["Telegram", CONTACTS.telegram ? `https://t.me/${CONTACTS.telegram}` : null]);
  (CONTACTS.other||[]).forEach(o=>L.push([o.label,o.url]));
  return L;
}
const linksHtml = L => L.map(([n,u])=>u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : `<a href="#" data-soon="1">${n}</a>`).join(" · ");
const footLinks = () => [["Instagram*",CONTACTS.instagram],...msgLinks("")].map(([n,u])=>u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : `<a href="#" data-soon="1">${n}</a>`).join("")
  + ["privacy","cookies","terms"].map(k=>`<a href="#${k}">${FOOT_L[k][S.lang]}</a>`).join("")
  + `<button data-cookie${METRIKA_ID?"":" hidden"}>${t("cookie_set")}</button>`;
const META_NOTE = {ru:"* Продукт компании Meta, которая признана экстремистской организацией в России", en:"* A product of Meta, which is recognised as an extremist organisation in Russia"};
function renderFooter(){ $("#footNote").textContent = META_NOTE[S.lang]; $("#imprint").innerHTML = `© 2026 ${[LEGAL.name, LEGAL.status[S.lang], LEGAL.regNo && (S.lang==="ru"?"рег. №":"reg. no.")+" "+LEGAL.regNo, LEGAL.city[S.lang], LEGAL.country[S.lang]].filter(Boolean).join(" · ")} · <a href="mailto:${FORM.email}">${FORM.email}</a>`; $("#footNav").innerHTML = footLinks(); $("#collabAlt").innerHTML = `${t("f_or")} ${linksHtml(msgLinks(""))}`; }
function toast(txt){ const d = document.createElement("div"); d.className = "toast"; d.textContent = txt; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); }
const RATE = {EUR:1,USD:1.08,RUB:100}; // курсы: обновляйте вручную или подтягивайте из API
const EXH = [  // [название, тип, [место EN, место RU], год]
 ["World Art Dubai","fair",["Dubai, UAE","Дубай, ОАЭ"],2026],
 ["ART Shopping Paris","fair",["Paris, France","Париж, Франция"],2026],
 ["Condition","solo",["Daugavpils, Latvia","Даугавпилс, Латвия"],2026],
 ["Under the Condition","meet",["Riga, Latvia","Рига, Латвия"],2026],
 ["My Fish","group",["Jerusalem, Israel","Иерусалим, Израиль"],2024]];
const EXT = {fair:{en:"Art Fair",ru:"Арт-ярмарка"},solo:{en:"Solo Exhibition",ru:"Персональная выставка"},meet:{en:"Exhibition-Meeting",ru:"Выставка-встреча"},group:{en:"Group Exhibition",ru:"Групповая выставка"}};
const AB = {
en:{bio:["Katarina Fainveits was born in Leningrad in 1979. Throughout her life, she has explored different artistic practices, including drawing, sculpture, woodcarving, photography, literature, digital art and painting. Her artistic journey has never been linear or confined to a single material or form of expression.",
"Alongside her artistic practice, Fainveits studied the history of world culture and art history. For many years, she visited museums, exhibitions and architectural monuments with professional art historians. Art has remained a constant part of her life — as a practice, a field of study and a way of understanding the world.",
"Currently based in Latvia, she focuses primarily on painting. Her works have been presented at exhibitions and international art fairs in Latvia, Israel, France and the United Arab Emirates.",
"Over the course of her life, Fainveits moved 17 times. With each move, she owned fewer physical things: printed books gave way to digital ones, and traditional art materials to digital drawing. Digital art became an important part of her practice, extending beyond the screen through works printed on clothing, bags, mugs, canvas and ceramic tiles.",
"Later, with the loss of her accustomed physical freedom, the opposite happened. Rather than moving entirely into digital space, she felt the need to work with her hands again — returning to canvas, paint, the physical presence of material, the resistance of the surface and gesture.",
"This return to painting led to the series Under the Condition and marked the beginning of a new chapter in her artistic journey. Within the first year, she created 35 paintings."],
st:["I explore the many facets of the world through art. My works hold more than one meaning, and I allow each idea to determine its own visual language. I trust intuition and the creative process, leaving room for the unexpected.",
"I do not offer definitive answers. I create a space where viewers can discover their own stories, memories and reflections.",
"Throughout my artistic journey, I have explored different forms of expression, including painting, photography, sculpture and digital art. Painting is currently at the centre of my practice, but I remain open to other mediums, both familiar and yet to be explored.",
"My visual language moves between abstraction, graphic art and surrealism. I am not bound to a single style, medium or technique. Each work finds its own form, and its meaning may emerge during the creative process or even after its completion.",
"Personal mythology, memories and imagined worlds become starting points rather than fixed narratives.",
"I welcome interpretations that differ from my own. Through the viewer’s experiences and associations, an artwork acquires new layers of meaning. The viewer becomes a co-creator, and the artwork continues to evolve beyond the moment of its creation."]},
ru:{bio:["Катарина Файнвейц родилась в Ленинграде в 1979 году. На протяжении жизни она обращалась к разным художественным практикам: рисунку, скульптуре, резьбе по дереву, фотографии, литературе, цифровому искусству и живописи. Её творческий путь никогда не был линейным и не ограничивался одним материалом или формой выражения.",
"Параллельно с художественной практикой Файнвейц изучала историю мировой культуры и историю искусства. Многие годы она посещала музеи, выставки и памятники архитектуры вместе с профессиональными искусствоведами. Искусство всегда оставалось постоянной частью её жизни — как практика, как предмет изучения и как способ понимать мир.",
"Сейчас она живёт в Латвии и в основном работает с живописью. Её работы были представлены на выставках и международных арт-ярмарках в Латвии, Израиле, Франции и Объединённых Арабских Эмиратах.",
"За свою жизнь Файнвейц переезжала 17 раз. С каждым переездом вещей становилось всё меньше: печатные книги уступали место электронным, а традиционные художественные материалы — цифровому рисунку. Цифровое искусство стало важной частью её практики и вышло за пределы экрана — в работы, напечатанные на одежде, сумках, кружках, холсте и керамической плитке.",
"Позже, когда привычная физическая свобода была утрачена, произошло обратное. Вместо того чтобы окончательно уйти в цифровое пространство, она почувствовала потребность снова работать руками — вернуться к холсту, краске, физическому присутствию материала, сопротивлению поверхности и жесту.",
"Это возвращение к живописи привело к серии «Условие» (Under the Condition) и стало началом нового этапа её творческого пути. За первый год она создала 35 картин."],
st:["Я исследую многогранность мира через искусство. В моих работах больше одного смысла, и я позволяю каждой идее самой определять свой визуальный язык. Я доверяю интуиции и творческому процессу, оставляя место для неожиданного.",
"Я не даю готовых ответов. Я создаю пространство, где зритель находит свои собственные истории, воспоминания и размышления.",
"На своём творческом пути я обращалась к разным формам выражения: живописи, фотографии, скульптуре и цифровому искусству. Сейчас в центре моей практики живопись, но я остаюсь открытой другим медиумам — как знакомым, так и ещё не освоенным.",
"Мой визуальный язык движется между абстракцией, графикой и сюрреализмом. Я не привязана к одному стилю, материалу или технике. Каждая работа находит свою форму, а её смысл может возникнуть в процессе создания — или даже после его завершения.",
"Личная мифология, воспоминания и воображаемые миры становятся отправными точками, а не готовыми сюжетами.",
"Я принимаю трактовки, отличные от моей. Через опыт и ассоциации зрителя произведение обретает новые слои смысла. Зритель становится соавтором, а работа продолжает развиваться и после момента своего создания."]}};
const LEGAL = {                      // блок о владельце в подвале и в документах (пустые поля не показываются)
  name:"Katarina Fainveits",
  status:{en:"Self-employed (pašnodarbināta persona)", ru:"Самозанятая (pašnodarbināta persona)"},          // коротко — для подвала
  statusFull:{en:"self-employed person (pašnodarbināta persona; saimnieciskās darbības veicējs)", ru:"самозанятое лицо (pašnodarbināta persona; saimnieciskās darbības veicējs)"},   // полностью — для документов             // например {en:"Private individual", ru:"Физическое лицо"} или {en:"Self-employed (Pašnodarbinātais)", ru:"Самозанятая (pašnodarbinātais)"}
  regNo:"325466-83576",                          // регистрационный номер, если есть
  city:{en:"Jūrmala", ru:"Юрмала"},               // город, например {en:"Riga", ru:"Рига"}
  country:{en:"Latvia", ru:"Латвия"}
};
function ownerStr(L){ return [LEGAL.name, LEGAL.statusFull[L], LEGAL.regNo && (L==="ru"?"рег. №":"reg. no.")+" "+LEGAL.regNo, LEGAL.city[L], LEGAL.country[L]].filter(Boolean).join(", "); }
const DOC_KEYS = ["privacy","cookies","terms","consent","legal"];
const DOC_T = {privacy:{en:"Privacy policy",ru:"Политика конфиденциальности"},cookies:{en:"Cookie policy",ru:"Политика использования cookie"},terms:{en:"Terms of use",ru:"Пользовательское соглашение"},consent:{en:"Consent to personal data processing",ru:"Согласие на обработку персональных данных"},legal:{en:"Legal notice",ru:"Правовая информация о владельце сайта"}};
const FOOT_L = {privacy:{en:"Privacy policy",ru:"Конфиденциальность"},cookies:{en:"Cookie policy",ru:"Cookie"},terms:{en:"Terms of use",ru:"Условия"},consent:{en:"Data consent",ru:"Согласие на обработку"},legal:{en:"Legal notice",ru:"О владельце"}};
// Юридические тексты — черновики по требованиям ЕС (GDPR, Латвия) и РФ (152-ФЗ); перед публикацией показать юристу
const DOCS = {
privacy:{en:[
["Who is responsible","The controller of your personal data is {owner}. Contact for legal enquiries and personal-data requests: {email}."],
["What data we collect","Request form: your name, email address, message, and the title of the work or print format you ask about. If you write to us on Telegram, we see your Telegram name and messages. Analytics (only if you accept): cookie identifiers, IP address, device, browser and pages visited, collected by Yandex Metrica. Your cookie choice is stored in your browser. We do not collect payment data: this site is not an online store."],
["Why we use it and on what basis","To process incoming requests, give feedback and take steps at your request before a possible agreement: based on your consent (Art. 6(1)(a) GDPR; Art. 9 of Russian Federal Law No. 152-FZ) and pre-contractual measures (Art. 6(1)(b)). To understand how the site is used: only with your consent (Art. 6(1)(a)). You can withdraw consent at any time."],
["Who receives it","Requests are delivered through the form service Web3Forms to the artist’s email (Gmail, Google). The site is hosted by relaxdev (the hosting provider; server logs may include IP address and browser data). If you write on Telegram, Telegram processes your messages under its own policy. If you accept analytics, Yandex (Metrica) receives the data described above. We do not use Google Analytics and do not sell your data."],
["Transfers outside the EU/EEA","The form service and email provider may process data in the United States; Yandex may process data in the Russian Federation. These countries may not offer the same level of protection as the EU. Such transfers take place only with your explicit consent (Art. 49(1)(a) GDPR): by ticking the consent box when you send a request, or by pressing “Accept” for analytics."],
["How long we keep it","Requests are kept as long as needed to reply and for up to 12 months afterwards, longer only if an agreement follows and the law requires it. Analytics data is kept according to the settings of the Yandex Metrica counter."],
["Your rights","You can ask to access, correct, delete, restrict or receive your data, object to processing and withdraw consent at any time by writing to {email} or via “Cookie settings” in the footer. You can complain to the Data State Inspectorate of Latvia (Datu valsts inspekcija, dvi.gov.lv). If you are in Russia, you may also exercise your rights under Russian Federal Law No. 152-FZ and contact Roskomnadzor."],
["How to make a request","Write to {email} to access, correct or delete your data, or to withdraw consent. We reply within 30 days (GDPR); for requests under Russian law, within 10 working days."],
["Children and changes","The site is not directed at children under 16. We may update this policy; the current version is always published here. Last updated: December 2026."]],
ru:[
["Кто отвечает за данные","Оператором ваших персональных данных является {owner}. Контакт для юридических обращений и запросов по персональным данным: {email}."],
["Какие данные мы собираем","Форма заявки: имя, адрес электронной почты, сообщение, название работы или формат репродукции, о которых вы спрашиваете. Если вы пишете нам в Telegram, мы видим ваше имя в Telegram и сообщения. Аналитика (только с вашего согласия): идентификаторы cookie, IP-адрес, устройство, браузер и посещённые страницы — их собирает Яндекс Метрика. Ваш выбор по cookie хранится в вашем браузере. Платёжные данные мы не собираем: сайт не является интернет-магазином."],
["Зачем и на каком основании","Чтобы обрабатывать входящие заявки, давать обратную связь и предпринимать действия по вашему запросу до возможного заключения договора: на основании вашего согласия (ст. 6(1)(a) GDPR; ст. 9 Федерального закона № 152-ФЗ) и преддоговорных мер (ст. 6(1)(b)). Чтобы понимать, как пользуются сайтом, — только с вашего согласия. Согласие можно отозвать в любой момент."],
["Кто получает данные","Заявки доставляются через сервис форм Web3Forms на почту художницы (Gmail, Google). Сайт размещён на хостинге relaxdev (журналы сервера могут содержать IP-адрес и данные браузера). Если вы пишете в Telegram, ваши сообщения обрабатывает Telegram по своим правилам. Если вы принимаете аналитику, данные, перечисленные выше, получает Яндекс (Метрика). Мы не используем Google Analytics и не продаём ваши данные."],
["Передача за пределы ЕС/ЕЭП","Сервис форм и почтовый сервис могут обрабатывать данные в США, Яндекс — в Российской Федерации. В этих странах уровень защиты может отличаться от европейского. Передача происходит только с вашего явного согласия (ст. 49(1)(a) GDPR): когда вы отмечаете галочку согласия при отправке заявки или нажимаете «Принять» для аналитики."],
["Сколько хранятся данные","Заявки хранятся столько, сколько нужно для ответа, и до 12 месяцев после; дольше — только если заключён договор и этого требует закон. Данные аналитики хранятся по настройкам счётчика Яндекс Метрики."],
["Ваши права","Вы можете запросить доступ к данным, их исправление, удаление, ограничение обработки или перенос, возразить против обработки и в любой момент отозвать согласие — письмом на {email} или через «Настройки cookie» внизу сайта. Вы можете обратиться с жалобой в Государственную инспекцию данных Латвии (Datu valsts inspekcija, dvi.gov.lv). Если вы находитесь в России, вы также вправе реализовать свои права по Федеральному закону № 152-ФЗ и обратиться в Роскомнадзор."],
["Как направить запрос","Напишите на {email}, чтобы получить доступ к данным, исправить или удалить их, либо отозвать согласие. Мы отвечаем в течение 30 дней (GDPR); на запросы по российскому закону — в течение 10 рабочих дней."],
["Дети и изменения","Сайт не предназначен для детей младше 16 лет. Мы можем обновлять политику; действующая версия всегда опубликована здесь. Дата последнего обновления: декабрь 2026."]]},
cookies:{en:[
["What cookies are","Cookies are small text files that a website stores on your device. They help a site work, remember your choice and — with your consent — measure how it is used."],
["What we use","This site uses very few cookies. We do not use advertising or social-media cookies."],
["Strictly necessary","Your cookie choice is stored in your browser’s local storage (key: “consent”). It does not need consent."],
["Analytics (only after “Accept”)","Yandex Metrica sets cookies such as _ym_uid, _ym_d and _ym_isad (and may set others) to recognise a visitor, count visits and see how pages are used. They typically last up to one year (persistent cookies); session cookies are deleted when you close the browser."],
["Managing your choice","Use “Cookie settings” in the footer (shown when analytics is enabled) to accept or decline, or delete cookies in your browser settings. Declining does not limit access to the site."],
["Third-party links","Links to Instagram*, Telegram and other services leave this site; their own policies apply."]],
ru:[
["Что такое cookie","Cookie — небольшие текстовые файлы, которые сайт сохраняет на вашем устройстве. Они помогают сайту работать, запоминают ваш выбор и — с вашего согласия — позволяют измерять, как сайтом пользуются."],
["Что мы используем","На сайте используется минимум cookie. Рекламные cookie и cookie социальных сетей мы не используем."],
["Строго необходимые","Ваш выбор по cookie хранится в локальном хранилище браузера (ключ «consent»). Для этого согласие не требуется."],
["Аналитика (только после «Принять»)","Яндекс Метрика устанавливает cookie, такие как _ym_uid, _ym_d и _ym_isad (возможны и другие), чтобы распознавать посетителя, считать визиты и понимать, как используются страницы. Обычно они хранятся до одного года (постоянные cookie); сессионные cookie удаляются при закрытии браузера."],
["Как управлять выбором","Нажмите «Настройки cookie» внизу сайта (появляется, когда включена аналитика), чтобы принять или отклонить, либо удалите cookie в настройках браузера. Отказ не ограничивает доступ к сайту."],
["Ссылки на сторонние сервисы","Ссылки на Instagram*, Telegram и другие сервисы ведут за пределы сайта; там действуют их собственные правила."]]},
terms:{en:[
["Acceptance","By using this website you agree to these terms. If you do not agree, please do not use the site."],
["What this site is","This is the portfolio website of the artist {name}. It is not an online store. Prices marked “from” are indicative; purchase of originals, prints and products, production and collaboration are agreed individually and directly with the artist. Information on the site is not a binding offer."],
["Availability and changes","Availability of works, prices, formats and products may change without notice. Photos of products show possible uses of the artist’s images and are not a range of goods in stock."],
["Copyright","All artworks, images, texts and design on this site are protected by copyright and belong to {name} unless stated otherwise. Copying, downloading, republishing, printing on products or any commercial use without the artist’s written permission is prohibited. Images are shown in reduced resolution."],
["User conduct","You agree not to send spam or abusive messages through the forms, attempt to break, overload or gain unauthorised access to the site, scrape it automatically, or submit false or someone else’s data."],
["Requests and communication","Information you send through the form or messengers is used to reply to you, in accordance with the Privacy policy."],
["Liability","The site is provided “as is”. We do our best to keep information accurate but do not guarantee it is free from errors or interruptions. The owner does not guarantee uninterrupted operation 24/7 and is not responsible for the content of third-party websites linked from this site. This does not limit rights you have under mandatory consumer law."],
["Claims and governing law","Please send any claim to {email}; we will reply within 30 days and try to settle it before any legal action. These terms are governed by the law of the Republic of Latvia and applicable EU law. Mandatory consumer rights of your country of residence are not affected."],
["Changes and contact","We may update these terms; the current version is published here. Questions: {email}. Last updated: December 2026."]],
ru:[
["Принятие условий","Используя этот сайт, вы соглашаетесь с настоящими условиями. Если вы не согласны, пожалуйста, не пользуйтесь сайтом."],
["Что это за сайт","Это сайт-портфолио художницы {name}. Он не является интернет-магазином. Цены с пометкой «от» ориентировочные; приобретение оригиналов, репродукций и продукции, изготовление и сотрудничество согласуются индивидуально и напрямую с художницей. Информация на сайте не является публичной офертой."],
["Наличие и изменения","Наличие работ, цены, форматы и продукция могут меняться без уведомления. Фотографии продукции показывают возможности применения авторских изображений и не являются ассортиментом товаров в наличии."],
["Авторские права","Все произведения, изображения, тексты и оформление сайта охраняются авторским правом и принадлежат {name}, если не указано иное. Копирование, скачивание, повторная публикация, нанесение на продукцию и любое коммерческое использование без письменного разрешения художницы запрещены. Изображения показаны в сниженном разрешении."],
["Правила поведения","Вы обязуетесь не отправлять спам и оскорбительные сообщения через формы, не пытаться взломать сайт, перегрузить его или получить несанкционированный доступ, не проводить автоматический сбор данных с сайта, не передавать ложные или чужие данные."],
["Заявки и общение","Информация, которую вы отправляете через форму или мессенджеры, используется для ответа вам в соответствии с Политикой конфиденциальности."],
["Ответственность","Сайт предоставляется «как есть». Мы стараемся поддерживать информацию точной, но не гарантируем отсутствия ошибок и перерывов в работе. Владелец не гарантирует бесперебойную работу сайта 24/7 и не отвечает за содержание сторонних сайтов, на которые ведут ссылки. Это не ограничивает права, которые вам даёт обязательное законодательство о защите потребителей."],
["Претензии и применимое право","Направляйте претензии на {email}: мы ответим в течение 30 дней и постараемся урегулировать спор до обращения в суд. К настоящим условиям применяется право Латвийской Республики и применимое право ЕС. Обязательные права потребителя по законодательству страны вашего проживания сохраняются."],
["Изменения и контакт","Мы можем обновлять условия; действующая версия публикуется здесь. Вопросы: {email}. Дата последнего обновления: декабрь 2026."]]},
consent:{en:[
["Controller","{name}, based in Latvia, email: {email} (the “Controller”)."],
["Purposes","Replying to my request sent through the website; communication about purchase of works, prints, production and collaboration."],
["Data","Name, email address, message text, title of the work and print format I specify, and any contact details I add voluntarily."],
["Actions","Collection, recording, storage, use, transfer to service providers (form service Web3Forms, email provider Gmail), deletion. Processing may be automated."],
["Transfers abroad","My data may be transferred to the United States and other countries that may not provide the same level of protection as the EU. I am aware of this and consent."],
["Duration and withdrawal","This consent is valid until the purposes are achieved, but no longer than 12 months from my request, or until I withdraw it. I can withdraw consent at any time by writing to {email}."],
["Confirmation","By ticking the box in the request form I give this consent freely, knowingly and for the purposes above. See also the Privacy policy."]],
ru:[
["Оператор","{name}, Латвия, email: {email} (далее — Оператор)."],
["Цели обработки","Ответ на мою заявку, направленную через сайт; связь по вопросам приобретения работ, репродукций, изготовления продукции и сотрудничества."],
["Перечень данных","Имя, адрес электронной почты, текст сообщения, название работы и формат репродукции, которые я указываю, а также контактные данные, добавленные мной добровольно."],
["Действия с данными","Сбор, запись, хранение, использование, передача (предоставление доступа) исполнителям — сервису форм Web3Forms и почтовому сервису Gmail, удаление. Обработка может осуществляться с использованием средств автоматизации."],
["Трансграничная передача","Мои данные могут передаваться на территорию США и других стран, где уровень защиты персональных данных может отличаться от европейского. Я осведомлён(а) об этом и согласен(на)."],
["Срок действия и отзыв","Согласие действует до достижения целей обработки, но не более 12 месяцев с момента моей заявки, либо до его отзыва. Отозвать согласие я могу в любой момент, направив письмо на {email}."],
["Подтверждение","Отмечая галочку в форме заявки, я даю настоящее согласие свободно, своей волей и в своём интересе. См. также Политику конфиденциальности."]]},
legal:{en:[
["Website operator","{name}, individual artist. Country: Latvia."],
["Website and contact","katarinas.gallery. Email: {email}. Instagram*: instagram.com/katarinas_art_space. Telegram: t.me/KatarinaFainveits."],
["Copyright","© 2026 {name}. All rights reserved."],
["Supervisory authority","Data State Inspectorate of Latvia (Datu valsts inspekcija), dvi.gov.lv."]],
ru:[
["Владелец сайта","{name}, художница. Страна: Латвия."],
["Сайт и контакты","katarinas.gallery. Email: {email}. Instagram*: instagram.com/katarinas_art_space. Telegram: t.me/KatarinaFainveits."],
["Авторские права","© 2026 {name}. Все права защищены."],
["Надзорный орган","Государственная инспекция данных Латвии (Datu valsts inspekcija), dvi.gov.lv."]]}
};
function renderDoc(){
  const k = location.hash.slice(1); if(!DOC_KEYS.includes(k)) return;
  const L = S.lang;
  $("#docTitle").textContent = nb(DOC_T[k][L]);
  $("#docText").innerHTML = DOCS[k][L].map(([h,p])=>`<h3>${h}</h3><p>${nb(p.replace(/\{owner\}/g,ownerStr(L)).replace(/\{name\}/g,LEGAL.name).replace(/\{email\}/g,FORM.email))}</p>`).join("");
}
function renderAbout(){
  const L = S.lang, p = a => a.map(x=>`<p>${nb(x)}</p>`).join("");
  $("#bioText").innerHTML = p(AB[L].bio); $("#stText").innerHTML = p(AB[L].st);
  $("#exList").innerHTML = EXH.map(e=>`<li><span class="y">${e[3]}</span><b>${nb(e[0])}</b><span class="m">${EXT[e[1]][L]} · ${e[2][L==="ru"?1:0]}</span></li>`).join("");
}

/* ===== ПЕРЕВОДЫ ===== */
const T = {
ru:{nav_prints:"Репродукции и продукты",pr_lead:"Оригинал находит своё место — а история продолжается. Пусть изображение войдёт в вашу жизнь репродукцией или вещью, которой вы пользуетесь каждый день.",pr_a_h:"Художественные репродукции",pr_a_p:"Репродукции работ художницы в трёх форматах.",pr_n1:"Стоимость и возможность изготовления определяются индивидуально — в зависимости от страны, формата, материала и технологии печати.",pr_n2:"Доставка оплачивается отдельно.",pr_n3:"Какие изображения доступны для печати, отмечено в каталоге.",pr_b_h:"Примеры реализации авторских изображений",pr_b_note:"Фотографии показывают возможности применения авторских изображений — это не ассортимент готовой продукции в наличии. Отдельные изделия, например открытки, время от времени выходят ограниченными тиражами.",pr_c_h:"Сотрудничество",pr_c_p1:"Основное направление развития авторской продукции — сотрудничество с производителями и магазинами на индивидуально согласованных лицензионных условиях.",pr_c_p2:"Сайт не является интернет-магазином. Вопросы приобретения, производства и сотрудничества обсуждаются напрямую с художницей.",pr_cta:"Написать художнице",ph_soon:"Фото скоро",print_av:"Доступна печать",no_print:"Оригинал недоступен, а печать этого изображения пока не предусмотрена.",pr_note:"Стоимость и возможность изготовления согласуются индивидуально. Доставка оплачивается отдельно.",pr_more:"Подробнее о репродукциях",pr_g_h:"Репродукции на холсте в интерьере",m1:"Я не даю готовых ответов.",m2:"Я создаю пространство, где вы становитесь соавтором.",so_hi:"Цена ↓",so_lo:"Цена ↑",so_new:"Новые",bar:"Художница-исследовательница многогранности: не привязана к одному стилю, потому что сама идея диктует мне форму.",nav_series:"Серии",next:"Далее",all_works:"Все работы",end_d:"Перейти в каталог",nav_catalog:"Каталог",nav_about:"О художнице",
manifest:"Я не даю готовых ответов. Я создаю пространство, где вы становитесь соавтором.",view_work:"Смотреть работу",scroll:"Дальше",
s1:"Серия о том, как условия формируют форму — и что остаётся, когда условия меняются.",s2:"Форма, которая следует за идеей: каждая работа находит свою.",
quote:"Я не привязана к одному стилю, потому что сама идея диктует мне форму.",more:"Узнать больше",
t1:"Репродукции и продукты",t1d:"Репродукции и вещи с авторскими изображениями.",t2:"Создать проект",t2d:"Для дизайнеров интерьера, галерей, производителей и магазинов.",
sorted:"Сортировка: от дорогих к дешёвым",all:"Все",from:"От",cookies_t:"Политика использования cookie",soon_link:"Прямая ссылка скоро появится.",f_h_inq:"Заявка на оригинал",f_h_print:"Заявка на репродукцию",f_h_write:"Написать художнице",f_sub:"Катарина ответит на указанную почту.",f_or:"Или напишите напрямую:",f_name:"Имя",f_email:"Email",f_msg:"Сообщение (необязательно)",f_consent:"Я согласен(на) на обработку персональных данных в соответствии с",policy_in:"Политикой конфиденциальности",f_send:"Отправить",f_ok_h:"Спасибо!",f_ok_p:"Заявка отправлена. Катарина ответит на указанную вами почту.",f_err_req:"Укажите имя и email и отметьте согласие.",f_err_send:"Не удалось отправить. Попробуйте ещё раз позже.",f_nocfg:"Форма ещё не подключена к почте (тестовый режим).",privacy:"Политика конфиденциальности",cookie_set:"Настройки cookie",foot_loc:"Живёт и работает в Латвии",ck_p:"Мы используем Яндекс Метрику, чтобы понимать, как пользуются сайтом. Она ставит cookie и передаёт обезличенные данные Яндексу — только с вашего согласия.",ck_yes:"Принять все",ck_no:"Отклонить",orig:"Оригинал",print:"Репродукция",no_print_short:"Для этой работы недоступна",on_request:"Цена по запросу",offer_note:"Основная цена — цена оригинала. Стоимость репродукции зависит от формата и материала.",view_series:"Вся серия",na_sec:"Недоступные работы",band_h:"Не только оригиналы",band_p:"Репродукции на бумаге и холсте — и авторские изображения на открытках, плитке, сумках и других вещах.",band_cta:"Репродукции и продукты",soon_h:"Скоро",soon_p:"Эта функция в разработке. Совсем скоро здесь можно будет оформить заказ.",works:"работ",see_all:"Смотреть все в каталоге",inquire:"Узнать о работе",upto:"До",avail:"Доступна",sold:"Недоступна",Sold:"Недоступна",order:"Заказать репродукцию",
st_h:"Заявление художницы",st_p1:"Работаю на стыке абстракции, графики и цифрового искусства.",st_p2:"Я не даю готовых ответов — я создаю пространство, где зритель находит свои собственные истории и становится соавтором.",
bio_h:"Биография",bio:"Катарина — художница-исследовательница. Здесь будет короткая биография: где училась, как пришла в искусство, с чем работает.",ex_h:"Проекты и выставки",
b2c_h:"Стать соавтором",b2c_p:"Выберите оригинал из каталога или закажите репродукцию — история работы продолжится у вас.",b2b_h:"Создать проект",b2b_p:"Работаю с дизайнерами интерьера и галереями: подбор работ, коммисии, серии под пространство.",
go:"Открыть каталог",write:"Написать",pr_h:"Заказать репродукцию",pr_p:"Оригинал ушёл, но история продолжается. Выберите формат:",giclee:"Giclée print",paper:"Paper print"},
en:{nav_prints:"Prints & Products",pr_lead:"The original finds its place — and the story continues. Bring an image into your life as a print or as a thing you use every day.",pr_a_h:"Art Prints",pr_a_p:"Reproductions of the artist’s works in three formats.",pr_n1:"Price and feasibility are agreed individually — they depend on the country, format, material and printing technology.",pr_n2:"Shipping is paid separately.",pr_n3:"Which images are available for printing is marked in the catalog.",pr_b_h:"Authored images in use",pr_b_note:"The photos show how the artist’s images can be used — this is not a range of ready-made products in stock. Some items, such as postcards, are occasionally released in limited editions.",pr_c_h:"Collaboration",pr_c_p1:"The main direction for authored products is collaboration with manufacturers and shops on individually agreed licensing terms.",pr_c_p2:"This site is not an online store. Purchases, production and collaboration are discussed directly with the artist.",pr_cta:"Write to the artist",ph_soon:"Photo soon",print_av:"Print available",no_print:"The original is no longer available, and this image is not yet available as a print.",pr_note:"Price and feasibility are agreed individually. Shipping is paid separately.",pr_more:"More about prints",pr_g_h:"Canvas prints at home",m1:"I don’t give ready answers.",m2:"I create a space where you become a co-author.",so_hi:"Price ↓",so_lo:"Price ↑",so_new:"Newest",bar:"Research artist of multiplicity: not tied to one style, because the idea itself dictates the form to me.",nav_series:"Series",next:"Next",all_works:"All works",end_d:"Go to the catalog",nav_catalog:"Works Index",nav_about:"About",
manifest:"I don’t give ready answers. I create a space where you become a co-author.",view_work:"View work",scroll:"Scroll down",
s1:"A series about how conditions shape form — and what remains when conditions change.",s2:"Form that follows the idea: each work finds its own shape.",
quote:"I'm not tied to one style, because the idea itself dictates the form to me.",more:"Learn more",
t1:"Prints & Products",t1d:"Art prints and everyday things with the artist’s images.",t2:"Create a project",t2d:"For interior designers, galleries, manufacturers and shops.",
sorted:"Sorted: high to low price",all:"All",from:"From",cookies_t:"Cookie policy",soon_link:"The direct link will appear soon.",f_h_inq:"Request about the original",f_h_print:"Print request",f_h_write:"Write to the artist",f_sub:"Katarina will reply to the email you provide.",f_or:"Or message directly:",f_name:"Name",f_email:"Email",f_msg:"Message (optional)",f_consent:"I agree to the processing of my personal data in accordance with the",policy_in:"Privacy Policy",f_send:"Send",f_ok_h:"Thank you!",f_ok_p:"Your request has been sent. Katarina will reply to the email you provided.",f_err_req:"Please enter your name and email and tick the consent box.",f_err_send:"Couldn’t send. Please try again later.",f_nocfg:"The form isn’t connected to email yet (test mode).",privacy:"Privacy policy",cookie_set:"Cookie settings",foot_loc:"Based in Latvia",ck_p:"We use Yandex Metrica to understand how the site is used. It sets cookies and sends anonymised data to Yandex — only with your consent.",ck_yes:"Accept all",ck_no:"Reject non-essential",orig:"Original",print:"Print",no_print_short:"Not available for this work",on_request:"Price on request",offer_note:"The main price is the price of the original. Print prices depend on format and material.",view_series:"View series",na_sec:"Not available",band_h:"Not only originals",band_p:"Art prints on paper and canvas — and the artist’s images on postcards, tiles, bags and more.",band_cta:"Prints & Products",soon_h:"Coming soon",soon_p:"This feature is on its way. Very soon you’ll be able to place an order here.",works:"works",see_all:"See them all in the catalog",inquire:"Inquire about this work",upto:"Up to",avail:"Available",sold:"Not available",Sold:"Not available",order:"Order a print",
st_h:"Artist Statement",st_p1:"I work between abstraction, graphics and digital art.",st_p2:"I don’t give ready answers — I create a space where the viewer finds their own stories and becomes a co-author.",
bio_h:"Biography",bio:"Katarina is a research-based artist. A short biography goes here: education, path into art, practice.",ex_h:"Projects & Exhibitions",
b2c_h:"Become a co-author",b2c_p:"Choose an original from the catalogue or order a reproduction — the story of the work continues with you.",b2b_h:"Create a project",b2b_p:"I work with interior designers and galleries: curated selections, commissions, series for a space.",
go:"Open the catalog",write:"Write to me",pr_h:"Order a print",pr_p:"The original has left, but the story continues. Choose a format:",giclee:"Giclée print",paper:"Paper print"}
};
const S = {lang:"en",cur:"EUR",series:"all",status:"all",sort:"hi",hero:0,lb:[],lbi:0};
const $ = (q,r=document)=>r.querySelector(q), $$ = (q,r=document)=>[...r.querySelectorAll(q)];
const TR = {  // русские названия работ (из таблицы)
"First After":"После","Autumn":"Осень","Zones of Contact":"Зоны контакта","Hope":"Надежда","Trace":"След","Structures of Infinity":"Структуры бесконечности","Flock":"Стая","Point of Assembly":"Точка сборки","Relief":"Облегчение","Co-co-co":"Ко-ко-ко","Wordless":"Безмолвие","Gathered":"Сложенный","Unfolded":"Раскрытый","Density":"Плотность","Horizon 1":"Горизонт 1","Horizon 2":"Горизонт 2","Tram 1":"Трамвай 1","Tram 2":"Трамвай 2","Lightness":"Лёгкость","Who Am I?":"Кто я?","Clacking":"Клацанье","Imprint":"Отпечаток","A Cloud in Trousers":"Облако в штанах","Diagonal":"Диагональ","The Other Side":"За оградой","Among the Dense Reeds":"В тростнике густом","Thank You, Yves!":"Спасибо, Ив!","Heart in the Clouds":"Сердце в облаках","Rebirth of the Phoenix (No One Said It Would Be Easy!)":"Возрождение Феникса (Никто не говорил, что будет легко!)","Ray of Light":"Луч света","Extraterrestrial 2":"Инопланетное 2","Extraterrestrial":"Инопланетное 1","Red Pines (The Last Session at Summer Camp)":"Красные сосны (Последняя смена в летнем лагере)","Denizens of Carcosa":"Обитатели Каркосы","Stained Glass":"Витраж"};
const ttl = w => S.lang==="ru" ? (TR[w.t]||w.t) : w.t;   // название работы на языке интерфейса
const nb = x => String(x).replace(/(?<=^|[\s(])([A-Za-zА-Яа-яЁё]{1,2}) +(?=\S)/g,"$1\u00a0");  // предлоги/союзы не остаются в конце строки
const t = k => nb(T[S.lang][k] || k);
const byId = id => W.find(w=>w.id===id);
const price = w => new Intl.NumberFormat(S.lang==="ru"?"ru-RU":"en-US",{style:"currency",currency:S.cur,maximumFractionDigits:0}).format(w.p*RATE[S.cur]);

/* ===== КАРТИНКА (плейсхолдер или <img>) ===== */
function art(w){
  // Превью лежат в img/ (≤1000px). Пропорции берутся из самого файла (w.a = ширина/высота)
  return `<div class="art" style="aspect-ratio:${w.a};--r:${w.a}"><img src="${w.src}" alt="${w.t}" draggable="false" loading="lazy"></div>`;
}
const card = w => `<figure class="card" data-id="${w.id}">${w.sold?`<span class="badge">${t("Sold")}</span>`:""}${art(w)}
<figcaption><b>${nb(ttl(w))}</b><span>${w.z} cm · ${w.y}</span>${w.sold?"":`<span>${t("orig")} · ${fromP(w)}</span>`}${w.pr?`<span>${t("print_av")}</span>`:""}${w.sold&&w.pr?`<button class="btn" data-print="${w.id}">${t("order")}</button>`:""}</figcaption></figure>`;

/* ===== РЕНДЕР ===== */
function renderHero(){
  const end = S.hero === HERO.length, w = end ? null : byId(HERO[S.hero]);
  // Последний слайд — плитка-переход в каталог
  $("#heroArt").innerHTML = end ? `<a class="endslide" href="#catalog" data-series="all"><span class="m1">${W.length} ${t("works")}.</span> <span>${t("see_all")} →</span></a>` : art(w);
  $(".hero").classList.toggle("is-end",end);
  $("#heroMeta").innerHTML = end ? "" : `<b>${nb(ttl(w))}</b>${w.y}<br>${med(w)}<br>${w.z} cm<span class="hp">${w.sold?t("Sold"):fromP(w)}</span>`;
  $("#heroBtn").textContent = end ? t("go") : t("view_work");
  $("#heroBtn").href = end ? "#catalog" : "#";
  $("#hNums").innerHTML = [...HERO.map((_,i)=>i+1), t("all")].map((n,i)=>`<button data-i="${i}" class="${i===S.hero?"on":""}">${n}</button>`).join("");
}
// Карусель серии + последняя плитка «Далее» → каталог только этой серии
const SN  = {UTC:"Under the Condition",FF:"Following Form",WBL:"What Becomes Light?",AO:"At Once",WIT:"Witness",COS:"Cosmos"};
const SNR = {UTC:"Условие",FF:"Следуя форме",WBL:"Что становится светом?",AO:"Одновременно",WIT:"Свидетель",COS:"Космос"};
const sn = k => S.lang==="ru" ? SNR[k] : SN[k];          // названия серий: на русском — только в RU-версии
const TNAV = `<button class="tnav l" data-tnav="-1" aria-label="Previous">←</button><button class="tnav r" data-tnav="1" aria-label="Next">→</button>`;
const SDESC = {   // описания серий (показываются на странице серии в каталоге)
UTC:{ru:"Серия работ, созданных в период лечения, когда физическое состояние определяло возможности художественного высказывания. Каждая картина отражает отдельное состояние, а вместе они образуют исследование того, как обстоятельства жизни влияют на форму, цвет и жест.",en:"A series of works created during a period of medical treatment, when physical condition shaped the possibilities of artistic expression. Each painting reflects a distinct state, while together they explore how life circumstances influence form, colour and gesture."},
FF:{ru:"Серия исследует природу следа, способы его возникновения и превращения в живописную композицию. Четыре работы, объединённые в два диптиха, раскрывают взаимосвязь материала, поверхности, инструмента и действия художника.",en:"The series explores the nature of the mark, how it emerges and how it transforms into a pictorial composition. Four works, arranged into two diptychs, reveal the interplay between material, surface, tool and artistic gesture."},
WIT:{ru:"Диптих исследует одновременность различных, порой противоположных состояний жизни. Движение и покой, тревога и тепло, звук и тишина существуют одновременно, а зритель становится свидетелем их сосуществования.",en:"The diptych explores the simultaneity of different, sometimes opposing states of life. Movement and stillness, anxiety and warmth, sound and silence exist at once, with the viewer becoming a witness to their coexistence."},
AO:{ru:"Диптих исследует одновременность различных состояний и ракурсов. Бутон и раскрытый цветок, взгляд сбоку и сверху представлены не как последовательность изменений, а как сосуществующие проявления одной жизни.",en:"The diptych explores the simultaneity of different states and perspectives. A bud and an open flower, viewed from the side and from above, are presented not as a sequence of changes, but as coexisting manifestations of a single life."},
WBL:{ru:"Серия исследует то, что в различных обстоятельствах жизни может стать для человека светом: знание, близость, игра, надежда или даже трудный опыт. Каждая картина предлагает свой ответ на этот вопрос, раскрывая свет не только как визуальное явление, но и как внутреннее переживание.",en:"The series explores what can become a source of light in different circumstances of life: knowledge, closeness, play, hope or even difficult experiences. Each painting offers its own answer to this question, revealing light not only as a visual phenomenon but also as an inner experience."},
COS:{ru:"Диптих исследует два противоположных состояния, воплощённых в инопланетных образах. Спокойствие и целостность розовой композиции противопоставлены сложности и многосоставности голубой. Вместе они раскрывают многогранность существования.",en:"The diptych explores two opposing states embodied in extraterrestrial imagery. The tranquillity and unity of the pink composition contrast with the complexity and multiplicity of the blue one. Together, they reveal the multifaceted nature of existence."}};
const WIT_POEM = {ru:"Птицы резко взмыли.\nЛепестки беззвучно оседают.\nВ одном взгляде.",en:"Birds suddenly take flight.\nPetals settle silently.\nIn a single glance."};
const SORDER = ["UTC","FF","WBL","COS","AO","WIT"];            // порядок серий на главной и в фильтре
const inS = (w,k) => w.s===k || (w.x||[]).includes(k);   // работа может входить в несколько серий (поле x)
W.find(w=>w.t==="Hope").x = ["WBL"]; W.find(w=>w.t==="Zones of Contact").x = ["WBL"];
const MR = {"Acrylic on canvas":"Холст, акрил","Gouache, tempera on canvas":"Холст, гуашь, темпера","Acrylic on canvas and cardboard":"Холст, картон, акрил","Acrylic on cardboard and canvas":"Картон, холст, акрил","Acrylic and metallized paste on canvas":"Холст, акрил, металлизированная паста","Gouache on canvas":"Холст, гуашь","Acrylic and gouache on canvas":"Холст, акрил, гуашь"};
const PRINT_FROM = 50;   // репродукции от … EUR (null = «цена по запросу»)
const printP = () => PRINT_FROM ? `${t("from")} ${price({p:PRINT_FROM})}` : t("on_request");
const fromP = w => `${t("from")} ${price(w)}`;   // все цены — «от»
const med = w => S.lang==="ru" ? MR[w.m] : w.m;
function renderHome(){
  $("#seriesList").innerHTML = SORDER.map(k=>{ const ws = W.filter(w=>inS(w,k));
    if(!ws.some(w=>!w.sold)) return "";   // серии, где все работы проданы, на главной не показываем (в каталоге остаются)
    return `<section class="series" id="series-${k}"><div class="shead"><div class="txt"><h2>${nb(sn(k))}</h2><p class="sd">${nb(SDESC[k][S.lang])}</p><p class="cnt">${ws.length} ${t("works")}</p></div><a class="arrowbtn" href="#catalog" data-series="${k}" aria-label="${sn(k)}">${t("view_series")} →</a></div><div class="tw"><div class="track">${ws.map(card).join("")}</div>${TNAV}</div></section>`; }).join("");
}
function renderCatalog(){
  $("#catTitle").textContent = S.series==="all" ? t("nav_catalog") : sn(S.series);
  const d = S.series==="all" ? null : SDESC[S.series];
  $("#catDesc").innerHTML = d ? `<p>${nb(d[S.lang])}</p>${S.series==="WIT"?`<pre>${WIT_POEM[S.lang]}</pre>`:""}` : "";
  const keys = SORDER;
  $("#fSeries").innerHTML = ["all",...keys].map(s=>`<button data-s="${s}" class="${S.series===s?"on":""}">${s==="all"?t("all"):sn(s)}<small>${s==="all"?W.length:W.filter(w=>inS(w,s)).length}</small></button>`).join("");
  const list = W.filter(w=>S.series==="all"||inS(w,S.series));
  const av = list.filter(w=>!w.sold).sort((a,b)=>b.p-a.p), gone = list.filter(w=>w.sold);
  // Внутри одной серии — просто её работы, без ценовых групп и блока Sold
  if(S.series!=="all"){ $("#gAll").innerHTML = `<div class="grid">${[...av,...gone].map(card).join("")}</div>`; S.lb = [...av,...gone].map(w=>w.id); return; }
  const f = e => price({p:e});
  // Доступные работы: сразу все, от дорогих к дешёвым, тремя чёткими ценовыми группами; проданные — отдельным блоком в конце
  const tiers = [[2000,Infinity,`${f(2000)}+`],[1000,2000,`${f(1000)} – ${f(1999)}`],[0,1000,`${t("upto")} ${f(999)}`]];
  let html = tiers.map(([lo,hi,lab])=>{ const g = av.filter(w=>w.p>=lo&&w.p<hi); return g.length ? `<h3 class="tier">${lab}</h3><div class="grid">${g.map(card).join("")}</div>` : ""; }).join("");
  if(gone.length) html += `<h3 class="tier">${t("na_sec")}</h3><div class="grid">${gone.map(card).join("")}</div>`;
  $("#gAll").innerHTML = html;
  S.lb = [...av,...gone].map(w=>w.id);
}
function renderAll(){
  $$("[data-i18n]").forEach(el=>el.textContent = t(el.dataset.i18n));
  renderAbout(); renderPrints(); renderDoc(); renderFooter();
  $$(".sw[data-group] button").forEach(b=>b.classList.toggle("on", b.dataset.v===S[b.parentNode.dataset.group]));
  document.documentElement.lang = S.lang;
  renderHero(); renderHome(); renderCatalog();
}

/* ===== РОУТЕР (хэш: #home, #catalog, #about, #story) ===== */
function route(){
  const h = location.hash.slice(1) || "home";
  const view = DOC_KEYS.includes(h) ? "doc" : ["catalog","about","prints"].includes(h) ? h : h==="collab" ? "prints" : "home";
  $("#lb").hidden = true; renderDoc();
  $$(".view").forEach(v=>v.hidden = v.id !== "v-"+view);
  $$(".nav a").forEach(a=>a.classList.toggle("on", a.hash==="#"+h));
  $(".head").classList.remove("open"); document.body.style.overflow = "";
  h==="series" ? $("#seriesList .series").scrollIntoView() : h==="collab" ? $("#collab").scrollIntoView() : window.scrollTo({top:0,behavior:"instant"});
}
history.scrollRestoration = "manual";
addEventListener("hashchange", ()=>{ route(); if(window.ym && METRIKA_ID) window.ym(METRIKA_ID,"hit",location.href); });

/* ===== МОДАЛКИ ===== */
function modal(html){ $("#modalBody").innerHTML = html; $("#modal").hidden = false; $("#modal .x").focus(); }
function modalFor(type, id){   // окно заказа репродукции: выбор формата (дальше — заглушка)
  const w = byId(id); S.printId = id;
  modal(`<h3>${t("pr_h")}</h3><p>${nb(ttl(w))}</p>${FORMATS.map((f,i)=>`<button class="opt" data-stub="fmt${i}"><b>${f.en}</b><span>${nb(f.d[S.lang])}</span></button>`).join("")}<p class="small">${t("pr_note")}</p><p class="small">${t("f_or")} ${linksHtml(msgLinks(ttl(w)))}</p><a href="#prints" data-close>${t("pr_more")} →</a>`);
}
// ===== Репродукции и продукты: данные редактируются здесь =====
// src — путь к фото (например "img/products/postcards.jpg"); tag — плашка («Ограниченный тираж»); note — пояснение о наличии
const FORMATS = [
 {en:"Giclée Print",src:"",d:{en:"Fine-art giclée printing.",ru:"Художественная печать жикле."}},
 {en:"Fine Art Paper Print",src:"",d:{en:"Printing on fine art paper.",ru:"Печать на художественной бумаге."}},
 {en:"Stretched Canvas Print",src:"img/prints/f-canvas.jpg",d:{en:"Printing on canvas, stretched on a frame.",ru:"Печать на холсте с натяжкой на подрамник."}}];
const PRODUCTS = [
 {en:"Postcards",ru:"Открытки",src:"img/products/postcards.jpg",tag:{en:"Limited runs",ru:"Ограниченные тиражи"}},
 {en:"Long-sleeve T-shirts",ru:"Лонгсливы",src:"img/products/longsleeve.jpg"},
 {en:"Posters",ru:"Постеры и афиши",src:"img/products/poster.jpg"},
 {en:"Ceramic tiles",ru:"Керамическая плитка",src:"img/products/tiles.jpg"},
 {en:"Tote bags",ru:"Сумки-шопперы",src:"img/products/tote.jpg"},
 {en:"Keychains",ru:"Брелоки для ключей",src:"img/products/keychain.jpg"}];
const CANVAS_GALLERY = ["g-cat","g-dogs","g-cotton","g-tower","g-car","g-tram-plates","g-tram-close"].map(n=>`img/prints/${n}.jpg`);   // фото репродукций на холсте
const phImg = (src,alt) => src ? `<div class="art" style="aspect-ratio:4/5"><img src="${src}" alt="${alt}" draggable="false" loading="lazy"></div>` : `<div class="pph"><span>${t("ph_soon")}</span></div>`;
function renderPrints(){
  const L = S.lang;
  $("#fmtCards").innerHTML = FORMATS.map(f=>`<div class="pc">${phImg(f.src,f.en)}<div><b>${f.en}</b><p>${nb(f.d[L])}</p></div></div>`).join("");
  $("#bandPh").innerHTML = ["img/prints/f-canvas.jpg","img/products/postcards.jpg","img/products/tote.jpg","img/products/keychain.jpg"].map(src=>`<div>${phImg(src,"")}</div>`).join("");
  $("#canvasGal").innerHTML = CANVAS_GALLERY.map(src=>`<div class="gi">${phImg(src,"Stretched canvas print")}</div>`).join("");
  $("#prodCards").innerHTML = PRODUCTS.map(p=>`<div class="pc">${phImg(p.src,p[L])}<div><b>${nb(p[L])}</b>${p.tag?`<span class="tag">${p.tag[L]}</span>`:""}${p.note?`<p>${nb(p.note[L])}</p>`:""}</div></div>`).join("");
}

/* ===== ЛАЙТБОКС ===== */
function openLb(id){
  if(!S.lb.includes(id)) S.lb = [id];
  S.lbi = S.lb.indexOf(id); showLb(); $("#lb").hidden = false; $("#lb .x").focus();
}
function showLb(){
  const w = byId(S.lb[S.lbi]);
  $("#lbArt").innerHTML = art(w);
  const offer = `<div class="offer"><div class="orow"><span class="olab">${t("orig")}</span><span class="oval">${w.sold?t("Sold"):fromP(w)}</span>${w.sold?"":`<button class="btn" data-stub="inquire">${t("inquire")}</button>`}</div><div class="orow"><span class="olab">${t("print")}</span><span class="oval">${w.pr?printP():t("no_print_short")}</span>${w.pr?`<button class="btn ghost" data-print="${w.id}">${t("order")}</button>`:""}</div></div><p class="ofoot">${t("offer_note")} <a href="#prints">${t("pr_more")} →</a></p><p class="ofoot">${t("f_or")} ${linksHtml(msgLinks(ttl(w)))}</p>`;
  $("#lbCap").innerHTML = `<b>${nb(ttl(w))}</b>, ${w.y}<br>${med(w)} · ${w.z} cm${offer}${w.tx?`<pre>${w.tx[S.lang]}</pre>`:""}`;
}
const stepLb = d => { S.lbi = (S.lbi + d + S.lb.length) % S.lb.length; showLb(); };

// ===== Форма заявки (вместо заглушек) =====
function openFormFor(kind){
  let w = null, fmt = "", topic = "write";
  if(kind==="inquire"){ w = byId(S.lb[S.lbi]); topic = "inq"; }
  else if(kind.startsWith("fmt")){ w = byId(S.printId); fmt = FORMATS[+kind.slice(3)].en; topic = "print"; }
  S.req = {topic, work: w ? w.t : "", fmt};
  const alt = msgLinks(w ? w.t + (fmt ? " — "+fmt : "") : "");
  const head = topic==="inq" ? t("f_h_inq") : topic==="print" ? t("f_h_print") : t("f_h_write");
  modal(`<h3>${head}</h3><p class="fsub">${w ? nb(ttl(w)) + (fmt ? " · "+fmt : "") + " — " : ""}${t("f_sub")}</p>
  <form id="reqForm" novalidate>
    <label>${t("f_name")}<input type="text" name="name" autocomplete="name" required></label>
    <label>${t("f_email")}<input type="email" name="email" autocomplete="email" required></label>
    <label>${t("f_msg")}<textarea name="message" rows="4"></textarea></label>
    <input type="text" name="_gotcha" class="hp-f" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="chk"><input type="checkbox" name="consent"><span>${t("f_consent")} <a href="#privacy" data-close>${t("policy_in")}</a>. <a href="#consent" data-close>${FOOT_L.consent[S.lang]}</a></span></label>
    <button class="btn" type="submit">${t("f_send")}</button>
    <p class="ferr" role="alert" hidden></p>
  </form><p class="alt">${t("f_or")} ${linksHtml(alt)}</p>`);
}
document.addEventListener("submit", async e=>{
  if(e.target.id!=="reqForm") return; e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), err = $(".ferr",f), btn = $("button[type=submit]",f);
  if(d._gotcha) return;                                                   // защита от спама
  if(!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email) || !d.consent){ err.textContent = t("f_err_req"); err.hidden = false; return; }
  const r = S.req, subject = r.topic==="inq" ? `Inquiry: ${r.work}` : r.topic==="print" ? `Print: ${r.work} — ${r.fmt}` : "Message from the website";
  const body = {subject, name:d.name, email:d.email, message:d.message||"(no message)", work:r.work, format:r.fmt, lang:S.lang};
  const ok = () => modal(`<h3>${t("f_ok_h")}</h3><p>${t("f_ok_p")}</p>`);
  btn.disabled = true;
  try{
    if(FORM.endpoint && FORM.key){
      const res = await fetch(FORM.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:FORM.key,from_name:"Katarina — website",...body})});
      if(!res.ok) throw new Error("send"); ok();
    } else if(FORM.email){
      location.href = `mailto:${FORM.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.message+"\n\n"+d.name+" <"+d.email+">")}`; ok();
    } else { err.textContent = t("f_nocfg"); err.hidden = false; btn.disabled = false; }
  }catch(x){   // сервис недоступен (например, заблокирован) — запасной путь через почтовую программу
    if(FORM.email){ location.href = `mailto:${FORM.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.message+"\n\n"+d.name+" <"+d.email+">")}`; ok(); }
    else { err.textContent = t("f_err_send"); err.hidden = false; btn.disabled = false; }
  }
});

// ===== Cookie-согласие и Яндекс Метрика (загружается только после «Принять») =====
const getC = () => { try{ return localStorage.getItem("consent"); }catch(x){ return null; } };
const setC = v => { try{ localStorage.setItem("consent",v); }catch(x){} };
function loadMetrika(){
  if(!METRIKA_ID || window.ym) return;
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
  window.ym(METRIKA_ID,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});
}
function cookieUI(){ const on = !!METRIKA_ID; $("#cookie").hidden = !on || getC()!==null; $$("[data-cookie]").forEach(b=>b.hidden = !on); if(getC()==="yes") loadMetrika(); }
/* ===== СОБЫТИЯ ===== */
document.addEventListener("click", e=>{
  const el = e.target.closest("button,a,.card"); if(!el) return;
  if(el.matches(".burger")) { const o = $(".head").classList.toggle("open"); el.setAttribute("aria-expanded",o); document.body.style.overflow = o ? "hidden" : ""; }
  else if(el.id==="heroBtn" && S.hero<HERO.length){ e.preventDefault(); openLb(HERO[S.hero]); }
  else if(el.dataset.tnav){ const tr = el.parentNode.querySelector(".track"); tr.scrollBy({left:el.dataset.tnav*tr.clientWidth*.8,behavior:"smooth"}); }
  else if(el.dataset.soon){ e.preventDefault(); toast(t("soon_link")); }
  else if(el.dataset.stub){ openFormFor(el.dataset.stub); }
  else if(el.dataset.ck){ setC(el.dataset.ck); $("#cookie").hidden = true; if(el.dataset.ck==="yes") loadMetrika(); else if(window.ym) location.reload(); }
  else if(el.hasAttribute("data-cookie")){ $("#cookie").hidden = false; }
  else if(el.dataset.series){ S.series = el.dataset.series; renderAll(); }   // переход в каталог нужной серии
  else if(el.dataset.scroll){ const tr = $("#"+el.dataset.scroll); tr.scrollBy({left:el.dataset.dir*tr.clientWidth*.8,behavior:"smooth"}); }
  else if(el.closest(".sw[data-group]")){ S[el.parentNode.dataset.group==="lang"?"lang":"cur"] = el.dataset.v; renderAll(); }
  else if(el.dataset.s){ S.series = el.dataset.s; renderAll(); }
  else if(el.dataset.so){ S.sort = el.dataset.so; renderAll(); }
  else if(el.dataset.st){ S.status = el.dataset.st; renderAll(); }
  else if(el.dataset.print){ modalFor("print", +el.dataset.print); }
  else if(el.dataset.modal){ modalFor(el.dataset.modal); }
  else if(el.dataset.i){ S.hero = +el.dataset.i; renderHero(); }
  else if(el.id==="hPrev"||el.id==="hNext"){ S.hero = (S.hero + (el.id==="hNext"?1:-1) + HERO.length+1) % (HERO.length+1); renderHero(); }
  else if(el.matches(".card")){ openLb(+el.dataset.id); }
  else if(el.closest("#heroArt")) {}
  if(el.closest("#modal") && (el.matches(".x")||el.hasAttribute("data-close"))) $("#modal").hidden = true;
  if(el.closest("#lb")){ if(el.matches(".x")) $("#lb").hidden = true; if(el.classList.contains("l")) stepLb(-1); if(el.classList.contains("r")) stepLb(1); }
});
$("#heroArt").addEventListener("click", ()=>{ if(S.hero===HERO.length){ S.series="all"; renderAll(); location.hash="catalog"; } else openLb(HERO[S.hero]); });
$("#modal").addEventListener("click", e=>{ if(e.target.id==="modal") e.target.hidden = true; });
document.addEventListener("keydown", e=>{
  if(e.key==="Escape"){ $("#modal").hidden = true; $("#lb").hidden = true; }
  if(!$("#lb").hidden){ if(e.key==="ArrowLeft") stepLb(-1); if(e.key==="ArrowRight") stepLb(1); }
});
/* Защита контента: без контекстного меню и перетаскивания на изображениях */
document.addEventListener("contextmenu", e=>{ if(e.target.closest(".art,.card,#lb")) e.preventDefault(); });
document.addEventListener("dragstart", e=>{ if(e.target.tagName==="IMG") e.preventDefault(); });

/* Стрелки каруселей: показываем, только если есть куда листать */
function navState(tr){ const w = tr.parentNode; if(!w.classList.contains("tw")) return; w.classList.toggle("can-l",tr.scrollLeft>2); w.classList.toggle("can-r",tr.scrollLeft<tr.scrollWidth-tr.clientWidth-2); }
document.addEventListener("scroll",e=>{ if(e.target.classList && e.target.classList.contains("track")) navState(e.target); },true);
const navAll = () => $$(".track").forEach(navState);
addEventListener("resize",navAll); addEventListener("load",navAll);
/* Свайп пальцем: hero и лайтбокс */
function swipe(el,fn){ let x=null; el.addEventListener("touchstart",e=>{x=e.touches[0].clientX},{passive:true});
  el.addEventListener("touchend",e=>{ if(x===null) return; const d=e.changedTouches[0].clientX-x; x=null; if(Math.abs(d)>50) fn(d<0?1:-1); }); }
swipe($("#heroArt"), d=>{ S.hero=(S.hero+d+HERO.length+1)%(HERO.length+1); renderHero(); });
swipe($("#lb"), d=>stepLb(d));

renderAll(); route(); navAll(); cookieUI();
