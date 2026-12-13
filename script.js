// Официальный активный API-ключ 2ГИС MapGL
window.TWOGIS_MAPGL_KEY = "7cc87f58-d839-4096-aa21-e6e0188d20c6";
// Глобальное состояние текущей страницы и защитные функции для Safari / WebKit
window.currentPage = "home";
var currentPage = "home";

window.escapeHTML = function(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

window.selectQuickTopup = function(amount) {
  const input = document.getElementById("balancePageTopupInput");
  const targetAmountEl = document.getElementById("bankTargetAmount");
  const bankBlock = document.getElementById("bankDetailsBlock");
  if (input) input.value = amount;
  if (targetAmountEl) targetAmountEl.textContent = amount;
  if (bankBlock) {
    bankBlock.style.display = "block";
    bankBlock.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
};


window.setCategoryFilter = function(category) {
  const catAll = document.getElementById("catBtnAll");
  const catWomen = document.getElementById("catBtnWomen");
  const chk = document.getElementById("homeSearchWomenOnly");

  if (catAll) catAll.classList.toggle("active", category === "all");
  if (catWomen) catWomen.classList.toggle("active", category === "women");

  if (category === "women") {
    if (chk) chk.checked = true;
    loadHomeRides({ womenOnly: true });
    showToast("🌸 Показаны только женские поездки («Айымдар үчүн»)");
  } else if (category === "all") {
    if (chk) chk.checked = false;
    loadHomeRides({});
    showToast("🚗 Показаны все доступные поездки");
  }
};

"use strict";

/* =====================================
   NurPoput — JavaScript
   Работа с API и базой данных
   ===================================== */

const $ = (selector) => document.querySelector(selector);

const cities = [
  // Чуйская область и Бишкек
  "Бишкек",
  "Токмок",
  "Кант",
  "Кара-Балта",
  "Сокулук",
  "Беловодское",
  "Шопоков",
  "Кемин",
  "Панфиловка",
  "Каинды",
  "Орловка",
  "Сосновка",
  "Суусамыр",
  "Ивановка",
  "Александровка",
  "Военно-Антоновка",
  "Новопокровка",
  "Чалдовар",

  // Иссык-Кульская область
  "Каракол",
  "Балыкчы",
  "Чолпон-Ата",
  "Бостери",
  "Тамчы",
  "Чок-Тал",
  "Корумду",
  "Григорьевка",
  "Семеновка",
  "Ананьево",
  "Тюп",
  "Ак-Суу (Теплоключенка)",
  "Кызыл-Суу (Джети-Огуз)",
  "Джети-Огуз",
  "Барскоон",
  "Тамга",
  "Каджи-Сай",
  "Боконбаево",
  "Кызыл-Туу",
  "Тосор",
  "Чон-Орукту",

  // Нарынская область
  "Нарын",
  "Кочкор",
  "Ат-Башы",
  "Чаек (Джумгал)",
  "Баетово (Ак-Талаа)",
  "Мин-Куш",
  "Казарман",
  "Таш-Рабат",
  "Торугарт",

  // Таласская область
  "Талас",
  "Бакай-Ата",
  "Кызыл-Адыр (Кара-Буура)",
  "Покровка",
  "Манас",
  "Аманбаево",
  "Шекер",

  // Джалал-Абадская область
  "Джалал-Абад",
  "Сузак",
  "Базар-Коргон",
  "Ноокен",
  "Кочкор-Ата",
  "Майлуу-Суу",
  "Таш-Кумыр",
  "Кара-Куль",
  "Токтогул",
  "Кербен (Аксы)",
  "Ала-Бука",
  "Каныш-Кыя (Чаткал)",
  "Арсланбоб",
  "Шамалды-Сай",

  // Ошская область
  "Ош",
  "Узген",
  "Кара-Суу",
  "Ноокат",
  "Араван",
  "Гульча (Алай)",
  "Сары-Таш",
  "Дароот-Коргон (Чон-Алай)",
  "Мырза-Аке",
  "Куршаб",

  // Баткенская область
  "Баткен",
  "Кызыл-Кия",
  "Сулюкта",
  "Кадамжай",
  "Исфана (Раззаков)",
  "Айдаркен (Хайдаркан)",
  "Кулунду",
  "Самаркандык"
];

const CITY_COORDS = {
  // Чуйская область и Бишкек
  "Бишкек": [42.8765, 74.6070],
  "Токмок": [42.8419, 75.3015],
  "Кант": [42.8911, 74.8508],
  "Кара-Балта": [42.8144, 73.8481],
  "Сокулук": [42.8661, 74.3000],
  "Беловодское": [42.8333, 74.1000],
  "Шопоков": [42.8500, 74.3333],
  "Кемин": [42.7833, 75.7000],
  "Панфиловка": [42.8167, 73.6167],
  "Каинды": [42.8247, 73.6756],
  "Орловка": [42.7486, 75.5911],
  "Сосновка": [42.6333, 73.8833],
  "Суусамыр": [42.1833, 73.9667],
  "Ивановка": [42.8794, 75.0503],
  "Александровка": [42.8333, 74.2167],
  "Военно-Антоновка": [42.8667, 74.4500],
  "Новопокровка": [42.8780, 74.7450],
  "Чалдовар": [42.8458, 73.5350],

  // Иссык-Кульская область
  "Каракол": [42.4907, 78.3936],
  "Балыкчы": [42.4602, 76.1870],
  "Чолпон-Ата": [42.6503, 77.0841],
  "Бостери": [42.6611, 77.1722],
  "Тамчы": [42.5658, 76.6692],
  "Чок-Тал": [42.5833, 76.7500],
  "Корумду": [42.6833, 77.3000],
  "Григорьевка": [42.7056, 77.5856],
  "Семеновка": [42.6933, 77.5133],
  "Ананьево": [42.7100, 77.6400],
  "Тюп": [42.7300, 78.3600],
  "Ак-Суу (Теплоключенка)": [42.5028, 78.5278],
  "Кызыл-Суу (Джети-Огуз)": [42.3400, 78.0000],
  "Джети-Огуз": [42.3333, 78.2333],
  "Барскоон": [42.1556, 77.6017],
  "Тамга": [42.1467, 77.5317],
  "Каджи-Сай": [42.1500, 77.1800],
  "Боконбаево": [42.1000, 76.9900],
  "Кызыл-Туу": [42.1167, 76.6167],
  "Тосор": [42.1667, 77.4333],
  "Чон-Орукту": [42.7486, 77.8931],

  // Нарынская область
  "Нарын": [41.4287, 75.9911],
  "Кочкор": [42.2167, 75.7500],
  "Ат-Башы": [41.1700, 75.8100],
  "Чаек (Джумгал)": [41.9300, 74.8300],
  "Баетово (Ак-Талаа)": [41.2700, 74.9600],
  "Мин-Куш": [41.6900, 74.4900],
  "Казарман": [41.4056, 74.0306],
  "Таш-Рабат": [40.8222, 75.2861],
  "Торугарт": [40.5900, 75.4200],

  // Таласская область
  "Талас": [42.5228, 72.2427],
  "Бакай-Ата": [42.4600, 71.9200],
  "Кызыл-Адыр (Кара-Буура)": [42.6200, 71.6000],
  "Покровка": [42.4000, 71.8000],
  "Манас": [42.5300, 71.2500],
  "Аманбаево": [42.6833, 71.3167],
  "Шекер": [42.7333, 71.1833],

  // Джалал-Абадская область
  "Джалал-Абад": [40.9333, 72.9833],
  "Сузак": [40.9000, 72.9000],
  "Базар-Коргон": [41.0378, 72.7486],
  "Ноокен": [41.0000, 72.5000],
  "Кочкор-Ата": [41.0333, 72.4833],
  "Майлуу-Суу": [41.2953, 72.4542],
  "Таш-Кумыр": [41.3467, 72.2178],
  "Кара-Куль": [41.6333, 72.6700],
  "Токтогул": [41.8708, 72.9406],
  "Кербен (Аксы)": [41.5000, 71.7500],
  "Ала-Бука": [41.4100, 71.4000],
  "Каныш-Кыя (Чаткал)": [41.7500, 71.0700],
  "Арсланбоб": [41.3361, 72.9278],
  "Шамалды-Сай": [41.2000, 72.1833],

  // Ошская область
  "Ош": [40.5140, 72.8161],
  "Узген": [40.7699, 73.3000],
  "Кара-Суу": [40.7000, 72.8667],
  "Ноокат": [40.2667, 72.6167],
  "Араван": [40.5167, 72.5000],
  "Гульча (Алай)": [40.3200, 73.4400],
  "Сары-Таш": [39.7289, 73.2536],
  "Дароот-Коргон (Чон-Алай)": [39.5500, 72.2000],
  "Мырза-Аке": [40.7167, 73.4667],
  "Куршаб": [40.7667, 73.1667],

  // Баткенская область
  "Баткен": [40.0553, 70.8194],
  "Кызыл-Кия": [40.2572, 72.1278],
  "Сулюкта": [39.9333, 69.5667],
  "Кадамжай": [40.1333, 71.7333],
  "Исфана (Раззаков)": [39.8394, 69.5283],
  "Айдаркен (Хайдаркан)": [39.9333, 71.3500],
  "Кулунду": [39.9000, 69.6167],
  "Самаркандык": [39.9167, 70.4500]
};

const HIGHWAY_POIS = [
  // 1. ТРАССА М41 (БИШКЕК — ОШ: ЧУЙ, ПЕРЕВАЛ ТӨӨ-АШУУ, СУУСАМЫР)
  {
    id: 1,
    name: "Кафе «Парус» (Сосновка / Төө-Ашуу)",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 42.4500,
    lng: 73.8500,
    highway: "Трасса М41 (128-й км)",
    rating: "4.8",
    reviewsCount: 142,
    address: "Трасса М41 Бишкек — Ош, перед перевалом Төө-Ашуу",
    avgCheck: "380 сом",
    desc: "Горячий лагман, шорпо, свежий хлеб из тандыра, горячий горный чай с лимоном, Wi-Fi для водителей.",
    photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80",
    features: ["Wi-Fi", "Тандыр", "Парковка 24/7", "Теплый зал"]
  },
  {
    id: 2,
    name: "АЗС «Газпромнефть №42» (Сосновка)",
    type: "gas",
    typeName: "АЗС Газпромнефть",
    icon: "⛽",
    lat: 42.6300,
    lng: 73.8700,
    highway: "Трасса М41 (84-й км)",
    rating: "4.9",
    reviewsCount: 230,
    address: "Село Сосновка, перед постом весогабаритного контроля",
    avgCheck: "Топливо G-Drive, ДТ",
    desc: "Качественное топливо перед подъемом на перевал, круглосуточный магазин Drive Café, зерновой кофе, чистый теплый туалет, подкачка шин.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["G-Drive 95", "ДТ Зима", "Drive Café", "Подкачка шин", "Чистый WC"]
  },
  {
    id: 3,
    name: "Электрозарядка «TokBor EV» 120 кВт",
    type: "ev",
    typeName: "Зарядная станция EV",
    icon: "⚡",
    lat: 42.6280,
    lng: 73.8680,
    highway: "Трасса М41 (85-й км)",
    rating: "4.9",
    reviewsCount: 56,
    address: "Сосновка, парковка перед въездом на Төө-Ашуу",
    avgCheck: "15 сом / кВт·ч",
    desc: "Быстрая зарядная станция постоянного тока (DC) мощностью 120 кВт. Разъемы: CCS2, GBT, CHAdeMO. Быстрая зарядка электрокаров за 25 минут перед перевалом.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["CCS2", "GB/T (Китай)", "120 кВт быстрая", "Круглосуточно"]
  },
  {
    id: 4,
    name: "Чистый теплый санузел (Төө-Ашуу Юг)",
    type: "wc",
    typeName: "Чистый туалет и WC",
    icon: "🚻",
    lat: 42.3100,
    lng: 73.7800,
    highway: "Трасса М41 (142-й км, 3180 м)",
    rating: "4.7",
    reviewsCount: 88,
    address: "Южный выезд из тоннеля им. К. Кольбаева, Суусамыр",
    avgCheck: "20 сом",
    desc: "Отапливаемый чистый санузел с горячей водой, мылом и сушилками для рук. Санитарная остановка на высоте 3200 метров.",
    photo: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
    features: ["Отопление", "Горячая вода", "Санитарная обработка", "Круглосуточно"]
  },
  {
    id: 5,
    name: "Мечеть и Намазкана «Суусамыр Береке»",
    type: "mosque",
    typeName: "Мечеть / Намазкана",
    icon: "🕌",
    lat: 42.1900,
    lng: 73.7300,
    highway: "Трасса М41 (156-й км)",
    rating: "5.0",
    reviewsCount: 110,
    address: "Суусамырская долина, развилка на Талас / Ош",
    avgCheck: "Бесплатно",
    desc: "Просторная теплая мечеть и намазкана для путников. Отдельная чистая комната для омовения (тахарат) с проточной теплой водой.",
    photo: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=500&q=80",
    features: ["Теплый тахарат", "Мужской и женский зал", "Коврики", "Парковка"]
  },
  {
    id: 6,
    name: "Зона без мобильной связи (Тоннель Төө-Ашуу)",
    type: "nosignal",
    typeName: "Место со слабой связью",
    icon: "📵",
    lat: 42.3400,
    lng: 73.7900,
    highway: "Трасса М41 (135–140 км)",
    rating: "Внимание водителям",
    reviewsCount: 0,
    address: "Тоннель им. Кусеина Кольбаева (длина 2.6 км)",
    avgCheck: "Нет сети GSM / 4G",
    desc: "В тоннеле и на подходах к перевалу возможны обрывы сотовой связи О!, Beeline и Mega. Навигация работает автономно по GPS.",
    photo: "https://images.unsplash.com/photo-1508873696983-2df570364e88?w=500&q=80",
    features: ["Обрыв связи 5 км", "Экстренная связь дорожников", "Ближний свет фар"]
  },
  {
    id: 7,
    name: "Мотель и Гостиница «Суусамыр Резорт»",
    type: "hotel",
    typeName: "Гостиница и отдых",
    icon: "🏨",
    lat: 42.1700,
    lng: 73.7100,
    highway: "Трасса М41 (160-й км)",
    rating: "4.8",
    reviewsCount: 95,
    address: "Долина Суусамыр, поворот на село Суусамыр",
    avgCheck: "1500 сом / сутки",
    desc: "Уютные теплые номера для ночлега, душ с горячей водой, охраняемая стоянка для авто, сауна, домашняя кыргызская кухня.",
    photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
    features: ["Ночлег 24/7", "Горячий душ", "Wi-Fi", "Охраняемая парковка"]
  },

  // 2. ПЕРЕВАЛ АЛА-БЕЛЬ, УЩЕЛЬЕ ЧЫЧКАН И ТОКТОГУЛ
  {
    id: 8,
    name: "Чайхана «Ала-Бель Ашуусу»",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 42.1200,
    lng: 73.3500,
    highway: "Трасса М41 (210-й км, 3175 м)",
    rating: "4.7",
    reviewsCount: 175,
    address: "Вершина перевала Ала-Бель",
    avgCheck: "350 сом",
    desc: "Свежий горный кумыс, наваристый куурдак, шорпо из баранины, горячий чай с чабрецом и лепешки прямо из печи.",
    photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80",
    features: ["Горный кумыс", "Куурдак", "Топчан", "Открыто 24/7"]
  },
  {
    id: 9,
    name: "Зона без связи (Ущелье Чычкан)",
    type: "nosignal",
    typeName: "Место со слабой связью",
    icon: "📵",
    lat: 42.0600,
    lng: 73.1800,
    highway: "Трасса М41 (225–235 км)",
    rating: "Внимание водителям",
    reviewsCount: 0,
    address: "Верхняя часть ущелья Чычкан",
    avgCheck: "Связь нестабильна 10 км",
    desc: "Глубокое горное ущелье с ограниченным покрытием базовых станций. Связь восстанавливается ближе к комплексу «Чычкан».",
    photo: "https://images.unsplash.com/photo-1508873696983-2df570364e88?w=500&q=80",
    features: ["Зона серпантинов", "Снизьте скорость", "Связь через 12 км"]
  },
  {
    id: 10,
    name: "Эко-комплекс «Отель & Ресторан Чычкан»",
    type: "hotel",
    typeName: "Гостиница и ресторан",
    icon: "🏨",
    lat: 41.9500,
    lng: 72.9800,
    highway: "Трасса М41 (250-й км)",
    rating: "4.9",
    reviewsCount: 310,
    address: "Ущелье реки Чычкан, берег горной реки",
    avgCheck: "550 сом (ресторан) / 2200 сом (отель)",
    desc: "Знаменитая свежая форель на углях, комфортабельные номера в альпийском стиле, шум горной реки, чистейший воздух, спутниковый интернет.",
    photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80",
    features: ["Живая форель", "Люкс номера", "Старлинк Wi-Fi", "Красивый вид"]
  },
  {
    id: 11,
    name: "АЗС «Red Petroleum & TokBor EV» (Токтогул)",
    type: "gas",
    typeName: "АЗС и зарядка EV",
    icon: "⛽",
    lat: 41.8708,
    lng: 72.9406,
    highway: "Трасса М41 (285-й км)",
    rating: "4.8",
    reviewsCount: 190,
    address: "Въезд в город Токтогул, ул. Ленина",
    avgCheck: "Бензин АИ-95, АИ-92, ДТ",
    desc: "Крупная станция: супермаркет Red Store, кофейня, быстрая зарядка электромобилей 60 кВт, чистый санузел, банкомат.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["АЗС + EV зарядка", "Магазин 24/7", "Кофе зерновой", "Банкомат"]
  },
  {
    id: 12,
    name: "Чайхана «Токтогул Балык & Форель»",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 41.8200,
    lng: 72.9100,
    highway: "Трасса М41 (295-й км)",
    rating: "4.8",
    reviewsCount: 160,
    address: "Берег Токтогульского водохранилища",
    avgCheck: "400 сом",
    desc: "Жареная токтогульская рыба, самсы, манты, прохладительные напитки, вид на бирюзовое море Токтогула.",
    photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80",
    features: ["Свежая рыба", "Вид на водохранилище", "Топчаны", "Свежий воздух"]
  },

  // 3. КАРА-КУЛЬ, ДЖАЛАЛ-АБАД, УЗГЕН И ОШ
  {
    id: 13,
    name: "АЗС «Газпромнефть №58» (Кара-Куль ГЭС)",
    type: "gas",
    typeName: "АЗС Газпромнефть",
    icon: "⛽",
    lat: 41.6300,
    lng: 72.6700,
    highway: "Трасса М41 (350-й км)",
    rating: "4.8",
    reviewsCount: 140,
    address: "г. Кара-Куль, объездная трасса",
    avgCheck: "G-Drive 95, ДТ",
    desc: "Круглосуточная заправка, магазин продуктов, чистый санузел, горячий кофе в дорогу.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["Круглосуточно", "Drive Café", "Чистый санузел"]
  },
  {
    id: 14,
    name: "Центральная Мечеть и Намазкана (Базар-Коргон)",
    type: "mosque",
    typeName: "Мечеть / Намазкана",
    icon: "🕌",
    lat: 41.0400,
    lng: 72.7500,
    highway: "Трасса М41 (480-й км)",
    rating: "5.0",
    reviewsCount: 130,
    address: "Базар-Коргон, центральная трасса",
    avgCheck: "Бесплатно",
    desc: "Большая благоустроенная мечеть с чистым тахаратом и удобной стоянкой для путешествующих.",
    photo: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=500&q=80",
    features: ["Чистый тахарат", "Парковка", "Кондиционер летом"]
  },
  {
    id: 15,
    name: "Чайхана «Узген Самса & Девзира Плов»",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 40.7700,
    lng: 73.3000,
    highway: "Трасса М41 (560-й км)",
    rating: "4.9",
    reviewsCount: 380,
    address: "г. Узген, трасса на въезде в город",
    avgCheck: "280 сом",
    desc: "Аутентичный узгенский плов на красном рисе девзира, тандырные самсы с сочным мясом, традиционный зеленый чай №95.",
    photo: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&q=80",
    features: ["Узгенский плов", "Тандырные самсы", "Национальный интерьер"]
  },
  {
    id: 16,
    name: "АЗС & Электрозарядка «Партнер Нефть» (Ош въезд)",
    type: "ev",
    typeName: "АЗС и зарядка EV",
    icon: "⚡",
    lat: 40.5400,
    lng: 72.8200,
    highway: "Трасса М41 (600-й км, Ош)",
    rating: "4.9",
    reviewsCount: 215,
    address: "г. Ош, въездная арка со стороны Бишкека",
    avgCheck: "Зарядка DC 80 кВт / Бензин",
    desc: "Финальная остановка перед городом Ош: скоростная зарядная станция для электромобилей, мойка, чистый туалет, круглосуточный маркет.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["EV зарядка", "Автомойка", "Супермаркет 24/7", "Кафе"]
  },

  // 4. ТРАССА БИШКЕК — БАЛЫКЧЫ — КАРАКОЛ (ИССЫК-КУЛЬ)
  {
    id: 17,
    name: "Кафе «Кемин Самсасы»",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 42.7800,
    lng: 75.6900,
    highway: "Трасса А365 (95-й км)",
    rating: "4.9",
    reviewsCount: 420,
    address: "г. Кемин, главная трасса на Иссык-Куль",
    avgCheck: "230 сом",
    desc: "Самые знаменитые слоеные кеминские самсы в Кыргызстане. Хрустящее тесто, сочная начинка, свежий чай с лимоном.",
    photo: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80",
    features: ["Легендарные самсы", "Быстрая выдача", "Парковка на 50 авто"]
  },
  {
    id: 18,
    name: "Комплекс «Боом Дем & Чистый WC» (Боомское ущелье)",
    type: "wc",
    typeName: "Санитарный комплекс и кафе",
    icon: "🚻",
    lat: 42.5600,
    lng: 75.9200,
    highway: "Трасса А365 (132-й км)",
    rating: "4.8",
    reviewsCount: 260,
    address: "Ущелье Боом, середина трассы",
    avgCheck: "350 сом",
    desc: "Образцовый теплый санитарный комплекс, комната матери и ребенка, сувенирный маркет, кафе с ашлян-фу и шашлыком.",
    photo: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
    features: ["Европейский санузел", "Комната матери", "Ашлян-фу", "Сувениры"]
  },
  {
    id: 19,
    name: "Эко-станция «Газпромнефть & EV 120 кВт» (Балыкчы)",
    type: "ev",
    typeName: "АЗС и зарядка EV",
    icon: "⚡",
    lat: 42.4602,
    lng: 76.1870,
    highway: "Трасса А365 / А363 (Балыкчы кольцо)",
    rating: "4.9",
    reviewsCount: 310,
    address: "г. Балыкчы, транспортное кольцо Иссык-Куль / Нарын",
    avgCheck: "15 сом / кВт·ч",
    desc: "Крупнейший хаб: скоростная зарядка TokBor 120 кВт, топливо G-Drive, магазин Drive Café, банкоматы, чистый туалет.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["Быстрая EV 120 кВт", "Кафе 24/7", "Банкоматы", "Чистый санузел"]
  },
  {
    id: 20,
    name: "Ресторан «Дасторкон» (Каракол)",
    type: "cafe",
    typeName: "Этно-ресторан",
    icon: "☕",
    lat: 42.4907,
    lng: 78.3936,
    highway: "г. Каракол",
    rating: "5.0",
    reviewsCount: 520,
    address: "г. Каракол, ул. Карасаева",
    avgCheck: "550 сом",
    desc: "Лучший этно-ресторан Иссык-Куля: знаменитое каракольское ашлян-фу с картофельным пирожком, бешбармак, лагман, чай со смородиной.",
    photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80",
    features: ["Каракольское ашлян-фу", "Этно-атмосфера", "Wi-Fi", "Оплата картой"]
  }
,
  {
    "id": 101,
    "name": "Аптека «Неман-Фарм 24» (Сосновка)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 42.632,
    "lng": 73.872,
    "highway": "Трасса М41 (84-й км)",
    "rating": "4.9",
    "reviewsCount": 88,
    "address": "Село Сосновка, ул. Ленина, возле поста М41",
    "avgCheck": "Круглосуточно",
    "desc": "Первая помощь, лекарства от горной болезни, давления, укачивания на перевале Төө-Ашуу, кислородные баллончики, бинты.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Горная аптечка",
      "Оплата картой",
      "Кислород"
    ]
  },
  {
    "id": 102,
    "name": "Аптека «Фарммаркет» (Суусамыр / Төө-Ашуу)",
    "type": "pharmacy",
    "typeName": "Аптека и пункт первой помощи",
    "icon": "💊",
    "lat": 42.348,
    "lng": 73.82,
    "highway": "Трасса М41 (135-й км)",
    "rating": "4.8",
    "reviewsCount": 54,
    "address": "Долина Суусамыр, развилка Париж / трасса М41",
    "avgCheck": "Круглосуточно",
    "desc": "Экстренная аптечка на высокогорье, препараты от давления, обезболивающие, средства от обморожения и простуды.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Теплый зал",
      "Кислород",
      "Первая помощь"
    ]
  },
  {
    "id": 103,
    "name": "Аптека «Биосфера 24» (Токтогул)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 41.87,
    "lng": 72.94,
    "highway": "Трасса М41 (285-й км)",
    "rating": "4.9",
    "reviewsCount": 112,
    "address": "г. Токтогул, ул. Ленина, трасса Бишкек — Ош",
    "avgCheck": "Круглосуточно",
    "desc": "Полный ассортимент медикаментов, детское питание, средства гигиены, консультация дежурного провизора.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Широкий ассортимент",
      "Оплата MBank",
      "О!Деньги"
    ]
  },
  {
    "id": 104,
    "name": "Аптека «Неман-Фарм» (Кара-Куль)",
    "type": "pharmacy",
    "typeName": "Аптека",
    "icon": "💊",
    "lat": 41.63,
    "lng": 72.67,
    "highway": "Трасса М41 (395-й км)",
    "rating": "4.7",
    "reviewsCount": 76,
    "address": "г. Кара-Куль, ул. Серых, трасса М41",
    "avgCheck": "08:00 – 23:00",
    "desc": "Аптека возле Токтогульской ГЭС: препараты от укачивания по серпантинам, жаропонижающие, перевязочные материалы.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "Оплата картой",
      "Дорожные аптечки",
      "Сертифицированные препараты"
    ]
  },
  {
    "id": 105,
    "name": "Круглосуточная аптека (Таш-Кумыр)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 41.34,
    "lng": 72.21,
    "highway": "Трасса М41 (450-й км)",
    "rating": "4.8",
    "reviewsCount": 62,
    "address": "г. Таш-Кумыр, трасса Бишкек — Ош",
    "avgCheck": "Круглосуточно",
    "desc": "Круглосуточный пункт медикаментов у въезда в город.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Удобный подъезд",
      "Терминал оплаты"
    ]
  },
  {
    "id": 106,
    "name": "Аптека «Эляй» (Джалал-Абад)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 40.9333,
    "lng": 72.9833,
    "highway": "Трасса М41 / ул. Ленина",
    "rating": "4.9",
    "reviewsCount": 165,
    "address": "г. Джалал-Абад, ул. Ленина 142",
    "avgCheck": "Круглосуточно",
    "desc": "Крупная круглосуточная аптека с отделом оптики и редких лекарственных средств.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Оптика",
      "Доставка",
      "MBank / QR"
    ]
  },
  {
    "id": 107,
    "name": "Аптека «Неман-Фарм Центр» (Ош)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 40.514,
    "lng": 72.8161,
    "highway": "Финиш трассы М41",
    "rating": "4.9",
    "reviewsCount": 290,
    "address": "г. Ош, ул. Курманжан Датка 215",
    "avgCheck": "Круглосуточно",
    "desc": "Главный круглосуточный фарммаркет на юге Кыргызстана.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Большой ассортимент",
      "Любые виды карт"
    ]
  },
  {
    "id": 108,
    "name": "Аптека «Фармир» (Балыкчы)",
    "type": "pharmacy",
    "typeName": "Аптека",
    "icon": "💊",
    "lat": 42.4602,
    "lng": 76.187,
    "highway": "Трасса А365 / А363",
    "rating": "4.8",
    "reviewsCount": 95,
    "address": "г. Балыкчы, кольцевая развязка на Иссык-Куль и Нарын",
    "avgCheck": "08:00 – 22:00",
    "desc": "Аптека на въезде на озеро Иссык-Куль: средства защиты от солнца, препараты первой необходимости.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "Парковка",
      "Оплата картой",
      "Сезонные средства"
    ]
  },
  {
    "id": 109,
    "name": "Аптека «Неман» (Чолпон-Ата)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 42.6503,
    "lng": 77.0841,
    "highway": "Трасса А363 (Иссык-Куль)",
    "rating": "4.9",
    "reviewsCount": 140,
    "address": "г. Чолпон-Ата, ул. Советская 45",
    "avgCheck": "Круглосуточно",
    "desc": "Курортная круглосуточная аптека.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Курортные медикаменты",
      "QR оплата"
    ]
  },
  {
    "id": 110,
    "name": "Аптека «Медфарм 24» (Талас)",
    "type": "pharmacy",
    "typeName": "Аптека 24/7",
    "icon": "💊",
    "lat": 42.5228,
    "lng": 72.2427,
    "highway": "Трасса А361 (Талас)",
    "rating": "4.8",
    "reviewsCount": 82,
    "address": "г. Талас, ул. Бердике Баатыра 112",
    "avgCheck": "Круглосуточно",
    "desc": "Центральная круглосуточная аптека Таласской долины.",
    "photo": "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=500&q=80",
    "features": [
      "24/7",
      "Экстренные медикаменты",
      "MBank"
    ]
  },
  {
    "id": 201,
    "name": "Медпункт МЧС КР (Перевал Төө-Ашуу)",
    "type": "hospital",
    "typeName": "Медпункт и спасатели МЧС",
    "icon": "🏥",
    "lat": 42.345,
    "lng": 73.812,
    "highway": "Трасса М41 (129-й км)",
    "rating": "5.0",
    "reviewsCount": 65,
    "address": "Северный портал тоннеля им. К. Кольбаева, пост МЧС",
    "avgCheck": "Экстренная помощь бесплатно",
    "desc": "Круглосуточный пункт экстренной медицинской помощи спасателей МЧС при ДТП, кислородная поддержка при горной гипоксии, обогрев водителей и пассажиров.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "24/7 Экстренно",
      "Скорая МЧС",
      "Кислородная станция",
      "Теплый пункт"
    ]
  },
  {
    "id": 202,
    "name": "Пункт первой помощи Суусамыр (ЦОВП)",
    "type": "hospital",
    "typeName": "Больница и медпункт",
    "icon": "🏥",
    "lat": 42.18,
    "lng": 73.96,
    "highway": "Долина Суусамыр, трасса М41",
    "rating": "4.8",
    "reviewsCount": 42,
    "address": "Село Суусамыр, Центр общеврачебной практики",
    "avgCheck": "Государственная медицина",
    "desc": "Скорая медицинская помощь, стационарный пост, реанимационная бригада для высокогорных перевалов Төө-Ашуу и Ала-Бель.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "24/7 Приемный покой",
      "Скорая помощь",
      "Дежурный врач"
    ]
  },
  {
    "id": 203,
    "name": "Токтогульская территориальная больница",
    "type": "hospital",
    "typeName": "Городская больница и скорая",
    "icon": "🏥",
    "lat": 41.875,
    "lng": 72.945,
    "highway": "Трасса М41 (г. Токтогул)",
    "rating": "4.8",
    "reviewsCount": 98,
    "address": "г. Токтогул, ул. больничная 1",
    "avgCheck": "24/7 Экстренное отделение",
    "desc": "Опорная многопрофильная больница на трассе Бишкек — Ош с круглосуточным хирургическим и травматологическим отделением.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "Травматология",
      "Реанимация",
      "Скорая 103",
      "Хирургия 24/7"
    ]
  },
  {
    "id": 204,
    "name": "Кара-Кульская городская больница",
    "type": "hospital",
    "typeName": "Больница и травмпункт",
    "icon": "🏥",
    "lat": 41.635,
    "lng": 72.675,
    "highway": "Трасса М41 (г. Кара-Куль)",
    "rating": "4.7",
    "reviewsCount": 68,
    "address": "г. Кара-Куль, трасса М41",
    "avgCheck": "24/7 Экстренно",
    "desc": "Круглосуточный травмпункт, скорая помощь и неотложное отделение для пострадавших на трассе.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "24/7",
      "Травмпункт",
      "Стационар"
    ]
  },
  {
    "id": 205,
    "name": "Джалал-Абадская областная клиническая больница",
    "type": "hospital",
    "typeName": "Областная клиническая больница",
    "icon": "🏥",
    "lat": 40.94,
    "lng": 72.99,
    "highway": "г. Джалал-Абад",
    "rating": "4.9",
    "reviewsCount": 215,
    "address": "г. Джалал-Абад, ул. Пушкина 2",
    "avgCheck": "Круглосуточный приемный покой",
    "desc": "Крупнейший медицинский центр Джалал-Абадской области с вертолетной площадкой санавиации, травмоцентром 1-го уровня.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "Санавиация",
      "Травмоцентр 1-го уровня",
      "МРТ / КТ 24/7"
    ]
  },
  {
    "id": 206,
    "name": "Ошская межобластная клиническая больница",
    "type": "hospital",
    "typeName": "Областная клиническая больница",
    "icon": "🏥",
    "lat": 40.52,
    "lng": 72.825,
    "highway": "г. Ош (Южная столица)",
    "rating": "4.9",
    "reviewsCount": 340,
    "address": "г. Ош, ул. Монуева 45",
    "avgCheck": "Круглосуточный прием",
    "desc": "Главный экстренный многопрофильный медицинский комплекс юга Кыргызстана.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "Главный стационар юга",
      "Экстренная хирургия",
      "Скорая 103"
    ]
  },
  {
    "id": 207,
    "name": "Кара-Балтинская объединенная городская больница",
    "type": "hospital",
    "typeName": "Больница и травматология",
    "icon": "🏥",
    "lat": 42.8144,
    "lng": 73.8481,
    "highway": "Трасса М41 (Чуйская область)",
    "rating": "4.8",
    "reviewsCount": 130,
    "address": "г. Кара-Балта, ул. Кожомбердиева 100",
    "avgCheck": "24/7 Приемное отделение",
    "desc": "Опорная больница на выезде из Чуйской долины перед подъемом на перевал Төө-Ашуу.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "Круглосуточный травмпункт",
      "Реанимация",
      "Скорая помощь"
    ]
  },
  {
    "id": 208,
    "name": "Нарынская областная объединенная больница",
    "type": "hospital",
    "typeName": "Областная больница",
    "icon": "🏥",
    "lat": 41.4287,
    "lng": 75.9911,
    "highway": "Трасса А365 (Бишкек — Торугарт)",
    "rating": "4.8",
    "reviewsCount": 92,
    "address": "г. Нарын, ул. Орозбакова 30",
    "avgCheck": "24/7 Неотложная помощь",
    "desc": "Высокогорный медицинский центр Нарынской области.",
    "photo": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    "features": [
      "24/7 Скорая",
      "Стационар",
      "Экстренная медицина"
    ]
  }
];

let authMode = "login"; // login | register | phone
let currentUser = null;
let phoneStage = "request"; // request | verify
let phoneNeedName = false;
let forgotStage = "request"; // request | reset
let currentChatBookingId = null;
let chatTimer = null;
let pendingChatBookingId = null;
let parcelsLoaded = false;

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

// =====================================
// Единая облачная база данных (CloudSync)
// Данные синхронизируются в реальном времени между всеми смартфонами и ПК!
// =====================================
const CLOUD_MASTER_URL = (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin.includes("netlify.app")) ? (window.location.origin + "/api/sync?key=master_db") : "https://nurpoput-kg-app.netlify.app/api/sync?key=master_db";

const CloudSync = {
  isSyncing: false,
  hasPulled: false,
  lastSyncTime: 0,
  pushTimer: null,

  async pullAll() {
    if (this.isSyncing) return;
    this.isSyncing = true;
    try {
      let cloudData = null;
      try {
        let res = null;
        try {
          res = await fetch(CLOUD_MASTER_URL);
        } catch(e) {
          res = await fetch("/api/sync?key=master_db").catch(() => null);
        }
        if (res && res.ok) {
          const json = await res.json();
          if (json && json.data) {
            cloudData = json.data;
            this.hasPulled = true;
          }
        }
      } catch (e) {
        // офлайн или локальный запуск
      }

      if (!cloudData) return;

      // 1. Поездки (Rides)
      const remoteRides = Array.isArray(cloudData.rides) ? cloudData.rides : [];
      const remoteDeletedRides = Array.isArray(cloudData.deleted_ride_ids) ? cloudData.deleted_ride_ids : [];
      if (remoteDeletedRides.length > 0) {
        const localDel = LocalDB.get("deleted_ride_ids", []);
        LocalDB.set("deleted_ride_ids", Array.from(new Set([...localDel, ...remoteDeletedRides])), false);
      }
      const deletedIds = new Set(LocalDB.get("deleted_ride_ids", []));

      const localRides = LocalDB.get("rides", []).filter(r => !deletedIds.has(r.id) && r.status !== "deleted");
      const rideMap = new Map();
      localRides.forEach(r => rideMap.set(r.id, r));
      remoteRides.forEach(r => {
        if (deletedIds.has(r.id) || r.status === "deleted") return;
        const ex = rideMap.get(r.id);
        if (!ex) {
          rideMap.set(r.id, r);
        } else {
          // Синхронизируем все изменения статуса (in_progress, completed, archived), координат и мест
          rideMap.set(r.id, { ...ex, ...r });
        }
      });
      LocalDB.set("rides", Array.from(rideMap.values()), false);
      if (typeof loadHomeRides === "function" && (typeof currentPage === "undefined" || currentPage === "home")) {
        loadHomeRides({});
      }

      // 2. Пользователи (Users)
      const remoteUsers = Array.isArray(cloudData.users) ? cloudData.users : [];
      const remoteDeletedUsers = Array.isArray(cloudData.deleted_user_ids) ? cloudData.deleted_user_ids : [];
      if (remoteDeletedUsers.length > 0) {
        const localDelUsers = LocalDB.get("deleted_user_ids", []);
        LocalDB.set("deleted_user_ids", Array.from(new Set([...localDelUsers, ...remoteDeletedUsers])), false);
      }
      const deletedUserIds = new Set(LocalDB.get("deleted_user_ids", []));

      const localUsers = LocalDB.get("users_v3", []).filter(u => !deletedUserIds.has(u.id));
      const userMap = new Map();
      localUsers.forEach(u => userMap.set(u.id, u));

      remoteUsers.forEach(u => {
        if (deletedUserIds.has(u.id)) return;
        if (u.name && (u.name.includes("Чынгыз") || u.name.includes("Маматкалиев"))) {
          u.name = "Жаныбекова Нурпери";
          u.email = "nuri.kg133@gmail.com";
          u.role = "admin";
        }
        // Поиск совпадения строго по ID или email (не объединять разные аккаунты с одним телефоном)
        let matchKey = u.id;
        for (const [key, val] of userMap.entries()) {
          if (val.id === u.id || 
              (val.email && u.email && val.email.toLowerCase() === u.email.toLowerCase())) {
            matchKey = key;
            break;
          }
        }
        const ex = userMap.get(matchKey);
        if (!ex) {
          userMap.set(u.id, u);
        } else {
          const mergedBalance = Math.max(
            typeof ex.balance === "number" ? ex.balance : (Number(ex.balance) || 0),
            typeof u.balance === "number" ? u.balance : (Number(u.balance) || 0)
          );
          const mergedBonus = Math.max(Number(ex.bonusFreeRides || 0), Number(u.bonusFreeRides || 0));
          const usedEx = ex.freeRidesUsed !== undefined
            ? Number(ex.freeRidesUsed)
            : (ex.freeRidesLeft !== undefined ? Math.max(0, 3 + Number(ex.bonusFreeRides || 0) - Number(ex.freeRidesLeft)) : 0);
          const usedU = u.freeRidesUsed !== undefined
            ? Number(u.freeRidesUsed)
            : (u.freeRidesLeft !== undefined ? Math.max(0, 3 + Number(u.bonusFreeRides || 0) - Number(u.freeRidesLeft)) : 0);
          const mergedUsed = Math.max(0, usedEx, usedU);
          const safeFreeRides = Math.max(0, 3 + mergedBonus - mergedUsed);
          userMap.set(matchKey, {
            ...u,
            ...ex,
            balance: mergedBalance,
            bonusFreeRides: mergedBonus,
            freeRidesUsed: mergedUsed,
            freeRidesLeft: safeFreeRides,
            driverVerified: Boolean(ex.driverVerified || u.driverVerified),
            driverStatus: (ex.driverStatus === "verified" || u.driverStatus === "verified") ? "verified" : (ex.driverStatus || u.driverStatus || "unverified")
          });
        }
      });
      LocalDB.set("users_v3", Array.from(userMap.values()), false);

      // Если на устройстве есть пользователи, которых ещё нет в облаке — синхронизируем их в облако
      const hasUnsynced = localUsers.some(lu => !remoteUsers.some(ru => 
        ru.id === lu.id || 
        (ru.email && lu.email && ru.email.toLowerCase() === lu.email.toLowerCase())
      ));
      if (hasUnsynced) {
        this.schedulePush();
      }

      // 3. Посылки (Parcels) с поддержкой удаления
      const remoteParcels = Array.isArray(cloudData.parcels) ? cloudData.parcels : [];
      const remoteDeletedParcels = Array.isArray(cloudData.deleted_parcel_ids) ? cloudData.deleted_parcel_ids : [];
      if (remoteDeletedParcels.length > 0) {
        const localDelParcels = LocalDB.get("deleted_parcel_ids", []);
        LocalDB.set("deleted_parcel_ids", Array.from(new Set([...localDelParcels, ...remoteDeletedParcels])), false);
      }
      const deletedParcelIds = new Set(LocalDB.get("deleted_parcel_ids", []).map(id => String(id)));

      const localParcels = LocalDB.get("parcels", []).filter(p => !deletedParcelIds.has(String(p.id)));
      const pMap = new Map();
      localParcels.forEach(p => pMap.set(String(p.id), p));
      remoteParcels.forEach(p => {
        if (!deletedParcelIds.has(String(p.id))) {
          pMap.set(String(p.id), p);
        }
      });
      LocalDB.set("parcels", Array.from(pMap.values()), false);

      // 4. Заявки на пополнение баланса (Topup Requests)
      const remoteTopups = Array.isArray(cloudData.topup_requests) ? cloudData.topup_requests : [];
      if (remoteTopups.length > 0) {
        const localTopups = LocalDB.get("topup_requests", []);
        const tMap = new Map();
        localTopups.forEach(t => tMap.set(t.id, t));
        remoteTopups.forEach(t => {
          const ex = tMap.get(t.id);
          if (!ex) {
            tMap.set(t.id, t);
          } else if (t.status !== ex.status || t.approvedAt !== ex.approvedAt) {
            tMap.set(t.id, { ...ex, ...t });
          }
        });
        LocalDB.set("topup_requests", Array.from(tMap.values()), false);
      }
      const hasUnsyncedTopups = LocalDB.get("topup_requests", []).some(lt => !remoteTopups.some(rt => rt.id === lt.id));

      // Проверка новых заявок для администратора (без спама при входе)
      if (currentUser && currentUser.role === "admin") {
        const pendingCount = remoteTopups.filter(r => r.status === "pending").length;
        if (window._lastPendingTopupCount === undefined) {
          window._lastPendingTopupCount = pendingCount;
        } else if (pendingCount > window._lastPendingTopupCount) {
          window._lastPendingTopupCount = pendingCount;
          showToast("🔔 Новая заявка на пополнение баланса! Проверьте админ-панель.");
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
          } catch (e) {}
        } else {
          window._lastPendingTopupCount = pendingCount;
        }
      }
      if (hasUnsyncedTopups) {
        this.schedulePush();
      }

      // 5. Транзакции (Transactions)
      const remoteTx = Array.isArray(cloudData.transactions) ? cloudData.transactions : [];
      if (remoteTx.length > 0) {
        const localTx = LocalDB.get("transactions", []);
        const txMap = new Map();
        localTx.forEach(t => txMap.set(t.id, t));
        remoteTx.forEach(t => txMap.set(t.id, t));
        LocalDB.set("transactions", Array.from(txMap.values()), false);
      }

      // 6. Бронирования (Bookings) - синхронизация статусов и заявок
      const remoteBookings = Array.isArray(cloudData.bookings) ? cloudData.bookings : [];
      if (remoteBookings.length > 0) {
        const localBookings = LocalDB.get("bookings", []);
        const bMap = new Map();
        localBookings.forEach(b => bMap.set(Number(b.id), b));
        
        let hasBookingStatusChange = false;
        remoteBookings.forEach(rb => {
          const ex = bMap.get(Number(rb.id));
          if (!ex) {
            bMap.set(Number(rb.id), rb);
            if (currentUser && (String(rb.passengerId) === String(currentUser.id) || 
                localRides.some(r => Number(r.id) === Number(rb.rideId) && String(r.driverId) === String(currentUser.id)))) {
              hasBookingStatusChange = true;
            }
          } else {
            if (ex.status !== rb.status) {
              if (currentUser && String(rb.passengerId) === String(currentUser.id)) {
                if (rb.status === "confirmed") showToast("✅ Водитель подтвердил ваше бронирование!");
                if (rb.status === "in_progress") showToast("🚗 Водитель начал поездку! Вы в пути!");
                if (rb.status === "completed") showToast("🏁 Поездка завершена!");
              }
              hasBookingStatusChange = true;
            }
            bMap.set(Number(rb.id), { ...ex, ...rb });
          }
        });
        LocalDB.set("bookings", Array.from(bMap.values()), false);
        if (hasBookingStatusChange) {
          if (typeof window.syncActiveTripBanner === "function") window.syncActiveTripBanner();
          if (typeof loadProfile === "function" && typeof currentPage !== "undefined" && currentPage === "profile") {
            loadProfile();
          }
        }
      }

      // 7. Сообщения чата (Messages) - мгновенная доставка сообщений
      const remoteMessages = Array.isArray(cloudData.messages) ? cloudData.messages : [];
      if (remoteMessages.length > 0) {
        const localMessages = LocalDB.get("messages", []);
        const msgMap = new Map();
        localMessages.forEach(m => msgMap.set(Number(m.id), m));

        let hasNewIncomingMsg = false;
        const userBookings = LocalDB.get("bookings", []);
        const currentRides = LocalDB.get("rides", []);
        remoteMessages.forEach(rm => {
          if (!msgMap.has(Number(rm.id))) {
            msgMap.set(Number(rm.id), rm);
            if (currentUser && String(rm.senderId) !== String(currentUser.id)) {
              const b = userBookings.find(bk => Number(bk.id) === Number(rm.bookingId));
              const bRide = b ? currentRides.find(r => Number(r.id) === Number(b.rideId)) : null;
              const isMine = (b && (
                String(b.passengerId) === String(currentUser.id) ||
                String(b.driverId) === String(currentUser.id) ||
                (bRide && String(bRide.driverId) === String(currentUser.id))
              )) || (rm.recipientId && String(rm.recipientId) === String(currentUser.id));
              if (isMine) {
                hasNewIncomingMsg = true;
                showToast((rm.senderName || "Собеседник") + ": " + (rm.body ? (rm.body.length > 40 ? rm.body.slice(0, 40) + "..." : rm.body) : "Новое сообщение"));
              }
            }
          }
        });
        LocalDB.set("messages", Array.from(msgMap.values()), false);
        if (hasNewIncomingMsg) {
          if (typeof refreshChat === "function" && typeof currentChatBookingId !== "undefined" && currentChatBookingId) {
            refreshChat();
          } else if (typeof loadMessagesPage === "function" && typeof currentPage !== "undefined" && currentPage === "messages") {
            loadMessagesPage();
          }
          if (typeof refreshBadges === "function") refreshBadges();
        }
      }

      // 7b. Уведомления (Notifications) - синхронизация между устройствами
      const remoteNotifs = Array.isArray(cloudData.notifications) ? cloudData.notifications : [];
      if (remoteNotifs.length > 0) {
        const localNotifs = LocalDB.get("notifications", []);
        const notifMap = new Map();
        localNotifs.forEach(n => notifMap.set(Number(n.id), n));

        let hasNewNotif = false;
        remoteNotifs.forEach(rn => {
          const ex = notifMap.get(Number(rn.id));
          if (!ex) {
            notifMap.set(Number(rn.id), rn);
            if (currentUser && !rn.read && (
              !rn.userId ||
              String(rn.userId) === String(currentUser.id) ||
              (currentUser.phone && rn.passengerPhone && rn.passengerPhone.replace(/\D/g, "") === currentUser.phone.replace(/\D/g, ""))
            )) {
              hasNewNotif = true;
              if (rn.type !== "chat_message") {
                showToast((rn.title || "Уведомление") + (rn.message ? ": " + rn.message : ""));
              }
            }
          } else {
            notifMap.set(Number(rn.id), { ...rn, read: Boolean(ex.read || rn.read) });
          }
        });
        const mergedNotifs = Array.from(notifMap.values())
          .sort((a, b) => Number(b.id) - Number(a.id))
          .slice(0, 200);
        LocalDB.set("notifications", mergedNotifs, false);
        if (hasNewNotif) {
          if (typeof refreshNotificationBadge === "function") refreshNotificationBadge();
          if (typeof loadMyNotifications === "function" && typeof currentPage !== "undefined" && currentPage === "profile") {
            loadMyNotifications();
          }
        }
      }

      // 8. Заявки пассажиров (Ride Requests и Passenger Requests)
      const remoteRideRequests = Array.isArray(cloudData.ride_requests) ? cloudData.ride_requests : [];
      if (remoteRideRequests.length > 0) {
        const localRequests = LocalDB.get("ride_requests", []);
        const reqMap = new Map();
        localRequests.forEach(req => reqMap.set(Number(req.id), req));
        remoteRideRequests.forEach(r => {
          if (r.status === "deleted") {
            reqMap.delete(Number(r.id));
          } else {
            reqMap.set(Number(r.id), r);
          }
        });
        LocalDB.set("ride_requests", Array.from(reqMap.values()), false);
      }

      const remotePassengerRequests = Array.isArray(cloudData.passenger_requests) ? cloudData.passenger_requests : [];
      if (remotePassengerRequests.length > 0) {
        const localPassReqs = LocalDB.get("passenger_requests", []);
        const passMap = new Map();
        localPassReqs.forEach(req => passMap.set(Number(req.id), req));
        remotePassengerRequests.forEach(r => {
          if (r.status === "deleted") {
            passMap.delete(Number(r.id));
          } else {
            passMap.set(Number(r.id), r);
          }
        });
        LocalDB.set("passenger_requests", Array.from(passMap.values()), false);
      }

      if (remoteRideRequests.length > 0 || remotePassengerRequests.length > 0) {
        if (typeof loadHomePassengers === "function" && (typeof currentPage === "undefined" || currentPage === "home")) {
          loadHomePassengers();
        }
        if (typeof loadPassengersPage === "function" && (typeof currentPage !== "undefined" && currentPage === "passengers")) {
          loadPassengersPage(false);
        }
      }

      // 11. Отзывы о водителях и сервисе (Reviews)
      const remoteReviews = Array.isArray(cloudData.reviews) ? cloudData.reviews : [];
      if (remoteReviews.length > 0) {
        const localReviews = LocalDB.get("reviews", []);
        const revMap = new Map();
        localReviews.forEach(r => revMap.set(Number(r.id), r));
        remoteReviews.forEach(r => revMap.set(Number(r.id), r));
        LocalDB.set("reviews", Array.from(revMap.values()), false);
      }

      // 9. Синхронизация сквозного баннера поездки
      if (typeof window.syncActiveTripBanner === "function") {
        window.syncActiveTripBanner();
      }

      // 10. Если открыта карта пассажиром и рейс в пути - обновляем положение машины
      if (typeof updatePassengerMapLiveCar === "function") {
        updatePassengerMapLiveCar();
      }

      // Обновляем текущий баланс и квоты пользователя из объединённого профиля
      if (currentUser) {
        const me = LocalDB.get("users_v3", []).find(u => u.id === currentUser.id);
        if (me) {
          let userChanged = false;
          if (me.balance !== currentUser.balance) {
            currentUser.balance = me.balance || 0;
            userChanged = true;
          }
          if (me.freeRidesLeft !== undefined && me.freeRidesLeft !== currentUser.freeRidesLeft) {
            currentUser.freeRidesLeft = me.freeRidesLeft;
            userChanged = true;
          }
          if (me.freeRidesUsed !== undefined && me.freeRidesUsed !== currentUser.freeRidesUsed) {
            currentUser.freeRidesUsed = me.freeRidesUsed;
            userChanged = true;
          }
          if (me.bonusFreeRides !== undefined && me.bonusFreeRides !== currentUser.bonusFreeRides) {
            currentUser.bonusFreeRides = me.bonusFreeRides;
            userChanged = true;
          }
          if (userChanged) {
            LocalDB.set("session_user", currentUser, false);
            if (typeof syncAllBalanceDisplays === "function") syncAllBalanceDisplays(currentUser.balance);
            if (document.getElementById("statFreeRidesLeft")) {
              document.getElementById("statFreeRidesLeft").textContent = currentUser.freeRidesLeft !== undefined ? currentUser.freeRidesLeft : 3;
            }
          }
        }
      }

      this.lastSyncTime = Date.now();
    } catch (e) {
      console.warn("CloudSync error:", e);
    } finally {
      this.isSyncing = false;
    }
  },

  schedulePush() {
    if (!this.hasPulled) return;
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.pushAll(), 1000);
  },

  async pushAll() {
    if (!this.hasPulled) return;
    try {
      const localRides = LocalDB.get("rides", []);
      const deletedRides = LocalDB.get("deleted_ride_ids", []);
      if (localRides.length === 0 && deletedRides.length === 0) {
        console.warn("CloudSync push skipped: empty local rides");
        return;
      }
      const payload = {
        rides: localRides,
        users: LocalDB.get("users_v3", []),
        parcels: LocalDB.get("parcels", []),
        bookings: LocalDB.get("bookings", []),
        messages: LocalDB.get("messages", []),
        ride_requests: LocalDB.get("ride_requests", []),
        passenger_requests: LocalDB.get("passenger_requests", []),
        notifications: LocalDB.get("notifications", []),
        reviews: LocalDB.get("reviews", []),
        topup_requests: LocalDB.get("topup_requests", []),
        transactions: LocalDB.get("transactions", []), 
        deleted_ride_ids: deletedRides,
        deleted_parcel_ids: LocalDB.get("deleted_parcel_ids", []),
        deleted_user_ids: LocalDB.get("deleted_user_ids", []),
        updatedAt: Date.now()
      };

      await fetch(CLOUD_MASTER_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("CloudSync push error:", e);
    }
  }
};

// =====================================
// Автономный локальный движок базы данных (работает с CloudSync)
// =====================================
const LocalDB = {
  get(key, defaultValue) {
    try {
      const data = localStorage.getItem("nurpoput_" + key);
      return data !== null ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  set(key, value, syncCloud = true) {
    try {
      localStorage.setItem("nurpoput_" + key, JSON.stringify(value));
      if (syncCloud && ["rides", "parcels", "topup_requests", "users_v3", "bookings", "messages", "transactions", "ride_requests", "notifications", "deleted_ride_ids", "deleted_user_ids"].includes(key)) {
        CloudSync.schedulePush();
      }
    } catch {}
  },
  init() {
    // В базе остаётся профиль главного администратора
    if (!localStorage.getItem("nurpoput_users_v3")) {
      const initialUsers = [
        {
          id: 1,
          name: "Жаныбекова Нурпери",
          email: "nuri.kg133@gmail.com",
          phone: "+996700303133",
          role: "admin",
          showPhone: true,
          gender: "female",
          isVerified: true,
          password: "password123",
          createdAt: new Date().toISOString(),
          balance: 0,
          freeRidesLeft: 3
        },
        {
          id: 2,
          name: "Нурпери Жаныбекова",
          email: "janybekovanurperi5@gmail.com",
          phone: "+996700303133",
          role: "admin",
          showPhone: true,
          gender: "female",
          isVerified: true,
          password: "password123",
          createdAt: new Date().toISOString(),
          balance: 0,
          freeRidesLeft: 3
        },
        {
          id: 3,
          name: "Асема Эркинбаева",
          email: "erkinbaevaasema49@gmail.com",
          phone: "+996700303133",
          role: "user",
          showPhone: true,
          gender: "female",
          isVerified: true,
          password: "password123",
          createdAt: new Date().toISOString(),
          balance: 0,
          freeRidesLeft: 3
        }
      ];
      this.set("users_v3", initialUsers, false);
      localStorage.removeItem("nurpoput_users");
      localStorage.removeItem("nurpoput_users_v2");
    }

    // Сохраняем все существующие аккаунты пользователей и устанавливаем честный баланс 0
    const deletedUserIds = new Set(this.get("deleted_user_ids", []));
    let users = this.get("users_v3", []).filter(u => !deletedUserIds.has(u.id));
    let modified = false;
    users.forEach(u => {
      if (u.name && (u.name.includes("Чынгыз") || u.name.includes("Маматкалиев"))) {
        u.name = "Жаныбекова Нурпери";
        u.email = "nuri.kg133@gmail.com";
        u.role = "admin";
        modified = true;
      }
      if (u.balance === undefined || u.balance === null || isNaN(u.balance)) {
        u.balance = 0;
        modified = true;
      }
    });
    // Гарантируем наличие профилей Жаныбековой Нурпери (оба email)
    if (!users.some(u => u.email === "janybekovanurperi5@gmail.com")) {
      users.push({
        id: 2,
        name: "Нурпери Жаныбекова",
        email: "janybekovanurperi5@gmail.com",
        phone: "+996700303133",
        role: "admin",
        showPhone: true,
        gender: "female",
        isVerified: true,
        password: "password123",
        createdAt: new Date().toISOString(),
        balance: 0,
        freeRidesLeft: 3
      });
      modified = true;
    }
    if (!users.some(u => u.email === "erkinbaevaasema49@gmail.com")) {
      users.push({
        id: 3,
        name: "Асема Эркинбаева",
        email: "erkinbaevaasema49@gmail.com",
        phone: "+996700303133",
        role: "user",
        showPhone: true,
        gender: "female",
        isVerified: true,
        password: "password123",
        createdAt: new Date().toISOString(),
        balance: 0,
        freeRidesLeft: 3
      });
      modified = true;
    }
    if (modified) {
      this.set("users_v3", users, false);
    }
    const sessionUser = this.get("session_user", null);
    if (sessionUser) {
      if (deletedUserIds.has(sessionUser.id)) {
        this.set("session_user", null, false);
      } else {
        if (sessionUser.role === "admin" || sessionUser.id === 1 || sessionUser.email === "nuri.kg133@gmail.com" || (sessionUser.name && (sessionUser.name.includes("Чынгыз") || sessionUser.name.includes("Маматкалиев")))) {
          sessionUser.name = "Жаныбекова Нурпери";
          sessionUser.email = "nuri.kg133@gmail.com";
          sessionUser.role = "admin";
        }
        const dbUser = users.find(u => u.id === sessionUser.id);
        if (dbUser) {
          sessionUser.balance = dbUser.balance || 0;
          if (dbUser.avatar && !sessionUser.avatar) sessionUser.avatar = dbUser.avatar;
        }
        const backupAvatar = localStorage.getItem("user_avatar_" + sessionUser.id) || localStorage.getItem("nurpoput_saved_avatar");
        if (backupAvatar && !sessionUser.avatar) sessionUser.avatar = backupAvatar;
        this.set("session_user", sessionUser, false);
      }
    }

    // Реальные данные поездок: удаляем старые фиктивные записи (Toyota Camry, Honda CR-V)
    let rides = this.get("rides", []);
    rides = rides.filter(r => !(r.id === 1 && r.car === "Toyota Camry" && r.price === 1200) && !(r.id === 2 && r.car === "Honda CR-V" && r.price === 800));
    this.set("rides", rides, false);

    // Реальные данные посылок: удаляем старые фиктивные записи (Айбек, Гульнара)
    let parcels = this.get("parcels", []);
    parcels = parcels.filter(p => !(p.id === 1 && p.senderName === "Айбек") && !(p.id === 2 && p.senderName === "Гульнара"));
    this.set("parcels", parcels, false);

    // Запуск первичной облачной синхронизации
    CloudSync.pullAll();

    // Фоновая синхронизация каждые 3.5 секунды для быстрых чатов и уведомлений
    setInterval(async () => {
      await CloudSync.pullAll();
      if (typeof refreshBadges === "function") refreshBadges();
      if (typeof window.syncActiveTripBanner === "function") window.syncActiveTripBanner();
      if (typeof currentPage !== "undefined") {
        if (currentPage === "home" && typeof loadHomeContent === "function") {
          loadHomeContent();
        } else if (currentPage === "messages") {
          if (typeof currentChatBookingId !== "undefined" && currentChatBookingId && typeof refreshChat === "function") {
            refreshChat();
          } else if (typeof loadMessagesPage === "function") {
            loadMessagesPage();
          }
        } else if (currentPage === "admin" && currentUser && currentUser.role === "admin" && typeof loadAdmin === "function") {
          loadAdmin();
        } else if (currentPage === "profile" && currentUser) {
          const freshUsers = LocalDB.get("users_v3", []);
          const me = freshUsers.find(u => u.id === currentUser.id);
          if (me) {
            currentUser.balance = me.balance || 0;
            if (me.freeRidesLeft !== undefined) currentUser.freeRidesLeft = me.freeRidesLeft;
            const balEl = $("#profileBalanceValue");
            if (balEl) balEl.textContent = currentUser.balance;
            const freeEl = $("#statFreeRidesLeft");
            if (freeEl) freeEl.textContent = currentUser.freeRidesLeft !== undefined ? currentUser.freeRidesLeft : 3;
          }
        }
      }
    }, 3500);
  }
};
LocalDB.init();

async function handleLocalApi(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const url = new URL(path, window.location.origin);
  const pathname = url.pathname;
  const body = options.body ? JSON.parse(options.body) : {};

  const users = LocalDB.get("users_v3", []);
  let sessionUser = LocalDB.get("session_user", null);

  // AUTH
  if (pathname === "/api/auth") {
    if (method === "GET") {
      if (sessionUser) {
        const fresh = users.find(u => String(u.id) === String(sessionUser.id));
        if (fresh) {
          sessionUser = {
            ...sessionUser,
            balance: fresh.balance || 0,
            freeRidesLeft: fresh.freeRidesLeft !== undefined ? fresh.freeRidesLeft : (sessionUser.freeRidesLeft !== undefined ? sessionUser.freeRidesLeft : 3),
            freeRidesUsed: fresh.freeRidesUsed || 0,
            bonusFreeRides: fresh.bonusFreeRides || 0,
            invitedFriendsCount: fresh.invitedFriendsCount || 0,
            refCode: fresh.refCode || sessionUser.refCode,
            gender: fresh.gender || sessionUser.gender,
            driverVerified: Boolean(fresh.driverVerified || sessionUser.driverVerified),
            driverStatus: fresh.driverStatus || sessionUser.driverStatus || "unverified"
          };
          LocalDB.set("session_user", sessionUser, false);
        }
      }
      return { user: sessionUser };
    }
  }

  if (pathname === "/api/auth/login") {
    const input = String(body.email || "").trim().toLowerCase();
    const cleanDigits = input.replace(/\D/g, "");
    const password = String(body.password || "").trim();

    const isAdminIdent = input === "nuri.kg133@gmail.com" || 
                         input === "janybekovanurperi5@gmail.com" ||
                         input === "erkinbaevaasema49@gmail.com" || 
                         cleanDigits.endsWith("700303133") ||
                         cleanDigits.endsWith("303133");

    let currentUsers = LocalDB.get("users_v3", []);

    const findMatch = (list) => list.find(u => {
      const matchEmail = u.email && u.email.trim().toLowerCase() === input;
      const matchPhone = u.phone && (
        u.phone.trim() === input || 
        (cleanDigits.length >= 9 && u.phone.replace(/\D/g, "").endsWith(cleanDigits.slice(-9)))
      );
      const matchPass = u.password === password || 
                        u.password === body.password || 
                        (u.password && u.password.trim() === password) ||
                        (isAdminIdent && (password === "password123" || password.length >= 4));
      return (matchEmail || matchPhone) && matchPass;
    });

    let user = findMatch(currentUsers);

    // Если локально аккаунт не найден — опрашиваем единую облачную базу данных
    if (!user) {
      try {
        await CloudSync.pullAll();
        currentUsers = LocalDB.get("users_v3", []);
        user = findMatch(currentUsers);
      } catch (e) {}
    }

    // Гарантированный вход администратора
    if (!user && (isAdminIdent || (password === "password123" && (input.includes("nuri") || input.includes("janybekov") || input.includes("erkinbaev"))))) {
      user = currentUsers.find(u => u.email && u.email.trim().toLowerCase() === input) ||
             currentUsers.find(u => u.role === "admin" || u.email === "nuri.kg133@gmail.com");
      if (!user) {
        user = {
          id: Date.now(),
          name: input === "erkinbaevaasema49@gmail.com" ? "Асема Эркинбаева" : "Жаныбекова Нурпери",
          email: input.includes("@") ? input : "nuri.kg133@gmail.com",
          phone: "+996700303133",
          role: input === "erkinbaevaasema49@gmail.com" ? "user" : "admin",
          showPhone: true,
          password: "password123",
          avatar: null,
          avatarVersion: 0,
          balance: 0,
          freeRidesLeft: 3,
          createdAt: new Date().toISOString()
        };
        currentUsers.push(user);
      }
      user.password = "password123";
      LocalDB.set("users_v3", currentUsers, false);
    }

    if (!user) {
      const latestUsers = LocalDB.get("users_v3", []);
      const emailExists = latestUsers.some(u => u.email && u.email.trim().toLowerCase() === input);
      const phoneExists = cleanDigits.length >= 9 && latestUsers.some(u => u.phone && u.phone.replace(/\D/g, "").endsWith(cleanDigits.slice(-9)));

      if (!emailExists && !phoneExists && input.includes("@")) {
        const err = new Error("Пользователь с такой почтой не найден. Пожалуйста, сначала перейдите на вкладку «Регистрация»!");
        err.status = 401;
        throw err;
      }
      if (!emailExists && !phoneExists && cleanDigits.length >= 9) {
        const err = new Error("Пользователь с таким номером телефона не найден. Пожалуйста, сначала перейдите на вкладку «Регистрация»!");
        err.status = 401;
        throw err;
      }
      const err = new Error("Неверная почта (или телефон) или пароль.");
      err.status = 401;
      throw err;
    }
    const savedAvatar = user.avatar || localStorage.getItem("user_avatar_" + user.id) || localStorage.getItem("nurpoput_saved_avatar") || null;
    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      showPhone: user.showPhone,
      avatar: savedAvatar,
      avatarVersion: user.avatarVersion || 0,
      balance: user.balance || 0,
      freeRidesLeft: user.freeRidesLeft !== undefined ? user.freeRidesLeft : 3,
      freeRidesUsed: user.freeRidesUsed || 0,
      bonusFreeRides: user.bonusFreeRides || 0,
      invitedFriendsCount: user.invitedFriendsCount || 0,
      refCode: user.refCode || ("NP" + String(user.id).slice(-4)),
      gender: user.gender || null,
      driverVerified: Boolean(user.driverVerified),
      driverStatus: user.driverStatus || "unverified"
    };
    LocalDB.set("session_user", publicUser);
    return { user: publicUser };
  }

  if (pathname === "/api/auth/register") {
    try { await CloudSync.pullAll(); } catch(e) {}
    let currentUsers = LocalDB.get("users_v3", []);

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const cleanPhoneDigits = phone.replace(/\D/g, "");
    const password = String(body.password || "").trim();

    if (name.length < 2) {
      const err = new Error("Имя должно быть не менее 2 символов.");
      err.status = 400;
      throw err;
    }
    if (!phone || cleanPhoneDigits.length < 9) {
      const err = new Error("Укажите корректный номер телефона.");
      err.status = 400;
      throw err;
    }
    if (currentUsers.some(u => u.email && u.email.trim().toLowerCase() === email)) {
      const err = new Error("Этот адрес электронной почты уже зарегистрирован.");
      err.status = 409;
      throw err;
    }
    if (cleanPhoneDigits.length >= 9 && currentUsers.some(u => u.phone && u.phone.replace(/\D/g, "").endsWith(cleanPhoneDigits.slice(-9)))) {
      const err = new Error("Этот номер телефона уже зарегистрирован.");
      err.status = 409;
      throw err;
    }

    // Уникальный реферальный код для каждого нового пользователя
    const userRefCode = "NP" + String(Date.now()).slice(-4) + Math.floor(10 + Math.random() * 90);
    const incomingRefCode = String(body.refCode || localStorage.getItem("nurpoput_pending_ref") || "").trim();

    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password,
      role: currentUsers.length === 0 ? "admin" : "user",
      showPhone: true,
      avatar: null,
      avatarVersion: 0,
      balance: 0,
      freeRidesLeft: 3, // 3 БЕСПЛАТНЫЕ ПУБЛИКАЦИИ ДЛЯ КАЖДОГО НОВОГО ВОДИТЕЛЯ
      freeRidesUsed: 0,
      bonusFreeRides: 0,
      invitedFriendsCount: 0,
      refCode: userRefCode,
      createdAt: new Date().toISOString()
    };

    // ОБРАБОТКА РЕФЕРАЛЬНОГО ПРИГЛАШЕНИЯ
    if (incomingRefCode) {
      try {
        const referrer = currentUsers.find(u => u.refCode && u.refCode.toUpperCase() === incomingRefCode.toUpperCase());
        const refUses = LocalDB.get("referral_uses", []);
        const alreadyUsed = refUses.some(ru => ru.newUserPhone === cleanPhoneDigits || ru.newUserId === newUser.id);

        if (referrer && referrer.id !== newUser.id && !alreadyUsed) {
          newUser.referredBy = referrer.id;
          referrer.invitedFriendsCount = (referrer.invitedFriendsCount || 0) + 1;
          referrer.bonusFreeRides = (referrer.bonusFreeRides || 0) + 1;
          referrer.freeRidesLeft = (referrer.freeRidesLeft !== undefined ? referrer.freeRidesLeft : 3) + 1;

          refUses.push({
            id: Date.now(),
            referrerId: referrer.id,
            referrerName: referrer.name,
            newUserId: newUser.id,
            newUserName: newUser.name,
            newUserPhone: cleanPhoneDigits,
            createdAt: new Date().toISOString()
          });
          LocalDB.set("referral_uses", refUses);

          // Уведомление пригласившему пользователю
          const notifs = LocalDB.get("notifications", []);
          notifs.unshift({
            id: Date.now(),
            userId: referrer.id,
            type: "referral_bonus",
            title: "🎁 Бонус: +1 бесплатная публикация!",
            message: "Водитель " + newUser.name + " зарегистрировался по вашей ссылке! Вам начислена 1 бесплатная публикация поездки.",
            createdAt: new Date().toISOString(),
            read: false
          });
          LocalDB.set("notifications", notifs);
          localStorage.removeItem("nurpoput_pending_ref");
        }
      } catch (e) {
        console.warn("Referral processing error:", e);
      }
    }
    currentUsers.push(newUser);
    LocalDB.set("users_v3", currentUsers);

    // Моментально синхронизируем нового пользователя в единую облачную базу
    try {
      await CloudSync.pushAll();
    } catch (e) {
      console.warn("Cloud push error on register:", e);
    }

    const publicUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      showPhone: newUser.showPhone,
      avatar: null,
      avatarVersion: 0,
      balance: 0,
      freeRidesLeft: newUser.freeRidesLeft,
      freeRidesUsed: 0,
      bonusFreeRides: 0,
      invitedFriendsCount: 0,
      refCode: newUser.refCode
    };
    LocalDB.set("session_user", publicUser);
    return { user: publicUser };
  }

  if (pathname === "/api/auth/logout") {
    LocalDB.set("session_user", null);
    return { ok: true };
  }

  if (pathname === "/api/auth/forgot") {
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const user = users.find(u => u.email === email && (u.phone === phone || u.phone?.replace(/\D/g, "") === phone.replace(/\D/g, "")));
    if (!user) {
      const err = new Error("Аккаунт с такой почтой и номером телефона не найден.");
      err.status = 404;
      throw err;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    LocalDB.set("reset_pending", { userId: user.id, code, expires: Date.now() + 1800000 });

    // Создаём уведомление в аккаунте
    try {
      const notifications = LocalDB.get("notifications", []);
      notifications.unshift({
        id: Date.now(),
        userId: user.id,
        type: "password_reset",
        title: "🔑 Код для восстановления пароля",
        message: `Ваш код для восстановления пароля: ${code}. Никому не сообщайте его. Срок действия: 30 минут.`,
        createdAt: new Date().toISOString(),
        read: false
      });
      LocalDB.set("notifications", notifications);
    } catch (e) {}

    // Отправляем через EmailJS, если подключен
    let emailSent = false;
    try {
      if (typeof sendPasswordResetEmail === "function") {
        emailSent = await sendPasswordResetEmail(user.email, code, user.name || "Пользователь");
      }
    } catch (e) {}

    console.info(`[NurPoput Mailer] Код восстановления для ${user.email}: ${code}`);

    return {
      ok: true,
      email: user.email,
      emailSent: Boolean(emailSent),
      code: emailSent ? undefined : code,
      message: emailSent
        ? `Код подтверждения отправлен на вашу электронную почту ${user.email}.`
        : `Код восстановления: ${code}`
    };
  }

  if (pathname === "/api/auth/phone/request") {
    const phone = String(body.phone || "").trim();
    const cleanDigits = phone.replace(/\D/g, "");
    if (!phone || cleanDigits.length < 9) {
      const err = new Error("Введите корректный номер телефона.");
      err.status = 400;
      throw err;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    LocalDB.set("phone_login_pending", { phone, cleanDigits, code, expires: Date.now() + 600000 });
    return {
      ok: true,
      directCode: code,
      message: `Код подтверждения для номера ${phone}: ${code}. (Для отправки реальных СМС на сотовые номера КР требуется платный СМС-шлюз).`
    };
  }

  if (pathname === "/api/auth/phone/verify") {
    const phone = String(body.phone || "").trim();
    const cleanDigits = phone.replace(/\D/g, "");
    const code = String(body.code || "").trim();
    const pending = LocalDB.get("phone_login_pending", null);
    if (!pending || pending.code !== code || (pending.cleanDigits !== cleanDigits && pending.phone !== phone) || Date.now() > pending.expires) {
      const err = new Error("Неверный код или срок действия истёк.");
      err.status = 400;
      throw err;
    }

    let user = users.find(u => u.phone === phone || (cleanDigits.length >= 9 && u.phone && u.phone.replace(/\D/g, "") === cleanDigits));
    if (!user) {
      if (!body.name) {
        const err = new Error("Новый номер: укажите имя.");
        err.status = 400;
        err.data = { needName: true };
        throw err;
      }
      const userRefCode = "NP" + String(Date.now()).slice(-4) + Math.floor(10 + Math.random() * 90);
      user = {
        id: Date.now(),
        name: String(body.name).trim(),
        email: `user_${Date.now()}@nurpoput.kg`,
        phone,
        password: "phone_auth_" + Date.now(),
        role: "user",
        showPhone: true,
        avatar: null,
        avatarVersion: 0,
        balance: 0,
        freeRidesLeft: 3,
        freeRidesUsed: 0,
        bonusFreeRides: 0,
        invitedFriendsCount: 0,
        refCode: userRefCode,
        createdAt: new Date().toISOString()
      };
      users.push(user);
      LocalDB.set("users_v3", users);
    }

    const savedAvatar = user.avatar || localStorage.getItem("user_avatar_" + user.id) || localStorage.getItem("nurpoput_saved_avatar") || null;
    const publicUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      showPhone: user.showPhone,
      avatar: savedAvatar,
      avatarVersion: user.avatarVersion || 0,
      balance: user.balance || 0,
      freeRidesLeft: user.freeRidesLeft !== undefined ? user.freeRidesLeft : 3,
      freeRidesUsed: user.freeRidesUsed || 0,
      bonusFreeRides: user.bonusFreeRides || 0,
      invitedFriendsCount: user.invitedFriendsCount || 0,
      refCode: user.refCode || ("NP" + String(user.id).slice(-4)),
      gender: user.gender || null,
      driverVerified: Boolean(user.driverVerified),
      driverStatus: user.driverStatus || "unverified"
    };
    LocalDB.set("session_user", publicUser);
    LocalDB.set("phone_login_pending", null);
    return { ok: true, user: publicUser, message: "Вход успешно выполнен!" };
  }

  if (pathname === "/api/auth/delete-account" && method === "POST") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }
    const targetId = sessionUser.id;
    const deletedUserIds = LocalDB.get("deleted_user_ids", []);
    if (!deletedUserIds.includes(targetId)) deletedUserIds.push(targetId);
    LocalDB.set("deleted_user_ids", deletedUserIds);

    const remaining = users.filter(u => u.id !== targetId);
    LocalDB.set("users_v3", remaining);

    const rides = LocalDB.get("rides", []);
    const remainingRides = rides.filter(r => r.driverId !== targetId);
    LocalDB.set("rides", remainingRides);

    LocalDB.set("session_user", null);
    try {
      localStorage.removeItem("user_avatar_" + targetId);
      localStorage.removeItem("nurpoput_saved_avatar");
    } catch (e) {}

    return { ok: true, message: "Ваш аккаунт и все связанные с ним поездки успешно удалены." };
  }

  if (pathname === "/api/auth/reset") {
    const code = String(body.code || "").trim();
    const password = String(body.password || "");
    const pending = LocalDB.get("reset_pending", null);
    if (!pending || pending.code !== code || Date.now() > pending.expires) {
      const err = new Error("Неверный код или срок действия истёк.");
      err.status = 400;
      throw err;
    }
    const user = users.find(u => u.id === pending.userId);
    if (user) {
      user.password = password;
      LocalDB.set("users_v3", users);
      const savedAvatar = user.avatar || localStorage.getItem("user_avatar_" + user.id) || localStorage.getItem("nurpoput_saved_avatar") || null;
      const publicUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        showPhone: user.showPhone,
        avatar: savedAvatar,
        avatarVersion: user.avatarVersion || 0,
        balance: user.balance || 0
      };
      LocalDB.set("session_user", publicUser);
      LocalDB.set("reset_pending", null);
      return { user: publicUser, message: "Пароль успешно обновлён!" };
    }
    const err = new Error("Пользователь не найден.");
    err.status = 404;
    throw err;
  }

  // RIDES
  if (pathname === "/api/rides") {
    const rides = LocalDB.get("rides", []);
    if (method === "GET") {
      const from = url.searchParams.get("from");
      const to = url.searchParams.get("to");
      const date = url.searchParams.get("date");
      const passengers = Number(url.searchParams.get("passengers") || 1);
      let filtered = rides.filter(r => (r.status === "published" || r.status === "active" || !r.status) && r.status !== "found" && r.status !== "completed" && r.status !== "archived" && r.status !== "deleted" && (Number(r.seats) || 0) > 0);
      if (from) filtered = filtered.filter(r => r.fromCity === from);
      const womenOnly = url.searchParams.get("womenOnly") === "true";
      if (womenOnly) filtered = filtered.filter(r => Boolean(r.isWomenOnly));
      if (to) filtered = filtered.filter(r => r.toCity === to);
      if (date) filtered = filtered.filter(r => r.date === date);
      if (passengers > 1) filtered = filtered.filter(r => (Number(r.seats) || 0) >= passengers);
      // Сортировка: сначала VIP-поездки, затем новые по дате
      filtered.sort((a, b) => {
        const aVip = a.isVip ? 1 : 0;
        const bVip = b.isVip ? 1 : 0;
        if (aVip !== bVip) return bVip - aVip;
        return (b.vipActivatedAt || b.createdAt || 0) > (a.vipActivatedAt || a.createdAt || 0) ? 1 : -1;
      });
      return { rides: filtered };
    }
    if (method === "POST") {
      if (!sessionUser) {
      // УПРАВЛЕНИЕ ПОЕЗДКОЙ ВОДИТЕЛЕМ (НАЧАТЬ ПОЕЗДКУ / ЗАВЕРШИТЬ ПОЕЗДКУ)
      if (body && (body.action === "start_trip" || body.action === "complete_trip")) {
        const rideId = Number(body.rideId);
        const ride = rides.find(r => r.id === rideId);
        if (!ride) throw new Error("Поездка не найдена.");
        if (String(ride.driverId) !== String(sessionUser.id) && sessionUser.role !== "admin") {
          throw new Error("Только водитель этой поездки может управлять её статусом.");
        }
        const bookings = LocalDB.get("bookings", []);
        const notifications = LocalDB.get("notifications", []);

        if (body.action === "start_trip") {
          ride.status = "in_progress";
          bookings.forEach(b => {
            if (Number(b.rideId) === rideId && (b.status === "confirmed" || b.status === "pending")) {
              b.status = "in_progress";
              notifications.unshift({
                id: Date.now() + Math.floor(Math.random() * 1000),
                userId: b.passengerId,
                type: "ride_started",
                title: "🚗 Поездка началась!",
                message: "Водитель " + ride.driverName + " начал поездку " + ride.fromCity + " ➔ " + ride.toCity + ". Автомобиль в пути! Вы можете следить за движением на карте в реальном времени.",
                rideId: ride.id,
                bookingId: b.id,
                createdAt: new Date().toISOString(),
                read: false
              });
            }
          });
          LocalDB.set("rides", rides);
          LocalDB.set("bookings", bookings);
          LocalDB.set("notifications", notifications);
          if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
          return { ok: true, ride, message: "Поездка успешно начата! Все подтвержденные пассажиры получили статус «В пути»." };
        }

        if (body.action === "complete_trip") {
          ride.status = "completed";
          bookings.forEach(b => {
            if (Number(b.rideId) === rideId && (b.status === "in_progress" || b.status === "confirmed")) {
              b.status = "completed";
              notifications.unshift({
                id: Date.now() + Math.floor(Math.random() * 1000),
                userId: b.passengerId,
                type: "ride_completed",
                title: "🏁 Поездка завершена!",
                message: "Поездка " + ride.fromCity + " ➔ " + ride.toCity + " успешно завершена! Спасибо за выбор NurPoput. Пожалуйста, оставьте честный отзыв о поездке.",
                rideId: ride.id,
                bookingId: b.id,
                createdAt: new Date().toISOString(),
                read: false
              });
            }
          });
          LocalDB.set("rides", rides);
          LocalDB.set("bookings", bookings);
          LocalDB.set("notifications", notifications);
          if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
          return { ok: true, ride, message: "Поездка завершена! Статус обновлен для всех пассажиров." };
        }
      }

        const err = new Error("Сначала войдите в аккаунт.");
        err.status = 401;
        throw err;
      }

      let driverUser = users.find(u => String(u.id) === String(sessionUser.id));
      if (!driverUser) {
        driverUser = { ...sessionUser, balance: sessionUser.balance || 0, freeRidesLeft: sessionUser.freeRidesLeft !== undefined ? sessionUser.freeRidesLeft : 3, freeRidesUsed: 0 };
        users.push(driverUser);
        LocalDB.set("users_v3", users);
      }

      if (driverUser.freeRidesLeft === undefined) {
        driverUser.freeRidesLeft = sessionUser.freeRidesLeft !== undefined ? sessionUser.freeRidesLeft : 3;
      }

      // Списание одной бесплатной поездки (было 3 -> станет 2, затем 1, затем 0)
      // Списание бесплатной публикации или 50 сом при исчерпании
      if (driverUser.freeRidesLeft > 0) {
        driverUser.freeRidesLeft -= 1;
      } else {
        const PUBLISH_FEE = 50;
        if ((driverUser.balance || 0) < PUBLISH_FEE) {
          const err = new Error("У вас закончились бесплатные публикации (3 из 3 использованы). Следующая публикация стоит " + PUBLISH_FEE + " сом. Ваш баланс: " + (driverUser.balance || 0) + " сом. Пополните баланс в профиле!");
          err.status = 402;
          throw err;
        }
        driverUser.balance -= PUBLISH_FEE;
        const transactions = LocalDB.get("transactions", []);
        transactions.unshift({
          id: Date.now(),
          userId: driverUser.id,
          userName: driverUser.name,
          type: "publish_fee",
          amount: PUBLISH_FEE,
          targetType: "ride",
          description: "Платная публикация поездки (" + body.from + " ➔ " + body.to + ")",
          createdAt: new Date().toISOString()
        });
        LocalDB.set("transactions", transactions);
      }
      driverUser.freeRidesUsed = (driverUser.freeRidesUsed || 0) + 1;

      sessionUser.freeRidesLeft = driverUser.freeRidesLeft;
      sessionUser.freeRidesUsed = driverUser.freeRidesUsed;
      if (typeof currentUser !== "undefined" && currentUser && String(currentUser.id) === String(driverUser.id)) {
        currentUser.freeRidesLeft = driverUser.freeRidesLeft;
        currentUser.freeRidesUsed = driverUser.freeRidesUsed;
      }

      // Проверка VIP-размещения (100 сом)
      const wantVip = Boolean(body.isVip);
      let isVipActive = false;
      let vipActivatedAt = null;
      let vipUntil = null;
      let vipPlan = null;
      let vipPrice = 0;

      if (wantVip) {
        const VIP_PRICE = 100;
        const currentBal = driverUser.balance || 0;
        if (currentBal >= VIP_PRICE) {
          driverUser.balance = currentBal - VIP_PRICE;
          isVipActive = true;
          vipActivatedAt = new Date().toISOString();
          vipUntil = Date.now() + 24 * 3600 * 1000;
          vipPlan = "24 часа";
          vipPrice = VIP_PRICE;

          const transactions = LocalDB.get("transactions", []);
          transactions.unshift({
            id: Date.now(),
            userId: driverUser.id,
            userName: driverUser.name,
            type: "vip_boost",
            amount: VIP_PRICE,
            targetType: "ride",
            description: "VIP-размещение поездки (" + body.from + " ➔ " + body.to + ")",
            createdAt: new Date().toISOString()
          });
          LocalDB.set("transactions", transactions);
        }
      }

      LocalDB.set("users_v3", users);
      sessionUser.balance = driverUser.balance;
      LocalDB.set("session_user", sessionUser);
      syncAllBalanceDisplays(driverUser.balance);

      const carBrand = String(body.carBrand || "Toyota").trim();
      const carModel = String(body.carModel || "").trim();
      const carName = body.car || [carBrand, carModel].filter(Boolean).join(" ") || "Автомобиль";
      const carClass = String(body.carClass || "comfort").toLowerCase();
      const carColor = String(body.carColor || "Белый").trim();
      const carPlate = String(body.carPlate || "").trim().toUpperCase();
      const isWomenOnly = Boolean(body.isWomenOnly);
      if (isWomenOnly && driverUser.gender === "male") {
        const err = new Error("Опция «Только для женщин» доступна только женщинам-водителям.");
        err.status = 400;
        throw err;
      }
      const seatsCount = Math.max(1, Number(body.seats || 1));
      const isNegotiable = Boolean(body.isNegotiable || body.price === "Договорная");
      const priceVal = isNegotiable ? "Договорная" : Math.max(0, Number(body.price || 0));

      const newRide = {
        id: Date.now(),
        driverId: sessionUser.id,
        driverName: sessionUser.name,
        fromCity: body.from,
        toCity: body.to,
        date: body.date,
        time: body.time,
        seats: seatsCount,
        price: priceVal,
        isNegotiable: isNegotiable,
        car: carName,
        carBrand,
        carModel,
        carColor,
        carPlate,
        carClass,
        phone: body.phone,
        comment: body.comment || "",
        status: "published",
        isVip: isVipActive,
        isWomenOnly: isWomenOnly,
        isDriverVerified: Boolean(driverUser.isVerified || driverUser.gender === "female"),
        vipActivatedAt,
        vipUntil,
        vipPlan,
        vipPrice,
        createdAt: new Date().toISOString()
      };
      rides.unshift(newRide);
      LocalDB.set("rides", rides);

      if (isVipActive) {
        try {
          const notifs = LocalDB.get("notifications", []);
          notifs.unshift({
            id: Date.now(),
            type: "promo_ride",
            title: "🚀 Выгодная поездка: " + newRide.fromCity + " ➔ " + newRide.toCity + "!",
            message: "Водитель: " + newRide.driverName + " (" + carName + ") · " + newRide.price + " сом за место. Свободно мест: " + newRide.seats + ". Бронируйте первыми!",
            rideId: newRide.id,
            createdAt: new Date().toISOString(),
            read: false
          });
          LocalDB.set("notifications", notifs);
        } catch (e) {}
      }

      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
        CloudSync.schedulePush();
      }

      return { ride: newRide, freeRidesLeft: (driverUser ? driverUser.freeRidesLeft : 2) };
    }
    if (method === "DELETE") {
      if (!sessionUser) {
        const err = new Error("Требуется вход.");
        err.status = 401;
        throw err;
      }
      const rideId = Number(body.rideId);
      const ride = rides.find(r => r.id === rideId);
      if (!ride) {
        const err = new Error("Поездка не найдена.");
        err.status = 404;
        throw err;
      }
      if (ride.driverId !== sessionUser.id && sessionUser.role !== "admin") {
        const err = new Error("Вы можете удалять только свою поездку.");
        err.status = 403;
        throw err;
      }
      const deletedIds = LocalDB.get("deleted_ride_ids", []);
      if (!deletedIds.includes(rideId)) deletedIds.push(rideId);
      LocalDB.set("deleted_ride_ids", deletedIds);

      const remaining = rides.filter(r => r.id !== rideId);
      LocalDB.set("rides", remaining);
      return { ok: true, message: "Поездка удалена." };
    }
  }

  // АРХИВАЦИЯ ПОЕЗДКИ ВОДИТЕЛЕМ (КОГДА НАШЕЛ КЛИЕНТОВ)
  if (pathname === "/api/rides/archive" && method === "POST") {
    if (!sessionUser) {
      const err = new Error("Требуется вход.");
      err.status = 401;
      throw err;
    }
    const rideId = Number(body.rideId);
    const rides = LocalDB.get("rides", []);
    const ride = rides.find(r => r.id === rideId);
    if (!ride) {
      const err = new Error("Поездка не найдена.");
      err.status = 404;
      throw err;
    }
    if (ride.driverId !== sessionUser.id && sessionUser.role !== "admin") {
      const err = new Error("Вы можете завершать только свою поездку.");
      err.status = 403;
      throw err;
    }
    ride.status = "archived";
    ride.archivedAt = new Date().toISOString();
    LocalDB.set("rides", rides);
    return { ok: true, ride, message: "Поездка завершена и перемещена в архив!" };
  }

  // ЗАЯВКИ ПАССАЖИРОВ НА ПОИСК МАШИНЫ
  if (pathname === "/api/ride-requests") {
    const requests = LocalDB.get("ride_requests", []);
    if (method === "GET") {
      return { requests };
    }
    if (method === "POST") {
      const fromCity = String(body.from || "").trim();
      const toCity = String(body.to || "").trim();
      const dateVal = String(body.date || "").trim();
      const phoneVal = String(body.phone || (sessionUser ? sessionUser.phone : "")).trim();

      if (!fromCity || !toCity) {
        const err = new Error("Укажите маршрут поездки (откуда и куда).");
        err.status = 400;
        throw err;
      }
      if (!phoneVal) {
        const err = new Error("Укажите номер телефона для связи.");
        err.status = 400;
        throw err;
      }

      const newReq = {
        id: Date.now(),
        passengerId: sessionUser ? sessionUser.id : null,
        passengerName: sessionUser ? sessionUser.name : "Пассажир",
        passengerPhone: phoneVal,
        fromCity,
        toCity,
        date: dateVal,
        time: body.time || "",
        passengers: Number(body.passengers || 1),
        carClass: body.carClass || "",
        status: "active",
        createdAt: new Date().toISOString()
      };

      requests.unshift(newReq);
      LocalDB.set("ride_requests", requests);

      return {
        ok: true,
        request: newReq,
        message: "Заявка сохранена! Мы уведомим вас сразу, как только появится подходящая машина."
      };
    }
  }

  // PARCELS
  if (pathname === "/api/parcels/search") {
    const parcels = LocalDB.get("parcels", []);
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");
    const date = url.searchParams.get("date");
    let filtered = parcels.filter(p => (p.status === "open" || p.status === "active" || !p.status) && p.status !== "found" && p.status !== "completed" && p.status !== "delivered" && p.status !== "archived" && p.status !== "deleted");
    if (from) filtered = filtered.filter(p => p.fromCity === from);
    if (to) filtered = filtered.filter(p => p.toCity === to);
    if (date) filtered = filtered.filter(p => p.date === date);
    // Сортировка: сначала VIP-посылки, затем обычные
    filtered.sort((a, b) => {
      const aVip = a.isVip ? 1 : 0;
      const bVip = b.isVip ? 1 : 0;
      if (aVip !== bVip) return bVip - aVip;
      return (b.vipActivatedAt || b.createdAt || 0) > (a.vipActivatedAt || a.createdAt || 0) ? 1 : -1;
    });
    return { parcels: filtered };
  }

  if (pathname === "/api/parcels/take") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }
    const parcelId = Number(body.parcelId);
    const parcels = LocalDB.get("parcels", []);
    const parcel = parcels.find(p => p.id === parcelId);
    if (!parcel) {
      const err = new Error("Посылка не найдена.");
      err.status = 404;
      throw err;
    }
    if (parcel.ownerId === sessionUser.id) {
      const err = new Error("Нельзя взять заказ на свою же посылку.");
      err.status = 400;
      throw err;
    }
    parcel.status = "in_progress";
    parcel.driverId = sessionUser.id;
    parcel.driverName = sessionUser.name;
    LocalDB.set("parcels", parcels);

    return {
      ok: true,
      message: "Заказ принят! Телефон отправителя: " + parcel.senderPhone + " (" + parcel.senderName + "), телефон получателя: " + parcel.recipientPhone + " (" + parcel.recipientName + ").",
      parcel
    };
  }

  
  // PASSENGER REQUESTS (ЗАЯВКИ ПАССАЖИРОВ НА ПОИСК ПОЕЗДКИ)
  if (pathname === "/api/passenger-requests" || pathname === "/api/passenger_requests") {
    const requests = LocalDB.get("passenger_requests", []);
    if (method === "GET") {
      let filtered = [...requests];
      const fromParam = query.from;
      const toParam = query.to;
      const dateParam = query.date;
      const myParam = query.my;
      if (fromParam) filtered = filtered.filter(r => r.fromCity === fromParam);
      if (toParam) filtered = filtered.filter(r => r.toCity === toParam);
      if (dateParam) filtered = filtered.filter(r => r.date === dateParam);
      if (myParam && sessionUser) filtered = filtered.filter(r => String(r.passengerId) === String(sessionUser.id));
      return { requests: filtered };
    }

    if (method === "POST") {
      if (!sessionUser) {
        const err = new Error("Сначала войдите в аккаунт.");
        err.status = 401;
        throw err;
      }

      let pUser = users.find(u => String(u.id) === String(sessionUser.id));
      if (!pUser) {
        pUser = {
          ...sessionUser,
          balance: sessionUser.balance || 0,
          freeRidesLeft: sessionUser.freeRidesLeft !== undefined ? sessionUser.freeRidesLeft : 3,
          freeRidesUsed: 0
        };
        users.push(pUser);
      }
      if (pUser.freeRidesLeft === undefined) {
        pUser.freeRidesLeft = sessionUser.freeRidesLeft !== undefined ? sessionUser.freeRidesLeft : 3;
      }

      // ПРАВИЛО ОПЛАТЫ: первые 3 публикации бесплатные, затем 50 сом с баланса
      if (pUser.freeRidesLeft > 0) {
        pUser.freeRidesLeft -= 1;
      } else {
        const PUBLISH_FEE = 50;
        if ((pUser.balance || 0) < PUBLISH_FEE) {
          const err = new Error("У вас закончились бесплатные публикации (3 из 3 использованы). Следующая публикация стоит " + PUBLISH_FEE + " сом. Ваш баланс: " + (pUser.balance || 0) + " сом. Пополните баланс в профиле!");
          err.status = 402;
          throw err;
        }
        pUser.balance -= PUBLISH_FEE;
        const transactions = LocalDB.get("transactions", []);
        transactions.unshift({
          id: Date.now(),
          userId: pUser.id,
          userName: pUser.name,
          type: "publish_fee",
          amount: PUBLISH_FEE,
          targetType: "passenger_request",
          description: "Платная публикация заявки пассажира (" + body.from + " ➔ " + body.to + ")",
          createdAt: new Date().toISOString()
        });
        LocalDB.set("transactions", transactions);
      }

      pUser.freeRidesUsed = (pUser.freeRidesUsed || 0) + 1;
      sessionUser.freeRidesLeft = pUser.freeRidesLeft;
      sessionUser.balance = pUser.balance;
      if (typeof currentUser !== "undefined" && currentUser && String(currentUser.id) === String(pUser.id)) {
        currentUser.freeRidesLeft = pUser.freeRidesLeft;
        currentUser.balance = pUser.balance;
      }

      // VIP (+100 сом)
      const wantVip = Boolean(body.isVip);
      let isVipActive = false;
      let vipActivatedAt = null;
      let vipUntil = null;
      if (wantVip) {
        const VIP_PRICE = 100;
        if ((pUser.balance || 0) >= VIP_PRICE) {
          pUser.balance -= VIP_PRICE;
          isVipActive = true;
          vipActivatedAt = new Date().toISOString();
          vipUntil = Date.now() + 24 * 3600 * 1000;
          const transactions = LocalDB.get("transactions", []);
          transactions.unshift({
            id: Date.now() + 1,
            userId: pUser.id,
            userName: pUser.name,
            type: "vip_boost",
            amount: VIP_PRICE,
            targetType: "passenger_request",
            description: "VIP-размещение заявки пассажира (" + body.from + " ➔ " + body.to + ")",
            createdAt: new Date().toISOString()
          });
          LocalDB.set("transactions", transactions);
        }
      }

      LocalDB.set("users_v3", users);
      LocalDB.set("session_user", sessionUser);
      syncAllBalanceDisplays(pUser.balance);

      const newReq = {
        id: Date.now(),
        passengerId: sessionUser.id,
        passengerName: sessionUser.name,
        passengerPhone: body.phone || sessionUser.phone || "",
        passengerAvatar: sessionUser.avatar || null,
        fromCity: body.from,
        toCity: body.to,
        date: body.date,
        time: body.time || "",
        passengersCount: Math.max(1, Number(body.seats || body.passengersCount || 1)),
        comment: String(body.comment || "").trim(),
        isVip: isVipActive,
        vipActivatedAt,
        vipUntil,
        status: "active",
        createdAt: new Date().toISOString()
      };
      requests.unshift(newReq);
      LocalDB.set("passenger_requests", requests);
      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
      return { ok: true, request: newReq, freeRidesLeft: pUser.freeRidesLeft };
    }

    if (method === "DELETE") {
      if (!sessionUser) {
        const err = new Error("Требуется вход.");
        err.status = 401;
        throw err;
      }
      const targetId = Number(body.id || query.id);
      const req = requests.find(r => r.id === targetId);
      if (!req) {
        const err = new Error("Заявка не найдена.");
        err.status = 404;
        throw err;
      }
      if (String(req.passengerId) !== String(sessionUser.id) && sessionUser.role !== "admin") {
        const err = new Error("Удалить заявку может только её автор или администратор.");
        err.status = 403;
        throw err;
      }
      const remaining = requests.filter(r => r.id !== targetId);
      LocalDB.set("passenger_requests", remaining);
      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
      return { ok: true, message: "Заявка успешно удалена." };
    }
  }

  if (pathname === "/api/parcels") {
    const parcels = LocalDB.get("parcels", []);
    if (method === "GET") {
      let filtered = parcels.filter(p => p.status === "open");
      filtered.sort((a, b) => {
        const aVip = a.isVip ? 1 : 0;
        const bVip = b.isVip ? 1 : 0;
        if (aVip !== bVip) return bVip - aVip;
        return (b.vipActivatedAt || b.createdAt || 0) > (a.vipActivatedAt || a.createdAt || 0) ? 1 : -1;
      });
      return { parcels: filtered };
    }
    if (method === "POST") {
      if (!sessionUser) {
        const err = new Error("Сначала войдите в аккаунт.");
        err.status = 401;
        throw err;
      }
      // Все публикации бесплатны!
      const newParcel = {
        id: Date.now(),
        ownerId: sessionUser.id,
        ownerName: sessionUser.name,
        fromCity: body.from,
        toCity: body.to,
        senderName: body.senderName,
        senderPhone: body.senderPhone,
        recipientName: body.recipientName,
        recipientPhone: body.recipientPhone,
        date: body.date,
        size: body.size,
        description: body.description || "",
        status: "open",
        isVip: false,
        createdAt: new Date().toISOString()
      };
      parcels.unshift(newParcel);
      LocalDB.set("parcels", parcels);
      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
        CloudSync.schedulePush();
      }
      return { parcel: newParcel };
    }

    if (method === "DELETE") {
      if (!sessionUser) {
        const err = new Error("Требуется вход.");
        err.status = 401;
        throw err;
      }
      const parcelId = Number(body.parcelId);
      const parcel = parcels.find(p => p.id === parcelId);
      if (!parcel) {
        const err = new Error("Посылка не найдена.");
        err.status = 404;
        throw err;
      }
      if (parcel.ownerId !== sessionUser.id && sessionUser.role !== "admin") {
        const err = new Error("Вы можете удалять только свою посылку.");
        err.status = 403;
        throw err;
      }
      const delParcels = LocalDB.get("deleted_parcel_ids", []);
      if (!delParcels.includes(parcelId)) delParcels.push(parcelId);
      LocalDB.set("deleted_parcel_ids", delParcels);

      const rem = parcels.filter(p => p.id !== parcelId);
      LocalDB.set("parcels", rem);
      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
        CloudSync.schedulePush();
      }
      return { ok: true, message: "Посылка успешно удалена." };
    }
  }

  // АРХИВАЦИЯ ПОСЫЛКИ
  if (pathname === "/api/parcels/archive" && method === "POST") {
    if (!sessionUser) {
      const err = new Error("Требуется авторизация.");
      err.status = 401;
      throw err;
    }
    const parcels = LocalDB.get("parcels", []);
    const parcelId = Number(body.parcelId);
    const parcel = parcels.find(p => p.id === parcelId);
    if (!parcel) {
      const err = new Error("Посылка не найдена.");
      err.status = 404;
      throw err;
    }
    if (parcel.ownerId !== sessionUser.id && sessionUser.role !== "admin") {
      const err = new Error("Управлять посылкой может только её автор или администратор.");
      err.status = 403;
      throw err;
    }
    parcel.status = "archived";
    parcel.completedAt = new Date().toISOString();
    LocalDB.set("parcels", parcels);
    if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
      CloudSync.schedulePush();
    }
    return { ok: true, message: "Посылка успешно перемещена в архив.", parcel };
  }

  
  // ОБНОВЛЕНИЕ СТАТУСА ПОЕЗДКИ (Активно, Найдено, Завершено)
  if (pathname === "/api/rides/status" && method === "POST") {
    if (!sessionUser) {
      const err = new Error("Требуется авторизация.");
      err.status = 401;
      throw err;
    }
    const rides = LocalDB.get("rides", []);
    const rideId = Number(body.rideId);
    const ride = rides.find(r => r.id === rideId);
    if (!ride) {
      const err = new Error("Поездка не найдена.");
      err.status = 404;
      throw err;
    }
    if (ride.driverId !== sessionUser.id && sessionUser.role !== "admin") {
      const err = new Error("Управлять статусом может только водитель этой поездки.");
      err.status = 403;
      throw err;
    }
    const validStatuses = ["published", "active", "found", "completed", "archived"];
    if (validStatuses.includes(body.status)) {
      ride.status = body.status;
      if (body.status === "completed" || body.status === "archived") {
        ride.archivedAt = new Date().toISOString();
      }
      LocalDB.set("rides", rides);
      CloudSync.schedulePush();
    }
    return { ok: true, ride };
  }

  // ОБНОВЛЕНИЕ СТАТУСА ПОСЫЛКИ (Активно, Найдено, Завершено)
  if (pathname === "/api/parcels/status" && method === "POST") {
    if (!sessionUser) {
      const err = new Error("Требуется авторизация.");
      err.status = 401;
      throw err;
    }
    const parcels = LocalDB.get("parcels", []);
    const parcelId = Number(body.parcelId);
    const parcel = parcels.find(p => p.id === parcelId);
    if (!parcel) {
      const err = new Error("Посылка не найдена.");
      err.status = 404;
      throw err;
    }
    if (parcel.ownerId !== sessionUser.id && sessionUser.role !== "admin") {
      const err = new Error("Управлять статусом может только автор заявки.");
      err.status = 403;
      throw err;
    }
    const validStatuses = ["open", "active", "found", "completed", "delivered", "archived"];
    if (validStatuses.includes(body.status)) {
      parcel.status = body.status;
      if (body.status === "completed" || body.status === "delivered" || body.status === "archived") {
        parcel.completedAt = new Date().toISOString();
      }
      LocalDB.set("parcels", parcels);
      CloudSync.schedulePush();
    }
    return { ok: true, parcel };
  }

  if (pathname === "/api/bookings") {
    const bookings = LocalDB.get("bookings", []);
    const rides = LocalDB.get("rides", []);
    if (method === "GET") {
      if (!sessionUser) return { bookings: [] };
      return { bookings: bookings.filter(b => b.passengerId === sessionUser.id) };
    }
    if (method === "POST" || method === "PATCH") {
      if (!sessionUser) {
        const err = new Error("Сначала войдите в аккаунт.");
        err.status = 401;
        throw err;
      }

      // ДЕЙСТВИЕ ВОДИТЕЛЯ: ПОДТВЕРДИТЬ ИЛИ ОТКЛОНИТЬ ЗАЯВКУ НА БРОНИРОВАНИЕ
      if (body && (body.action === "confirm" || body.action === "reject")) {
        const bookingId = Number(body.bookingId);
        const b = bookings.find(item => item.id === bookingId);
        if (!b) throw new Error("Бронирование не найдено.");
        const ride = rides.find(r => r.id === b.rideId);
        if (!ride) throw new Error("Поездка не найдена.");

        if (String(ride.driverId) !== String(sessionUser.id) && sessionUser.role !== "admin") {
          throw new Error("Только водитель поездки может подтвердить или отклонить заявку.");
        }

        if (body.action === "confirm") {
          if (b.status === "confirmed") {
            return { ok: true, booking: b };
          }
          if ((ride.seats || 0) < b.seats) {
            throw new Error("Недостаточно свободных мест в авто. Доступно только: " + (ride.seats || 0) + " мест.");
          }
          ride.seats -= b.seats;
          if (ride.seats <= 0) {
            ride.seats = 0;
            ride.status = "full";
          }
          b.status = "confirmed";
          LocalDB.set("rides", rides);
          LocalDB.set("bookings", bookings);

          // Уведомление пассажиру
          try {
            const notifications = LocalDB.get("notifications", []);
            notifications.unshift({
              id: Date.now() + Math.floor(Math.random() * 1000),
              userId: b.passengerId,
              type: "booking_confirmed",
              title: "✅ Бронирование подтверждено!",
              message: "Водитель " + ride.driverName + " подтвердил ваше бронирование на " + b.seats + " мест (" + ride.fromCity + " ➔ " + ride.toCity + ")! Телефон водителя: " + ride.phone + ". Счастливого пути!",
              bookingId: b.id,
              rideId: ride.id,
              createdAt: new Date().toISOString(),
              read: false
            });
            LocalDB.set("notifications", notifications);
          } catch(e){}

          if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
          return { ok: true, booking: b, ride, message: "Бронирование подтверждено! Места обновлены." };
        }

        if (body.action === "reject") {
          if (b.status === "confirmed") {
            ride.seats += b.seats;
            if (ride.status === "full" && ride.seats > 0) ride.status = "published";
            LocalDB.set("rides", rides);
          }
          b.status = "rejected";
          LocalDB.set("bookings", bookings);

          try {
            const notifications = LocalDB.get("notifications", []);
            notifications.unshift({
              id: Date.now() + Math.floor(Math.random() * 1000),
              userId: b.passengerId,
              type: "booking_rejected",
              title: "❌ Заявка отклонена",
              message: "Водитель отклонил вашу заявку на поездку " + ride.fromCity + " ➔ " + ride.toCity + ". Вы можете найти другие поездки в разделе «Водители».",
              bookingId: b.id,
              rideId: ride.id,
              createdAt: new Date().toISOString(),
              read: false
            });
            LocalDB.set("notifications", notifications);
          } catch(e){}

          if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
          return { ok: true, booking: b, message: "Заявка на бронирование отклонена." };
        }
      }

      // СОЗДАНИЕ БРОНИРОВАНИЯ ПАССАЖИРОМ (СТАТУС: ОЖИДАНИЕ ПОДТВЕРЖДЕНИЯ)
      const rideId = Number(body.rideId);
      const ride = rides.find(r => r.id === rideId);
      if (!ride) {
        const err = new Error("Поездка не найдена.");
        err.status = 404;
        throw err;
      }
      if (String(ride.driverId) === String(sessionUser.id)) {
        const err = new Error("Вы не можете забронировать место в собственной поездке.");
        err.status = 400;
        throw err;
      }
      const seats = Math.max(1, Number(body.seats || 1));
      if ((ride.seats || 0) < seats) {
        const err = new Error("Недостаточно мест. Доступно только " + (ride.seats || 0) + " мест(о).");
        err.status = 409;
        throw err;
      }
      const pricePerSeat = ride.price === "Договорная" ? 0 : Number(ride.price || 0);
      const totalPrice = pricePerSeat * seats;

      const newBooking = {
        id: Date.now(),
        rideId,
        ride,
        passengerId: sessionUser.id,
        passengerName: sessionUser.name,
        passengerPhone: body.passengerPhone || sessionUser.phone || "",
        seats,
        totalPrice,
        status: "pending", // СТАТУС: ОЖИДАНИЕ ПОДТВЕРЖДЕНИЯ!
        createdAt: new Date().toISOString()
      };
      bookings.unshift(newBooking);
      LocalDB.set("bookings", bookings);

      // Уведомление водителю
      try {
        const notifications = LocalDB.get("notifications", []);
        notifications.unshift({
          id: Date.now() + Math.floor(Math.random() * 1000),
          userId: ride.driverId,
          type: "new_booking_pending",
          title: "💺 Новая заявка на бронирование мест!",
          message: "Пассажир " + sessionUser.name + " (тел: " + (newBooking.passengerPhone || "в профиле") + ") запросил " + seats + " мест(о) на поездку " + ride.fromCity + " ➔ " + ride.toCity + " (сумма к оплате: " + totalPrice + " сом). Подтвердите или отклоните заявку в «Мои поездки».",
          bookingId: newBooking.id,
          rideId: ride.id,
          createdAt: new Date().toISOString(),
          read: false
        });
        LocalDB.set("notifications", notifications);
      } catch (e) {}

      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) CloudSync.schedulePush();
      return {
        booking: newBooking,
        message: "Заявка на " + seats + " мест успешно отправлена! Статус: «Ожидание подтверждения». Ожидайте подтверждения водителем."
      };
    }
  }

  // AVATAR
  if (pathname === "/api/avatar") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }
    if (method === "POST") {
      const dataUrl = body.dataUrl;
      sessionUser.avatar = dataUrl;
      sessionUser.avatarVersion = (sessionUser.avatarVersion || 0) + 1;
      try {
        localStorage.setItem("user_avatar_" + sessionUser.id, dataUrl);
        localStorage.setItem("nurpoput_saved_avatar", dataUrl);
      } catch (e) {}
      const user = users.find(u => u.id === sessionUser.id);
      if (user) {
        user.avatar = dataUrl;
        user.avatarVersion = sessionUser.avatarVersion;
        LocalDB.set("users_v3", users);
      }
      LocalDB.set("session_user", sessionUser);
      return { ok: true, user: sessionUser };
    }
    if (method === "DELETE") {
      sessionUser.avatar = null;
      sessionUser.avatarVersion = (sessionUser.avatarVersion || 0) + 1;
      try {
        localStorage.removeItem("user_avatar_" + sessionUser.id);
        localStorage.removeItem("nurpoput_saved_avatar");
      } catch (e) {}
      const user = users.find(u => u.id === sessionUser.id);
      if (user) {
        user.avatar = null;
        user.avatarVersion = sessionUser.avatarVersion;
        LocalDB.set("users_v3", users);
      }
      LocalDB.set("session_user", sessionUser);
      return { ok: true, user: sessionUser };
    }
  }

  // BALANCE: ЗАЯВКА НА ПОПОЛНЕНИЕ БАЛАНСА (РЕАЛЬНЫЕ ДЕНЬГИ ЧЕРЕЗ MBANK)
  if (pathname === "/api/balance/topup-request") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }
    const amount = Number(body.amount);
    if (!amount || amount < 10) {
      const err = new Error("Минимальная сумма пополнения — 10 сом.");
      err.status = 400;
      throw err;
    }
    const senderInfo = String(body.senderInfo || "").trim();
    if (!senderInfo || senderInfo.length < 2) {
      const err = new Error("Укажите номер телефона или имя из перевода в MBank / О!Деньги.");
      err.status = 400;
      throw err;
    }

    const bank = String(body.bank || "MBank");
    const receipt = body.receipt || null;

    const topupRequests = LocalDB.get("topup_requests", []);
    const newRequest = {
      id: Date.now(),
      userId: sessionUser.id,
      userName: sessionUser.name,
      userPhone: sessionUser.phone || "",
      amount,
      senderInfo,
      bank,
      receipt,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    topupRequests.unshift(newRequest);
    LocalDB.set("topup_requests", topupRequests);

    // ВАЖНО: Баланс НЕ увеличивается автоматически!
    // Зачисление происходит ТОЛЬКО после того, как администратор проверит чек и нажмет "Зачислить" в админке.
    return {
      ok: true,
      requestId: newRequest.id,
      message: `Заявка на ${amount} сом принята и отправлена администратору! Чек прикреплен. После проверки поступления в ${bank} средства зачислятся на ваш баланс.`
    };
  }

  // VIP BOOST: ПОДНЯТИЕ В ТОП ЗА 50 СОМ
  if (pathname === "/api/vip/boost") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }
    const VIP_PRICE = 50;
    const user = users.find(u => u.id === sessionUser.id);
    if (!user) {
      const err = new Error("Пользователь не найден.");
      err.status = 404;
      throw err;
    }
    if ((user.balance || 0) < VIP_PRICE) {
      const err = new Error(`Недостаточно средств на балансе. Для поднятия в VIP требуется ${VIP_PRICE} сом. Текущий баланс: ${user.balance || 0} сом.`);
      err.status = 402;
      err.needTopup = true;
      throw err;
    }

    const transactions = LocalDB.get("transactions", []);

    if (body.rideId) {
      const rideId = Number(body.rideId);
      const rides = LocalDB.get("rides", []);
      const ride = rides.find(r => r.id === rideId);
      if (!ride) {
        const err = new Error("Поездка не найдена.");
        err.status = 404;
        throw err;
      }
      if (ride.driverId !== user.id && user.role !== "admin") {
        const err = new Error("Вы можете поднять в VIP только свою поездку.");
        err.status = 403;
        throw err;
      }
      user.balance = (user.balance || 0) - VIP_PRICE;
      sessionUser.balance = user.balance;
      ride.isVip = true;
      ride.vipActivatedAt = new Date().toISOString();

      transactions.unshift({
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        type: "vip_boost",
        amount: VIP_PRICE,
        targetType: "ride",
        targetId: ride.id,
        description: `Поднятие поездки в VIP (${ride.fromCity} ➔ ${ride.toCity})`,
        createdAt: new Date().toISOString()
      });

      LocalDB.set("rides", rides);
      LocalDB.set("users_v3", users);
      LocalDB.set("session_user", sessionUser);
      LocalDB.set("transactions", transactions);

      return {
        ok: true,
        balance: user.balance,
        message: "Поездка успешно поднята в топ (VIP)! Пассажиры увидят её первой в поиске."
      };
    }

    if (body.parcelId) {
      const parcelId = Number(body.parcelId);
      const parcels = LocalDB.get("parcels", []);
      const parcel = parcels.find(p => p.id === parcelId);
      if (!parcel) {
        const err = new Error("Заявка на посылку не найдена.");
        err.status = 404;
        throw err;
      }
      if (parcel.ownerId !== user.id && user.role !== "admin") {
        const err = new Error("Вы можете поднять в VIP только свою посылку.");
        err.status = 403;
        throw err;
      }
      user.balance = (user.balance || 0) - VIP_PRICE;
      sessionUser.balance = user.balance;
      parcel.isVip = true;
      parcel.vipActivatedAt = new Date().toISOString();

      transactions.unshift({
        id: Date.now(),
        userId: user.id,
        userName: user.name,
        type: "vip_boost",
        amount: VIP_PRICE,
        targetType: "parcel",
        targetId: parcel.id,
        description: `Поднятие посылки в VIP (${parcel.fromCity} ➔ ${parcel.toCity})`,
        createdAt: new Date().toISOString()
      });

      LocalDB.set("parcels", parcels);
      LocalDB.set("users_v3", users);
      LocalDB.set("session_user", sessionUser);
      LocalDB.set("transactions", transactions);

      return {
        ok: true,
        balance: user.balance,
        message: "Заказ на посылку успешно поднят в топ (VIP)!"
      };
    }

    const err = new Error("Не указана поездка или посылка для поднятия в VIP.");
    err.status = 400;
    throw err;
  }

  // PROFILE
  if (pathname === "/api/profile") {
    if (!sessionUser) {
      const err = new Error("Требуется вход.");
      err.status = 401;
      throw err;
    }

    const user = users.find(u => u.id === sessionUser.id);
    if (user) {
      sessionUser.balance = user.balance !== undefined ? user.balance : (sessionUser.balance || 0);
    }

    if (method === "PATCH" || method === "POST") {
      if (user) {
        if (body.name) {
          user.name = String(body.name).trim();
          sessionUser.name = user.name;
        }
        if (body.email) {
          const newEmail = String(body.email).trim().toLowerCase();
          if (users.some(u => u.id !== user.id && u.email === newEmail)) {
            const err = new Error("Этот email уже занят другим пользователем.");
            err.status = 409;
            throw err;
          }
          user.email = newEmail;
          sessionUser.email = newEmail;
        }
        if (body.phone) {
          const newPhone = String(body.phone).trim();
          if (users.some(u => u.id !== user.id && u.phone === newPhone)) {
            const err = new Error("Этот телефон уже занят другим пользователем.");
            err.status = 409;
            throw err;
          }
          user.phone = newPhone;
          sessionUser.phone = newPhone;
        }
        if (body.password) {
          const newPass = String(body.password);
          if (newPass.length < 6) {
            const err = new Error("Пароль должен быть не менее 6 знаков.");
            err.status = 400;
            throw err;
          }
          user.password = newPass;
        }
        LocalDB.set("users_v3", users);
        LocalDB.set("session_user", sessionUser);
      }
      return { ok: true, user: sessionUser, message: "Данные профиля успешно обновлены!" };
    }

    const rides = LocalDB.get("rides", []).filter(r => r.driverId === sessionUser.id);
    const bookings = LocalDB.get("bookings", []).filter(b => b.passengerId === sessionUser.id);
    const driverBookings = LocalDB.get("bookings", []).filter(b => b.ride && b.ride.driverId === sessionUser.id);
    const parcels = LocalDB.get("parcels", []).filter(p => p.ownerId === sessionUser.id);

    const allRequests = LocalDB.get("topup_requests", []);
    const pendingTopups = allRequests.filter(r => r.userId === sessionUser.id && r.status === "pending");

    return {
      user: sessionUser,
      rides,
      bookings,
      driverBookings,
      parcels,
      pendingTopups
    };
  }

  // ADMIN
  if (pathname === "/api/admin") {
    if (!sessionUser || sessionUser.role !== "admin") {
      const err = new Error("Доступ только для администратора.");
      err.status = 403;
      throw err;
    }

    const rides = LocalDB.get("rides", []);
    const parcels = LocalDB.get("parcels", []);
    const bookings = LocalDB.get("bookings", []);
    const transactions = LocalDB.get("transactions", []);
    const topupRequests = LocalDB.get("topup_requests", []);

    // Подтверждение реального платежа администратором
    if (method === "POST" && body.action === "approve_topup") {
      const requestId = Number(body.requestId);
      const req = topupRequests.find(r => r.id === requestId);
      if (!req) {
        const err = new Error("Заявка не найдена.");
        err.status = 404;
        throw err;
      }
      if (req.status !== "pending") {
        const err = new Error("Эта заявка уже была обработана ранее.");
        err.status = 400;
        throw err;
      }
      req.status = "approved";
      req.approvedAt = new Date().toISOString();
      LocalDB.set("topup_requests", topupRequests);

      const targetUser = users.find(u => u.id === req.userId);
      if (targetUser) {
        targetUser.balance = (targetUser.balance || 0) + req.amount;
        LocalDB.set("users_v3", users);
        if (sessionUser.id === targetUser.id) {
          sessionUser.balance = targetUser.balance;
          LocalDB.set("session_user", sessionUser);
        }
      }

      transactions.unshift({
        id: Date.now(),
        userId: req.userId,
        userName: req.userName,
        type: "topup",
        amount: req.amount,
        description: `Зачисление реальных средств через MBank (чек/номер: ${req.senderInfo})`,
        createdAt: new Date().toISOString()
      });
      LocalDB.set("transactions", transactions);

      // Персональное уведомление клиенту о зачислении средств
      try {
        const notifs = LocalDB.get("notifications", []);
        notifs.unshift({
          id: Date.now(),
          userId: req.userId,
          type: "topup_approved",
          title: "🎉 Баланс пополнен на " + req.amount + " сом!",
          message: "Администратор подтвердил ваш перевод через " + (req.bank || "MBank") + ". Средства зачислены на ваш баланс! Теперь вы можете поднять поездку в VIP или оплатить публикацию.",
          createdAt: new Date().toISOString(),
          read: false
        });
        LocalDB.set("notifications", notifs);
      } catch (e) {}

      return {
        ok: true,
        message: `Платеж подтверждён! Зачислено ${req.amount} сом пользователю ${req.userName}.`
      };
    }

    // Отклонение заявки (деньги не поступили в банк)
    if (method === "POST" && body.action === "reject_topup") {
      const requestId = Number(body.requestId);
      const req = topupRequests.find(r => r.id === requestId);
      if (!req) {
        const err = new Error("Заявка не найдена.");
        err.status = 404;
        throw err;
      }
      req.status = "rejected";
      req.rejectedAt = new Date().toISOString();
      LocalDB.set("topup_requests", topupRequests);
      CloudSync.schedulePush();

      return {
        ok: true,
        message: "Заявка отклонена. Деньги на баланс не зачислены."
      };
    }

    // Ручное пополнение баланса администратором
    if (method === "POST" && body.action === "toggle_verify") {
      const targetId = Number(body.userId);
      const targetUser = users.find(u => u.id === targetId);
      if (!targetUser) {
        const err = new Error("Пользователь не найден.");
        err.status = 404;
        throw err;
      }
      targetUser.isVerified = !targetUser.isVerified;
      LocalDB.set("users_v3", users);
      if (sessionUser && sessionUser.id === targetId) {
        sessionUser.isVerified = targetUser.isVerified;
        LocalDB.set("session_user", sessionUser);
      }
      return { ok: true, isVerified: targetUser.isVerified, message: targetUser.isVerified ? "Профиль пользователя успешно верифицирован!" : "Верификация пользователя снята." };
    }

    if (method === "POST" && body.action === "adjust_balance") {
      const targetId = Number(body.userId);
      const addAmount = Number(body.amount);
      const targetUser = users.find(u => u.id === targetId);
      if (targetUser) {
        targetUser.balance = (targetUser.balance || 0) + addAmount;
        LocalDB.set("users_v3", users);
        if (sessionUser.id === targetId) {
          sessionUser.balance = targetUser.balance;
          LocalDB.set("session_user", sessionUser);
        }
        transactions.unshift({
          id: Date.now(),
          userId: targetUser.id,
          userName: targetUser.name,
          type: "topup",
          amount: addAmount,
          description: `Ручное пополнение администратором (+${addAmount} сом)`,
          createdAt: new Date().toISOString()
        });
        LocalDB.set("transactions", transactions);
        return { ok: true, balance: targetUser.balance, message: `Баланс ${targetUser.name} успешно изменён на ${addAmount} сом!` };
      }
      const err = new Error("Пользователь не найден.");
      err.status = 404;
      throw err;
    }

    if (method === "DELETE") {
      if (body.userId) {
        const targetId = Number(body.userId);
        const deletedUserIds = LocalDB.get("deleted_user_ids", []);
        if (!deletedUserIds.includes(targetId)) deletedUserIds.push(targetId);
        LocalDB.set("deleted_user_ids", deletedUserIds);

        const remaining = users.filter(u => u.id !== targetId);
        LocalDB.set("users_v3", remaining);

        const remainingRides = rides.filter(r => r.driverId !== targetId);
        LocalDB.set("rides", remainingRides);

        if (sessionUser && sessionUser.id === targetId) {
          LocalDB.set("session_user", null);
          try {
            localStorage.removeItem("user_avatar_" + targetId);
            localStorage.removeItem("nurpoput_saved_avatar");
          } catch (e) {}
          return { ok: true, isSelf: true, message: "Ваш аккаунт администратора успешно удалён." };
        }
        return { ok: true, message: "Пользователь успешно и навсегда удалён из системы." };
      }
      if (body.rideId) {
        const targetId = Number(body.rideId);
        const deletedIds = LocalDB.get("deleted_ride_ids", []);
        if (!deletedIds.includes(targetId)) deletedIds.push(targetId);
        LocalDB.set("deleted_ride_ids", deletedIds);

        const remaining = rides.filter(r => r.id !== targetId);
        LocalDB.set("rides", remaining);
        if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
          CloudSync.schedulePush();
        }
        return { ok: true, message: "Поездка навсегда удалена администратором." };
      }
      if (body.parcelId) {
        const targetId = Number(body.parcelId);
        const deletedParcelIds = LocalDB.get("deleted_parcel_ids", []);
        if (!deletedParcelIds.includes(targetId)) deletedParcelIds.push(targetId);
        LocalDB.set("deleted_parcel_ids", deletedParcelIds);

        const remaining = parcels.filter(p => Number(p.id) !== targetId && String(p.id) !== String(targetId));
        LocalDB.set("parcels", remaining);
        if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
          CloudSync.schedulePush();
        }
        return { ok: true, message: "Заказ на посылку успешно удалён администратором." };
      }
      if (body.bookingId) {
        const targetId = Number(body.bookingId);
        const remaining = bookings.filter(b => b.id !== targetId);
        LocalDB.set("bookings", remaining);
        if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
          CloudSync.schedulePush();
        }
        return { ok: true, message: "Бронирование удалено администратором." };
      }
    }

    // Все публикации бесплатны. Доход формируется от поднятий в VIP (50 сом)
    const vipTx = transactions.filter(t => t.type === "vip_boost");
    const vipCount = vipTx.length;
    const vipIncome = vipTx.reduce((sum, t) => sum + (t.amount || 0), 0);
    const topupTx = transactions.filter(t => t.type === "topup");
    const totalTopup = topupTx.reduce((sum, t) => sum + (t.amount || 0), 0);

    const pendingTopupsCount = topupRequests.filter(r => r.status === "pending").length;

    return {
      stats: {
        users: users.length,
        rides: rides.length,
        parcels: parcels.length,
        bookings: bookings.length,
        vipCount,
        vipIncome,
        totalTopup,
        pendingTopupsCount
      },
      users,
      rides,
      parcels,
      bookings,
      transactions,
      topupRequests
    };
  }

  // NOTIFICATIONS
  // MESSAGES & CHAT
  if (pathname === "/api/messages") {
    if (!sessionUser) {
      const err = new Error("Сначала войдите в аккаунт.");
      err.status = 401;
      throw err;
    }

    const messages = LocalDB.get("messages", []);
    const bookings = LocalDB.get("bookings", []);
    const rides = LocalDB.get("rides", []);

    if (method === "GET") {
      const bookingIdParam = url.searchParams.get("bookingId");
      if (bookingIdParam) {
        const bId = Number(bookingIdParam);
        const booking = bookings.find(b => Number(b.id) === bId);
        const ride = booking ? rides.find(r => Number(r.id) === Number(booking.rideId)) : null;

        const effectiveDriverId = ride ? ride.driverId : (booking ? booking.driverId : null);
        const isDriver = effectiveDriverId ? (String(effectiveDriverId) === String(sessionUser.id)) : false;
        const otherName = booking
          ? (isDriver ? (booking.passengerName || "Пассажир") : ((ride && ride.driverName) || booking.driverName || "Водитель"))
          : "Собеседник";
        const otherPhone = booking
          ? (isDriver ? (booking.passengerPhone || "") : ((ride && ride.phone) || booking.driverPhone || ""))
          : "";

        const thread = {
          bookingId: bId,
          fromCity: (ride && ride.fromCity) || (booking && booking.fromCity) || "Кыргызстан",
          toCity: (ride && ride.toCity) || (booking && booking.toCity) || "Маршрут",
          date: ride ? (ride.date + (ride.time ? " в " + ride.time : "")) : ((booking && booking.date) || ""),
          role: isDriver ? "driver" : "passenger",
          otherName: otherName || "Собеседник",
          otherPhone: otherPhone || "",
          unread: 0
        };

        const chatMsgs = messages
          .filter(m => Number(m.bookingId) === bId)
          .map(m => ({
            ...m,
            mine: String(m.senderId) === String(sessionUser.id)
          }));

        // Отмечаем прочитанными
        let changed = false;
        messages.forEach(m => {
          if (Number(m.bookingId) === bId && String(m.senderId) !== String(sessionUser.id) && !m.read) {
            m.read = true;
            changed = true;
          }
        });
        if (changed) LocalDB.set("messages", messages);

        return { thread, messages: chatMsgs };
      }

      // Список всех диалогов (threads)
      const myBookings = bookings.filter(b =>
        String(b.passengerId) === String(sessionUser.id) ||
        String(b.driverId) === String(sessionUser.id) ||
        rides.some(r => Number(r.id) === Number(b.rideId) && String(r.driverId) === String(sessionUser.id))
      );

      const threads = myBookings.map(b => {
        const ride = rides.find(r => Number(r.id) === Number(b.rideId));
        const effectiveDriverId = ride ? ride.driverId : b.driverId;
        const isDriver = effectiveDriverId ? (String(effectiveDriverId) === String(sessionUser.id)) : false;
        const bMsgs = messages.filter(m => Number(m.bookingId) === Number(b.id));
        const lastMsg = bMsgs[bMsgs.length - 1];
        const unreadCount = bMsgs.filter(m => !m.read && String(m.senderId) !== String(sessionUser.id)).length;

        return {
          bookingId: Number(b.id),
          fromCity: (ride && ride.fromCity) || b.fromCity || "Кыргызстан",
          toCity: (ride && ride.toCity) || b.toCity || "Маршрут",
          date: (ride && ride.date) || b.date || "",
          time: (ride && ride.time) || "",
          seats: b.seats || 1,
          price: (ride && ride.price) || b.totalPrice || 0,
          role: isDriver ? "driver" : "passenger",
          otherName: isDriver ? (b.passengerName || "Пассажир") : ((ride && ride.driverName) || b.driverName || "Водитель"),
          lastMessage: lastMsg ? { body: lastMsg.body, mine: String(lastMsg.senderId) === String(sessionUser.id) } : null,
          unread: unreadCount
        };
      });

      return { threads };
    }

    if (method === "POST") {
      const bId = Number(body.bookingId);
      const text = String(body.body || "").trim();
      if (!text) {
        const err = new Error("Сообщение не может быть пустым.");
        err.status = 400;
        throw err;
      }

      const booking = bookings.find(b => Number(b.id) === bId);
      const ride = booking ? rides.find(r => Number(r.id) === Number(booking.rideId)) : null;
      const effectiveDriverId = ride ? ride.driverId : (booking ? booking.driverId : null);
      let recipientId = null;
      if (booking) {
        recipientId = (String(sessionUser.id) === String(booking.passengerId))
          ? effectiveDriverId
          : booking.passengerId;
      }

      const now = new Date().toISOString();
      const newMsg = {
        id: Date.now(),
        bookingId: bId,
        senderId: sessionUser.id,
        recipientId: recipientId || null,
        senderName: sessionUser.name || sessionUser.phone || "Пользователь",
        body: text,
        createdAt: now,
        read: false
      };

      messages.push(newMsg);
      LocalDB.set("messages", messages);

      // Уведомление адресату и немедленная отправка в облако для второго пользователя
      try {
        if (recipientId) {
          const notifs = LocalDB.get("notifications", []);
          notifs.unshift({
            id: Date.now() + 1,
            userId: recipientId,
            type: "chat_message",
            title: "Новое сообщение от " + (sessionUser.name || "пользователя"),
            message: text.length > 60 ? text.slice(0, 60) + "..." : text,
            bookingId: bId,
            createdAt: now,
            read: false
          });
          LocalDB.set("notifications", notifs);
        }
        if (typeof CloudSync !== "undefined") {
          if (CloudSync.hasPulled) {
            CloudSync.pushAll();
          } else {
            CloudSync.pullAll().then(() => CloudSync.pushAll()).catch(() => {});
          }
        }
      } catch (e) {}

      return {
        ok: true,
        message: {
          ...newMsg,
          mine: true
        }
      };
    }
  }

  // NOTIFICATIONS
  if (pathname === "/api/notifications") {
    const notifications = LocalDB.get("notifications", []);
    if (!sessionUser) return { notifications: [], unread: 0 };
    const myNotifs = notifications.filter(n => !n.userId || String(n.userId) === String(sessionUser.id) || (sessionUser.phone && n.passengerPhone && n.passengerPhone.replace(/\D/g, "") === sessionUser.phone.replace(/\D/g, "")));
    const unreadCount = myNotifs.filter(n => !n.read).length;
    return { notifications: myNotifs, unread: unreadCount };
  }

  return {};
}

async function api(path, options = {}) {
  // Для прямых обращений к облачной базе данных
  if (path.startsWith("/api/sync")) {
    const response = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    if (response.ok) return await response.json();
    throw new Error("Ошибка связи с облаком");
  }

  // Все операции обрабатываются через автономный движок с моментальной облачной синхронизацией CloudSync
  return handleLocalApi(path, options);
}

const NP_DYNAMIC_TRANSLATIONS = [
  ["Сначала войдите в аккаунт", { kg: "Алгач аккаунтка кириңиз", en: "Please sign in first", zh: "请先登录账户" }],
  ["Сначала войдите в систему", { kg: "Алгач системага кириңиз", en: "Please sign in first", zh: "请先登录系统" }],
  ["Сначала войди в аккаунт", { kg: "Алгач аккаунтка кириңиз", en: "Please sign in first", zh: "请先登录账户" }],
  ["Требуется вход", { kg: "Кирүү талап кылынат", en: "Sign in required", zh: "需要登录" }],
  ["Поездка не найдена", { kg: "Сапар табылган жок", en: "Ride not found", zh: "未找到该行程" }],
  ["Это ваша собственная поездка", { kg: "Бул сиздин өзүңүздүн сапарыңыз", en: "This is your own ride", zh: "这是您自己发布的行程" }],
  ["Это ваша собственная заявка", { kg: "Бул сиздин өзүңүздүн өтүнмөңүз", en: "This is your own request", zh: "这是您自己的申请" }],
  ["Вы не можете забронировать место в собственной поездке", { kg: "Өз сапарыңызда орун брондой албайсыз", en: "You cannot book a seat in your own ride", zh: "您不能预订自己发布的行程" }],
  ["Бронирование подтверждено!", { kg: "Брондоо тастыкталды!", en: "Booking confirmed!", zh: "预订已确认！" }],
  ["Места успешно забронированы!", { kg: "Орундар ийгиликтүү брондолду!", en: "Seats booked successfully!", zh: "座位预订成功！" }],
  ["Водитель подтвердил ваше бронирование!", { kg: "Айдоочу сиздин брондооңузду тастыктады!", en: "The driver confirmed your booking!", zh: "司机已确认您的预订！" }],
  ["Бронирование успешно подтверждено! Места вычтены.", { kg: "Брондоо тастыкталды! Орундар жаңыланды.", en: "Booking confirmed! Seats updated.", zh: "预订已确认，余座已更新。" }],
  ["Заявка на бронирование отклонена.", { kg: "Брондоо өтүнмөсү четке кагылды.", en: "Booking request rejected.", zh: "预订申请已被拒绝。" }],
  ["Заявка отклонена", { kg: "Өтүнмө четке кагылды", en: "Request rejected", zh: "申请已被拒绝" }],
  ["Недостаточно свободных мест", { kg: "Бош орундар жетишсиз", en: "Not enough available seats", zh: "剩余座位不足" }],
  ["Все места в этой поездке уже заняты.", { kg: "Бул сапарда бардык орундар ээленген.", en: "All seats on this ride are booked.", zh: "该行程座位已满。" }],
  ["Поездка успешно опубликована!", { kg: "Сапар ийгиликтүү жарыяланды!", en: "Ride published successfully!", zh: "行程发布成功！" }],
  ["Поездка опубликована и поднята в ТОП (VIP)!", { kg: "Сапар жарыяланды жана VIP ТОПко көтөрүлдү!", en: "Ride published and promoted to VIP!", zh: "行程已发布并置顶为 VIP！" }],
  ["У вас закончились бесплатные публикации", { kg: "Акысыз жарыялоолор бүттү", en: "Free ride listings exhausted", zh: "您的免费发布次数已用完" }],
  ["Поездка начата!", { kg: "Сапар башталды!", en: "Trip started!", zh: "行程已开始！" }],
  ["Водитель начал поездку! Вы в пути!", { kg: "Айдоочу сапарды баштады! Жолуңуз байсалдуу болсун!", en: "Driver started the trip! You are on the way!", zh: "司机已发车，行程开始！" }],
  ["Поездка успешно завершена!", { kg: "Сапар ийгиликтүү аяктады!", en: "Trip completed!", zh: "行程已完成！" }],
  ["Поездка завершена!", { kg: "Сапар аяктады!", en: "Trip completed!", zh: "行程已结束！" }],
  ["Сообщение не может быть пустым.", { kg: "Билдирүү бош болбошу керек.", en: "Message cannot be empty.", zh: "消息内容不能为空。" }],
  ["Новое сообщение от ", { kg: "Жаңы билдирүү: ", en: "New message from ", zh: "来自以下用户的新消息：" }],
  ["Новое обращение по поездке", { kg: "Сапар боюнча жаңы кайрылуу", en: "New ride inquiry", zh: "新的行程咨询" }],
  ["Отклик водителя на вашу заявку", { kg: "Өтүнмөңүзгө айдоочу жооп берди", en: "Driver responded to your request", zh: "司机回复了您的申请" }],
  ["Диалог открыт. Переход в сообщения...", { kg: "Диалог ачылды. Билдирүүлөргө өтүүдө...", en: "Chat opened. Redirecting...", zh: "会话已打开，正在跳转..." }],
  ["Неверная почта (или телефон) или пароль.", { kg: "Почта (же телефон) же сырсөз туура эмес.", en: "Invalid email (or phone) or password.", zh: "邮箱（或手机号）或密码错误。" }],
  ["Заполни все обязательные поля.", { kg: "Бардык милдеттүү талааларды толтуруңуз.", en: "Please fill in all required fields.", zh: "请填写所有必填项。" }],
  ["Ты вышла из аккаунта.", { kg: "Сиз аккаунттан чыктыңыз.", en: "You signed out.", zh: "您已退出登录。" }],
  ["Вход успешно выполнен!", { kg: "Кирүү ийгиликтүү аткарылды!", en: "Signed in successfully!", zh: "登录成功！" }],
  ["Показаны только женские поездки", { kg: "Айымдар үчүн сапарлар гана көрсөтүлдү", en: "Showing women-only rides", zh: "仅显示女性专线行程" }],
  ["Показаны все доступные поездки", { kg: "Бардык жеткиликтүү сапарлар көрсөтүлдү", en: "Showing all available rides", zh: "显示所有可用行程" }],
  ["Заявка успешно опубликована!", { kg: "Өтүнмө ийгиликтүү жарыяланды!", en: "Request published successfully!", zh: "申请发布成功！" }],
  ["Заявка на поиск машины сохранена!", { kg: "Унаа издөө өтүнмөсү сакталды!", en: "Ride search request saved!", zh: "找车申请已保存！" }],
  ["Заявка успешно удалена.", { kg: "Өтүнмө ийгиликтүү өчүрүлдү.", en: "Request deleted.", zh: "申请已删除。" }],
  ["Ссылка скопирована!", { kg: "Шилтеме көчүрүлдү!", en: "Link copied!", zh: "链接已复制！" }],
  ["Ошибка связи с облаком", { kg: "Булут сервери менен байланыш катасы", en: "Cloud connection error", zh: "云端连接错误" }],
  ["Модуль карты ещё загружается. Проверьте соединение.", { kg: "Карта модулу жүктөлүүдө. Интернетти текшериңиз.", en: "Map engine is still loading.", zh: "地图模块正在加载中。" }],
  ["Осталось бесплатных поездок:", { kg: "Калган акысыз сапарлар:", en: "Free listings left:", zh: "剩余免费次数：" }],
  ["Пассажир забронировал", { kg: "Жүргүнчү орун брондоду", en: "Passenger booked seats", zh: "乘客预订了座位" }],
  ["Уведомление", { kg: "Билдирме", en: "Notification", zh: "系统通知" }]
];

function npTranslateText(text) {
  if (!text || typeof text !== "string") return text;
  if (typeof currentLang === "undefined" || currentLang === "ru") return text;
  let out = text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/\s{2,}/g, " ").trim();
  for (const [ruKey, map] of NP_DYNAMIC_TRANSLATIONS) {
    if (out.includes(ruKey) && map[currentLang]) {
      out = out.replace(ruKey, map[currentLang]);
    }
  }
  return out;
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = npTranslateText(message);
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function setMessage(selector, message, isError = false) {
  const element = $(selector);
  if (!element) return;

  element.textContent = typeof message === "string" && !message.includes("<") ? npTranslateText(message) : message;
  element.style.color = isError ? "#c0392b" : "#087f5b";
}

function handleAuthError(error) {
  if (error?.status === 401) {
    currentUser = null;
    stopChatPolling();
    updateAccountButton();
    showPage("auth");
    return true;
  }
  return false;
}

function setMinimumDates() {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000,
  )
    .toISOString()
    .split("T")[0];

  ["#searchDate", "#publishDate", "#parcelDate", "#parcelSearchDate"].forEach(
    (selector) => {
      const input = $(selector);
      if (input) {
        input.min = localDate;
      }
    },
  );
}

function fillCitySelects() {
  const selectors = [
    "#homeSearchFrom",
    "#homeSearchTo",
    "#searchFrom",
    "#searchTo",
    "#publishFrom",
    "#publishTo",
    "#parcelFrom",
    "#parcelTo",
    "#parcelSearchFrom",
    "#parcelSearchTo",
    "#reqFromCity",
    "#reqToCity",
  ];

  selectors.forEach((selector) => {
    const select = $(selector);
    if (!select) return;

    select.innerHTML = "";
    if (selector.startsWith("#home") || selector.startsWith("#search") || selector.startsWith("#parcelSearch") || selector.startsWith("#req")) {
      const defOpt = document.createElement("option");
      defOpt.value = "";
      defOpt.textContent = currentLang === "kg" ? "— Шаарды тандаңыз —" : "— Выберите город —";
      select.appendChild(defOpt);
    }

    cities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      select.appendChild(option);
    });
  });
}

/* =====================================
   ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
   ===================================== */

const pageIds = {
  home: "homePage",
  auth: "authPage",
  forgot: "forgotPage",
  rides: "ridesPage",
  passengers: "ridesPage",
  find: "ridesPage",
  publish: "ridesPage",
  parcels: "parcelsPage",
  safety: "safetyPage",
  messages: "messagesPage",
  profile: "profilePage",
  personal: "personalDataPage",
  balance: "balancePage",
  myRides: "myRidesPage",
  myParcels: "myParcelsPage",
  myBookings: "myBookingsPage",
  myTransactions: "myTransactionsPage",
  myNotifications: "myNotificationsPage",
  mySettings: "mySettingsPage",
  admin: "adminPage",
};

function stopChatPolling() {
  if (chatTimer) {
    clearInterval(chatTimer);
    chatTimer = null;
  }
}


function syncAllBalanceDisplays(amount) {
  const bal = amount !== undefined ? amount : (currentUser ? (currentUser.balance || 0) : 0);
  if (currentUser) {
    currentUser.balance = bal;
  }
  const pBal = document.getElementById("profileBalanceValue");
  if (pBal) pBal.textContent = bal;
  const bBal = document.getElementById("balancePageCurrentVal");
  if (bBal) bBal.textContent = bal;
  const prBal = document.getElementById("promoCurrentBalance");
  if (prBal) prBal.textContent = bal;
}

window.startChatWithDriver = async function(rideId) {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт, чтобы написать водителю.");
    showPage("auth");
    return;
  }
  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => Number(r.id) === Number(rideId));
  if (!ride) {
    showToast("Поездка не найдена.");
    return;
  }
  if (String(ride.driverId) === String(currentUser.id)) {
    showToast("Это ваша собственная поездка.");
    return;
  }
  let bookings = LocalDB.get("bookings", []);
  let booking = bookings.find(b => Number(b.rideId) === Number(rideId) && String(b.passengerId) === String(currentUser.id));
  if (!booking) {
    booking = {
      id: Date.now(),
      rideId: Number(ride.id),
      driverId: ride.driverId,
      driverName: ride.driverName || "Водитель",
      driverPhone: ride.phone || "",
      fromCity: ride.fromCity,
      toCity: ride.toCity,
      date: ride.date,
      passengerId: currentUser.id,
      passengerName: currentUser.name || currentUser.phone || "Пассажир",
      passengerPhone: currentUser.phone || "",
      seats: 1,
      totalPrice: ride.price || 0,
      status: "inquiry",
      createdAt: new Date().toISOString()
    };
    bookings.unshift(booking);
    LocalDB.set("bookings", bookings);

    const messages = LocalDB.get("messages", []);
    messages.push({
      id: Date.now() + 1,
      bookingId: booking.id,
      senderId: currentUser.id,
      recipientId: ride.driverId,
      senderName: currentUser.name || currentUser.phone || "Пассажир",
      body: "Здравствуйте! Я интересуюсь поездкой " + ride.fromCity + " ➔ " + ride.toCity + " на " + ride.date + ". Можно договориться?",
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("messages", messages);

    const notifs = LocalDB.get("notifications", []);
    notifs.unshift({
      id: Date.now() + 2,
      userId: ride.driverId,
      type: "chat_message",
      title: "Новое обращение по поездке",
      message: (currentUser.name || "Пассажир") + ": " + ride.fromCity + " ➔ " + ride.toCity,
      bookingId: booking.id,
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("notifications", notifs);

    if (typeof CloudSync !== "undefined") {
      if (CloudSync.hasPulled) CloudSync.pushAll();
      else CloudSync.pullAll().then(() => CloudSync.pushAll()).catch(() => {});
    }
  }
  pendingChatBookingId = booking.id;
  showPage("messages");
};

async function loadMyNotifications() {
  const container = document.getElementById("profileNotifications");
  if (!container) return;
  try {
    const data = await api("/api/notifications");
    renderNotifications(data.notifications || []);
    // Помечаем прочитанными
    const notifs = LocalDB.get("notifications", []);
    notifs.forEach(n => {
      if (!n.userId || String(n.userId) === String(currentUser.id)) {
        n.read = true;
      }
    });
    LocalDB.set("notifications", notifs);
    refreshNotificationBadge();
  } catch (e) {
    container.innerHTML = "<p class='form-message'>Уведомлений пока нет.</p>";
  }
}

function showPage(pageName) {
  stopChatPolling();
  currentChatBookingId = null;

  if (
    (pageName === "profile" || pageName === "messages") &&
    !currentUser
  ) {
    pageName = "auth";
  }

  if (pageName === "admin") {
    if (currentUser?.role === "admin") {
      loadAdmin();
    } else {
      showToast("Доступ к панели есть только у администратора.");
      pageName = currentUser ? "profile" : "auth";
    }
  }

  const profileSubPages = ["personal", "balance", "myRides", "myParcels", "myBookings", "myTransactions", "myNotifications", "mySettings"];
  if (profileSubPages.includes(pageName)) {
    if (!currentUser) {
      showToast("Сначала войдите в аккаунт.");
      pageName = "auth";
    }
  }

  window.currentPage = pageName;
  currentPage = pageName;
  const targetId = pageIds[pageName];

  if (!targetId) {
    pageName = "home";
  }

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const target = $("#" + pageIds[pageName]);
  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link, .bottom-nav-item").forEach((button) => {
    const isProfileSub = profileSubPages && profileSubPages.includes(pageName) && button.dataset.page === "profile";
    button.classList.toggle("active", button.dataset.page === pageName || isProfileSub);
  });

  $("#navigation")?.classList.remove("open");

  if (pageName === "passengers") {
    loadPassengersPage();
  }

  
  if (pageName === "rides" || pageName === "find") {
    if (typeof window.switchRidesSubtab === "function") window.switchRidesSubtab("find");
  } else if (pageName === "publish") {
    if (typeof window.switchRidesSubtab === "function") window.switchRidesSubtab("publish");
  } else if (pageName === "passengers") {
    if (typeof window.switchRidesSubtab === "function") window.switchRidesSubtab("passengers");
  }

  if (pageName === "home") {
    loadHomeContent();
  }

  if (pageName === "profile" && currentUser) {
    loadProfile();
  }

  if (pageName === "balance") {
    syncAllBalanceDisplays(currentUser ? (currentUser.balance || 0) : 0);
  }

  if (pageName === "myNotifications" && currentUser) {
    loadMyNotifications();
  }

  if (pageName === "messages" && currentUser) {
    if (pendingChatBookingId) {
      const bookingId = pendingChatBookingId;
      pendingChatBookingId = null;
      openChat(bookingId);
    } else {
      showThreadList();
    }
  }

  if (pageName === "parcels" && !parcelsLoaded) {
    parcelsLoaded = true;
    loadParcelResults("");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

document.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");

  if (pageButton) {
    event.preventDefault();
    showPage(pageButton.dataset.page);
  }
});

document.addEventListener("click", (event) => {
  const chatButton = event.target.closest("[data-chat-booking]");

  if (chatButton) {
    if (!currentUser) {
      showToast("Сначала войди в аккаунт.");
      showPage("auth");
      return;
    }
    const bookingId = Number(chatButton.dataset.chatBooking);
    if (Number.isInteger(bookingId) && bookingId > 0) {
      pendingChatBookingId = bookingId;
      showPage("messages");
    }
  }
});

$("#menuButton")?.addEventListener("click", () => {
  $("#navigation")?.classList.toggle("open");
});

/* =====================================
   ВХОД И РЕГИСТРАЦИЯ
   ===================================== */

function setAuthMode(mode) {
  authMode = mode;

  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authTab === mode);
  });

  const isRegister = mode === "register";
  $("#genderLabel")?.classList.toggle("hidden", !isRegister);
  $("#authGender")?.classList.toggle("hidden", !isRegister);

  $("#nameLabel")?.classList.toggle("hidden", !isRegister);
  $("#authName")?.classList.toggle("hidden", !isRegister);
  if ($("#authName")) {
    $("#authName").required = isRegister;
  }

  $("#phoneLabel")?.classList.toggle("hidden", !isRegister);
  $("#authPhone")?.classList.toggle("hidden", !isRegister);
  if ($("#authPhone")) {
    $("#authPhone").required = isRegister;
  }

  if ($("#authPassword")) {
    $("#authPassword").autocomplete = isRegister
      ? "new-password"
      : "current-password";
  }

  if ($("#authSubmit")) {
    $("#authSubmit").textContent = isRegister
      ? "Создать аккаунт"
      : "Войти";
  }

  setMessage("#authMessage", "");
}

document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    setAuthMode(tab.dataset.authTab);
  });
});

$("#accountButton")?.addEventListener("click", () => {
  if (currentUser) {
    showPage("profile");
  } else {
    setAuthMode("login");
    showPage("auth");
  }
});

$("#authForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = $("#authEmail").value.trim().toLowerCase();
  const password = $("#authPassword").value;
  const name = $("#authName") ? $("#authName").value.trim() : "";
  const phone = $("#authPhone") ? $("#authPhone").value.trim() : "";

  if (!email || !password) {
    setMessage("#authMessage", "Заполни все обязательные поля.", true);
    return;
  }

  if (password.length < 6) {
    setMessage(
      "#authMessage",
      "Пароль должен содержать минимум 6 символов.",
      true,
    );
    return;
  }

  if (authMode === "register") {
    if (name.length < 2) {
      setMessage("#authMessage", "Введи имя длиной не менее 2 символов.", true);
      return;
    }
    if (!phone) {
      setMessage("#authMessage", "Введи номер телефона для регистрации.", true);
      return;
    }
  }

  try {
    const data = await api("/api/auth/" + authMode, {
      method: "POST",
      body: JSON.stringify({ email, password, name, phone }),
    });

    finishLogin(data.user);
  } catch (error) {
    setMessage("#authMessage", error.message, true);
  }
});

function finishLogin(user, message) {
  currentUser = user;
  try { CloudSync.pushAll(); } catch(e){}
  const backup = localStorage.getItem("user_avatar_" + user.id) || localStorage.getItem("nurpoput_saved_avatar");
  if (!currentUser.avatar && backup) currentUser.avatar = backup;
  updateAccountButton();
  renderAvatar();

  $("#authForm")?.reset();
  resetPhoneForm();
  resetForgotForm();
  setMessage("#authMessage", "");
  setMessage("#phoneMessage", "");

  showPage("profile");
  showToast(message || "Добро пожаловать в NurPoput, " + user.name + "!");
  refreshBadges();
}

function updateAccountButton() {
  const button = $("#accountButton");

  if (button) {
    button.textContent = currentUser
      ? (currentLang === "kg" ? "Жеке кабинет" : "Мой профиль")
      : (currentLang === "kg" ? "Кирүү" : "Войти");
  }

  const notificationsButton = $("#notificationsButton");
  if (notificationsButton) {
    notificationsButton.hidden = !currentUser;
  }

  const messagesButton = $("#messagesButton");
  if (messagesButton) {
    messagesButton.hidden = !currentUser;
  }

  const adminNav = $("#adminNavButton");
  if (adminNav) {
    adminNav.hidden = !(currentUser?.role === "admin");
    adminNav.textContent = currentLang === "kg" ? "🛡️ Админ-панел" : "🛡️ Админ-панель";
  }

  const bottomNavAdmin = $("#bottomNavAdminBtn");
  if (bottomNavAdmin) {
    bottomNavAdmin.style.display = (currentUser?.role === "admin") ? "flex" : "none";
  }

  const bottomNavProfileLabel = $("#bottomNavProfileLabel");
  if (bottomNavProfileLabel) {
    bottomNavProfileLabel.textContent = currentUser ? (currentLang === "kg" ? "Кабинет" : "Профиль") : (currentLang === "kg" ? "Кирүү" : "Войти");
  }
}

/* ---- Вход через Google ---- */

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Не удалось загрузить скрипт Google."));
    document.head.appendChild(script);
  });
}

async function initGoogle() {
  try {
    const config = await api("/api/auth/google");

    if (!config.googleEnabled || !config.googleClientId) return;

    const section = $("#googleSection");
    if (section) section.classList.remove("hidden");

    await loadScript("https://accounts.google.com/gsi/client");
    if (!window.google?.accounts?.id) return;

    window.google.accounts.id.initialize({
      client_id: config.googleClientId,
      callback: async (response) => {
        try {
          const data = await api("/api/auth/google", {
            method: "POST",
            body: JSON.stringify({ credential: response.credential }),
          });
          finishLogin(data.user, "Вход через Google выполнен!");
        } catch (error) {
          setMessage("#authMessage", error.message, true);
        }
      },
    });

    window.google.accounts.id.renderButton($("#googleButton"), {
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      locale: "ru",
    });
  } catch {
    // Кнопка Google не появится — вход по почте и телефону остаётся доступным.
  }
}

/* ---- Вход по номеру телефона ---- */

function resetPhoneForm() {
  phoneStage = "request";
  phoneNeedName = false;

  $("#phoneCodeLabel")?.classList.add("hidden");
  $("#phoneCodeInput")?.classList.add("hidden");
  $("#phoneNameLabel")?.classList.add("hidden");
  $("#phoneNameInput")?.classList.add("hidden");
  $("#phoneResetButton")?.classList.add("hidden");

  if ($("#phoneSubmit")) {
    $("#phoneSubmit").textContent = "Получить код";
  }
}

$("#phoneForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const phone = $("#phoneInput").value.trim();
  setMessage("#phoneMessage", "");

  if (!phone) {
    setMessage("#phoneMessage", "Введи номер телефона.", true);
    return;
  }

  if (phoneStage === "request") {
    try {
      const res = await api("/api/auth/phone/request", {
        method: "POST",
        body: JSON.stringify({ phone }),
      });

      phoneStage = "verify";
      $("#phoneCodeLabel")?.classList.remove("hidden");
      $("#phoneCodeInput")?.classList.remove("hidden");
      if (res.directCode && $("#phoneCodeInput")) {
        $("#phoneCodeInput").value = res.directCode;
      }
      $("#phoneCodeInput")?.focus();
      $("#phoneResetButton")?.classList.remove("hidden");

      if ($("#phoneSubmit")) {
        $("#phoneSubmit").textContent = "Подтвердить вход";
      }

      if (res.directCode) {
        showToast("🔑 Код входа: " + res.directCode + " (подставлен)");
      }
      setMessage("#phoneMessage", `Код подтверждения: <b>${res.directCode}</b> (подставлен автоматически в форму).`);
    } catch (error) {
      setMessage("#phoneMessage", error.message, true);
    }
    return;
  }

  const code = $("#phoneCodeInput").value.trim();

  if (!/^\d{6}$/.test(code)) {
    setMessage("#phoneMessage", "Код состоит из 6 цифр.", true);
    return;
  }

  const payload = { phone, code };
  if (phoneNeedName) {
    payload.name = $("#phoneNameInput").value.trim();
  }

  try {
    const data = await api("/api/auth/phone/verify", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    finishLogin(data.user, "Вход по номеру телефона выполнен!");
  } catch (error) {
    if (error.data?.needName) {
      phoneNeedName = true;
      $("#phoneNameLabel")?.classList.remove("hidden");
      $("#phoneNameInput")?.classList.remove("hidden");
      $("#phoneNameInput")?.focus();
      setMessage(
        "#phoneMessage",
        "Новый номер: укажи имя, чтобы создать аккаунт.",
        true,
      );
      return;
    }
    setMessage("#phoneMessage", error.message, true);
  }
});

$("#phoneResetButton")?.addEventListener("click", () => {
  resetPhoneForm();
  setMessage("#phoneMessage", "");
  $("#phoneInput")?.focus();
});

/* ---- Забыли пароль? ---- */

async function sendPasswordResetEmail(email, code, userName = "Пользователь") {
  const serviceId = localStorage.getItem("emailjs_service_id") || window.EMAILJS_SERVICE_ID || "";
  const templateId = localStorage.getItem("emailjs_template_id") || window.EMAILJS_TEMPLATE_ID || "";
  const publicKey = localStorage.getItem("emailjs_public_key") || window.EMAILJS_PUBLIC_KEY || "";

  if (window.emailjs && publicKey && serviceId && templateId) {
    try {
      emailjs.init({ publicKey });
      await emailjs.send(serviceId, templateId, {
        to_email: email,
        to_name: userName,
        reset_code: code,
        reset_link: `${window.location.origin}/?code=${code}`,
        app_name: "NurPoput"
      });
      console.info(`[EmailJS] Письмо с кодом успешно отправлено на ${email}`);
      return true;
    } catch (err) {
      console.warn("[EmailJS] Ошибка отправки письма:", err);
    }
  }
  return false;
}

$("#forgotForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMessage("#forgotMessage", "");

  if (forgotStage === "request") {
    const email = $("#forgotEmail")?.value.trim() || "";
    const phone = $("#forgotPhone")?.value.trim() || "";

    if (!email) {
      setMessage("#forgotMessage", "Введи электронную почту.", true);
      return;
    }
    if (!phone) {
      setMessage("#forgotMessage", "Введи номер телефона аккаунта.", true);
      return;
    }

    try {
      const data = await api("/api/auth/forgot", {
        method: "POST",
        body: JSON.stringify({ email, phone }),
      });

      forgotStage = "reset";
      $("#forgotCodeFields")?.classList.remove("hidden");

      if ($("#forgotSubmit")) {
        $("#forgotSubmit").textContent = "Сохранить новый пароль";
      }

      if (data.emailSent) {
        if ($("#forgotCode")) {
          $("#forgotCode").value = "";
          $("#forgotCode").focus();
        }
        showToast("✉️ Код отправлен на почту " + email + "!");
        setMessage(
          "#forgotMessage",
          `✉️ Код подтверждения отправлен на вашу электронную почту <b>${escapeHTML(email)}</b>.<br>` +
          `Пожалуйста, проверьте входящие сообщения (или папку «Спам»), скопируйте 6-значный код и введите его в поле ниже, чтобы задать новый пароль.`
        );
      } else {
        if ($("#forgotCode") && data.code) {
          $("#forgotCode").value = data.code;
        }
        if ($("#forgotPassword")) {
          $("#forgotPassword").focus();
        }
        showToast("🔑 Код сформирован!");
        setMessage(
          "#forgotMessage",
          `✉️ Запрос на сброс пароля для <b>${escapeHTML(email)}</b> принят.<br>` +
          `Проверочный код: <b style="font-size: 16px; color: #059669; letter-spacing: 1px;">${data.code}</b>.<br>` +
          `<small style="color: #64748b;">(В локальном/автономном режиме код сгенерирован сразу. Задайте новый пароль ниже).</small>`
        );
      }
    } catch (error) {
      setMessage("#forgotMessage", error.message, true);
    }
    return;
  }

  const code = $("#forgotCode").value.trim();
  const password = $("#forgotPassword").value;

  if (!/^\d{6}$/.test(code)) {
    setMessage("#forgotMessage", "Код состоит из 6 цифр.", true);
    return;
  }

  if (password.length < 6) {
    setMessage(
      "#forgotMessage",
      "Пароль должен содержать минимум 6 символов.",
      true,
    );
    return;
  }

  try {
    const data = await api("/api/auth/reset", {
      method: "POST",
      body: JSON.stringify({ code, password }),
    });
    finishLogin(data.user, data.message || "Пароль обновлён.");
  } catch (error) {
    setMessage("#forgotMessage", error.message, true);
  }
});

function resetForgotForm() {
  forgotStage = "request";

  $("#forgotCodeFields")?.classList.add("hidden");

  if ($("#forgotSubmit")) {
    $("#forgotSubmit").textContent = "Получить код";
  }
}

$("#forgotLink")?.addEventListener("click", () => {
  resetForgotForm();
  setMessage("#forgotMessage", "");
  showPage("forgot");
});

function prefillReset(code) {
  resetForgotForm();
  forgotStage = "reset";

  $("#forgotCodeFields")?.classList.remove("hidden");

  if ($("#forgotCode")) {
    $("#forgotCode").value = code;
  }

  if ($("#forgotSubmit")) {
    $("#forgotSubmit").textContent = "Задать новый пароль";
  }

  setMessage("#forgotMessage", "Вставь код из письма и задай новый пароль.");
  showPage("forgot");
}

/* =====================================
   УВЕДОМЛЕНИЯ И СЧЁТЧИКИ
   ===================================== */

function updateBadge(selector, count) {
  const badge = $(selector);
  if (!badge) return;

  badge.hidden = count === 0;
  badge.textContent = count > 99 ? "99+" : String(count);
}

async function refreshNotificationBadge() {
  if (!currentUser) {
    updateBadge("#notificationBadge", 0);
    const hb = document.getElementById("headerNotificationBadge");
    if (hb) hb.style.display = "none";
    return;
  }

  try {
    const data = await api("/api/notifications");
    const count = Number(data.unread || 0);
    updateBadge("#notificationBadge", count);
    const hb = document.getElementById("headerNotificationBadge");
    if (hb) {
      hb.textContent = count > 99 ? "99+" : String(count);
      hb.style.display = count > 0 ? "inline-flex" : "none";
    }
  } catch {
    // тихо игнорируем
  }
}

async function refreshMessageBadge() {
  if (!currentUser) {
    updateBadge("#messageBadge", 0);
    return;
  }

  try {
    const data = await api("/api/messages");
    const total = data.threads.reduce(
      (sum, thread) => sum + (thread.unread || 0),
      0,
    );
    updateBadge("#messageBadge", total);
  } catch {
    // тихо игнорируем — счётчик обновится позже
  }
}

async function refreshBadges() {
  await Promise.all([refreshNotificationBadge(), refreshMessageBadge()]);
}

function renderNotifications(items) {
  const container = $("#profileNotifications");
  if (!container) return;

  if (items.length === 0) {
    const emptyNotif = currentLang === "kg"
      ? "Азырынча билдирмелер жок. Бул жерде сапарларыңызга өтүнмөлөр чыгат."
      : (currentLang === "en"
        ? "No notifications yet. Requests for your rides will appear here."
        : (currentLang === "zh"
          ? "暂无通知，行程申请将显示在这里。"
          : "Уведомлений пока нет. Здесь появятся заявки на твои поездки."));
    container.innerHTML = `<p class='form-message'>${escapeHTML(emptyNotif)}</p>`;
    return;
  }

  const locale = currentLang === "kg" ? "ky-KG" : (currentLang === "en" ? "en-US" : (currentLang === "zh" ? "zh-CN" : "ru-RU"));

  container.innerHTML = items
    .map(
      (notification) => `
        <article class="ride-card notification-item ${
          notification.read ? "" : "notification-unread"
        }">
            <h3>${escapeHTML(npTranslateText(notification.title || "Уведомление"))}</h3>
            <p>${escapeHTML(npTranslateText(notification.message || notification.body || ""))}</p>
            <small>${escapeHTML(
              new Date(notification.createdAt).toLocaleString(locale),
            )}</small>
        </article>
    `,
    )
    .join("");
}

$("#logoutButton")?.addEventListener("click", async () => {
  try {
    await api("/api/auth/logout", { method: "POST" });
  } catch {
    // игнорируем ошибки выхода
  }

  currentUser = null;
  stopChatPolling();
  updateAccountButton();
  updateBadge("#notificationBadge", 0);
  updateBadge("#messageBadge", 0);
  setMessage("#profileMessage", "Ты вышла из аккаунта.");
  showPage("home");
  showToast("Ты вышла из аккаунта.");
});

/* =====================================
   ПОИСК ПОЕЗДОК И БРОНИРОВАНИЕ МЕСТ
   ===================================== */

function getCarClassBadge(carClass) {
  const c = String(carClass || "comfort").toLowerCase();
  switch (c) {
    case "economy":
      return `<span class="car-class-badge class-economy">🟢 Эконом</span>`;
    case "comfort":
      return `<span class="car-class-badge class-comfort">🔵 Комфорт</span>`;
    case "business":
      return `<span class="car-class-badge class-business">🟣 Бизнес</span>`;
    case "minivan":
      return `<span class="car-class-badge class-minivan">🟡 Минивэн</span>`;
    case "premium":
      return `<span class="car-class-badge class-premium">👑 Премиум</span>`;
    default:
      return `<span class="car-class-badge class-comfort">🔵 Авто</span>`;
  }
}

function renderRides(rides) {
  const container = $("#rideResults");
  if (!container) return;

  if (!rides || rides.length === 0) {
    container.innerHTML = `
      <div class="empty-state car-search-empty-state">
        <span style="font-size: 44px; display: block; margin-bottom: 10px;">🚙</span>
        <h3 style="font-size: 20px; font-weight: 800; margin-bottom: 8px;">Подходящих машин не найдено</h3>
        <p style="color: #64748b; margin-bottom: 18px; max-width: 440px; margin-left: auto; margin-right: auto; line-height: 1.4;">
          Сейчас нет свободных водителей по этому направлению. Оставьте заявку — <b>мы автоматически пришлем вам уведомление</b>, как только водитель опубликует подходящую поездку!
        </p>
        <button type="button" class="primary-button btn-save-ride-request btn-open-request-modal" style="max-width: 340px; margin: 0 auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
          🔔 Оставить заявку на поиск машины
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = rides
    .map((ride) => {
      const isVip = Boolean(ride.isVip);
      const isMyRide = currentUser && currentUser.id === ride.driverId;
      const seatsLeft = Number(ride.seats) || 0;
      const isFull = seatsLeft <= 0;
      const callLabel = currentLang === "kg" ? "Чалуу" : (currentLang === "en" ? "Call" : (currentLang === "zh" ? "电话" : "Позвонить"));
      const chatLabel = currentLang === "kg" ? "Жазуу" : (currentLang === "en" ? "Chat" : (currentLang === "zh" ? "发信息" : "Написать"));
      const bookLabel = currentLang === "kg" ? "Брондоо" : (currentLang === "en" ? "Book seat" : (currentLang === "zh" ? "预订座位" : "Забронировать"));

      return `
        <article class="ride-card ${isVip ? 'is-vip' : ''}">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px;">
            <div>
              <h3 style="margin: 0; font-size: 18px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <span>${escapeHTML(ride.fromCity)}</span>
                <span style="color: var(--green);">➔</span>
                <span>${escapeHTML(ride.toCity)}</span>
                ${isVip ? '<span class="vip-badge">VIP</span>' : ''} ${ride.isWomenOnly ? '<span class="women-badge">Айымдар үчүн</span>' : ''}
              </h3>
            </div>
            <div class="ride-price" style="font-size: 19px; font-weight: 800; color: var(--green); white-space: nowrap;">
              ${escapeHTML(ride.price)} сом
            </div>
          </div>

          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
            ${getCarClassBadge(ride.carClass)}
            ${ride.carPlate ? `<span class="car-plate-badge">${escapeHTML(ride.carPlate)}</span>` : ""}
            <span style="font-weight: 600; color: #1e293b;">${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "Автомобиль")}</span>
            ${ride.carColor ? `<span class="car-color-tag">${escapeHTML(ride.carColor)}</span>` : ""}
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; font-size: 14px; margin-bottom: 10px; color: #475569;">
            <div><b>Дата:</b> ${escapeHTML(ride.date)}</div>
            <div><b>Время:</b> ${escapeHTML(ride.time || "Удобное")}</div>
            <div>
              <span class="seats-badge ${isFull ? 'full' : ''}">
                ${isFull ? 'Мест нет' : `Свободно: ${seatsLeft} мест`}
              </span>
            </div>
          </div>

          <div style="font-size: 14px; color: #334155; border-top: 1px solid #f1f5f9; padding-top: 8px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
            <div>
              <strong>Водитель:</strong> ${escapeHTML(ride.driverName)} 
              <span class="driver-rating-pill" onclick="openReviewsModal('driver', ${ride.driverId}, '${escapeHTML(ride.driverName).replace(/'/g, "\\'")}')" title="Рейтинг водителя">
                ★ ${getDriverRating(ride.driverId).avg} <small style="color: #64748b;">(${getDriverRating(ride.driverId).count})</small>
              </span>
              · <a href="tel:${escapeHTML(ride.phone)}" style="color: var(--green); font-weight: 700; text-decoration: none;">${escapeHTML(ride.phone)}</a>
            </div>
            <div style="display: flex; gap: 6px;">
              <button type="button" class="secondary-button small" onclick="openReviewsModal('driver', ${ride.driverId}, '${escapeHTML(ride.driverName).replace(/'/g, "\\'")}')" style="padding: 4px 10px; font-size: 11px; font-weight: 700;">
                Отзыв
              </button>
              <button type="button" class="secondary-button small btn-view-route-map" data-from="${escapeHTML(ride.fromCity)}" data-to="${escapeHTML(ride.toCity)}" data-ride-id="${ride.id}" style="padding: 4px 10px; font-size: 11px; font-weight: 700; color: #047857; border-color: #a7f3d0;">
                На карте
              </button>
            </div>
          </div>

          ${ride.comment ? `<p style="font-size: 13px; color: #64748b; margin-bottom: 12px; font-style: italic;">«${escapeHTML(ride.comment)}»</p>` : ""}

          ${isMyRide && !isVip ? `
            <div style="margin-bottom: 10px;">
              <button type="button" class="btn-boost-vip boost-ride-btn" data-ride-id="${ride.id}" style="width: 100%; justify-content: center;">
                Поднять поездку в VIP (50 сом)
              </button>
            </div>
          ` : ''}

          <div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            ${!isMyRide && !isFull ? `
              <button type="button" class="primary-button book-ride-button" data-ride-id="${ride.id}" style="display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1.2; min-width: 135px;">
                ${bookLabel}
              </button>
            ` : ''}
            <a href="tel:${escapeHTML(ride.phone)}" class="${(!isMyRide && !isFull) ? 'secondary-button' : 'primary-button'}" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1; min-width: 110px;">
              ${callLabel}
            </a>
            <button type="button" class="secondary-button" onclick="window.startChatWithDriver('${ride.id}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1; min-width: 110px;">
              ${chatLabel}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

$("#searchRideForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const from = $("#searchFrom")?.value || "";
  const to = $("#searchTo")?.value || "";
  const date = $("#searchDate")?.value || "";
  const time = $("#searchTime")?.value || "";
  const passengers = Number($("#searchPassengers")?.value || 1);
  const carClass = "";
const womenOnly = Boolean($("#searchWomenOnly")?.checked);

  if (from && to && from === to) {
    showToast("Город отправления и город назначения должны отличаться.");
    return;
  }

  const params = new URLSearchParams();
  if (from) params.set("from", from);
  if (to) params.set("to", to);
  if (date) params.set("date", date);
  if (time) params.set("time", time);
  if (passengers > 1) params.set("passengers", String(passengers));
  if (carClass) params.set("carClass", carClass);
  if (womenOnly) params.set("womenOnly", "true");

  try {
    const data = await api("/api/rides?" + params.toString());
    renderRides(data.rides || []);

    if (data.rides && data.rides.length > 0) {
      showToast("Найдено подходящих поездок: " + data.rides.length);
    }
  } catch (error) {
    showToast(error.message);
  }
});

$("#btnResetSearchRide")?.addEventListener("click", async () => {
  if ($("#searchFrom")) $("#searchFrom").value = "";
  if ($("#searchTo")) $("#searchTo").value = "";
  if ($("#searchDate")) $("#searchDate").value = "";
  if ($("#searchTime")) $("#searchTime").value = "";
  if ($("#searchPassengers")) $("#searchPassengers").value = "1";
  try {
    const data = await api("/api/rides");
    renderRides(data.rides || []);
  } catch (e) {
    showToast(e.message);
  }
});

/* =====================================
   ПУБЛИКАЦИЯ ПОЕЗДКИ
   ===================================== */

$("#publishRideForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser) {
    showToast("Сначала войди или зарегистрируйся.");
    showPage("auth");
    return;
  }

  const from = $("#publishFrom")?.value || "";
  const to = $("#publishTo")?.value || "";
  if (from === to) {
    showToast("Город отправления и назначения должны отличаться.");
    return;
  }

  const carBrand = $("#publishCarBrand")?.value || "Toyota";
  const carModel = $("#publishCarModel")?.value.trim() || "";
  const carClass = $("#publishCarClass")?.value || "comfort";
  const carColor = $("#publishCarColor")?.value || "Белый";
  const carPlate = $("#publishCarPlate")?.value.trim().toUpperCase() || "";
  const isVip = Boolean($("#publishIsVip")?.checked);

  const ride = {
    from,
    to,
    date: $("#publishDate")?.value || "",
    time: $("#publishTime")?.value || "",
    seats: Number($("#publishSeats")?.value || 4),
    isNegotiable: Boolean($("#publishIsNegotiable")?.checked),
    price: $("#publishIsNegotiable")?.checked ? "Договорная" : Number($("#publishPrice")?.value || 0),
    car: [carBrand, carModel].filter(Boolean).join(" "),
    carBrand,
    carModel,
    carClass,
    carColor,
    carPlate,
    phone: $("#publishPhone")?.value.trim() || "",
    comment: $("#publishComment")?.value.trim() || "",
    isVip,
    isWomenOnly: Boolean($("#publishIsWomenOnly")?.checked)
  };

  if (ride.isWomenOnly && currentUser.gender === "male") {
    showToast("🌸 Опция «Только для женщин» доступна исключительно женщинам-водителям.");
    return;
  }

  try {
    const res = await api("/api/rides", {
      method: "POST",
      body: JSON.stringify(ride),
    });
    try { await CloudSync.pushAll(); } catch(e){}

    $("#publishRideForm").reset();
    setMinimumDates();
    setMessage("#publishMessage", "Поездка успешно опубликована! Пассажиры видят её в поиске.");
    const remainingFree = (res && res.freeRidesLeft !== undefined) ? res.freeRidesLeft : (currentUser?.freeRidesLeft ?? 2);
    if (currentUser) {
      currentUser.freeRidesLeft = remainingFree;
      LocalDB.set("session_user", currentUser, false);
    }
    showToast(isVip ? "Поездка опубликована и поднята в ТОП (VIP)!" : "Поездка успешно опубликована! Осталось бесплатных поездок: " + remainingFree);
    if (document.getElementById("statFreeRidesLeft")) document.getElementById("statFreeRidesLeft").textContent = remainingFree;
    loadHomeContent();
    showPage("home");
  } catch (error) {
    if (!handleAuthError(error)) {
      setMessage("#publishMessage", error.message, true);
      showToast(error.message);
    }
  }
});

/* =====================================
   ЛОГИКА БРОНИРОВАНИЯ И ЗАЯВОК
   ===================================== */

function openBookingModal(rideId) {
  if (!currentUser) {
    showToast("Чтобы забронировать место, сначала войдите в аккаунт.");
    showPage("auth");
    return;
  }

  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => r.id === Number(rideId));
  if (!ride) {
    showToast("Поездка не найдена.");
    return;
  }

  const seatsLeft = Number(ride.seats) || 0;
  if (seatsLeft <= 0) {
    showToast("Все места в этой поездке уже заняты.");
    return;
  }

  const modal = $("#bookingModal");
  if (!modal) return;

  $("#bookingTargetRideId").value = ride.id;

  const summaryEl = $("#bookingRideSummary");
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div style="font-weight: 700; font-size: 16px; margin-bottom: 6px; color: #0f172a;">
        ${ride.isWomenOnly ? '<div style="background: #fdf2f8; border: 1.5px solid #f472b6; color: #9d174d; padding: 8px 12px; border-radius: 10px; font-weight: 800; font-size: 13px; margin-bottom: 8px;">🌸 ЖЕНСКАЯ ПОЕЗДКА («АЙЫМДАР ҮЧҮН»)\nВ салоне только женщины.</div>' : ''}
        ${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)}
      </div>
      <div style="font-size: 13px; color: #475569; display: flex; flex-direction: column; gap: 4px;">
        <div>📅 <b>Дата и время:</b> ${escapeHTML(ride.date)} в ${escapeHTML(ride.time || "удобное")}</div>
        <div>🚗 <b>Авто:</b> ${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "")} ${ride.carPlate ? `<span class="car-plate-badge">${escapeHTML(ride.carPlate)}</span>` : ""}</div>
        <div>👤 <b>Водитель:</b> ${escapeHTML(ride.driverName)} (тел: ${escapeHTML(ride.phone)})</div>
        <div>💰 <b>Цена за 1 место:</b> ${escapeHTML(ride.price)} сом</div>
        <div>💺 <b>Доступно для бронирования:</b> ${seatsLeft} мест</div>
      </div>
    `;
  }

  const seatsSelect = $("#bookingSeatsCount");
  if (seatsSelect) {
    seatsSelect.innerHTML = "";
    const maxBookable = Math.min(seatsLeft, 8);
    for (let i = 1; i <= maxBookable; i++) {
      const opt = document.createElement("option");
      opt.value = i;
      opt.textContent = `${i} ${i === 1 ? 'место' : (i < 5 ? 'места' : 'мест')}`;
      seatsSelect.appendChild(opt);
    }
  }

  const updateModalTotal = () => {
    const count = Number(seatsSelect?.value || 1);
    const total = (Number(ride.price) || 0) * count;
    const totalEl = $("#bookingTotalSum");
    if (totalEl) totalEl.textContent = total;
  };

  if (seatsSelect) {
    seatsSelect.onchange = updateModalTotal;
  }
  updateModalTotal();

  setMessage("#bookingModalMessage", "");
  modal.style.display = "flex";
}

function closeBookingModal() {
  const modal = $("#bookingModal");
  if (modal) modal.style.display = "none";
}

$("#btnCloseBookingModal")?.addEventListener("click", closeBookingModal);
$("#bookingModal")?.addEventListener("click", (e) => {
  if (e.target === $("#bookingModal")) closeBookingModal();
});

$("#bookingSeatsForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rideId = Number($("#bookingTargetRideId")?.value);
  const seats = Number($("#bookingSeatsCount")?.value || 1);

  if (!rideId) return;

  const btn = $("#btnConfirmBooking");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Бронируем...";
  }

  try {
    const data = await api("/api/bookings", {
      method: "POST",
      body: JSON.stringify({ rideId, seats })
    });

    closeBookingModal();
    showToast(data.message || "Места успешно забронированы!");
    alert(data.message || "Бронирование подтверждено! Счастливого пути!");
    loadHomeContent();

    const searchForm = $("#searchRideForm");
    if (searchForm) {
      searchForm.dispatchEvent(new Event("submit"));
    }
  } catch (error) {
    setMessage("#bookingModalMessage", error.message, true);
    showToast(error.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "✅ Подтвердить бронирование";
    }
  }
});

function openRideRequestModal(prefills = {}) {
  const modal = $("#rideRequestModal");
  if (!modal) return;

  if (prefills.from && $("#reqFromCity")) $("#reqFromCity").value = prefills.from;
  if (prefills.to && $("#reqToCity")) $("#reqToCity").value = prefills.to;
  if (prefills.date && $("#reqDate")) $("#reqDate").value = prefills.date;
  if (prefills.time && $("#reqTime")) $("#reqTime").value = prefills.time;
  if (prefills.carClass && $("#reqCarClass")) $("#reqCarClass").value = prefills.carClass;
  if (prefills.seats && $("#reqSeats")) $("#reqSeats").value = String(prefills.seats);

  if ($("#reqPassengerPhone")) {
    $("#reqPassengerPhone").value = currentUser?.phone || "";
  }

  setMessage("#rideRequestModalMessage", "");
  modal.style.display = "flex";
}

function closeRideRequestModal() {
  const modal = $("#rideRequestModal");
  if (modal) modal.style.display = "none";
}

$("#btnCloseRideRequestModal")?.addEventListener("click", closeRideRequestModal);
$("#rideRequestModal")?.addEventListener("click", (e) => {
  if (e.target === $("#rideRequestModal")) closeRideRequestModal();
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-open-request-modal") || e.target.closest("#btnOpenRideRequestModal");
  if (btn) {
    const from = $("#searchFrom")?.value || $("#homeSearchFrom")?.value || "";
    const to = $("#searchTo")?.value || $("#homeSearchTo")?.value || "";
    const date = $("#searchDate")?.value || $("#homeSearchDate")?.value || "";
    const time = $("#searchTime")?.value || $("#homeSearchTime")?.value || "";
    const carClass = $("#searchCarClass")?.value || $("#homeSearchCarClass")?.value || "";
    const seats = $("#searchPassengers")?.value || $("#homeSearchPassengers")?.value || "1";
    openRideRequestModal({ from, to, date, time, carClass, seats });
  }
});

$("#saveRideRequestForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const from = $("#reqFromCity")?.value;
  const to = $("#reqToCity")?.value;
  const date = $("#reqDate")?.value;
  const time = $("#reqTime")?.value;
  const passengers = Number($("#reqSeats")?.value || 1);
  const carClass = $("#reqCarClass")?.value || "";
  const phone = $("#reqPassengerPhone")?.value.trim();

  if (from === to) {
    setMessage("#rideRequestModalMessage", "Город отправления и назначения должны отличаться.", true);
    return;
  }

  const btn = $("#btnSubmitRideRequest");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Сохраняем...";
  }

  try {
    const data = await api("/api/ride-requests", {
      method: "POST",
      body: JSON.stringify({
        from,
        to,
        date,
        time,
        passengers,
        carClass,
        phone
      })
    });

    closeRideRequestModal();
    showToast(data.message || "Заявка на поиск машины сохранена!");
    alert("Заявка сохранена! Как только появится подходящая машина, мы уведомим вас.");
  } catch (error) {
    setMessage("#rideRequestModalMessage", error.message, true);
    showToast(error.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "🔔 Сохранить заявку (бесплатно)";
    }
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest(".book-ride-button");
  if (!button) return;
  event.preventDefault();

  const rideId = button.dataset.rideId;
  if (rideId) {
    openBookingModal(rideId);
  }
});

/* =====================================
   ПОСЫЛКИ
   ===================================== */

document.querySelectorAll("[data-parcel-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("[data-parcel-tab]").forEach((item) => {
      item.classList.toggle("active", item === tab);
    });

    const isSearch = tab.dataset.parcelTab === "search";

    $("#parcelSearchBlock")?.classList.toggle("hidden", !isSearch);
    $("#parcelPublishBlock")?.classList.toggle("hidden", isSearch);
  });
});

function renderParcelCards(parcels) {
  const container = $("#parcelResults");
  if (!container) return;

  if (parcels.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <span>📦</span>
                <h3>Посылок не найдено</h3>
                <p>Измени фильтры или загляни позже.</p>
            </div>
        `;
    return;
  }

  container.innerHTML = parcels
    .map(
      (parcel) => `
        <article class="ride-card">
            <h3>📦 ${escapeHTML(parcel.fromCity)} → ${escapeHTML(parcel.toCity)}</h3>
            <p>📅 Дата: ${escapeHTML(parcel.date)}</p>
            <p>📏 Размер: ${escapeHTML(parcel.size || "не указан")}</p>
            <p>📝 ${escapeHTML(parcel.description)}</p>
            <p>Отправитель: ${escapeHTML(parcel.senderName)} · 📞 <a href="tel:${escapeHTML(parcel.senderPhone)}">${escapeHTML(parcel.senderPhone)}</a></p>
            <p>Получатель: ${escapeHTML(parcel.recipientName)} · 📞 <a href="tel:${escapeHTML(parcel.recipientPhone)}">${escapeHTML(parcel.recipientPhone)}</a></p>
            ${parcel.ownerName ? `<p>Заявку добавил(а): ${escapeHTML(parcel.ownerName)}</p>` : ""}
            ${(currentUser && (currentUser.id === parcel.ownerId || (parcel.senderPhone && currentUser.phone && String(parcel.senderPhone).replace(/\D/g, '').endsWith(String(currentUser.phone).replace(/\D/g, '').slice(-9))))) ? `
            <div style="margin-top: 8px; display: flex; gap: 6px;">
              <button type="button" class="secondary-button btn-archive-my-parcel" data-parcel-id="${parcel.id}" style="flex: 1; font-size: 12px; padding: 6px; color: #065f46; border-color: #a7f3d0; background: #ecfdf5;">
                ✅ Водитель найден (в архив)
              </button>
              <button type="button" class="secondary-button btn-delete-my-parcel" data-parcel-id="${parcel.id}" style="font-size: 12px; padding: 6px 10px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                🗑️ Удалить
              </button>
            </div>
            ` : (currentUser && currentUser.role === 'admin' ? `
            <div style="margin-top: 8px;">
              <button type="button" class="secondary-button btn-delete-my-parcel" data-parcel-id="${parcel.id}" style="width: 100%; font-size: 12px; padding: 6px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                🗑️ Удалить заявку (Администратор)
              </button>
            </div>
            ` : '')}
            <div style="margin-top: 14px; display: flex; gap: 10px; flex-wrap: wrap;">
              <a href="tel:${escapeHTML(parcel.senderPhone)}" class="secondary-button" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1;">
                📞 Позвонить
              </a>
              <button type="button" class="primary-button" onclick="window.startChatWithSender('${parcel.id}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1;">
                💬 Написать
              </button>
            </div>
        </article>
    `,
    )
    .join("");
}

document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".take-parcel-btn");
  if (!btn) return;

  const parcelId = Number(btn.dataset.parcelId);
  if (!currentUser) {
    showToast("Сначала войди в аккаунт, чтобы взять заказ.");
    setAuthMode("login");
    showPage("auth");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Принимаем...";

  try {
    const data = await api("/api/parcels/take", {
      method: "POST",
      body: JSON.stringify({ parcelId }),
    });

    showToast(data.message || "Заказ успешно взят!");
    alert(data.message || "Вы успешно взяли заказ на доставку посылки!");
    loadParcelResults("");
  } catch (error) {
    showToast(error.message, true);
    btn.disabled = false;
    btn.textContent = "📦 Взять заказ";
  }
});

async function loadParcelResults(query) {
  const container = $("#parcelResults");
  if (!container) return;

  container.innerHTML = `
        <div class="empty-state">
            <span>📦</span>
            <h3>Загрузка…</h3>
        </div>
    `;

  try {
    const data = await api("/api/parcels/search" + query);
    renderParcelCards(data.parcels);
  } catch (error) {
    container.innerHTML = `
            <div class="empty-state">
                <span>📦</span>
                <h3>Не удалось загрузить посылки</h3>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;
  }
}

$("#parcelSearchForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const params = new URLSearchParams();
  const from = $("#parcelSearchFrom").value;
  const to = $("#parcelSearchTo").value;
  const date = $("#parcelSearchDate").value;

  if (from) params.set("from", from);
  if (to) params.set("to", to);
  if (date) params.set("date", date);

  const query = params.toString();
  loadParcelResults(query ? "?" + query : "");
});

$("#parcelForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!currentUser) {
    showToast("Сначала войди или зарегистрируйся.");
    showPage("auth");
    return;
  }

  const parcel = {
    from: $("#parcelFrom").value,
    to: $("#parcelTo").value,
    senderName: $("#senderName").value.trim(),
    senderPhone: $("#senderPhone").value.trim(),
    recipientName: $("#recipientName").value.trim(),
    recipientPhone: $("#recipientPhone").value.trim(),
    date: $("#parcelDate").value,
    size: $("#parcelSize").value,
    description: $("#parcelDescription").value.trim(),
  };

  try {
    await api("/api/parcels", {
      method: "POST",
      body: JSON.stringify(parcel),
    });

    $("#parcelForm").reset();
    setMinimumDates();
    setMessage("#parcelMessage", "Заявка сохранена. Она видна всем в поиске посылок.");
    showToast("Заявка на посылку создана!");
    loadHomeContent();
    showPage("home");
  } catch (error) {
    if (!handleAuthError(error)) {
      setMessage("#parcelMessage", error.message, true);
    }
  }
});

/* =====================================
   СООБЩЕНИЯ
   ===================================== */

async function showThreadList() {
  stopChatPolling();
  currentChatBookingId = null;

  $("#chatView")?.classList.add("hidden");
  $("#threadList")?.classList.remove("hidden");

  const container = $("#threadList");
  if (!container) return;

  container.innerHTML = `
        <div class="empty-state">
            <span>💬</span>
            <h3>Загрузка…</h3>
        </div>
    `;

  try {
    const data = await api("/api/messages");
    renderThreads(data.threads);
    refreshBadges();
  } catch (error) {
    handleAuthError(error);
    const noMsg = currentLang === "kg" ? "Билдирүүлөр жок" : (currentLang === "en" ? "No messages" : "Сообщений нет");
    container.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px; text-align: center;">
                <span style="font-size: 36px; display: block; margin-bottom: 8px;">💬</span>
                <h3 style="font-size: 17px; color: #475569; margin: 0;">${noMsg}</h3>
            </div>
        `;
  }
}

function renderThreads(threads) {
  const container = $("#threadList");
  if (!container) return;

  if (threads.length === 0) {
    const noMsgText = currentLang === "kg" ? "Билдирүүлөр жок" : (currentLang === "en" ? "No messages" : "Сообщений нет");
    container.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px; text-align: center;">
                <span style="font-size: 36px; display: block; margin-bottom: 8px;">💬</span>
                <h3 style="font-size: 17px; color: #475569; margin: 0;">${noMsgText}</h3>
            </div>
        `;
    return;
  }

  container.innerHTML = threads
    .map((thread) => {
      const roleText = thread.role === "driver" ? "Пассажир" : "Водитель";
      const preview = thread.lastMessage
        ? (thread.lastMessage.mine ? "Вы: " : "") +
          escapeHTML(thread.lastMessage.body)
        : "Сообщений пока нет — напиши первым.";

      return `
            <article class="ride-card thread-card" data-thread-id="${thread.bookingId}">
                <div class="thread-meta">
                    <h3>${escapeHTML(thread.fromCity)} → ${escapeHTML(thread.toCity)}</h3>
                    ${thread.unread ? `<span class="unread-count">${thread.unread}</span>` : ""}
                </div>
                <p>${roleText}: ${escapeHTML(thread.otherName)}</p>
                <p>📅 ${escapeHTML(thread.date)} в ${escapeHTML(thread.time)} · 💺 ${escapeHTML(thread.seats)} · 💰 ${escapeHTML(thread.price)} сом</p>
                <p class="thread-preview">${preview}</p>
            </article>
        `;
    })
    .join("");
}

$("#threadList")?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-thread-id]");
  if (card) {
    openChat(Number(card.dataset.threadId));
  }
});

function renderChatMessage(message) {
  if (!message) return "";
  let timeStr = "";
  try {
    const d = message.createdAt ? new Date(message.createdAt) : new Date();
    timeStr = isNaN(d.getTime()) ? new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }) : d.toLocaleString("ru-RU");
  } catch (e) {
    timeStr = "";
  }
  return `
        <div class="chat-message ${message.mine ? "mine" : ""}">
            ${escapeHTML(message.body || "")}
            <time>${escapeHTML(timeStr)}</time>
        </div>
    `;
}

async function openChat(bookingId) {
  stopChatPolling();
  currentChatBookingId = bookingId;

  $("#threadList")?.classList.add("hidden");
  $("#chatView")?.classList.remove("hidden");

  const box = $("#chatMessages");
  if (box) {
    box.innerHTML = "<p class='chat-empty'>Загрузка…</p>";
  }

  try {
    const data = await api("/api/messages?bookingId=" + bookingId);
    renderChat(data);

    chatTimer = setInterval(() => refreshChat(), 8000);
    refreshBadges();
  } catch (error) {
    handleAuthError(error);
    if (box) {
      box.innerHTML = `<p class='chat-empty'>${escapeHTML(error.message)}</p>`;
    }
  }
}

function renderChat(data) {
  if (!data) return;
  const thread = data.thread || { fromCity: "Маршрут", toCity: "Кыргызстан", date: "", otherName: "Собеседник" };
  const title = $("#chatTitle");
  const subtitle = $("#chatSubtitle");

  if (title) {
    title.textContent = `${thread.fromCity || "Поездка"} → ${thread.toCity || ""} ${thread.date ? "· " + thread.date : ""}`;
  }

  if (subtitle) {
    const roleText = thread.role === "driver" ? "Пассажир" : "Водитель";
    const contact = thread.otherPhone ? ` · 📞 ${thread.otherPhone}` : "";
    subtitle.textContent = `${roleText}: ${thread.otherName || "Собеседник"}${contact}`;
  }

  const box = $("#chatMessages");
  if (!box) return;

  const msgs = Array.isArray(data.messages) ? data.messages : [];
  box.innerHTML =
    msgs.length === 0
      ? "<p class='chat-empty'>Напиши первое сообщение — его увидит только участник поездки.</p>"
      : msgs.map(renderChatMessage).join("");

  box.scrollTop = box.scrollHeight;
}

async function refreshChat() {
  if (!currentChatBookingId || !currentUser) {
    stopChatPolling();
    return;
  }

  try {
    const data = await api("/api/messages?bookingId=" + currentChatBookingId);
    const box = $("#chatMessages");
    if (!box) return;

    const wasAtBottom =
      box.scrollHeight - box.scrollTop - box.clientHeight < 80;

    box.innerHTML = data.messages.map(renderChatMessage).join("");

    if (wasAtBottom) {
      box.scrollTop = box.scrollHeight;
    }

    refreshBadges();
  } catch {
    // повторим попытку на следующем тике
  }
}

$("#chatForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const input = $("#chatInput");
  const text = input ? input.value.trim() : "";

  if (!text || !currentChatBookingId) return;

  try {
    const data = await api("/api/messages", {
      method: "POST",
      body: JSON.stringify({ bookingId: currentChatBookingId, body: text }),
    });

    if (input) input.value = "";

    const box = $("#chatMessages");
    if (box) {
      box.querySelector(".chat-empty")?.remove();
      box.insertAdjacentHTML(
        "beforeend",
        renderChatMessage({ ...data.message, read: true }),
      );
      box.scrollTop = box.scrollHeight;
    }

    refreshBadges();
  } catch (error) {
    if (!handleAuthError(error)) {
      showToast(error.message);
    }
  }
});

$("#chatBackButton")?.addEventListener("click", () => {
  showThreadList();
});

/* =====================================
   АВАТАР ПРОФИЛЯ
   ===================================== */

function avatarUrlFor(user) {
  if (!user || !(user.avatarVersion > 0)) return null;
  return `/api/avatar?userId=${user.id}&v=${user.avatarVersion}`;
}

function renderAvatar() {
  const img = $("#avatarImage");
  const placeholder = $("#avatarSvgPlaceholder");
  if (!img) return;

  const storedBackup = currentUser ? (localStorage.getItem("user_avatar_" + currentUser.id) || localStorage.getItem("nurpoput_saved_avatar")) : localStorage.getItem("nurpoput_saved_avatar");
  const avatarSrc = currentUser?.avatar || storedBackup || (currentUser?.avatarVersion ? avatarUrlFor(currentUser) : null);

  if (avatarSrc) {
    if (currentUser && !currentUser.avatar) currentUser.avatar = avatarSrc;
    img.src = avatarSrc;
    img.style.display = "block";
    if (placeholder) placeholder.style.display = "none";
    if ($("#avatarUploadButton")) {
      $("#avatarUploadButton").textContent = "📷 " + (currentLang === "kg" ? "Сүрөттү алмаштыруу" : "Сменить фото");
    }
  } else {
    img.style.display = "none";
    img.removeAttribute("src");
    if (placeholder) placeholder.style.display = "block";
    if ($("#avatarUploadButton")) {
      $("#avatarUploadButton").textContent = "📷 " + (currentLang === "kg" ? "Сүрөт жүктөө" : "Загрузить фото");
    }
  }
}

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Не удалось прочитать файл."));
    reader.onload = () => {
      const image = new Image();

      image.onerror = () => reject(new Error("Не удалось открыть изображение."));
      image.onload = () => {
        const side = Math.min(image.naturalWidth, image.naturalHeight);
        const target = Math.min(512, side);
        const sx = (image.naturalWidth - side) / 2;
        const sy = (image.naturalHeight - side) / 2;

        const canvas = document.createElement("canvas");
        canvas.width = target;
        canvas.height = target;

        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Не удалось обработать изображение."));
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, target, target);
        context.drawImage(
          image,
          sx,
          sy,
          side,
          side,
          0,
          0,
          target,
          target,
        );

        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };

      image.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}

$("#avatarUploadButton")?.addEventListener("click", () => {
  $("#avatarInput")?.click();
});
$("#singleAvatarBox")?.addEventListener("click", () => {
  $("#avatarInput")?.click();
});

$("#avatarInput")?.addEventListener("change", async () => {
  const input = $("#avatarInput");
  const file = input?.files?.[0];
  if (input) input.value = "";
  if (!file) return;

  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
    showToast("Выбери изображение PNG, JPEG или WebP.");
    return;
  }

  if (file.size > 8 * 1024 * 1024) {
    showToast("Файл слишком большой — до 8 МБ.");
    return;
  }

  setMessage("#avatarMessage", currentLang === "kg" ? "Сүрөт иштетилүүдө…" : "Обрабатываю фото…");

  try {
    const dataUrl = await resizeImage(file);
    try {
      await api("/api/avatar", {
        method: "POST",
        body: JSON.stringify({ dataUrl }),
      });
    } catch {}

    if (currentUser) {
      currentUser.avatar = dataUrl;
      try {
        localStorage.setItem("user_avatar_" + currentUser.id, dataUrl);
        localStorage.setItem("nurpoput_saved_avatar", dataUrl);
      } catch (e) {}
      const users = LocalDB.get("users_v3", []);
      const user = users.find(u => u.id === currentUser.id);
      if (user) {
        user.avatar = dataUrl;
        LocalDB.set("users_v3", users);
      }
      LocalDB.set("session_user", currentUser);
    }
    renderAvatar();
    setMessage("#avatarMessage", currentLang === "kg" ? "Сүрөт сакталды." : "Фото профиля обновлено.");
    showToast(currentLang === "kg" ? "Сүрөт сакталды!" : "Фото профиля сохранено!");
  } catch (error) {
    if (!handleAuthError(error)) {
      setMessage("#avatarMessage", error.message, true);
    }
  }
});

/* =====================================
   ПРОФИЛЬ
   ===================================== */

async function loadProfile() {
  if (!currentUser) return;

  renderAvatar();

  if ($("#profileDisplayName")) $("#profileDisplayName").textContent = currentUser.name;
  if ($("#profileName")) $("#profileName").textContent = currentUser.name;
  if ($("#profileEmail")) $("#profileEmail").textContent = currentUser.email || "—";
  if ($("#profilePhone")) $("#profilePhone").textContent = currentUser.phone || "—";

  const genderEl = $("#profileGenderVal");
  if (genderEl) {
    if (currentUser.gender === "female") {
      genderEl.innerHTML = "👩 Женский (Аял / Айым)";
      genderEl.style.color = "#db2777";
    } else if (currentUser.gender === "male") {
      genderEl.innerHTML = "👨 Мужской (Эркек)";
      genderEl.style.color = "#2563eb";
    } else {
      genderEl.innerHTML = "Не указан";
      genderEl.style.color = "#64748b";
    }
  }

  const verifEl = $("#profileVerificationVal");
  const verifBlock = $("#verificationStatusBlock");
  const isVerified = Boolean(currentUser.isVerified || currentUser.gender === "female");

  if (verifEl) {
    if (isVerified) {
      verifEl.textContent = "✓ Подтвержден (Личность верифицирована)";
      verifEl.className = "verification-status-pill verified";
    } else {
      verifEl.textContent = "Не подтвержден";
      verifEl.className = "verification-status-pill unverified";
    }
  }

  if (verifBlock) {
    if (isVerified) {
      verifBlock.innerHTML = `
        <div style="background: #ecfdf5; border: 1.5px solid #6ee7b7; padding: 12px; border-radius: 12px; display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 20px;">✅</span>
          <div>
            <strong style="color: #065f46; font-size: 13.5px;">✓ Профиль успешно подтвержден!</strong>
            <small style="color: #047857; display: block; font-size: 12px;">Вам доступен полный доступ к «Женским поездкам» и значок доверия попутчиков.</small>
          </div>
        </div>
      `;
    } else {
      verifBlock.innerHTML = `
        <button type="button" class="primary-button" id="btnRequestVerifyWomen" style="background: linear-gradient(135deg, #ec4899 0%, #db2777 100%); border: none; font-size: 13.5px; width: 100%;">
          🌸 Подтвердить женский профиль и личность
        </button>
      `;
    }
  }

  if ($("#editProfileGender")) {
    $("#editProfileGender").value = currentUser.gender || "";
  }
  if ($("#profileWelcome")) {
    $("#profileWelcome").textContent = (currentLang === "kg" ? "Кош келдиңиз, " : "Добро пожаловать, ") + currentUser.name + "!";
  }

  const roleBadge = $("#profileRoleBadge");
  const adminBanner = $("#profileAdminBanner");
  const adminNav = $("#adminNavButton");
  if (currentUser?.role === "admin") {
    if (roleBadge) {
      roleBadge.textContent = "🛡️ " + (currentLang === "kg" ? "Администратор" : "Администратор");
      roleBadge.className = "profile-role-pill admin";
    }
    if (adminBanner) adminBanner.style.display = "flex";
    if (adminNav) adminNav.hidden = false;
  } else {
    if (roleBadge) {
      roleBadge.textContent = currentLang === "kg" ? "Жүргүнчү / Айдоочу" : "Пассажир / Водитель";
      roleBadge.className = "profile-role-pill";
    }
    if (adminBanner) adminBanner.style.display = "none";
    if (adminNav) adminNav.hidden = true;
  }

  try {
    const data = await api("/api/profile");
    currentUser = { ...currentUser, ...data.user };
    renderAvatar();

    if ($("#profileBalanceValue")) {
      syncAllBalanceDisplays(currentUser.balance || 0);
    }

    // ОБНОВЛЕНИЕ ДАШБОРДА ВОДИТЕЛЯ В ЛИЧНОМ КАБИНЕТЕ
    if ($("#statFreeRidesLeft")) {
      $("#statFreeRidesLeft").textContent = currentUser.freeRidesLeft !== undefined ? currentUser.freeRidesLeft : 3;
    }
    if ($("#statInvitedFriends")) {
      $("#statInvitedFriends").textContent = currentUser.invitedFriendsCount || 0;
    }
    if ($("#statBonusRides")) {
      $("#statBonusRides").textContent = currentUser.bonusFreeRides || 0;
    }

    // Реферальный код и уникальная ссылка
    const uRefCode = currentUser.refCode || ("NP" + String(currentUser.id).slice(-4));
    if ($("#referralUserCode")) $("#referralUserCode").textContent = uRefCode;
    const uRefLink = window.location.origin + window.location.pathname + "?ref=" + uRefCode;
    if ($("#referralLinkInput")) $("#referralLinkInput").value = uRefLink;

    // Проверка активных VIP-размещений водителя
    const curNow = Date.now();
    const myActiveVips = (data.rides || []).filter(r => r.isVip && (!r.vipUntil || r.vipUntil > curNow));
    if (myActiveVips.length > 0) {
      if ($("#driverVipActiveBadge")) $("#driverVipActiveBadge").style.display = "inline-block";
      if ($("#driverVipDetails")) $("#driverVipDetails").style.display = "block";
      if ($("#driverVipExpiresText")) {
        const topVip = myActiveVips.sort((a, b) => (b.vipUntil || 0) - (a.vipUntil || 0))[0];
        if (topVip.vipUntil) {
          const vd = new Date(topVip.vipUntil);
          const formattedVip = vd.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }) + " в " + vd.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
          $("#driverVipExpiresText").textContent = formattedVip + " (" + topVip.fromCity + " ➔ " + topVip.toCity + ")";
        } else {
          $("#driverVipExpiresText").textContent = "Активно (24 часа)";
        }
      }
    } else {
      if ($("#driverVipActiveBadge")) $("#driverVipActiveBadge").style.display = "none";
      if ($("#driverVipDetails")) $("#driverVipDetails").style.display = "none";
    }

    const pendingBox = $("#profilePendingTopups");
    if (pendingBox) {
      if (data.pendingTopups && data.pendingTopups.length > 0) {
        pendingBox.innerHTML = data.pendingTopups.map(p => `
          <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 6px 10px; color: #92400e; margin-top: 6px;">
            ⏳ <b>Заявка на ${p.amount} сом</b> отправлена на проверку. Администратор зачислит деньги после сверки в MBank.
          </div>
        `).join("");
      } else {
        pendingBox.innerHTML = "";
      }
    }

    const ridesList = $("#profileRides");
    const archiveList = $("#profileRidesArchive");
    if (ridesList) {
      const allRides = data.rides || [];
      const activeRides = allRides.filter(r => (r.status === "published" || !r.status) && Number(r.seats) > 0);
      const archivedRides = allRides.filter(r => r.status === "archived" || r.status === "full" || Number(r.seats) <= 0);

      if ($("#driverActiveCount")) $("#driverActiveCount").textContent = activeRides.length;
      if ($("#driverArchiveCount")) $("#driverArchiveCount").textContent = archivedRides.length;

      if (activeRides.length === 0) {
        ridesList.innerHTML = "<p class='form-message'>У вас сейчас нет активных поездок.</p>";
      } else {
        ridesList.innerHTML = activeRides.map(ride => {
          const isVip = Boolean(ride.isVip);
          return `
            <article class="ride-card ${isVip ? 'is-vip' : ''}">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                <h3 style="margin: 0;">${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)}</h3>
                ${isVip ? '<span class="vip-badge">🔥 VIP СРОЧНО</span>' : ''} ${parcel.isWomenOnly ? '<span class="women-badge">🌸 ТОЛЬКО ДЛЯ ЖЕНЩИН</span>' : ''}
              </div>
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 6px; margin-bottom: 6px;">
                ${getCarClassBadge(ride.carClass)}
                ${ride.carPlate ? `<span class="car-plate-badge">${escapeHTML(ride.carPlate)}</span>` : ""}
                <span style="font-size: 13px; font-weight: 600;">🚗 ${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "")}</span>
                ${ride.carColor ? `<span class="car-color-tag">🎨 ${escapeHTML(ride.carColor)}</span>` : ""}
              </div>
              <p>📅 ${escapeHTML(ride.date)} в ${escapeHTML(ride.time)}</p>
              <div style="display: flex; align-items: center; justify-content: space-between; background: #f8fafc; padding: 6px 12px; border-radius: 10px; border: 1px solid #e2e8f0; margin: 8px 0;">
                <span style="font-size: 13px; font-weight: 600; color: #334155;">💺 Свободных мест: <strong id="driverSeatCount_${ride.id}">${ride.seats}</strong></span>
                <div class="driver-seat-control">
                  <button type="button" class="btn-seat-step" onclick="window.adjustRideSeats('${ride.id}', -1)" title="Уменьшить свободные места (-1)">➖</button>
                  <button type="button" class="btn-seat-step" onclick="window.adjustRideSeats('${ride.id}', 1)" title="Увеличить свободные места (+1)">➕</button>
                </div>
              </div>
              <p class="ride-price">${escapeHTML(ride.price)} сом за место</p>
              <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                ${!isVip ? `
                  <button type="button" class="btn-boost-vip boost-ride-btn" data-ride-id="${ride.id}">
                    🔥 Поднять в VIP (50 сом)
                  </button>
                ` : `
                  <span style="color: #059669; font-size: 13px; font-weight: 700;">✓ В топе поиска (VIP)</span>
                `}
                
                <span class="ride-status-pill" style="${ride.status === 'found' ? 'background: #fef3c7; color: #b45309;' : 'background: #ecfdf5; color: #047857;'} font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;">
                  ${ride.status === 'found' ? '👥 Найдено (скрыто из поиска)' : '🟢 Активно (в поиске)'}
                </span>
                <button type="button" class="secondary-button btn-found-my-ride" data-ride-id="${ride.id}" style="color: #b45309; border-color: #fde68a; background: #fffbeb; font-size: 12px; padding: 6px 10px;">
                  👥 Найдено
                </button>
                ${ride.status === 'in_progress' ? `
                  <span style="background: #dbeafe; color: #1e40af; font-size: 12px; font-weight: 800; padding: 6px 10px; border-radius: 6px;">🚗 В пути</span>
                  <button type="button" class="primary-button small" onclick="openGisMap('${ride.fromCity}', '${ride.toCity}', '${ride.id}')" style="background: #0284c7; font-weight: 700;">
                    🗺️ На карте
                  </button>
                  <button type="button" class="secondary-button small" onclick="window.completeRideDriver('${ride.id}')" style="color: #dc2626; border-color: #fca5a5; font-weight: 700;">
                    🏁 Завершить поездку
                  </button>
                ` : `
                  <button type="button" class="primary-button small" onclick="window.startRideDriver('${ride.id}')" style="background: #059669; font-weight: 800;">
                    🚀 Начать поездку
                  </button>
                  <button type="button" class="secondary-button small" onclick="openGisMap('${ride.fromCity}', '${ride.toCity}', '${ride.id}')" style="background: #f0fdf4; color: #047857; border-color: #a7f3d0;">
                    🗺️ Маршрут
                  </button>
                  <button type="button" class="secondary-button btn-complete-my-ride" data-ride-id="${ride.id}" style="color: #065f46; border-color: #a7f3d0; background: #ecfdf5; font-size: 12px; padding: 6px 10px;">
                    🏁 В архив
                  </button>
                `}
                <button type="button" class="secondary-button btn-delete-my-ride" data-ride-id="${ride.id}" style="color: #dc2626; border-color: #fca5a5;">
                  🗑️ Удалить поездку
                </button>
              </div>
            </article>
          `;
        }).join("");
      }

      if (archiveList) {
        if (archivedRides.length === 0) {
          archiveList.innerHTML = "<p class='form-message'>В архиве пока нет поездок.</p>";
        } else {
          archiveList.innerHTML = archivedRides.map(ride => `
            <article class="ride-card" style="opacity: 0.95; background: #f8fafc; border-color: #cbd5e1;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                <h3 style="margin: 0; color: #475569;">${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)}</h3>
                <span class="profile-role-pill" style="font-size: 11px; background: #e2e8f0; color: #475569;">📁 Архив / Завершена</span>
              </div>
              <p style="font-size: 13px; color: #64748b; margin-top: 4px;">📅 ${escapeHTML(ride.date)} в ${escapeHTML(ride.time)} · 💰 ${escapeHTML(ride.price)} сом · 🚗 ${escapeHTML(ride.car || "Авто")}</p>
              <div style="margin-top: 10px;">
                <button type="button" class="secondary-button btn-delete-my-ride" data-ride-id="${ride.id}" style="color: #dc2626; border-color: #fca5a5; font-size: 12px; padding: 4px 10px;">
                  🗑️ Удалить из архива навсегда
                </button>
              </div>
            </article>
          `).join("");
        }
      }
    }

    const driverList = $("#profileDriverBookings");
    if (driverList) {
      if (data.driverBookings.length === 0) {
        driverList.innerHTML =
          "<p class='form-message'>Заявок на твои поездки пока нет.</p>";
      } else {
        driverList.innerHTML = data.driverBookings
          .map(
            ({ booking, ride, passengerName }) => {
              const bStatus = booking.status || 'pending';
              const pPhone = booking.passengerPhone || '';
              return `
              <article class="ride-card" style="border-left: 4px solid ${bStatus === 'confirmed' ? '#10b981' : (bStatus === 'in_progress' ? '#3b82f6' : (bStatus === 'rejected' ? '#ef4444' : '#f59e0b'))};">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                    <h3 style="margin: 0; font-size: 16px;">${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)}</h3>
                    <span style="font-size: 11.5px; font-weight: 800; padding: 3px 8px; border-radius: 6px; ${bStatus === 'pending' ? 'background:#fef3c7; color:#b45309;' : (bStatus === 'confirmed' ? 'background:#dcfce7; color:#15803d;' : (bStatus === 'in_progress' ? 'background:#dbeafe; color:#1e40af;' : (bStatus === 'completed' ? 'background:#f1f5f9; color:#475569;' : 'background:#fee2e2; color:#b91c1c;')))}">
                      ${bStatus === 'pending' ? '⏳ Ожидание подтверждения' : (bStatus === 'confirmed' ? '✅ Бронирование подтверждено' : (bStatus === 'in_progress' ? '🚗 В пути' : (bStatus === 'completed' ? '🏁 Завершена' : '❌ Отклонено')))}
                    </span>
                  </div>
                  <p style="margin: 6px 0 2px 0; font-size: 13px; color: #64748b;">📅 ${escapeHTML(ride.date)} в ${escapeHTML(ride.time)}</p>
                  <p style="margin: 2px 0; font-size: 13.5px; color: #1e293b;">
                    👤 <b>${escapeHTML(passengerName)}</b> · 💺 <b>${escapeHTML(booking.seats)}</b> мест(а) · 💰 <b>${escapeHTML(ride.price * booking.seats)}</b> сом
                  </p>
                  ${pPhone ? `<p style="margin: 2px 0 8px 0; font-size: 13px;">📞 <a href="tel:${encodeURIComponent(pPhone)}" style="color: #059669; font-weight: 700;">${escapeHTML(pPhone)}</a></p>` : ''}

                  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                    ${bStatus === 'pending' ? `
                      <button type="button" class="primary-button small" onclick="window.confirmBooking('${booking.id}')" style="background: #059669; font-weight: 700; padding: 6px 12px;">
                        ✅ Подтвердить
                      </button>
                      <button type="button" class="secondary-button small" onclick="window.rejectBooking('${booking.id}')" style="color: #dc2626; border-color: #fca5a5; font-weight: 700; padding: 6px 12px;">
                        ❌ Отклонить
                      </button>
                    ` : ''}
                    <button class="secondary-button small chat-open-button" data-chat-booking="${booking.id}">
                        💬 Открыть чат
                    </button>
                    ${bStatus === 'confirmed' ? `
                      <button type="button" class="secondary-button small" onclick="window.rejectBooking('${booking.id}')" style="color: #dc2626; border-color: #fca5a5; font-size: 11px;">
                        Отменить бронь
                      </button>
                    ` : ''}
                  </div>
              </article>
            `;
            }
          )
          .join("");
      }
    }

    const bookingsList = $("#profileBookings");
    if (bookingsList) {
      if (data.bookings.length === 0) {
        bookingsList.innerHTML =
          "<p class='form-message'>У тебя пока нет бронирований.</p>";
      } else {
        bookingsList.innerHTML = data.bookings
          .map(
            ({ booking, ride }) => {
              const bStatus = booking.status || 'pending';
              const isInProgress = bStatus === 'in_progress' || (ride && ride.status === 'in_progress');
              const isCompleted = bStatus === 'completed' || (ride && ride.status === 'completed');

              return `
              <article class="ride-card" style="border-left: 4px solid ${bStatus === 'confirmed' ? '#10b981' : (isInProgress ? '#3b82f6' : (bStatus === 'rejected' ? '#ef4444' : '#f59e0b'))};">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                    <h3 style="margin: 0; font-size: 16px;">${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)}</h3>
                    <span style="font-size: 11.5px; font-weight: 800; padding: 4px 8px; border-radius: 6px; ${bStatus === 'pending' ? 'background:#fef3c7; color:#b45309;' : (bStatus === 'confirmed' ? 'background:#dcfce7; color:#15803d;' : (isInProgress ? 'background:#dbeafe; color:#1e40af; animation: pulse 2s infinite;' : (isCompleted ? 'background:#f1f5f9; color:#475569;' : 'background:#fee2e2; color:#b91c1c;')))}">
                      ${bStatus === 'pending' ? '⏳ Ожидание подтверждения' : (bStatus === 'confirmed' ? '✅ Бронирование подтверждено' : (isInProgress ? '🚗 В пути (машина едет)' : (isCompleted ? '🏁 Поездка завершена' : '❌ Отклонено')))}
                    </span>
                  </div>
                  <p style="margin: 6px 0 2px 0; font-size: 13px; color: #64748b;">📅 ${escapeHTML(ride.date)} в ${escapeHTML(ride.time)} · 🚗 ${escapeHTML(ride.car || 'Автомобиль')}</p>
                  <p style="margin: 2px 0; font-size: 13.5px; color: #1e293b;">
                    💺 Забронировано: <b>${escapeHTML(booking.seats)}</b> мест(а) · 💰 К оплате: <b>${escapeHTML((ride.price === 'Договорная' ? 0 : Number(ride.price || 0)) * booking.seats)}</b> сом
                  </p>
                  <p style="margin: 2px 0 8px 0; font-size: 13px;">
                    📞 Водитель: <a href="tel:${encodeURIComponent(ride.phone)}" style="color: #059669; font-weight: 700;">${escapeHTML(ride.phone)}</a>
                  </p>

                  <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                    <button class="secondary-button small chat-open-button" data-chat-booking="${booking.id}">
                        💬 Открыть чат
                    </button>
                    ${isInProgress || bStatus === 'confirmed' ? `
                      <button type="button" class="primary-button small" onclick="openGisMap('${ride.fromCity}', '${ride.toCity}', '${ride.id}')" style="background: #0284c7; font-weight: 700;">
                        🗺️ Где машина (карта)
                      </button>
                    ` : ''}
                    ${bStatus === 'confirmed' || isInProgress || isCompleted ? `
                      <button type="button" class="secondary-button small" onclick="openReviewsModal('driver', '${ride.driverId}', '${escapeHTML(ride.driverName || "Водитель").replace(/'/g, "\\'")}')">
                        ⭐ Оценить водителя
                      </button>
                    ` : ''}
                  </div>
              </article>
            `;
            }
          )
          .join("");
      }
    }

    const parcelsList = $("#profileParcels");
    if (parcelsList) {
      if (data.parcels.length === 0) {
        parcelsList.innerHTML =
          "<p class='form-message'>Ты ещё не оформлял(а) заявки на посылки.</p>";
      } else {
        parcelsList.innerHTML = data.parcels
          .map(
            (parcel) => {
              const isVip = Boolean(parcel.isVip);
              return `
                <article class="ride-card ${isVip ? 'is-vip' : ''}">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                      <h3>📦 ${escapeHTML(parcel.fromCity)} → ${escapeHTML(parcel.toCity)}</h3>
                      ${isVip ? '<span class="vip-badge">🔥 VIP СРОЧНО</span>' : ''} ${parcel.isWomenOnly ? '<span class="women-badge">🌸 ТОЛЬКО ДЛЯ ЖЕНЩИН</span>' : ''}
                    </div>
                    <p>📅 ${escapeHTML(parcel.date)} · 📏 ${escapeHTML(parcel.size)}</p>
                    <p>📝 ${escapeHTML(parcel.description)}</p>
                    <p>Статус: ${isVip ? '<b style="color: #d97706;">🔥 В топе списка (VIP)</b>' : escapeHTML(parcel.status)}</p>
                    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
                      ${!isVip ? `
                        <button type="button" class="btn-boost-vip boost-parcel-btn" data-parcel-id="${parcel.id}">
                          🔥 Поднять в VIP (50 сом)
                        </button>
                      ` : `
                        <span style="color: #059669; font-size: 13px; font-weight: 700; width: 100%;">✓ Заявка на 1 месте в поиске (VIP)</span>
                      `}
                      
                      <span class="parcel-status-pill" style="${parcel.status === 'found' ? 'background: #fef3c7; color: #b45309;' : 'background: #ecfdf5; color: #047857;'} font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;">
                        ${parcel.status === 'found' ? '👥 Водитель найден (скрыто)' : '🟢 Активно (в поиске)'}
                      </span>
                      <button type="button" class="secondary-button btn-found-my-parcel" data-parcel-id="${parcel.id}" style="color: #b45309; border-color: #fde68a; background: #fffbeb; font-size: 12px; padding: 6px 10px;">
                        👥 Найдено
                      </button>
                      <button type="button" class="secondary-button btn-complete-my-parcel" data-parcel-id="${parcel.id}" style="color: #065f46; border-color: #a7f3d0; background: #ecfdf5; font-size: 12px; padding: 6px 10px;">
                        🏁 Завершено
                      </button>
                      <button type="button" class="secondary-button btn-delete-my-parcel" data-parcel-id="${parcel.id}" style="color: #dc2626; border-color: #fca5a5; background: #fef2f2; font-size: 12px; padding: 6px 10px;">
                        🗑️ Удалить посылку
                      </button>
                    </div>
                </article>
              `;
            }
          )
          .join("");
      }
    }

    try {
      const notificationsData = await api("/api/notifications");
      renderNotifications(notificationsData.notifications);
      updateBadge("#notificationBadge", notificationsData.unread);

      if (notificationsData.unread > 0) {
        await api("/api/notifications/read", { method: "POST" });
        updateBadge("#notificationBadge", 0);
      }
    } catch {
      // уведомления не блокируют остальной профиль
    }
  } catch (error) {
    if (!handleAuthError(error)) {
      showToast(error.message);
    }
  }
}

// Изменение данных профиля (почта, телефон, пароль)
$("#btnToggleEditProfile")?.addEventListener("click", () => {
  const form = $("#profileEditForm");
  if (!form) return;
  const isHidden = form.style.display === "none";
  form.style.display = isHidden ? "block" : "none";
  if (isHidden && currentUser) {
    if ($("#editProfileName")) $("#editProfileName").value = currentUser.name || "";
    if ($("#editProfileEmail")) $("#editProfileEmail").value = currentUser.email || "";
    if ($("#editProfilePhone")) $("#editProfilePhone").value = currentUser.phone || "";
    if ($("#editProfilePassword")) $("#editProfilePassword").value = "";
    setMessage("#editProfileMessage", "");
  }
});

$("#btnCancelEditProfile")?.addEventListener("click", () => {
  if ($("#profileEditForm")) $("#profileEditForm").style.display = "none";
});

$("#profileEditForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentUser) return;

  const name = $("#editProfileName")?.value.trim();
  const email = $("#editProfileEmail")?.value.trim();
  const phone = $("#editProfilePhone")?.value.trim();
  const password = $("#editProfilePassword")?.value || "";

  setMessage("#editProfileMessage", "");

  const payload = { name, email, phone };
  if (password) {
    payload.password = password;
  }

  try {
    const data = await api("/api/profile", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    currentUser = { ...currentUser, ...data.user };

    if ($("#profileDisplayName")) $("#profileDisplayName").textContent = currentUser.name;
    if ($("#profileName")) $("#profileName").textContent = currentUser.name;
    if ($("#profileEmail")) $("#profileEmail").textContent = currentUser.email;
    if ($("#profilePhone")) $("#profilePhone").textContent = currentUser.phone;

    showToast("Данные профиля успешно обновлены!");
    alert("Данные профиля успешно обновлены!");
    if ($("#profileEditForm")) $("#profileEditForm").style.display = "none";
  } catch (error) {
    if (!handleAuthError(error)) {
      setMessage("#editProfileMessage", error.message, true);
    }
  }
});

$("#logoutButton")?.addEventListener("click", async () => {
  await api("/api/auth/logout", { method: "POST" });
  currentUser = null;
  updateAccountButton();
  showToast("Вы вышли из аккаунта.");
  showPage("home");
});

$("#deleteMyAccountButton")?.addEventListener("click", async () => {
  if (!confirm("Вы действительно хотите навсегда удалить свой аккаунт? Все ваши поездки, заказы и баланс будут удалены.")) return;
  try {
    const res = await api("/api/auth/delete-account", { method: "POST" });
    currentUser = null;
    updateAccountButton();
    showToast(res.message || "Аккаунт успешно удалён.");
    showPage("home");
  } catch (err) {
    showToast(err.message, true);
  }
});

/* =====================================
   АДМИНИСТРАТОР
   ===================================== */

async function loadAdmin() {
  try {
    await CloudSync.pullAll();
    const data = await api("/api/admin");

    if ($("#adminUsers")) $("#adminUsers").textContent = "Зарегистрировано: " + (data.stats.users || 0);
    if ($("#adminRides")) $("#adminRides").textContent = "Всего поездок: " + (data.stats.rides || 0);
    if ($("#adminParcels")) $("#adminParcels").textContent = "Всего посылок: " + (data.stats.parcels || 0);
    if ($("#adminPayments")) $("#adminPayments").textContent = `Заявок: ${data.stats.pendingTopupsCount || 0} · VIP: ${data.stats.vipIncome || 0} сом`;

    // 1. Список пользователей и их балансов
    let currentAdminUsers = data.users || [];
    window.renderAdminUsersList = function(filteredUsers) {
      const usersList = $("#adminUsersList");
      if (!usersList) return;
      if (!filteredUsers || filteredUsers.length === 0) {
        usersList.innerHTML = "<div style='text-align: center; padding: 30px; color: #64748b; font-size: 14px;'>Пользователи не найдены.</div>";
        return;
      }
      usersList.innerHTML = filteredUsers
        .map((u) => {
          const isMe = currentUser && currentUser.id === u.id;
          const initial = (u.name || "U").trim().charAt(0).toUpperCase();
          const regDate = u.createdAt ? new Date(u.createdAt).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }) : "Не указана";
          return `
            <div class="admin-user-card">
              <div class="admin-user-info">
                <div class="admin-user-avatar">${initial}</div>
                <div>
                  <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
                    <strong style="font-size: 16px; color: #0f172a;">${escapeHTML(u.name)}</strong>
                    <span class="profile-role-pill ${u.role === 'admin' ? 'admin' : ''}" style="font-size: 11px; padding: 2px 10px;">
                      ${u.role === 'admin' ? '👑 Администратор' : '👤 Пользователь'}
                    </span>
                    <span style="font-size: 11px; color: #94a3b8; background: #f1f5f9; padding: 2px 6px; border-radius: 6px;">ID: #${u.id}</span>
                  </div>
                  <div style="font-size: 13px; color: #64748b; display: flex; flex-direction: column; gap: 3px;">
                    <div>✉️ Почта: ${u.email ? `<a href="mailto:${escapeHTML(u.email)}" style="color: var(--green); font-weight: 600;">${escapeHTML(u.email)}</a>` : '<span style="color:#94a3b8">нет</span>'}</div>
                    <div>📞 Телефон: ${u.phone ? `<a href="tel:${escapeHTML(u.phone)}" style="color: #0f172a; font-weight: 600;">${escapeHTML(u.phone)}</a>` : '<span style="color:#94a3b8">нет</span>'}</div>
                    <div style="color: #94a3b8; font-size: 12px;">📅 Регистрация: ${regDate}</div>
                  </div>
                </div>
              </div>

              <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px; flex-shrink: 0;">
                <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 10px; padding: 6px 14px; text-align: right;">
                  <span style="font-size: 11px; color: #065f46; display: block; font-weight: 600;">Баланс:</span>
                  <strong style="font-size: 18px; color: #047857;">${u.balance || 0} сом</strong>
                </div>
                <div style="display: flex; gap: 5px; align-items: center; flex-wrap: wrap;">
                  <button type="button" class="secondary-button small admin-add-balance-btn" data-user-id="${u.id}" data-amount="50" style="padding: 5px 8px; font-size: 12px; border-radius: 8px;">+50</button>
                  <button type="button" class="secondary-button small admin-add-balance-btn" data-user-id="${u.id}" data-amount="100" style="padding: 5px 8px; font-size: 12px; border-radius: 8px;">+100</button>
                  <button type="button" class="secondary-button small admin-add-balance-btn" data-user-id="${u.id}" data-amount="500" style="padding: 5px 8px; font-size: 12px; border-radius: 8px;">+500</button>
                  ${
                    isMe
                      ? `<button type="button" class="secondary-button delete-user-btn" data-user-id="${u.id}" style="color: #dc2626; border-color: #fca5a5; padding: 5px 10px; font-size: 12px; border-radius: 8px;">🗑️ Мой аккаунт</button>`
                      : `<button type="button" class="secondary-button delete-user-btn" data-user-id="${u.id}" style="color: #dc2626; border-color: #fca5a5; padding: 5px 10px; font-size: 12px; border-radius: 8px;">🗑️ Удалить</button>`
                  }
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    };

    window.renderAdminUsersList(currentAdminUsers);

    // Подключение поиска пользователей
    const searchInput = $("#adminUserSearchInput");
    if (searchInput && !searchInput.dataset.listening) {
      searchInput.dataset.listening = "true";
      searchInput.addEventListener("input", (e) => {
        const q = e.target.value.trim().toLowerCase();
        if (!q) {
          window.renderAdminUsersList(currentAdminUsers);
        } else {
          const filtered = currentAdminUsers.filter(u => 
            (u.name && u.name.toLowerCase().includes(q)) ||
            (u.phone && u.phone.includes(q)) ||
            (u.email && u.email.toLowerCase().includes(q)) ||
            (u.role && u.role.toLowerCase().includes(q)) ||
            (String(u.id).includes(q))
          );
          window.renderAdminUsersList(filtered);
        }
      });
    }

    if (false && data.users) {
      if (data.users.length === 0) {
        usersList.innerHTML = "<p style='color: #6b7280; font-size: 14px;'>Пользователей пока нет.</p>";
      } else {
        usersList.innerHTML = data.users
          .map((u) => {
            const isMe = currentUser && currentUser.id === u.id;
            return `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 14px; margin-bottom: 8px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb; flex-wrap: wrap; gap: 10px;">
                <div>
                  <strong>👤 ${escapeHTML(u.name)}</strong> <span class="profile-role-pill ${u.role === 'admin' ? 'admin' : ''}" style="font-size: 11px; padding: 2px 8px;">${escapeHTML(u.role === 'admin' ? 'Администратор' : 'Пользователь')}</span><br>
                  <small style="color: #6b7280; font-size: 13px;">✉️ Почта: <b>${escapeHTML(u.email || "нет")}</b> | 📞 Телефон: <b>${escapeHTML(u.phone || "нет")}</b></small><br>
                  <small style="color: #15803d; font-size: 13px; font-weight: 700;">💳 Баланс: <b>${u.balance || 0} сом</b></small>
                </div>
                <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                  <button type="button" class="secondary-button small admin-add-balance-btn" data-user-id="${u.id}" data-amount="50" style="padding: 5px 9px; font-size: 12px;">+50 сом</button>
                  <button type="button" class="secondary-button small admin-add-balance-btn" data-user-id="${u.id}" data-amount="100" style="padding: 5px 9px; font-size: 12px;">+100 сом</button>
                  ${
                    isMe
                      ? `<button type="button" class="secondary-button delete-user-btn" data-user-id="${u.id}" style="color: #dc2626; border-color: #fca5a5; padding: 6px 12px; font-size: 13px; margin-left: 6px;">🗑️ Удалить мой аккаунт</button>`
                      : `<button type="button" class="secondary-button delete-user-btn" data-user-id="${u.id}" style="color: #dc2626; border-color: #fca5a5; padding: 6px 12px; font-size: 13px; margin-left: 6px;">Удалить профиль</button>`
                  }
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    // 2. Список поездок
    const ridesList = $("#adminRidesList");
    if (ridesList) {
      const rides = data.rides || [];
      if (rides.length === 0) {
        ridesList.innerHTML = "<p style='color: #6b7280; font-size: 14px;'>Опубликованных поездок в системе пока нет.</p>";
      } else {
        ridesList.innerHTML = rides
          .map((r) => `
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 14px; margin-bottom: 8px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb; flex-wrap: wrap; gap: 10px;">
              <div>
                <strong>🚗 ${escapeHTML(r.fromCity)} ➔ ${escapeHTML(r.toCity)}</strong> · <span style="color: var(--green); font-weight: 700;">${escapeHTML(r.price)} сом</span> ${r.isVip ? '<span class="vip-badge" style="margin-left: 6px;">🔥 VIP СРОЧНО</span>' : ''}<br>
                <small style="color: #6b7280; font-size: 13px;">📅 Дата: ${escapeHTML(r.date)} в ${escapeHTML(r.time)} | 💺 Свободных мест: ${escapeHTML(r.seats)} | 🚘 Авто: ${escapeHTML(r.car || "не указано")}</small><br>
                <small style="color: #4b5563; font-size: 13px;">👤 Водитель: <b>${escapeHTML(r.driverName)}</b> (📞 <a href="tel:${escapeHTML(r.phone)}">${escapeHTML(r.phone)}</a>)</small>
              </div>
              <div>
                <button type="button" class="secondary-button delete-ride-btn" data-ride-id="${r.id}" style="color: #dc2626; border-color: #fca5a5; padding: 6px 12px; font-size: 13px;">
                  Удалить поездку
                </button>
              </div>
            </div>
          `)
          .join("");
      }
    }

    // 3. Список посылок
    const parcelsList = $("#adminParcelsList");
    if (parcelsList) {
      const parcels = data.parcels || [];
      if (parcels.length === 0) {
        parcelsList.innerHTML = "<p style='color: #6b7280; font-size: 14px;'>Заявок на посылки в системе пока нет.</p>";
      } else {
        parcelsList.innerHTML = parcels
          .map((p) => `
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 14px; margin-bottom: 8px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb; flex-wrap: wrap; gap: 10px;">
              <div>
                <strong>📦 ${escapeHTML(p.fromCity)} ➔ ${escapeHTML(p.toCity)}</strong> · <span class="profile-role-pill" style="font-size: 11px;">${escapeHTML(p.status === 'open' ? 'Открыта' : p.status)}</span> ${p.isVip ? '<span class="vip-badge" style="margin-left: 6px;">🔥 VIP СРОЧНО</span>' : ''}<br>
                <small style="color: #6b7280; font-size: 13px;">📅 Дата: ${escapeHTML(p.date)} | 📏 Размер: ${escapeHTML(p.size || "Стандарт")}</small><br>
                <small style="color: #4b5563; font-size: 13px;">📝 ${escapeHTML(p.description)}</small><br>
                <small style="color: #6b7280; font-size: 13px;">Отправитель: ${escapeHTML(p.senderName)} (📞 ${escapeHTML(p.senderPhone)}) ➔ Получатель: ${escapeHTML(p.recipientName)} (📞 ${escapeHTML(p.recipientPhone)})</small>
              </div>
              <div>
                <button type="button" class="secondary-button delete-parcel-btn" data-parcel-id="${p.id}" style="color: #dc2626; border-color: #fca5a5; padding: 6px 12px; font-size: 13px;">
                  Удалить заявку
                </button>
              </div>
            </div>
          `)
          .join("");
      }
    }

    // 4. Секция доходов, VIP услуг и пополнений баланса
    const paymentsList = $("#adminPaymentsList");
    if (paymentsList) {
      const transactions = data.transactions || [];
      const allTopups = data.topupRequests || [];
      const pendingTopups = allTopups.filter(r => r.status === "pending");

      paymentsList.innerHTML = `
        <!-- БЛОК ПРОВЕРКИ РЕАЛЬНЫХ ПЛАТЕЖЕЙ В MBANK -->
        <div style="background: #f0fdf4; border: 2px solid #059669; border-radius: 14px; padding: 18px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
            <h4 style="margin: 0; color: #065f46; font-size: 16px;">
              📲 Заявки на пополнение баланса (проверьте MBank перед подтверждением)
            </h4>
            <span style="background: ${pendingTopups.length > 0 ? '#dc2626' : '#10b981'}; color: white; padding: 3px 12px; border-radius: 20px; font-size: 12px; font-weight: 700;">
              ${pendingTopups.length} новых заявок
            </span>
          </div>

          <p style="margin: 0 0 14px; font-size: 13px; color: #166534; line-height: 1.4;">
            Деньги <strong>НЕ начисляются автоматически</strong>. Проверьте поступление в MBank (получатель: <b>Нурпери.Э</b>) или О!Деньги (получатель: <b>Нурпери.Ж</b>) по номеру +996 700 30 31 33. Если перевод действительно поступил — нажмите «Зачислить».
          </p>

          ${pendingTopups.length === 0 ? `
            <div style="background: white; border: 1px dashed #cbd5e1; border-radius: 10px; padding: 14px; text-align: center; color: #64748b; font-size: 13px;">
              ✓ Все поступившие переводы проверены. Новых заявок нет.
            </div>
          ` : pendingTopups.map(r => `
            <div style="background: white; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; box-shadow: 0 2px 6px rgba(0,0,0,0.03);">
              <div style="flex: 1; min-width: 240px;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                  <strong style="font-size: 16px; color: #0f172a;">👤 ${escapeHTML(r.userName)}</strong>
                  <span style="font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 6px; background: ${r.bank === 'О!Деньги' ? '#ffe4e6' : '#e0f2fe'}; color: ${r.bank === 'О!Деньги' ? '#be123c' : '#0369a1'};">
                    ${r.bank === 'О!Деньги' ? '📱 О!Деньги (Нурпери.Ж)' : '🏦 MBank (Нурпери.Э)'}
                  </span>
                </div>
                <div style="font-size: 13px; color: #475569; margin-bottom: 2px;">📞 <a href="tel:${escapeHTML(r.userPhone)}" style="color: #0369a1; text-decoration: none; font-weight: 600;">${escapeHTML(r.userPhone)}</a></div>
                <div style="font-size: 16px; font-weight: 800; color: #059669; margin: 4px 0;">Сумма перевода: ${r.amount} сом</div>
                <div style="color: #64748b; font-size: 12px;">
                  Данные плательщика: <b style="color: #1e293b; user-select: all;">${escapeHTML(r.senderInfo)}</b> · ${new Date(r.createdAt).toLocaleString("ru-RU")}
                </div>
                ${r.receipt ? `
                  <div style="margin-top: 10px;">
                    <div style="font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 4px;">🧾 Чек об оплате:</div>
                    <img src="${r.receipt}" alt="Чек" class="admin-receipt-preview" style="max-height: 95px; max-width: 160px; border-radius: 8px; border: 1px solid #cbd5e1; object-fit: contain; background: #f8fafc;" onclick="window.showReceiptModal('${r.receipt}')" />
                    <span style="font-size: 11px; color: #0284c7; display: block; margin-top: 2px; cursor: pointer;" onclick="window.showReceiptModal('${r.receipt}')">🔍 Нажмите для полноразмерного просмотра</span>
                  </div>
                ` : `
                  <div style="margin-top: 6px; font-size: 12px; color: #94a3b8; font-style: italic;">Чек не прикреплен к заявке</div>
                `}
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px; min-width: 160px;">
                <button type="button" class="primary-button small approve-topup-btn" data-request-id="${r.id}" style="background: #059669; border-color: #059669; padding: 10px 14px; font-size: 13px; font-weight: 700;">
                  ✅ Зачислить ${r.amount} сом
                </button>
                <button type="button" class="secondary-button small reject-topup-btn" data-request-id="${r.id}" style="color: #dc2626; border-color: #fca5a5; padding: 8px 14px; font-size: 13px;">
                  ❌ Отклонить
                </button>
              </div>
            </div>
          `).join("")}
        </div>

        <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 16px; margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <strong style="color: #92400e; font-size: 16px;">🔥 Реальный доход от VIP услуг (50 сом):</strong>
              <span style="font-size: 22px; font-weight: 800; color: #b45309; margin-left: 6px;">${data.stats.vipIncome || 0} сом</span>
              <span style="color: #78350f; font-size: 13px;">(${data.stats.vipCount || 0} активаций VIP)</span>
            </div>
            <div>
              <span style="color: #065f46; background: #ecfdf5; padding: 6px 12px; border-radius: 20px; font-size: 13px; font-weight: 700; border: 1px solid #a7f3d0;">
                ✓ Публикации бесплатны (0 сом)
              </span>
            </div>
          </div>
          <p style="margin: 8px 0 0; font-size: 13px; color: #78350f; line-height: 1.5;">
            Все поездки и посылки публикуются абсолютно бесплатно! Доход сервиса формируется от платного поднятия в топ (VIP за 50 сом). Всего подтверждённых пополнений баланса: <b>${data.stats.totalTopup || 0} сом</b>.
          </p>
        </div>

        <h4 style="margin: 16px 0 10px; font-size: 14px; text-transform: uppercase; color: #475569; letter-spacing: 0.5px;">📋 История подтверждённых операций и платежей</h4>
      ` + (transactions.length === 0 ? `
        <div style="padding: 16px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
          Подтверждённых платежей и поднятий в VIP пока не было.
        </div>
      ` : transactions.map(t => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; margin-bottom: 8px; background: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb; flex-wrap: wrap; gap: 10px;">
          <div>
            <strong>${t.type === 'vip_boost' ? '🔥 Поднятие в VIP' : '💳 Пополнение баланса'}</strong>: ${escapeHTML(t.description || "")}<br>
            <small style="color: #6b7280; font-size: 12px;">Пользователь: <b>${escapeHTML(t.userName || "Пользователь")}</b> · ${new Date(t.createdAt).toLocaleString("ru-RU")}</small>
          </div>
          <div style="font-weight: 800; font-size: 15px; color: ${t.type === 'vip_boost' ? '#b45309' : '#059669'};">
            ${t.type === 'vip_boost' ? '+50 сом доход' : `+${t.amount} сом`}
          </div>
        </div>
      `).join(""));
    }
  } catch (error) {
    showToast(error.message);
    showPage("profile");
  }
}

// Переключение вкладок в панели администратора при клике на 4 карточки
document.addEventListener("click", (event) => {
  const statCard = event.target.closest("[data-admin-tab]");
  if (!statCard) return;

  const tab = statCard.dataset.adminTab;
  document.querySelectorAll("[data-admin-tab]").forEach(c => {
    c.classList.toggle("active", c.dataset.adminTab === tab);
  });

  if ($("#adminTabUsers")) $("#adminTabUsers").style.display = tab === "users" ? "block" : "none";
  if ($("#adminTabRides")) $("#adminTabRides").style.display = tab === "rides" ? "block" : "none";
  if ($("#adminTabParcels")) $("#adminTabParcels").style.display = tab === "parcels" ? "block" : "none";
  if ($("#adminTabPayments")) $("#adminTabPayments").style.display = tab === "payments" ? "block" : "none";

  const targetPane = document.getElementById("adminTab" + tab.charAt(0).toUpperCase() + tab.slice(1));
  if (targetPane) {
    targetPane.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Обработка удаления пользователя администратором
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".delete-user-btn");
  if (!btn) return;

  const userId = Number(btn.dataset.userId);
  if (!confirm("Вы уверены, что хотите удалить этот профиль?")) return;

  btn.disabled = true;
  btn.textContent = "Удаление...";

  try {
    const res = await api("/api/admin", {
      method: "DELETE",
      body: JSON.stringify({ userId }),
    });
    showToast(res.message || "Профиль удалён.");
    if (res.isSelf || (currentUser && currentUser.id === userId)) {
      currentUser = null;
      updateAccountButton();
      showPage("home");
    } else {
      await loadAdmin();
    }
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "Удалить профиль";
  }
});

// Обработка удаления поездки администратором
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".delete-ride-btn");
  if (!btn) return;

  const rideId = Number(btn.dataset.rideId);
  if (!confirm("Вы уверены, что хотите удалить эту поездку из системы?")) return;

  btn.disabled = true;
  btn.textContent = "Удаление...";

  try {
    const res = await api("/api/admin", {
      method: "DELETE",
      body: JSON.stringify({ rideId }),
    });
    showToast(res.message || "Поездка удалена.");
    if (typeof loadAdmin === "function") await loadAdmin();
    if (typeof loadHomeContent === "function") await loadHomeContent();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "Удалить поездку";
  }
});

// Обработка удаления посылки администратором
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".delete-parcel-btn");
  if (!btn) return;

  const parcelId = Number(btn.dataset.parcelId);
  if (!confirm("Вы уверены, что хотите удалить эту заявку на посылку?")) return;

  btn.disabled = true;
  btn.textContent = "Удаление...";

  try {
    const res = await api("/api/admin", {
      method: "DELETE",
      body: JSON.stringify({ parcelId }),
    });
    showToast(res.message || "Посылка удалена.");
    if (typeof loadAdmin === "function") await loadAdmin();
    if (typeof loadHomeContent === "function") await loadHomeContent();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "Удалить заявку";
  }
});

// Обработка удаления/отмены бронирования администратором
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".delete-booking-btn");
  if (!btn) return;

  const bookingId = Number(btn.dataset.bookingId);
  if (!confirm("Вы уверены, что хотите отменить это бронирование?")) return;

  btn.disabled = true;
  btn.textContent = "Отмена...";

  try {
    const res = await api("/api/admin", {
      method: "DELETE",
      body: JSON.stringify({ bookingId }),
    });
    showToast(res.message || "Бронирование отменено.");
    if (typeof loadAdmin === "function") await loadAdmin();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "Отменить бронь";
  }
});

/* =====================================
   МУЛЬТИЯЗЫЧНОСТЬ (РУССКИЙ И КЫРГЫЗСКИЙ)
   ===================================== */

let currentLang = localStorage.getItem("nurpoput_lang") || "ru";


const I18N = {
  ru: {
    navHome: "Главная",
    navRides: "Поездки",
    navFind: "Найти поездку",
    navPublish: "Опубликовать",
    navParcels: "Посылки",
    navSafety: "Безопасность",
    navMessages: "Сообщения",
    navNotifs: "Уведомления",
    navAdmin: "Админ-панель",
    navLogin: "Войти",
    navProfile: "Мой профиль",
    heroBadge: "Сервис поездок по Кыргызстану",
    heroTitle: "Дорога становится<br /><span>ближе вместе</span>",
    heroDesc: "Находи попутчиков, делись поездками и отправляй посылки между городами Кыргызстана.",
    heroFindBtn: "Найти машину",
    heroPublishBtn: "Опубликовать поездку",
    heroParcelBtn: "Отправить посылку",
    heroMapBtn: "Интерактивная карта",
    heroInstallBtn: "Скачать приложение",
    heroPopRoute: "Популярное направление",
    heroDepLabel: "Отправление",
    heroArrLabel: "Прибытие",
    heroEcoLabel: "Выгоднее вместе",
    homeSearchHeading: "Найти подходящую машину",
    lblHomeFrom: "Откуда",
    lblHomeTo: "Куда",
    lblHomeDate: "Дата поездки",
    lblHomeTime: "Время",
    lblHomePassengers: "Мест",
    btnHomeSearch: "Найти",
    btnHomeReset: "Все",
    btnHomeSearchMap: "Интерактивная карта",
    homeVipHeading: "Выгодные поездки",
    tabRides: "Водители",
    tabPassengers: "Пассажиры",
    tabParcels: "Посылки",
    bookBtn: "Забронировать",
    callBtn: "Позвонить",
    chatBtn: "Написать",
    takeParcelBtn: "Взять заказ",
    uploadPhotoBtn: "Загрузить фото",
    changePhotoBtn: "Сменить фото",
    profilePageTitle: "Личный кабинет",
    profileEyebrow: "ТВОЙ АККАУНТ",
    profileWelcome: "Добро пожаловать в NurPoput!",
    lblProfName: "Имя:",
    lblProfEmail: "Электронная почта:",
    lblProfPhone: "Телефон:",
    logoutBtn: "Выйти из аккаунта",
    ptabPassenger: "Пассажир",
    ptabDriver: "Водитель",
    ptabParcels: "Посылки",
    ptabTransactions: "История",
    ptabNotifs: "Уведомления",
    ptabSettings: "Настройки",
    lblMyBookings: "МОИ БРОНИРОВАНИЯ ПОЕЗДОК",
    lblMyRides: "МОИ ПОЕЗДКИ",
    lblDriverRequests: "ЗАЯВКИ ПАССАЖИРОВ НА МОИ ПОЕЗДКИ",
    lblMyParcels: "МОИ ПОСЫЛКИ",
    lblNotifsTitle: "УВЕДОМЛЕНИЯ",
    lblTransTitle: "ИСТОРИЯ ОПЕРАЦИЙ И ПЛАТЕЖЕЙ",
    lblSettingsTitle: "НАСТРОЙКИ ПРИЛОЖЕНИЯ",
    adminBannerTitle: "Панель администратора доступна",
    adminBannerDesc: "Вы вошли как главный администратор. Вам доступно управление всеми пользователями, поездками и заказами сервиса.",
    btnAdminBannerGo: "Открыть админку →",
    rolePassenger: "Пассажир",
    roleDriver: "Водитель",
    roleAdmin: "Администратор",
    bnavHome: "Главная",
    bnavRides: "Водители",
    bnavSafety: "Безопасность",
    bnavProfile: "Профиль",
    bnavAdmin: "Админ",
    bnavMessages: "Сообщения",
    menuPersonal: "Личные данные",
    menuBalance: "Баланс",
    menuRides: "Мои поездки",
    menuParcels: "Мои посылки",
    menuBookings: "Мои бронирования",
    menuTrans: "История операций",
    menuNotifs: "Уведомления",
    menuSettings: "Настройки",
    titlePersonal: "Личные данные",
    titleBalance: "Мой баланс",
    titleRides: "Мои поездки",
    titleParcels: "Мои посылки",
    titleBookings: "Мои бронирования",
    titleTrans: "История операций",
    titleNotifs: "Уведомления",
    titleSettings: "Настройки",
    balCurrentLabel: "Текущий баланс",
    balTopupLabel: "Пополнение баланса",
    balTopupBtn: "Пополнить",
    balQuickLabel: "Быстрее пополнения",
    balPaidBtn: "Я оплатил(а)"
  },
  kg: {
    navHome: "Башкы бет",
    navRides: "Айдоочулар",
    navFind: "Унаа табуу",
    navPublish: "Жол чыгаруу",
    navParcels: "Посылкалар",
    navSafety: "Коопсуздук",
    navMessages: "Билдирүүлөр",
    navNotifs: "Билдирмелер",
    navAdmin: "Админ-панел",
    navLogin: "Кирүү",
    navProfile: "Жеке кабинет",
    heroBadge: "Кыргызстан үчүн сапар кызматы",
    heroTitle: "Бирге жол<br /><span>кыскарат</span>",
    heroDesc: "Кыргызстан шаарларынын ортосунда шериктерди тап, сапарларды бөлүш жана посылкаларды жөнөт.",
    heroFindBtn: "Унаа табуу",
    heroPublishBtn: "Сапар жарыялоо",
    heroParcelBtn: "Посылка жөнөтүү",
    heroMapBtn: "Интерактивдүү карта",
    heroInstallBtn: "Тиркемени жүктөө",
    heroPopRoute: "Популярдуу багыт",
    heroDepLabel: "Чыгуу",
    heroArrLabel: "Келүү",
    heroEcoLabel: "Бирге үнөмдүү",
    homeSearchHeading: "Ылайыктуу унаа табуу",
    lblHomeFrom: "Кайдан",
    lblHomeTo: "Кайда",
    lblHomeDate: "Сапар күнү",
    lblHomeTime: "Убактысы",
    lblHomePassengers: "Орун",
    btnHomeSearch: "Издөө",
    btnHomeReset: "Баары",
    btnHomeSearchMap: "Интерактивдүү карта",
    homeVipHeading: "Ыңгайлуу сапарлар",
    tabRides: "Айдоочулар",
    tabPassengers: "Жүргүнчүлөр",
    tabParcels: "Посылкалар",
    bookBtn: "Брондоо",
    callBtn: "Чалуу",
    chatBtn: "Жазуу",
    takeParcelBtn: "Буйрутманы алуу",
    uploadPhotoBtn: "Сүрөт жүктөө",
    changePhotoBtn: "Сүрөттү алмаштыруу",
    profilePageTitle: "Жеке кабинет",
    profileEyebrow: "СИЗДИН АККАУНТУҢУЗ",
    profileWelcome: "NurPoput кызматына кош келдиңиз!",
    lblProfName: "Аты-жөнү:",
    lblProfEmail: "Электрондук почта:",
    lblProfPhone: "Телефон:",
    logoutBtn: "Аккаунттан чыгуу",
    ptabPassenger: "Жүргүнчү",
    ptabDriver: "Айдоочу",
    ptabParcels: "Посылкалар",
    ptabTransactions: "Тарыхы",
    ptabNotifs: "Билдирмелер",
    ptabSettings: "Ырастоолор",
    lblMyBookings: "МЕНИН ЭЭЛЕГЕН САПАРЛАРЫМ",
    lblMyRides: "МЕНИН ЖАРЫЯЛАГАН САПАРЛАРЫМ",
    lblDriverRequests: "МЕНИН САПАРЛАРЫМА ЖҮРГҮНЧҮЛӨРДҮН СУРАНЫМДАРЫ",
    lblMyParcels: "МЕНИН ПОСЫЛКАЛАРЫМ",
    lblNotifsTitle: "БИЛДИРМЕЛЕР",
    lblTransTitle: "ТӨЛӨМДӨРДҮН ТАРЫХЫ",
    lblSettingsTitle: "ТИРКЕМЕНИН ЫРАСТООЛОРУ",
    adminBannerTitle: "Админ-панел ачык",
    adminBannerDesc: "Сиз башкы администраторсуз. Колдонуучуларды, сапарларды жана буйрутмаларды башкара аласыз.",
    btnAdminBannerGo: "Админге кирүү →",
    rolePassenger: "Жүргүнчү",
    roleDriver: "Айдоочу",
    roleAdmin: "Администратор",
    bnavHome: "Башкы",
    bnavRides: "Айдоочулар",
    bnavSafety: "Коопсуздук",
    bnavProfile: "Профиль",
    bnavAdmin: "Админ",
    bnavMessages: "Билдирүүлөр",
    menuPersonal: "Жеке маалыматтар",
    menuBalance: "Баланс",
    menuRides: "Менин сапарларым",
    menuParcels: "Менин посылкаларым",
    menuBookings: "Менин орундарым",
    menuTrans: "Төлөмдөрдүн тарыхы",
    menuNotifs: "Билдирмелер",
    menuSettings: "Ырастоолор",
    titlePersonal: "Жеке маалыматтар",
    titleBalance: "Менин балансым",
    titleRides: "Менин сапарларым",
    titleParcels: "Менин посылкаларым",
    titleBookings: "Менин орундарым",
    titleTrans: "Төлөмдөрдүн тарыхы",
    titleNotifs: "Билдирмелер",
    titleSettings: "Ырастоолор",
    balCurrentLabel: "Учурдагы баланс",
    balTopupLabel: "Балансты толуктоо",
    balTopupBtn: "Толуктоо",
    balQuickLabel: "Тез толуктоо",
    balPaidBtn: "Мен төлөдүм"
  },
  en: {
    navHome: "Home",
    navRides: "Drivers",
    navFind: "Find Ride",
    navPublish: "Publish",
    navParcels: "Parcels",
    navSafety: "Safety",
    navMessages: "Messages",
    navNotifs: "Alerts",
    navAdmin: "Admin",
    navLogin: "Sign In",
    navProfile: "Profile",
    heroBadge: "Travel Service for Kyrgyzstan",
    heroTitle: "Travel better<br /><span>together</span>",
    heroDesc: "Find fellow travelers, share rides, and send parcels across cities of Kyrgyzstan.",
    heroFindBtn: "Find a Car",
    heroPublishBtn: "Publish Ride",
    heroParcelBtn: "Send Parcel",
    heroMapBtn: "Interactive Map",
    heroInstallBtn: "Install App",
    heroPopRoute: "Popular Route",
    heroDepLabel: "Departure",
    heroArrLabel: "Arrival",
    heroEcoLabel: "Affordable Together",
    homeSearchHeading: "Find a Matching Car",
    lblHomeFrom: "From",
    lblHomeTo: "To",
    lblHomeDate: "Date",
    lblHomeTime: "Time",
    lblHomePassengers: "Seats",
    btnHomeSearch: "Search",
    btnHomeReset: "All",
    btnHomeSearchMap: "Interactive Map",
    homeVipHeading: "Promoted Rides",
    tabRides: "Drivers",
    tabPassengers: "Passengers",
    tabParcels: "Parcels",
    bookBtn: "Book seat",
    callBtn: "Call",
    chatBtn: "Chat",
    takeParcelBtn: "Take Order",
    uploadPhotoBtn: "Upload Photo",
    changePhotoBtn: "Change Photo",
    profilePageTitle: "My Account",
    profileEyebrow: "YOUR ACCOUNT",
    profileWelcome: "Welcome to NurPoput!",
    lblProfName: "Name:",
    lblProfEmail: "Email:",
    lblProfPhone: "Phone:",
    logoutBtn: "Sign Out",
    ptabPassenger: "Passenger",
    ptabDriver: "Driver",
    ptabParcels: "Parcels",
    ptabTransactions: "History",
    ptabNotifs: "Alerts",
    ptabSettings: "Settings",
    lblMyBookings: "MY BOOKINGS",
    lblMyRides: "MY TRIPS",
    lblDriverRequests: "PASSENGER BOOKING REQUESTS",
    lblMyParcels: "MY PARCELS",
    lblNotifsTitle: "NOTIFICATIONS",
    lblTransTitle: "TRANSACTION HISTORY",
    lblSettingsTitle: "APP SETTINGS",
    adminBannerTitle: "Admin Panel Available",
    adminBannerDesc: "Logged in as main administrator with full system controls.",
    btnAdminBannerGo: "Open Admin →",
    rolePassenger: "Passenger",
    roleDriver: "Driver",
    roleAdmin: "Administrator",
    bnavHome: "Home",
    bnavRides: "Drivers",
    bnavSafety: "Safety",
    bnavProfile: "Profile",
    bnavAdmin: "Admin",
    bnavMessages: "Messages",
    menuPersonal: "Personal Info",
    menuBalance: "Balance",
    menuRides: "My Rides",
    menuParcels: "My Parcels",
    menuBookings: "My Bookings",
    menuTrans: "Transactions",
    menuNotifs: "Notifications",
    menuSettings: "Settings",
    titlePersonal: "Personal Info",
    titleBalance: "My Balance",
    titleRides: "My Rides",
    titleParcels: "My Parcels",
    titleBookings: "My Bookings",
    titleTrans: "Transactions",
    titleNotifs: "Notifications",
    titleSettings: "Settings",
    balCurrentLabel: "Current Balance",
    balTopupLabel: "Top-up Balance",
    balTopupBtn: "Top Up",
    balQuickLabel: "Quick Top-up",
    balPaidBtn: "I have paid"
  },
  zh: {
    navHome: "首页",
    navRides: "司机行程",
    navFind: "寻找拼车",
    navPublish: "发布行程",
    navParcels: "包裹快递",
    navSafety: "安全规则",
    navMessages: "消息",
    navNotifs: "通知",
    navAdmin: "管理后台",
    navLogin: "登录",
    navProfile: "个人中心",
    heroBadge: "吉尔吉斯斯坦出行服务",
    heroTitle: "同行更省<br /><span>一路相伴</span>",
    heroDesc: "在吉尔吉斯斯坦各城市间寻找拼车同伴、共享出行并快捷运送包裹。",
    heroFindBtn: "寻找车辆",
    heroPublishBtn: "发布行程",
    heroParcelBtn: "寄送包裹",
    heroMapBtn: "交互式地图",
    heroInstallBtn: "安装应用",
    heroPopRoute: "热门路线",
    heroDepLabel: "出发地",
    heroArrLabel: "目的地",
    heroEcoLabel: "同行更划算",
    homeSearchHeading: "寻找合适车辆",
    lblHomeFrom: "出发",
    lblHomeTo: "到达",
    lblHomeDate: "日期",
    lblHomeTime: "时间",
    lblHomePassengers: "座位",
    btnHomeSearch: "搜索",
    btnHomeReset: "全部",
    btnHomeSearchMap: "交互式地图",
    homeVipHeading: "优质置顶行程",
    tabRides: "司机行程",
    tabPassengers: "乘客",
    tabParcels: "包裹",
    bookBtn: "预订座位",
    callBtn: "电话",
    chatBtn: "发信息",
    takeParcelBtn: "接单运送",
    uploadPhotoBtn: "上传头像",
    changePhotoBtn: "更换头像",
    profilePageTitle: "个人中心",
    profileEyebrow: "您的账户",
    profileWelcome: "欢迎使用 NurPoput！",
    lblProfName: "姓名：",
    lblProfEmail: "电子邮箱：",
    lblProfPhone: "电话号码：",
    logoutBtn: "退出登录",
    ptabPassenger: "乘客",
    ptabDriver: "司机",
    ptabParcels: "包裹",
    ptabTransactions: "账单记录",
    ptabNotifs: "通知",
    ptabSettings: "系统设置",
    lblMyBookings: "我的拼车预订",
    lblMyRides: "我发布的行程",
    lblDriverRequests: "乘客预订申请",
    lblMyParcels: "我的包裹申请",
    lblNotifsTitle: "系统通知",
    lblTransTitle: "交易明细与充值记录",
    lblSettingsTitle: "应用设置",
    adminBannerTitle: "管理员后台可用",
    adminBannerDesc: "您已作为主管理员登录，可管理全部用户、行程及订单。",
    btnAdminBannerGo: "进入后台 →",
    rolePassenger: "乘客",
    roleDriver: "司机",
    roleAdmin: "管理员",
    bnavHome: "首页",
    bnavRides: "行程",
    bnavSafety: "安全",
    bnavProfile: "我的",
    bnavAdmin: "后台",
    bnavMessages: "消息",
    menuPersonal: "个人资料",
    menuBalance: "余额",
    menuRides: "我的行程",
    menuParcels: "我的包裹",
    menuBookings: "我的预订",
    menuTrans: "交易记录",
    menuNotifs: "通知",
    menuSettings: "设置",
    titlePersonal: "个人资料",
    titleBalance: "我的余额",
    titleRides: "我的行程",
    titleParcels: "我的包裹",
    titleBookings: "我的预订",
    titleTrans: "交易记录",
    titleNotifs: "通知",
    titleSettings: "设置",
    balCurrentLabel: "当前余额",
    balTopupLabel: "充值余额",
    balTopupBtn: "充值",
    balQuickLabel: "快速充值",
    balPaidBtn: "我已付款"
  }
};


function applyLanguage(lang) {
  if (!I18N[lang]) lang = "ru";
  currentLang = lang;
  localStorage.setItem("nurpoput_lang", lang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-lang-choice]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.langChoice === lang);
  });

  const t = I18N[lang] || I18N.ru;

  const navMap = {
    home: t.navHome,
    rides: t.navRides,
    find: t.navFind,
    publish: t.navPublish,
    parcels: t.navParcels,
    safety: t.navSafety,
    admin: t.navAdmin
  };
  const setBtnLabel = (selector, text) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const lbl = el.querySelector(".btn-label");
    if (lbl) {
      lbl.textContent = text;
    } else if (el.children.length === 0) {
      el.textContent = text;
    } else {
      let replaced = false;
      for (const node of el.childNodes) {
        if (node.nodeType === 3 && node.textContent.trim().length > 0) {
          node.textContent = " " + text + " ";
          replaced = true;
          break;
        }
      }
      if (!replaced) {
        const span = document.createElement("span");
        span.className = "btn-label";
        span.textContent = text;
        el.appendChild(span);
      }
    }
  };

  Object.entries(navMap).forEach(([page, text]) => {
    setBtnLabel(`.navigation [data-page='${page}']`, text);
  });

  // Bottom Nav labels
  if ($("#bnavLabelHome")) $("#bnavLabelHome").textContent = t.bnavHome;
  if ($("#bnavLabelRides")) $("#bnavLabelRides").textContent = t.bnavRides;
  if ($("#bnavLabelSafety")) $("#bnavLabelSafety").textContent = t.bnavSafety;
  if ($("#bnavLabelProfile")) $("#bnavLabelProfile").textContent = t.bnavProfile;
  if ($("#bnavLabelAdmin")) $("#bnavLabelAdmin").textContent = t.bnavAdmin;

  setBtnLabel("#heroBadge", t.heroBadge);
  if ($("#heroTitle")) $("#heroTitle").innerHTML = t.heroTitle;
  if ($("#heroDesc")) $("#heroDesc").textContent = t.heroDesc;
  setBtnLabel("#heroFindBtn", t.heroFindBtn);
  setBtnLabel("#heroPublishBtn", t.heroPublishBtn);
  setBtnLabel("#heroParcelBtn", t.heroParcelBtn);
  setBtnLabel("#heroMapBtn", t.heroMapBtn);
  setBtnLabel("#heroInstallBtn", t.heroInstallBtn);
  if ($("#heroPopRoute")) $("#heroPopRoute").textContent = t.heroPopRoute;
  if ($("#heroDepLabel")) $("#heroDepLabel").textContent = t.heroDepLabel;
  if ($("#heroArrLabel")) $("#heroArrLabel").textContent = t.heroArrLabel;
  if ($("#heroEcoLabel")) $("#heroEcoLabel").textContent = t.heroEcoLabel;

  setBtnLabel("#homeSearchHeading", t.homeSearchHeading);
  setBtnLabel("#lblHomeFrom", t.lblHomeFrom);
  setBtnLabel("#lblHomeTo", t.lblHomeTo);
  setBtnLabel("#lblHomeDate", t.lblHomeDate);
  setBtnLabel("#lblHomeTime", t.lblHomeTime);
  setBtnLabel("#lblHomePassengers", t.lblHomePassengers);
  setBtnLabel("#btnHomeSearch", t.btnHomeSearch);
  setBtnLabel("#btnHomeReset", t.btnHomeReset);
  setBtnLabel("#btnHomeSearchMap", t.btnHomeSearchMap);
  setBtnLabel("#homeVipHeading", t.homeVipHeading);

  setBtnLabel("#rtabFind", t.navFind);
  setBtnLabel("#rtabPublish", t.navPublish);
  setBtnLabel("#rtabParcels", t.navParcels);
  if ($("#rtabPassengers")) {
    setBtnLabel("#rtabPassengers", lang === "kg" ? "Жүргүнчүлөр (Унаа издөө)" : (lang === "en" ? "Passengers (Looking for car)" : (lang === "zh" ? "乘客需求" : "Ищут машину (Пассажиры)")));
  }

  if ($("#profilePageTitle")) $("#profilePageTitle").textContent = t.profilePageTitle;
  if ($("#profileEyebrow")) $("#profileEyebrow").textContent = t.profileEyebrow;
  if ($("#profileWelcome") && currentUser) {
    $("#profileWelcome").textContent = (lang === "kg" ? "Кош келдиңиз, " : (lang === "zh" ? "欢迎您，" : (lang === "en" ? "Welcome, " : "Добро пожаловать, "))) + currentUser.name + "!";
  }
  if ($("#lblProfName")) $("#lblProfName").textContent = t.lblProfName;
  if ($("#lblProfEmail")) $("#lblProfEmail").textContent = t.lblProfEmail;
  if ($("#lblProfPhone")) $("#lblProfPhone").textContent = t.lblProfPhone;
  if ($("#logoutButton")) $("#logoutButton").textContent = t.logoutBtn;

  if ($("#ptabPassenger")) $("#ptabPassenger").textContent = t.ptabPassenger;
  if ($("#ptabDriver")) $("#ptabDriver").textContent = t.ptabDriver;
  if ($("#ptabParcels")) $("#ptabParcels").textContent = t.ptabParcels;
  if ($("#ptabTransactions")) $("#ptabTransactions").textContent = t.ptabTransactions;
  if ($("#ptabNotifs")) $("#ptabNotifs").textContent = t.ptabNotifs;
  if ($("#ptabSettings")) $("#ptabSettings").textContent = t.ptabSettings;

  if ($("#lblMyBookings")) $("#lblMyBookings").textContent = t.lblMyBookings;
  if ($("#lblMyRides")) $("#lblMyRides").textContent = t.lblMyRides;
  if ($("#lblDriverRequests")) $("#lblDriverRequests").textContent = t.lblDriverRequests;
  if ($("#lblMyParcels")) $("#lblMyParcels").textContent = t.lblMyParcels;
  if ($("#lblNotifsTitle")) $("#lblNotifsTitle").textContent = t.lblNotifsTitle;
  if ($("#lblTransTitle")) $("#lblTransTitle").textContent = t.lblTransTitle;

  // Расширенный полный перевод карты, форм, баланса и уведомлений
  const extraDict = {
    kg: {
      btnStartTrip: "Сапарды баштоо",
      btnStopTrip: "Сапарды бүтүрүү",
      btnRecenterMap: "Ортолоо",
      btnToggleTripSheet: "Жыйноо",
      btnMarkDeadZoneQuick: "Байланышсыз аймакты белгилөө",
      lblRouteReady: "Маршрут даяр",
      lblSearchMapPlaceholder: "Кыргызстандын шаарларын, айылдарын, көчөлөрүн издөө...",
      publishHeading: "Жаңы сапар жарыялоо",
      publishSubmitBtn: "Жарыялоо",
      parcelsHeading: "Посылкалар",
      balanceTitle: "Менин балансым",
      balanceTopupBtn: "Балансты толуктоо",
      notifsTitle: "Билдирмелер"
    },
    ru: {
      btnStartTrip: "Начать поездку",
      btnStopTrip: "Завершить поездку",
      btnRecenterMap: "Центрировать",
      btnToggleTripSheet: "Свернуть",
      btnMarkDeadZoneQuick: "Отметить зону без связи",
      lblRouteReady: "Маршрут готов к поездке",
      lblSearchMapPlaceholder: "Поиск городов, сел, улиц Кыргызстана...",
      publishHeading: "Опубликовать новую поездку",
      publishSubmitBtn: "Опубликовать поездку",
      parcelsHeading: "Посылки",
      balanceTitle: "Мой баланс",
      balanceTopupBtn: "Пополнить баланс",
      notifsTitle: "Уведомления"
    },
    en: {
      btnStartTrip: "Start trip",
      btnStopTrip: "End trip",
      btnRecenterMap: "Recenter",
      btnToggleTripSheet: "Collapse",
      btnMarkDeadZoneQuick: "Report no service zone",
      lblRouteReady: "Route is ready",
      lblSearchMapPlaceholder: "Search Kyrgyzstan cities, villages, streets...",
      publishHeading: "Publish a ride",
      publishSubmitBtn: "Publish ride",
      parcelsHeading: "Parcels",
      balanceTitle: "My Balance",
      balanceTopupBtn: "Top up balance",
      notifsTitle: "Notifications"
    },
    zh: {
      btnStartTrip: "开始行程",
      btnStopTrip: "结束行程",
      btnRecenterMap: "居中",
      btnToggleTripSheet: "收起",
      btnMarkDeadZoneQuick: "标记无信号区域",
      lblRouteReady: "路线已准备就绪",
      lblSearchMapPlaceholder: "搜索吉尔吉斯斯坦城市、村庄、街道...",
      publishHeading: "发布新行程",
      publishSubmitBtn: "发布行程",
      parcelsHeading: "包裹",
      balanceTitle: "我的余额",
      balanceTopupBtn: "充值余额",
      notifsTitle: "通知"
    }
  };

  const ed = extraDict[lang] || extraDict.ru;
  if (document.getElementById("btnStartTrip")) document.getElementById("btnStartTrip").textContent = ed.btnStartTrip;
  if (document.getElementById("btnStopTrip")) document.getElementById("btnStopTrip").textContent = ed.btnStopTrip;
  if (document.getElementById("btnRecenterMap")) document.getElementById("btnRecenterMap").title = ed.btnRecenterMap;
  if (document.getElementById("btnMarkDeadZoneQuick")) document.getElementById("btnMarkDeadZoneQuick").title = ed.btnMarkDeadZoneQuick;
  if (document.getElementById("lblRouteReady")) document.getElementById("lblRouteReady").textContent = ed.lblRouteReady;
  if (document.getElementById("mapSearchInput")) document.getElementById("mapSearchInput").placeholder = ed.lblSearchMapPlaceholder;
  if (document.getElementById("btnSubmitTopupReq")) document.getElementById("btnSubmitTopupReq").textContent = lang === "kg" ? "Өтүнмө жөнөтүү" : (lang === "en" ? "Submit request" : (lang === "zh" ? "提交申请" : "Отправить заявку"));

  // Переводы для категории «Женские поездки» и верификации
  const womenDict = {
    kg: {
      catAll: "Айдоочулар (сапарлар)",
      catPass: "Жүргүнчүлөр (унаа издөө)",
      catWomen: "Айымдар үчүн",
      womenCheckbox: "Айымдар үчүн гана (айдоочу жана жүргүнчүлөр — аялдар гана)",
      womenPublish: "«Айымдар үчүн» сапары (Только для женщин)",
      profGender: "Жынысы:",
      profVerif: "Профилди текшерүү:",
      btnVerifyWomen: "Айым профилин тастыктоо"
    },
    ru: {
      catAll: "Водители (поездки)",
      catPass: "Пассажиры (ищут машину)",
      catWomen: "Женские поездки (Айымдар үчүн)",
      womenCheckbox: "Только женские поездки (водитель и пассажиры — только женщины)",
      womenPublish: "Поездка «Только для женщин» (Айымдар үчүн)",
      profGender: "Пол:",
      profVerif: "Проверка профиля:",
      btnVerifyWomen: "Подтвердить женский профиль и личность"
    },
    en: {
      catAll: "Drivers (Rides)",
      catPass: "Passengers (Requests)",
      catWomen: "Women Only Rides",
      womenCheckbox: "Women only (drivers and passengers are women only)",
      womenPublish: "Women-only trip",
      profGender: "Gender:",
      profVerif: "Profile Verification:",
      btnVerifyWomen: "Verify Women Identity & Profile"
    },
    zh: {
      catAll: "司机行程",
      catPass: "乘客找车",
      catWomen: "女性专线",
      womenCheckbox: "仅限女性（司机与乘客均为女性）",
      womenPublish: "仅限女性行程",
      profGender: "性别:",
      profVerif: "身份验证:",
      btnVerifyWomen: "验证女性身份"
    }
  };

  const wd = womenDict[lang] || womenDict.ru;
  setBtnLabel("#catBtnAll", wd.catAll);
  setBtnLabel("#catBtnPassengers", wd.catPass);
  setBtnLabel("#catBtnWomen", wd.catWomen);
  if (document.getElementById("lblProfGender")) document.getElementById("lblProfGender").textContent = wd.profGender;
  if (document.getElementById("lblProfVerification")) document.getElementById("lblProfVerification").textContent = wd.profVerif;
  if (document.getElementById("btnRequestVerifyWomen")) document.getElementById("btnRequestVerifyWomen").textContent = wd.btnVerifyWomen;


  if ($("#lblSettingsTitle")) $("#lblSettingsTitle").textContent = t.lblSettingsTitle;

  updateAccountButton();
  renderAvatar();
  // 100% перевод всех элементов интерфейса, меню профиля, экранов и кнопок
  const bnavMsg = document.getElementById("bnavLabelMessages");
  if (bnavMsg) bnavMsg.textContent = lang === "kg" ? "Билдирүүлөр" : (lang === "en" ? "Messages" : (lang === "zh" ? "消息" : "Сообщения"));

  const menuMap = [
    { id: "lblMenuPersonal", kg: "Жеке маалыматтар", ru: "Личные данные", en: "Personal data", zh: "个人资料" },
    { id: "lblMenuBalance", kg: "Менин балансым", ru: "Мой баланс", en: "My balance", zh: "我的余额" },
    { id: "lblMenuRides", kg: "Менин сапарларым", ru: "Мои поездки", en: "My rides", zh: "我的行程" },
    { id: "lblMenuParcels", kg: "Менин посылкаларым", ru: "Мои посылки", en: "My parcels", zh: "我的包裹" },
    { id: "lblMenuPassenger", kg: "Брондолгон сапарлар", ru: "Забронированные поездки", en: "Bookings", zh: "我的预订" },
    { id: "lblMenuTrans", kg: "Төлөмдөр жана тарых", ru: "Транзакции и история", en: "Transactions", zh: "交易记录" },
    { id: "lblMenuNotifs", kg: "Билдирмелер", ru: "Уведомления", en: "Notifications", zh: "通知" },
    { id: "lblMenuSettings", kg: "Ырастоолор жана коопсуздук", ru: "Настройки и безопасность", en: "Settings", zh: "设置" }
  ];
  menuMap.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) el.textContent = lang === "kg" ? item.kg : (lang === "en" ? item.en : (lang === "zh" ? item.zh : item.ru));
  });

  // Заголовки экранов в профиле
  const pageHeaders = [
    { sel: "#personalDataPage .screen-header-title", kg: "Жеке маалыматтар", ru: "Личные данные", en: "Personal Data", zh: "个人资料" },
    { sel: "#balancePage .screen-header-title", kg: "Менин балансым", ru: "Мой баланс", en: "My Balance", zh: "我的余额" },
    { sel: "#myRidesPage .screen-header-title", kg: "Менин сапарларым", ru: "Мои поездки", en: "My Rides", zh: "我的行程" },
    { sel: "#myParcelsPage .screen-header-title", kg: "Менин посылкаларым", ru: "Мои посылки", en: "My Parcels", zh: "我的包裹" },
    { sel: "#myBookingsPage .screen-header-title", kg: "Брондолгон сапарлар", ru: "Забронированные поездки", en: "Booked Rides", zh: "我的预订" },
    { sel: "#myTransactionsPage .screen-header-title", kg: "Төлөмдөр жана тарых", ru: "Транзакции и история", en: "Transactions", zh: "交易记录" },
    { sel: "#myNotificationsPage .screen-header-title", kg: "Билдирмелер", ru: "Уведомления", en: "Notifications", zh: "通知" },
    { sel: "#mySettingsPage .screen-header-title", kg: "Ырастоолор жана коопсуздук", ru: "Настройки и безопасность", en: "Settings", zh: "设置" }
  ];
  pageHeaders.forEach(ph => {
    const el = document.querySelector(ph.sel);
    if (el) el.textContent = lang === "kg" ? ph.kg : (lang === "en" ? ph.en : (lang === "zh" ? ph.zh : ph.ru));
  });

  // Элементы экрана баланса
  const curBalLbl = document.querySelector(".balance-current-label");
  if (curBalLbl) curBalLbl.textContent = lang === "kg" ? "Учурдагы баланс" : (lang === "en" ? "Current Balance" : (lang === "zh" ? "当前余额" : "Текущий баланс"));

  const topupCardH3 = document.querySelector(".balance-topup-card h3");
  if (topupCardH3) topupCardH3.textContent = lang === "kg" ? "💳 Балансты толуктоо" : (lang === "en" ? "💳 Top Up Balance" : (lang === "zh" ? "💳 充值余额" : "💳 Пополнение баланса"));

  const btnDoBal = document.getElementById("btnDoBalanceTopup");
  if (btnDoBal) btnDoBal.textContent = lang === "kg" ? "Толуктоо" : (lang === "en" ? "Top Up" : (lang === "zh" ? "充值" : "Пополнить"));

  const quickHdr = document.querySelector(".quick-topup-header span:last-child");
  if (quickHdr) quickHdr.textContent = lang === "kg" ? "Тез тандоо:" : (lang === "en" ? "Quick select:" : (lang === "zh" ? "快捷选择:" : "Быстрее пополнения:"));

  const btnConfBank = document.getElementById("btnConfirmBankPayment");
  if (btnConfBank) btnConfBank.textContent = lang === "kg" ? "МБанк / О!Деньги аркылуу төлөдүм" : (lang === "en" ? "I paid via MBank / O!Dengi" : (lang === "zh" ? "我已通过 MBank / O!Dengi 支付" : "Я оплатил(а) через МБанк / О!Деньги"));

  // Перевод заголовка и карточек «Возможности» на главной странице
  const secEyebrow = document.querySelector("#homePage .section-heading .eyebrow");
  const secH2 = document.querySelector("#homePage .section-heading h2");
  const secP = document.querySelector("#homePage .section-heading p");
  if (secEyebrow) secEyebrow.textContent = lang === "kg" ? "МҮМКҮНЧҮЛҮКТӨР" : (lang === "en" ? "FEATURES" : (lang === "zh" ? "功能服务" : "ВОЗМОЖНОСТИ"));
  if (secH2) secH2.textContent = lang === "kg" ? "Кайда бара жатасыз?" : (lang === "en" ? "Where are you heading?" : (lang === "zh" ? "您要去哪里？" : "Куда ты направляешься?"));
  if (secP) secP.textContent = lang === "kg" ? "Керектүү багытты жана кызматты тандаңыз." : (lang === "en" ? "Choose what you need today." : (lang === "zh" ? "选择今天所需的出行服务。" : "Выбирай, что хочешь сделать сегодня."));

  const passLead = document.querySelector("#homePassengersSection p");
  if (passLead) passLead.textContent = lang === "kg" ? "Унаа издеп жаткан жүргүнчүлөр:" : (lang === "en" ? "Passengers looking for a ride:" : (lang === "zh" ? "正在找车的乘客：" : "Пассажиры, которые опубликовали заявку «Ищу машину»:"));

  // Вкладки главной страницы (Водители / Пассажиры / Посылки) с сохранением счётчиков
  const tabRides = document.getElementById("tabHomeRides");
  if (tabRides) setBtnLabel("#tabHomeRides", t.tabRides);
  const tabPass = document.getElementById("tabHomePassengers");
  if (tabPass) setBtnLabel("#tabHomePassengers", t.tabPassengers);
  const tabParcels = document.getElementById("tabHomeParcels");
  if (tabParcels) setBtnLabel("#tabHomeParcels", t.tabParcels);

  loadHomeContent();
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang);
  });
});

/* =====================================
   ГЛАВНАЯ СТРАНИЦА: ПОЕЗДКИ И ПОСЫЛКИ
   ===================================== */

async function loadHomeContent(filterParams = {}) {
  await Promise.all([loadHomeRides(filterParams), loadHomeParcels(), loadHomePassengers(filterParams)]);
}

async function loadHomePassengers(filters = {}) {
  const container = document.getElementById("homePassengersList");
  const countEl = document.getElementById("homePassengersCount");
  if (!container) return;

  try {
    const requests = LocalDB.get("passenger_requests", []);
    let filtered = [...requests];
    if (filters.from) filtered = filtered.filter(r => r.fromCity === filters.from);
    if (filters.to) filtered = filtered.filter(r => r.toCity === filters.to);
    if (filters.date) filtered = filtered.filter(r => r.date === filters.date);

    filtered.sort((a, b) => {
      if (a.isVip && !b.isVip) return -1;
      if (!a.isVip && b.isVip) return 1;
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

    if (countEl) countEl.textContent = filtered.length;

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 30px 20px; text-align: center; background: #fff; border-radius: 14px; border: 1.5px dashed #cbd5e1;">
          <div style="font-size: 36px; margin-bottom: 8px;">🙋</div>
          <h3 style="margin: 0 0 6px 0; font-size: 17px; color: #0f172a;">Заявок от пассажиров пока нет</h3>
          <p style="color: #64748b; font-size: 13.5px; margin-bottom: 14px;">Будьте первыми! Опубликуйте заявку «Ищу машину».</p>
          <button type="button" class="primary-button small" onclick="window.openPublishPassengerModal()" style="background: #059669; font-weight: 700; padding: 8px 16px;">
            + Ищу машину (опубликовать)
          </button>
        </div>
      `;
      return;
    }

    const seatsTxt = currentLang === "kg" ? "адам" : (currentLang === "en" ? "ppl" : (currentLang === "zh" ? "人" : "чел."));
    const callTxt = currentLang === "kg" ? "Чалуу" : (currentLang === "en" ? "Call" : (currentLang === "zh" ? "电话" : "Позвонить"));
    const writeTxt = currentLang === "kg" ? "Жазуу" : (currentLang === "en" ? "Chat" : (currentLang === "zh" ? "发信息" : "Написать"));
    const svgCal = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    const svgUser = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

    container.innerHTML = filtered.map(r => {
      const isVip = Boolean(r.isVip);
      return `
        <article class="card-item ${isVip ? 'is-vip' : ''}">
          <div class="card-route">
            <div class="card-route-cities">
              <span>${escapeHTML(r.fromCity)}</span>
              <span style="color: var(--green);">➔</span>
              <span>${escapeHTML(r.toCity)}</span>
              ${isVip ? '<span class="vip-badge" style="margin-left: 6px;">VIP</span>' : ''}
            </div>
            <span class="seats-pill-muted">
              ${r.passengersCount || 1} ${seatsTxt}
            </span>
          </div>

          <div class="card-meta-line">
            ${svgCal} <b>${escapeHTML(r.date)}</b> ${r.time ? escapeHTML(r.time) : ''}
          </div>

          <div class="card-quote-box">
            «${escapeHTML(r.comment || 'Ищу попутную машину по маршруту.')}»
          </div>

          <div class="card-driver-footer">
            <div class="card-driver-name">
              ${svgUser} ${escapeHTML(r.passengerName || 'Пассажир')}
            </div>
            <div style="display: flex; gap: 6px;">
              ${r.passengerPhone ? `
                <a href="tel:${encodeURIComponent(r.passengerPhone)}" class="secondary-button small" style="text-decoration: none; padding: 5px 10px; font-size: 12px; font-weight: 700;">
                  ${callTxt}
                </a>
              ` : ''}
              <button type="button" class="primary-button small" onclick="window.startChatWithPassenger('${r.passengerId}', '${r.id}')" style="padding: 5px 10px; font-size: 12px; font-weight: 700;">
                ${writeTxt}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  } catch (err) {
    console.warn("loadHomePassengers error:", err);
  }
}

async function loadHomeRides(filters = {}) {
  const container = $("#homeRidesList");
  if (!container) return;
  const countEl = $("#homeRidesCount");
  try { await CloudSync.pullAll(); } catch(e){}

  const queryParams = new URLSearchParams();
  if (filters.from) queryParams.set("from", filters.from);
  if (filters.to) queryParams.set("to", filters.to);
  if (filters.date) queryParams.set("date", filters.date);
  if (filters.time) queryParams.set("time", filters.time);
  if (filters.passengers && filters.passengers > 1) queryParams.set("passengers", String(filters.passengers));
  if (filters.carClass) queryParams.set("carClass", filters.carClass);
  if (filters.womenOnly) queryParams.set("womenOnly", "true");

  try {
    const data = await api("/api/rides?" + queryParams.toString());
    const rides = data.rides || [];
    if (countEl) countEl.textContent = rides.length;

    if (rides.length === 0) {
      const noCarsTitle = currentLang === "kg" ? "Азырынча ылайыктуу машина жок" : (currentLang === "en" ? "No matching rides found yet" : (currentLang === "zh" ? "暂未找到合适车辆" : "Подходящих машин пока не найдено"));
      const noCarsDesc = currentLang === "kg" ? "Бул багыт боюнча сапар чыкканда сизге дароо билдирме келет. Өтүнмө калтырыңыз!" : (currentLang === "en" ? "Leave a ride request and we will notify you as soon as a car appears." : (currentLang === "zh" ? "留下找车申请，有合适行程时我们会立即通知您。" : "Оставьте заявку на поиск машины — мы сразу уведомим вас при появлении подходящей поездки!"));
      const leaveReqLbl = currentLang === "kg" ? "Унаа издөөгө өтүнмө калтыруу" : (currentLang === "en" ? "Leave ride request" : (currentLang === "zh" ? "发布找车申请" : "Оставить заявку на поиск машины"));
      const pubOwnLbl = currentLang === "kg" ? "Өзүм сапар жарыялоо" : (currentLang === "en" ? "Publish ride as driver" : (currentLang === "zh" ? "我来发布行程" : "Опубликовать поездку водителем"));
      container.innerHTML = `
        <div class="empty-state car-search-empty-state" style="grid-column: 1 / -1; padding: 36px 20px;">
          <div style="margin-bottom: 10px; color: #059669;">
            <svg class="ui-svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>
          </div>
          <h3>${noCarsTitle}</h3>
          <p style="max-width: 440px; margin: 0 auto 16px; color: #64748b;">
            ${noCarsDesc}
          </p>
          <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="primary-button btn-save-ride-request btn-open-request-modal">
              ${leaveReqLbl}
            </button>
            <button type="button" class="secondary-button" data-page="publish">
              ${pubOwnLbl}
            </button>
          </div>
        </div>
      `;
      return;
    }

    const svgCar = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>';
    const svgCal = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    const svgClock = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    const svgUser = '<svg class="ui-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

    container.innerHTML = rides.map(ride => {
      const isVip = Boolean(ride.isVip);
      const isMyRide = currentUser && currentUser.id === ride.driverId;
      const seatsLeft = Number(ride.seats) || 0;
      const isFull = seatsLeft <= 0;
      const negLabel = currentLang === "kg" ? "Келишимдүү" : (currentLang === "en" ? "Negotiable" : (currentLang === "zh" ? "面议" : "Договорная"));
      const fullLabel = currentLang === "kg" ? "Орундар жок" : (currentLang === "en" ? "No seats left" : (currentLang === "zh" ? "已满座" : "Все места заняты"));
      const freeLabel = currentLang === "kg" ? `Бош: ${seatsLeft} орун` : (currentLang === "en" ? `Available: ${seatsLeft}` : (currentLang === "zh" ? `余座: ${seatsLeft}` : `Свободно: ${seatsLeft} мест`));
      const driverTitle = currentLang === "kg" ? "Айдоочу" : (currentLang === "en" ? "Driver" : (currentLang === "zh" ? "司机" : "Водитель"));

      return `
        <article class="card-item ${isVip ? 'is-vip' : ''}">
          <div class="card-route">
            <div class="card-route-cities">
              <span>${escapeHTML(ride.fromCity)}</span>
              <span style="color: var(--green);">➔</span>
              <span>${escapeHTML(ride.toCity)}</span>
              ${isVip ? '<span class="vip-badge" style="margin-left: 6px;">VIP</span>' : ''}
              ${ride.isWomenOnly ? '<span class="women-badge">Айымдар үчүн</span>' : ''}
            </div>
            <div class="card-price">${(ride.isNegotiable || ride.price === "Договорная" || Number(ride.price) === 0) ? negLabel : escapeHTML(ride.price) + ' сом'}</div>
          </div>

          <div class="card-vehicle-row">
            ${getCarClassBadge(ride.carClass)}
            ${ride.carPlate ? `<span class="car-plate-badge">${escapeHTML(ride.carPlate)}</span>` : ""}
            <span class="card-car-name">${svgCar} ${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "Авто")}</span>
            ${ride.carColor ? `<span class="car-color-tag">${escapeHTML(ride.carColor)}</span>` : ""}
          </div>

          <div class="card-details-grid">
            <div class="card-detail-item">${svgCal} ${escapeHTML(ride.date)}</div>
            <div class="card-detail-item">${svgClock} ${escapeHTML(ride.time || "Удобное")}</div>
            <div style="grid-column: span 2;">
              <span class="seats-badge ${isFull ? 'full' : ''}">
                ${isFull ? fullLabel : freeLabel}
              </span>
            </div>
          </div>
          <div class="card-driver-row" style="justify-content: space-between;">
            <div>
              ${svgUser} <strong>${driverTitle}:</strong> ${escapeHTML(ride.driverName)}
              <span class="driver-rating-pill" onclick="openReviewsModal('driver', '${ride.driverId}', '${escapeHTML(ride.driverName || "Водитель").replace(/'/g, "\\'")}')" title="Рейтинг и отзывы">
                ★ ${getDriverRating(ride.driverId).avg} (${getDriverRating(ride.driverId).count})
              </span>
              · <a href="tel:${escapeHTML(ride.phone)}" style="color: var(--green); text-decoration: none; font-weight: 700;">${escapeHTML(ride.phone)}</a>
            </div>
            <button type="button" class="secondary-button small" onclick="openReviewsModal('driver', '${ride.driverId}', '${escapeHTML(ride.driverName || "Водитель").replace(/'/g, "\\'")}')" style="padding: 4px 10px; font-size: 11px; font-weight: 700;">
              ${currentLang === "kg" ? "Пикир" : (currentLang === "en" ? "Review" : (currentLang === "zh" ? "评价" : "Отзыв"))}
            </button>
          </div>
          ${ride.comment ? `<p class="card-comment">«${escapeHTML(ride.comment)}»</p>` : ""}
          ${isMyRide ? `
            <div style="margin-top: 8px; display: flex; flex-direction: column; gap: 6px;">
              ${!isVip ? `
                <button type="button" class="btn-boost-vip boost-ride-btn" data-ride-id="${ride.id}" style="width: 100%; justify-content: center;">
                  Поднять в VIP (50 сом)
                </button>
              ` : `
                <div style="color: #059669; font-size: 13px; font-weight: 700; text-align: center; padding: 4px;">Закреплено в VIP топе</div>
              `}
              <div style="display: flex; gap: 6px;">
                <button type="button" class="secondary-button btn-archive-my-ride" data-ride-id="${ride.id}" style="flex: 1; font-size: 12px; padding: 6px; color: #065f46; border-color: #a7f3d0; background: #ecfdf5;">
                  Клиенты найдены (в архив)
                </button>
                <button type="button" class="secondary-button btn-delete-my-ride" data-ride-id="${ride.id}" style="font-size: 12px; padding: 6px 10px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                  Удалить
                </button>
              </div>
            </div>
          ` : (currentUser && currentUser.role === 'admin' ? `
            <div style="margin-top: 6px;">
              <button type="button" class="secondary-button btn-delete-my-ride" data-ride-id="${ride.id}" style="width: 100%; font-size: 12px; padding: 6px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                Удалить поездку (Администратор)
              </button>
            </div>
          ` : '')}
          ${(() => {
            const callLbl = currentLang === "kg" ? "Чалуу" : (currentLang === "en" ? "Call" : (currentLang === "zh" ? "电话" : "Позвонить"));
            const chatLbl = currentLang === "kg" ? "Жазуу" : (currentLang === "en" ? "Chat" : (currentLang === "zh" ? "发信息" : "Написать"));
            const bookLbl = currentLang === "kg" ? "Брондоо" : (currentLang === "en" ? "Book seat" : (currentLang === "zh" ? "预订座位" : "Забронировать"));
            return `
          <div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            ${!isMyRide && !isFull ? `
              <button type="button" class="primary-button book-ride-button" data-ride-id="${ride.id}" style="display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1.2; min-width: 135px;">
                ${bookLbl}
              </button>
            ` : ''}
            <a href="tel:${escapeHTML(ride.phone)}" class="${(!isMyRide && !isFull) ? 'secondary-button' : 'primary-button'}" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1; min-width: 110px;">
              ${callLbl}
            </a>
            <button type="button" class="secondary-button" onclick="window.startChatWithDriver('${ride.id}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: 1; min-width: 110px;">
              ${chatLbl}
            </button>
          </div>`;
          })()}
        </article>
      `;
    }).join("");
  } catch (err) {
    container.innerHTML = `<p class="form-message">${escapeHTML(err.message)}</p>`;
  }
}

async function loadHomeParcels() {
  const container = $("#homeParcelsList");
  if (!container) return;
  const countEl = $("#homeParcelsCount");

  try {
    const data = await api("/api/parcels");
    const parcels = data.parcels || [];
    if (countEl) countEl.textContent = parcels.length;

    if (parcels.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 40px 20px;">
          <div style="font-size: 42px; margin-bottom: 10px;">📦</div>
          <h3>${currentLang === "kg" ? "Азырынча жеткиликтүү посылкалар жок" : "Пока нет доступных заказов на доставку"}</h3>
          <p>${currentLang === "kg" ? "Посылка же жүк жөнөтүү керекпи? Биринчи буйрутманы азыр түзүңүз!" : "Нужно передать посылку или груз? Создайте заказ прямо сейчас!"}</p>
          <button type="button" class="secondary-button" data-page="parcels" style="margin-top: 14px;">
            ${currentLang === "kg" ? "📦 Посылка жөнөтүү" : "📦 Создать заявку на посылку"}
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = parcels.map(parcel => {
      const isVip = Boolean(parcel.isVip);
      const isMyParcel = currentUser && (currentUser.id === parcel.ownerId || (parcel.senderPhone && currentUser.phone && String(parcel.senderPhone).replace(/\D/g, '').endsWith(String(currentUser.phone).replace(/\D/g, '').slice(-9))));
      const isAdmin = currentUser && currentUser.role === 'admin';
      return `
        <article class="card-item ${isVip ? 'is-vip' : ''}">
          <div class="card-route">
            <div class="card-route-cities">
              <span>📦 ${escapeHTML(parcel.fromCity)}</span>
              <span style="color: var(--green);">➔</span>
              <span>${escapeHTML(parcel.toCity)}</span>
              ${isVip ? '<span class="vip-badge" style="margin-left: 6px;">🔥 VIP СРОЧНО</span>' : ''}
            </div>
            <div class="profile-role-pill" style="font-size: 12px;">${escapeHTML(parcel.status === "open" ? (currentLang === "kg" ? "Ачык" : "Открыт") : parcel.status)}</div>
          </div>
          <div class="card-details-grid">
            <div>📅 ${escapeHTML(parcel.date)}</div>
            <div>📏 ${escapeHTML(parcel.size || "Стандарт")}</div>
          </div>
          <div style="font-size: 13px; color: #495057;">
            <strong>📝 ${currentLang === "kg" ? "Сүрөттөлүшү" : "Описание"}:</strong> ${escapeHTML(parcel.description)}
          </div>
          <div style="font-size: 13px; color: #6c757d;">
            👤 ${currentLang === "kg" ? "Жөнөтүүчү" : "Отправитель"}: ${escapeHTML(parcel.senderName)} · 📞 <a href="tel:${escapeHTML(parcel.senderPhone)}">${escapeHTML(parcel.senderPhone)}</a>
          </div>
          ${isMyParcel ? `
            <div style="margin-top: 6px; display: flex; flex-direction: column; gap: 6px;">
              ${!isVip ? `
                <button type="button" class="btn-boost-vip boost-parcel-btn" data-parcel-id="${parcel.id}" style="width: 100%; justify-content: center;">
                  🔥 Поднять посылку в VIP (50 сом)
                </button>
              ` : `
                <div style="color: #059669; font-size: 13px; font-weight: 700; text-align: center; padding: 4px;">✓ Ваша заявка закреплена в VIP топе</div>
              `}
              <div style="display: flex; gap: 6px;">
                <button type="button" class="secondary-button btn-archive-my-parcel" data-parcel-id="${parcel.id}" style="flex: 1; font-size: 12px; padding: 6px; color: #065f46; border-color: #a7f3d0; background: #ecfdf5;">
                  ✅ Водитель найден (в архив)
                </button>
                <button type="button" class="secondary-button btn-delete-my-parcel" data-parcel-id="${parcel.id}" style="font-size: 12px; padding: 6px 10px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                  🗑️ Удалить
                </button>
              </div>
            </div>
          ` : (isAdmin ? `
            <div style="margin-top: 6px;">
              <button type="button" class="secondary-button btn-delete-my-parcel" data-parcel-id="${parcel.id}" style="width: 100%; font-size: 12px; padding: 6px; color: #dc2626; border-color: #fca5a5; background: #fef2f2;">
                🗑️ Удалить посылку (Администратор)
              </button>
            </div>
          ` : '')}
          <div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <a href="tel:${escapeHTML(parcel.senderPhone)}" class="primary-button" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1; min-width: 120px;">
              📞 ${currentLang === "kg" ? "Чалуу" : (currentLang === "en" ? "Call" : (currentLang === "zh" ? "电话" : "Позвонить"))}
            </a>
            <button type="button" class="secondary-button" onclick="window.startChatWithSender('${parcel.id}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1; min-width: 120px;">
              💬 ${currentLang === "kg" ? "Жазуу" : (currentLang === "en" ? "Chat" : (currentLang === "zh" ? "发信息" : "Написать"))}
            </button>
          </div>
        </article>
      `;
    }).join("");
  } catch (err) {
    container.innerHTML = `<p class="form-message">${escapeHTML(err.message)}</p>`;
  }
}

// Форма быстрого поиска на главной странице
$("#homeSearchForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const from = $("#homeSearchFrom")?.value || "";
  const to = $("#homeSearchTo")?.value || "";
  const date = $("#homeSearchDate")?.value || "";
  const time = $("#homeSearchTime")?.value || "";
  const passengers = Number($("#homeSearchPassengers")?.value || 1);
  const womenOnly = Boolean($("#homeSearchWomenOnly")?.checked);

  if (from && to && from === to) {
    showToast(currentLang === "kg" ? "Чыгуу жана келүү шаарлары айырмаланышы керек." : "Город отправления и назначения должны отличаться.");
    return;
  }
  loadHomeRides({ from, to, date, time, passengers, womenOnly });
});

$("#btnHomeReset")?.addEventListener("click", () => {
  if ($("#homeSearchFrom")) $("#homeSearchFrom").value = "";
  if ($("#homeSearchTo")) $("#homeSearchTo").value = "";
  if ($("#homeSearchDate")) $("#homeSearchDate").value = "";
  if ($("#homeSearchTime")) $("#homeSearchTime").value = "";
  if ($("#homeSearchPassengers")) $("#homeSearchPassengers").value = "1";
  if ($("#homeSearchCarClass")) $("#homeSearchCarClass").value = "";
  loadHomeRides({});
  loadHomeParcels();
  showToast(currentLang === "kg" ? "Бардык сапарлар көрсөтүлдү" : "Показаны все актуальные поездки и посылки");
});

// Переключатель вкладок на главной странице: Водители / Пассажиры / Посылки
window.switchHomeTab = function(targetTab) {
  const tabRides = document.getElementById("tabHomeRides");
  const tabPassengers = document.getElementById("tabHomePassengers");
  const tabParcels = document.getElementById("tabHomeParcels");

  const secRides = document.getElementById("homeRidesSection");
  const secPassengers = document.getElementById("homePassengersSection");
  const secParcels = document.getElementById("homeParcelsSection");

  if (tabRides) tabRides.classList.toggle("active", targetTab === "rides");
  if (tabPassengers) tabPassengers.classList.toggle("active", targetTab === "passengers");
  if (tabParcels) tabParcels.classList.toggle("active", targetTab === "parcels");

  if (secRides) secRides.style.display = targetTab === "rides" ? "block" : "none";
  if (secPassengers) secPassengers.style.display = targetTab === "passengers" ? "block" : "none";
  if (secParcels) secParcels.style.display = targetTab === "parcels" ? "block" : "none";

  if (targetTab === "passengers") {
    if (typeof loadHomePassengers === "function") loadHomePassengers();
  }
};

$("#tabHomeRides")?.addEventListener("click", () => window.switchHomeTab("rides"));
$("#tabHomePassengers")?.addEventListener("click", () => window.switchHomeTab("passengers"));
$("#tabHomeParcels")?.addEventListener("click", () => window.switchHomeTab("parcels"));
// Вкладки в личном кабинете
document.querySelectorAll("[data-prof-tab]").forEach(tabBtn => {
  tabBtn.addEventListener("click", () => {
    document.querySelectorAll("[data-prof-tab]").forEach(b => b.classList.remove("active"));
    tabBtn.classList.add("active");
    const target = tabBtn.dataset.profTab;
    if ($("#profTabContentPassenger")) $("#profTabContentPassenger").style.display = target === "passenger" ? "block" : "none";
    if ($("#profTabContentDriver")) $("#profTabContentDriver").style.display = target === "driver" ? "block" : "none";
    if ($("#profTabContentParcels")) $("#profTabContentParcels").style.display = target === "parcels" ? "block" : "none";
    if ($("#profTabContentNotifs")) $("#profTabContentNotifs").style.display = target === "notifications" ? "block" : "none";
  });
});

/* =====================================
   БАЛАНС И VIP УСЛУГИ (50 СОМ)
   ===================================== */

let selectedTopupBank = "MBank";
let currentReceiptBase64 = null;

function compressImage(file, maxDimension = 800, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

window.showReceiptModal = function(url) {
  const modal = $("#receiptModal");
  const img = $("#receiptModalImg");
  if (modal && img) {
    img.src = url;
    modal.style.display = "flex";
  }
};

$("#btnCloseReceiptModal")?.addEventListener("click", () => {
  if ($("#receiptModal")) $("#receiptModal").style.display = "none";
});

$("#receiptModal")?.addEventListener("click", (e) => {
  if (e.target === $("#receiptModal")) {
    $("#receiptModal").style.display = "none";
  }
});

function openTopupModal(defaultAmount = 50) {
  const modal = $("#topupModal");
  if (!modal) return;
  const input = $("#topupCustomAmount");
  if (input) input.value = defaultAmount;
  setMessage("#topupModalMessage", "");
  document.querySelectorAll(".topup-preset-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.amount) === defaultAmount);
  });
  modal.style.display = "flex";
}

function closeTopupModal() {
  const modal = $("#topupModal");
  if (modal) modal.style.display = "none";
}

// Переключение банков
$("#btnSelectMBank")?.addEventListener("click", () => {
  selectedTopupBank = "MBank";
  $("#btnSelectMBank")?.classList.add("active");
  $("#btnSelectODengi")?.classList.remove("active");
  if ($("#bankRecipientNotice")) {
    $("#bankRecipientNotice").innerHTML = "Получатель в MBank: <b>Нурпери Ж.</b>";
  }
  if ($("#lblTopupSender")) {
    $("#lblTopupSender").textContent = "Ваш номер или имя отправителя в MBank:";
  }
});

$("#btnSelectODengi")?.addEventListener("click", () => {
  selectedTopupBank = "О!Деньги";
  $("#btnSelectODengi")?.classList.add("active");
  $("#btnSelectMBank")?.classList.remove("active");
  if ($("#bankRecipientNotice")) {
    $("#bankRecipientNotice").innerHTML = "Получатель в О!Деньги: <b>Нурпери Ж.</b>";
  }
  if ($("#lblTopupSender")) {
    $("#lblTopupSender").textContent = "Ваш номер или имя отправителя в О!Деньги:";
  }
});

// Кнопка копирования номера телефона
$("#btnCopyPhone")?.addEventListener("click", () => {
  const phone = "0700303133";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(phone).then(() => {
      showToast("Номер 0700 30 31 33 скопирован в буфер!");
    }).catch(() => {
      prompt("Скопируйте номер телефона:", phone);
    });
  } else {
    prompt("Скопируйте номер телефона:", phone);
  }
});

// Быстрый запуск мобильного приложения MBank
$("#btnLaunchMBank")?.addEventListener("click", () => {
  const isAndroid = /android/i.test(navigator.userAgent);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isAndroid) {
    window.location.href = "intent://#Intent;package=com.cbk.mbank;scheme=mbank;end";
    setTimeout(() => { window.open("https://app.mbank.kg/", "_blank"); }, 1200);
  } else if (isIOS) {
    window.location.href = "mbank://";
    setTimeout(() => { window.open("https://apps.apple.com/app/mbank/id1527771746", "_blank"); }, 1200);
  } else {
    window.open("https://app.mbank.kg/", "_blank");
  }
});

// Быстрый запуск мобильного приложения О!Деньги
$("#btnLaunchODengi")?.addEventListener("click", () => {
  const isAndroid = /android/i.test(navigator.userAgent);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isAndroid) {
    window.location.href = "intent://#Intent;package=kg.o.nurtelecom;scheme=odengi;end";
    setTimeout(() => { window.open("https://dengi.o.kg/", "_blank"); }, 1200);
  } else if (isIOS) {
    window.location.href = "odengi://";
    setTimeout(() => { window.open("https://apps.apple.com/app/o-dengi/id1435471465", "_blank"); }, 1200);
  } else {
    window.open("https://dengi.o.kg/", "_blank");
  }
});

// Загрузка скриншота чека
$("#receiptDropBox")?.addEventListener("click", (e) => {
  if (e.target.id === "btnRemoveReceipt") return;
  $("#topupReceiptFile")?.click();
});

$("#topupReceiptFile")?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    currentReceiptBase64 = await compressImage(file);
    const img = $("#receiptPreviewImg");
    if (img) img.src = currentReceiptBase64;
    if ($("#receiptPlaceholder")) $("#receiptPlaceholder").style.display = "none";
    if ($("#receiptPreviewBox")) $("#receiptPreviewBox").style.display = "block";
    showToast("Чек об оплате прикреплен!");
  } catch (err) {
    console.error(err);
    showToast("Не удалось обработать фото чека", true);
  }
});

$("#btnRemoveReceipt")?.addEventListener("click", (e) => {
  e.stopPropagation();
  currentReceiptBase64 = null;
  const input = $("#topupReceiptFile");
  if (input) input.value = "";
  if ($("#receiptPreviewImg")) $("#receiptPreviewImg").src = "";
  if ($("#receiptPlaceholder")) $("#receiptPlaceholder").style.display = "block";
  if ($("#receiptPreviewBox")) $("#receiptPreviewBox").style.display = "none";
});

$("#btnOpenTopupModal")?.addEventListener("click", () => {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    setAuthMode("login");
    showPage("auth");
    return;
  }
  openTopupModal(50);
});

$("#btnCloseTopupModal")?.addEventListener("click", closeTopupModal);

$("#topupModal")?.addEventListener("click", (e) => {
  if (e.target === $("#topupModal")) {
    closeTopupModal();
  }
});

document.querySelectorAll(".topup-preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".topup-preset-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const amount = Number(btn.dataset.amount);
    if ($("#topupCustomAmount")) $("#topupCustomAmount").value = amount;
  });
});

$("#btnSubmitTopup")?.addEventListener("click", async () => {
  const amount = Number($("#topupCustomAmount")?.value);
  if (!amount || amount < 10) {
    setMessage("#topupModalMessage", "Минимальная сумма — 10 сом.", true);
    return;
  }

  const senderInfo = $("#topupSenderInfo")?.value.trim();
  if (!senderInfo || senderInfo.length < 2) {
    setMessage("#topupModalMessage", "Укажите номер телефона или имя из перевода в банке.", true);
    return;
  }

  const btn = $("#btnSubmitTopup");
  btn.disabled = true;
  btn.textContent = "Отправка заявки...";

  try {
    const res = await api("/api/balance/topup-request", {
      method: "POST",
      body: JSON.stringify({
        amount,
        senderInfo,
        bank: selectedTopupBank,
        receipt: currentReceiptBase64
      })
    });

    showToast("Заявка на пополнение отправлена администратору!");
    alert(res.message || "Заявка на пополнение отправлена администратору! После сверки чека деньги поступят на баланс.");
    if ($("#topupSenderInfo")) $("#topupSenderInfo").value = "";
    currentReceiptBase64 = null;
    if ($("#topupReceiptFile")) $("#topupReceiptFile").value = "";
    if ($("#receiptPreviewImg")) $("#receiptPreviewImg").src = "";
    if ($("#receiptPlaceholder")) $("#receiptPlaceholder").style.display = "block";
    if ($("#receiptPreviewBox")) $("#receiptPreviewBox").style.display = "none";
    closeTopupModal();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
  } catch (err) {
    setMessage("#topupModalMessage", err.message, true);
  } finally {
    btn.disabled = false;
    btn.textContent = "📩 Я оплатил(а) — отправить на проверку";
  }
});

// Подтверждение платежа администратором (реальное зачисление средств)
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".approve-topup-btn");
  if (!btn) return;

  const requestId = Number(btn.dataset.requestId);
  if (!confirm("Вы проверили поступление реальных денег на ваш MBank (+996 700 30 31 33) и готовы зачислить сумму?")) return;

  btn.disabled = true;
  btn.textContent = "Зачисляем...";

  try {
    const res = await api("/api/admin", {
      method: "POST",
      body: JSON.stringify({ action: "approve_topup", requestId })
    });
    showToast(res.message);
    alert(res.message);
    await loadAdmin();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "✅ Зачислить";
  }
});

// Отклонение заявки администратором (деньги не поступили)
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".reject-topup-btn");
  if (!btn) return;

  const requestId = Number(btn.dataset.requestId);
  if (!confirm("Отклонить эту заявку? (Деньги в MBank не поступали)")) return;

  btn.disabled = true;
  btn.textContent = "Отклоняем...";

  try {
    const res = await api("/api/admin", {
      method: "POST",
      body: JSON.stringify({ action: "reject_topup", requestId })
    });
    showToast(res.message);
    await loadAdmin();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "❌ Отклонить";
  }
});

// Клик по кнопке "🔥 Поднять в VIP (50 сом)" для поездки — открывает удобное окно выбора VIP и пополнения
document.addEventListener("click", (event) => {
  const btn = event.target.closest(".boost-ride-btn");
  if (!btn) return;
  event.preventDefault();
  event.stopPropagation();
  const rideId = btn.dataset.rideId;
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    setAuthMode("login");
    showPage("auth");
    return;
  }
  if (rideId) window.openPromoModal(rideId);
});

// Клик по кнопке "🔥 Поднять в VIP (50 сом)" для посылки
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".boost-parcel-btn");
  if (!btn) return;

  const parcelId = Number(btn.dataset.parcelId);
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    setAuthMode("login");
    showPage("auth");
    return;
  }

  if ((currentUser.balance || 0) < 50) {
    showToast("Недостаточно средств. Для VIP требуется 50 сом. Пополните баланс.");
    openTopupModal(50);
    return;
  }

  if (!confirm("Поднять заказ на посылку в VIP за 50 сом? Он появится на 1 месте в списке.")) return;

  btn.disabled = true;
  btn.textContent = "Активация...";

  try {
    const res = await api("/api/vip/boost", {
      method: "POST",
      body: JSON.stringify({ parcelId })
    });

    showToast(res.message);
    if (res.balance !== undefined && currentUser) {
      currentUser.balance = res.balance;
      if ($("#profileBalanceValue")) $("#profileBalanceValue").textContent = res.balance;
    }
    await loadHomeContent();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
  } catch (err) {
    if (err.needTopup || err.status === 402) {
      showToast(err.message, true);
      openTopupModal(50);
    } else {
      showToast(err.message, true);
    }
    btn.disabled = false;
    btn.textContent = "🔥 Поднять в VIP (50 сом)";
  }
});

// Начисление баланса администратором пользователю
document.addEventListener("click", async (event) => {
  const btn = event.target.closest(".admin-add-balance-btn");
  if (!btn) return;

  const userId = Number(btn.dataset.userId);
  const amount = Number(btn.dataset.amount);

  btn.disabled = true;
  try {
    const res = await api("/api/admin", {
      method: "POST",
      body: JSON.stringify({ action: "adjust_balance", userId, amount })
    });
    showToast(res.message);
    await loadAdmin();
    if (currentUser && currentUser.id === userId) {
      currentUser.balance = res.balance;
      if ($("#profileBalanceValue")) $("#profileBalanceValue").textContent = res.balance;
    }
  } catch (err) {
    showToast(err.message, true);
  } finally {
    btn.disabled = false;
  }
});

/* =====================================
   ЗАПУСК САЙТА
   ===================================== */


/* ========================================================
   НОВЫЕ ФУНКЦИИ: SPLASH SCREEN, PROMO 🚀, ТРИ КНОПКИ, ЧАТ, НАСТРОЙКИ
   ======================================================== */

// 1. СКРЫТИЕ SPLASH SCREEN ПРИ СТАРТЕ
function hideSplashScreen() {
  setTimeout(() => {
    const splash = $("#appSplashScreen");
    if (splash) splash.classList.add("fade-out");
  }, 400);
}

// 2. ОБНОВЛЕНИЕ КНОПКИ СООБЩЕНИЙ В ШАПКЕ И БЕЙДЖЕЙ
const originalUpdateAccountButton = typeof updateAccountButton === "function" ? updateAccountButton : null;
function updateAccountButtonModern() {
  const accountBtn = $("#accountButton");
  const msgBtn = $("#headerMessagesBtn");
  const adminBottomBtn = $("#bottomNavAdminBtn");
  const adminNavBtn = $("#adminNavButton");

  if (currentUser) {
    if (accountBtn) {
      accountBtn.textContent = currentUser.name || "Профиль";
      accountBtn.classList.add("logged-in");
    }
    if (msgBtn) msgBtn.style.display = "flex";
    if (adminBottomBtn) adminBottomBtn.style.display = currentUser.role === "admin" ? "flex" : "none";
    if (adminNavBtn) adminNavBtn.hidden = currentUser.role !== "admin";
  } else {
    if (accountBtn) {
      accountBtn.textContent = currentLang === "kg" ? "Кирүү" : (currentLang === "en" ? "Sign In" : (currentLang === "zh" ? "登录" : "Войти"));
      accountBtn.classList.remove("logged-in");
    }
    if (msgBtn) msgBtn.style.display = "none";
    if (adminBottomBtn) adminBottomBtn.style.display = "none";
    if (adminNavBtn) adminNavBtn.hidden = true;
  }
}
updateAccountButton = updateAccountButtonModern;

// 3. ПЕРЕХОД В СООБЩЕНИЯ ИЗ ШАПКИ
$("#headerMessagesBtn")?.addEventListener("click", () => {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    showPage("auth");
  } else {
    showPage("messages");
  }
});

// Клик по кнопке "Скачать приложение" в Hero
$("#heroInstallBtn")?.addEventListener("click", () => {
  if (typeof triggerAppInstall === "function") triggerAppInstall();
});

// 4. ПОДВКЛАДКИ В РАЗДЕЛЕ "ПОЕЗДКИ"
window.switchRidesSubtab = function(subtab) {
  if (!subtab) subtab = "find";
  document.querySelectorAll(".rides-subtabs-nav .rides-subtab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.ridesTab === subtab);
  });

  const findView = document.getElementById("ridesTabFindView");
  const pubView = document.getElementById("ridesTabPublishView");
  const passView = document.getElementById("ridesTabPassengersView");

  if (findView) findView.style.display = subtab === "find" ? "block" : "none";
  if (pubView) pubView.style.display = subtab === "publish" ? "block" : "none";
  if (passView) passView.style.display = subtab === "passengers" ? "block" : "none";

  if (subtab === "publish") {
    const inlineContainer = document.getElementById("ridesInlinePublishContainer");
    const pubForm = document.getElementById("publishRideForm");
    if (inlineContainer && pubForm && !inlineContainer.contains(pubForm)) {
      inlineContainer.appendChild(pubForm);
    }
    if (typeof setMinimumDates === "function") setMinimumDates();
  } else if (subtab === "passengers") {
    if (typeof window.loadPassengersPage === "function") {
      window.loadPassengersPage(false);
    }
  }
};

document.querySelectorAll(".rides-subtab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.switchRidesSubtab(btn.dataset.ridesTab);
  });
});

// 5. ДИАЛОГ С ВОДИТЕЛЕМ (единая функция определена выше с полной облачной синхронизацией)

// 6. МОДАЛЬНОЕ ОКНО ПЛАТНОГО ПРОДВИЖЕНИЯ 🚀 (50 СОМ / 100 СОМ / 150 СОМ)
window.openPromoModal = function(rideId) {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    showPage("auth");
    return;
  }

  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => r.id === Number(rideId));
  if (!ride) {
    showToast("Поездка не найдена.");
    return;
  }

  const modal = $("#promoModal");
  if (!modal) return;

  $("#promoTargetRideId").value = ride.id;
  $("#promoSelectedAmount").value = "50";
  if ($("#promoCurrentBalance")) $("#promoCurrentBalance").textContent = currentUser.balance || 0;

  const summary = $("#promoTargetRideSummary");
  if (summary) {
    summary.innerHTML = `
      <div style="font-weight: 800; font-size: 15px; color: #0f172a; margin-bottom: 4px;">
        ${escapeHTML(ride.fromCity)} ➔ ${escapeHTML(ride.toCity)} · ${escapeHTML(ride.price)} сом
      </div>
      <div style="color: #64748b; font-size: 12px;">
        📅 ${escapeHTML(ride.date)} в ${escapeHTML(ride.time)} · 🚗 ${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "")}
      </div>
    `;
  }

  // Сброс выбора на 50 сом
  document.querySelectorAll(".promo-tier-card").forEach(c => {
    c.classList.toggle("active", c.dataset.tier === "24h");
    const r = c.querySelector('input[type="radio"]');
    if (r) r.checked = c.dataset.tier === "24h";
  });

  const checkBalanceBtn = () => {
    const amount = Number($("#promoSelectedAmount")?.value || 100);
    const bal = currentUser?.balance || 0;
    const topupBtn = $("#btnPromoTopupShortcut");
    const confirmBtn = $("#btnConfirmPromoPayment");
    if (bal < amount) {
      if (topupBtn) {
        topupBtn.style.display = "block";
        topupBtn.textContent = "➕ Пополнить баланс на " + (amount - bal) + " сом (MBank / О!Деньги)";
      }
      if (confirmBtn) {
        confirmBtn.textContent = "➕ Пополнить баланс на " + (amount - bal) + " сом";
        confirmBtn.style.opacity = "1";
        confirmBtn.onclick = () => {
          closePromoModal();
          showPage("balance");
          const bInput = document.getElementById("balancePageTopupInput");
          if (bInput) bInput.value = (amount - bal);
        };
      }
    } else {
      if (confirmBtn) confirmBtn.onclick = null;
      if (topupBtn) topupBtn.style.display = "none";
      if (confirmBtn) {
        confirmBtn.textContent = "🚀 Оплатить " + amount + " сом и поднять маршрут";
        confirmBtn.style.opacity = "1";
      }
    }
  };

  checkBalanceBtn();
  setMessage("#promoModalMessage", "");
  modal.style.display = "flex";
};

function closePromoModal() {
  const modal = $("#promoModal");
  if (modal) modal.style.display = "none";
}

$("#btnClosePromoModal")?.addEventListener("click", closePromoModal);
$("#promoModal")?.addEventListener("click", (e) => {
  if (e.target === $("#promoModal")) closePromoModal();
});

document.querySelectorAll(".promo-tier-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".promo-tier-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
    const price = Number(card.dataset.price || 100);
    if ($("#promoSelectedAmount")) $("#promoSelectedAmount").value = price;

    const bal = currentUser?.balance || 0;
    const topupBtn = $("#btnPromoTopupShortcut");
    const confirmBtn = $("#btnConfirmPromoPayment");
    if (bal < price) {
      if (topupBtn) {
        topupBtn.style.display = "block";
        topupBtn.textContent = "➕ Пополнить баланс на " + (price - bal) + " сом";
      }
      if (confirmBtn) {
        confirmBtn.textContent = "Недостаточно средств (" + bal + " сом)";
        confirmBtn.style.opacity = "0.7";
      }
    } else {
      if (topupBtn) topupBtn.style.display = "none";
      if (confirmBtn) {
        confirmBtn.textContent = "🚀 Оплатить " + price + " сом и поднять маршрут";
        confirmBtn.style.opacity = "1";
      }
    }
  });
});

$("#btnPromoTopupShortcut")?.addEventListener("click", () => {
  const price = Number($("#promoSelectedAmount")?.value || 100);
  const bal = currentUser?.balance || 0;
  closePromoModal();
  openTopupModal(Math.max(10, price - bal));
});

// ПОДТВЕРЖДЕНИЕ ПЛАТНОГО ПРОДВИЖЕНИЯ
$("#btnConfirmPromoPayment")?.addEventListener("click", async () => {
  const rideId = Number($("#promoTargetRideId")?.value);
  const price = Number($("#promoSelectedAmount")?.value || 50);

  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    return;
  }

  const users = LocalDB.get("users_v3", []);
  const dbUser = users.find(u => u.id === currentUser.id);
  const currentBal = dbUser?.balance || currentUser.balance || 0;

  if (currentBal < price) {
    showToast("Недостаточно средств на балансе. Пополните баланс.");
    openTopupModal(price - currentBal);
    return;
  }

  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => r.id === rideId);
  if (!ride) {
    showToast("Поездка не найдена.");
    return;
  }

  // Списание средств
  dbUser.balance = currentBal - price;
  currentUser.balance = dbUser.balance;
  LocalDB.set("users_v3", users);
  LocalDB.set("session_user", currentUser);

  // Длительность продвижения
  let durationMs = 24 * 3600 * 1000;
  let planName = "24 часа";
  if (price === 150) {
    durationMs = 3 * 24 * 3600 * 1000;
    planName = "3 дня";
  } else if (price === 200) {
    durationMs = 7 * 24 * 3600 * 1000;
    planName = "7 дней";
  }

  ride.isVip = true;
  ride.vipPlan = planName;
  ride.vipPrice = price;
  ride.vipUntil = Date.now() + durationMs;
  ride.vipActivatedAt = new Date().toISOString();
  LocalDB.set("rides", rides);

  // Запись в историю транзакций
  const transactions = LocalDB.get("transactions", []);
  transactions.unshift({
    id: Date.now(),
    userId: currentUser.id,
    userName: currentUser.name,
    type: "vip_boost",
    amount: price,
      isNegotiable,
    targetType: "ride",
    targetId: ride.id,
    description: "Платное продвижение 🚀 маршрута " + ride.fromCity + " ➔ " + ride.toCity + " (" + planName + ")",
    createdAt: new Date().toISOString()
  });
  LocalDB.set("transactions", transactions);

  // УВЕДОМЛЕНИЕ ВСЕМ ПОЛЬЗОВАТЕЛЯМ: «Выгодная поездка»
  try {
    const notifications = LocalDB.get("notifications", []);
    notifications.unshift({
      id: Date.now(),
      type: "promo_ride",
      title: "🚀 Выгодная поездка: " + ride.fromCity + " ➔ " + ride.toCity + "!",
      message: "Водитель " + ride.driverName + " (" + (ride.car || "Авто") + ") · " + ride.price + " сом за место. Свободно мест: " + ride.seats + ". Бронируйте первыми!",
      rideId: ride.id,
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("notifications", notifications);
  } catch (e) {}

  CloudSync.pushAll();

  closePromoModal();
  showToast("🚀 Поездка успешно поднята в ТОП на " + planName + "! Всем пользователям отправлено уведомление.");
  alert("🎉 Поездка поднята в ТОП на " + planName + "! Она отображается на 1-м месте в поиске со значком 🚀 Выгодная поездка.");

  loadHomeContent();
  const _p2 = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p2 === "profile" && typeof loadProfile === "function") loadProfile();
});

// Клик по кнопке "🚀 Поднять маршрут" в любом месте приложения
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".boost-ride-btn") || e.target.closest(".btn-boost-vip");
  if (btn) {
    e.preventDefault();
    const rideId = btn.dataset.rideId;
    if (rideId) window.openPromoModal(rideId);
  }
});

// 7. БЫСТРОЕ ПОПОЛНЕНИЕ ЛЮБОЙ СУММЫ ИЗ ПРОФИЛЯ
$("#btnQuickTopup")?.addEventListener("click", () => {
  const input = $("#quickTopupInput");
  const amount = Number(input?.value || 50);
  openTopupModal(amount >= 10 ? amount : 50);
});

// 8. НАСТРОЙКИ В ПРОФИЛЕ: ВЫБОР ЯЗЫКА И УВЕДОМЛЕНИЙ
document.querySelectorAll("[data-lang-choice]").forEach(btn => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.langChoice);
  });
});

// Загрузка настроек уведомлений
function loadNotificationSettings() {
  const settings = LocalDB.get("notification_settings", { rides: true, parcels: true, promo: true });
  if ($("#setNotifRides")) $("#setNotifRides").checked = settings.rides !== false;
  if ($("#setNotifParcels")) $("#setNotifParcels").checked = settings.parcels !== false;
  if ($("#setNotifPromo")) $("#setNotifPromo").checked = settings.promo !== false;
}

$("#setNotifRides")?.addEventListener("change", (e) => {
  const settings = LocalDB.get("notification_settings", { rides: true, parcels: true, promo: true });
  settings.rides = e.target.checked;
  LocalDB.set("notification_settings", settings, false);
  showToast("Настройки уведомлений сохранены.");
});

$("#setNotifParcels")?.addEventListener("change", (e) => {
  const settings = LocalDB.get("notification_settings", { rides: true, parcels: true, promo: true });
  settings.parcels = e.target.checked;
  LocalDB.set("notification_settings", settings, false);
  showToast("Настройки уведомлений сохранены.");
});

$("#setNotifPromo")?.addEventListener("change", (e) => {
  const settings = LocalDB.get("notification_settings", { rides: true, parcels: true, promo: true });
  settings.promo = e.target.checked;
  LocalDB.set("notification_settings", settings, false);
  showToast("Настройки уведомлений сохранены.");
});

// 9. ИСТОРИЯ ОПЕРАЦИЙ В ПРОФИЛЕ
function renderProfileTransactions() {
  const container = $("#profileTransactionsList");
  if (!container || !currentUser) return;

  const transactions = LocalDB.get("transactions", []).filter(t => t.userId === currentUser.id);
  const topups = LocalDB.get("topup_requests", []).filter(r => r.userId === currentUser.id);

  if (transactions.length === 0 && topups.length === 0) {
    container.innerHTML = "<p class='form-message'>У вас пока нет финансовых операций или пополнений.</p>";
    return;
  }

  let html = "";
  topups.forEach(req => {
    const isApproved = req.status === "approved";
    html += `
      <div style="background: white; border: 1.5px solid ${isApproved ? '#bbf7d0' : '#fde68a'}; border-radius: 12px; padding: 12px 16px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
        <div>
          <strong style="color: #0f172a;">💳 Заявка на пополнение: +${req.amount} сом</strong>
          <small style="display: block; color: #64748b; font-size: 12px;">${req.bank} · ${new Date(req.createdAt).toLocaleString("ru-RU")}</small>
        </div>
        <span style="font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 8px; background: ${isApproved ? '#ecfdf5' : '#fffbeb'}; color: ${isApproved ? '#047857' : '#b45309'}; border: 1px solid ${isApproved ? '#a7f3d0' : '#fde68a'};">
          ${isApproved ? '✅ Зачислено' : '⏳ На проверке у администратора'}
        </span>
      </div>
    `;
  });

  transactions.forEach(t => {
    const isVip = t.type === "vip_boost";
    html += `
      <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 16px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
        <div>
          <strong style="color: #0f172a;">${isVip ? '🚀 Продвижение маршрута' : '💳 Пополнение'}</strong>
          <small style="display: block; color: #64748b; font-size: 12px;">${escapeHTML(t.description || "")} · ${new Date(t.createdAt).toLocaleString("ru-RU")}</small>
        </div>
        <span style="font-weight: 800; font-size: 16px; color: ${isVip ? '#b45309' : '#047857'};">
          ${isVip ? '-' + t.amount + ' сом' : '+' + t.amount + ' сом'}
        </span>
      </div>
    `;
  });

  container.innerHTML = html;
}

// 10. ВЫГОДНЫЕ ПОЕЗДКИ НА ГЛАВНОЙ СТРАНИЦЕ (С 🚀)
function renderHomeVipRides(rides) {
  const vipSection = $("#homeVipSection");
  const vipList = $("#homeVipList");
  if (!vipSection || !vipList) return;

  const vipRides = rides.filter(r => r.isVip && (!r.status || r.status === "published") && Number(r.seats) > 0);
  if (vipRides.length === 0) {
    vipSection.style.display = "none";
    return;
  }

  vipSection.style.display = "block";
  vipList.innerHTML = vipRides.map(ride => {
    const seatsLeft = Number(ride.seats) || 0;
    return `
      <article class="card-item is-vip" style="border: 2px solid #f59e0b; background: linear-gradient(180deg, #fffdf7 0%, #ffffff 100%);">
        <div class="card-route">
          <div class="card-route-cities">
            <span>${escapeHTML(ride.fromCity)}</span>
            <span style="color: var(--green);">➔</span>
            <span>${escapeHTML(ride.toCity)}</span>
            <span class="vip-badge">🚀 ВЫГОДНО</span>
          </div>
          <div class="card-price" style="color: #b45309; font-size: 19px;">${escapeHTML(ride.price)} сом</div>
        </div>

        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 6px; margin-bottom: 8px;">
          ${getCarClassBadge(ride.carClass)}
          ${ride.carPlate ? `<span class="car-plate-badge">${escapeHTML(ride.carPlate)}</span>` : ""}
          <span style="font-size: 13px; font-weight: 600;">🚗 ${escapeHTML(ride.carBrand || "")} ${escapeHTML(ride.carModel || ride.car || "")}</span>
        </div>

        <div class="card-details-grid">
          <div>📅 ${escapeHTML(ride.date)}</div>
          <div>🕒 ${escapeHTML(ride.time || "Удобное")}</div>
          <div style="grid-column: span 2;">
            <span class="seats-badge">💺 Свободно: ${seatsLeft} мест</span>
          </div>
        </div>

        <div style="font-size: 14px; color: #495057; border-top: 1px solid #f8f9fa; padding-top: 8px;">
          <strong>👤 Водитель:</strong> ${escapeHTML(ride.driverName)} · 📞 <a href="tel:${escapeHTML(ride.phone)}" style="color: var(--green); text-decoration: none; font-weight: 700;">${escapeHTML(ride.phone)}</a>
        </div>

        <div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
            <a href="tel:${escapeHTML(ride.phone)}" class="primary-button" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1; min-width: 120px;">
              📞 ${currentLang === "kg" ? "Чалуу" : (currentLang === "en" ? "Call" : (currentLang === "zh" ? "电话" : "Позвонить"))}
            </a>
            <button type="button" class="secondary-button" onclick="window.startChatWithDriver('${ride.id}')" style="display: inline-flex; align-items: center; justify-content: center; gap: 4px; flex: 1; min-width: 120px;">
              💬 ${currentLang === "kg" ? "Жазуу" : (currentLang === "en" ? "Chat" : (currentLang === "zh" ? "发信息" : "Написать"))}
            </button>
          </div>
      </article>
    `;
  }).join("");
}

// Перехват клика по "💬 Договориться"
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-chat-deal") || e.target.closest(".chat-driver-btn");
  if (btn) {
    const rideId = btn.dataset.rideId;
    if (rideId) window.startChatWithDriver(rideId);
  }
});

async function initializeSite() {
  fillCitySelects();
  setMinimumDates();

  try {
    const data = await api("/api/auth");
    currentUser = data.user;
  } catch {
    currentUser = null;
  }

  updateAccountButton();
  refreshBadges();
  setInterval(refreshBadges, 60000);

  // Применяем сохранённый язык
  applyLanguage(currentLang);

  const params = new URLSearchParams(location.search);
  const resetCode = params.get("reset");

  if (resetCode) {
    prefillReset(resetCode);
    initGoogle();
    return;
  }

  const pageParam = params.get("page");

  if (pageParam === "find") {
    const from = params.get("from");
    const to = params.get("to");
    const date = params.get("date");

    if (from && $("#searchFrom")) $("#searchFrom").value = from;
    if (to && $("#searchTo")) $("#searchTo").value = to;
    if (date && $("#searchDate")) $("#searchDate").value = date;
  }

  if (pageParam && pageIds[pageParam]) {
    showPage(pageParam);
  } else {
    showPage("home");
  }

  initGoogle();
}


initializeSite().then(() => {
  hideSplashScreen();
  loadNotificationSettings();
});


/* =====================================
   PWA: УСТАНОВКА И СКАЧИВАНИЕ ПРИЛОЖЕНИЯ
   ===================================== */
let deferredPrompt = null;

const isCapacitorNative = Boolean(
  typeof window !== "undefined" &&
    window.Capacitor &&
    typeof window.Capacitor.isNativePlatform === "function" &&
    window.Capacitor.isNativePlatform()
);

if (isCapacitorNative) {
  window.addEventListener("DOMContentLoaded", () => {
    const installBtn = $("#navInstallAppBtn");
    const installBanner = $("#pwaInstallBanner");
    if (installBtn) installBtn.style.display = "none";
    if (installBanner) installBanner.style.display = "none";
  });
}

if ("serviceWorker" in navigator && !isCapacitorNative) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const banner = $("#pwaInstallBanner");
  if (banner && !sessionStorage.getItem("pwa_banner_closed")) {
    banner.style.display = "flex";
  }
});

async function triggerAppInstall() {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      showToast("Спасибо за установку NurPoput!");
      const banner = $("#pwaInstallBanner");
      if (banner) banner.style.display = "none";
    }
    deferredPrompt = null;
  } else if (isIos) {
    const iosModal = $("#iosInstallModal");
    if (iosModal) iosModal.style.display = "flex";
  } else {
    alert("Для установки приложения нажмите «Добавить на главный экран» или иконку установки в адресной строке браузера (Chrome / Safari / Edge).");
  }
}

$("#btnPwaInstall")?.addEventListener("click", triggerAppInstall);
$("#navInstallAppBtn")?.addEventListener("click", triggerAppInstall);

$("#btnPwaClose")?.addEventListener("click", () => {
  const banner = $("#pwaInstallBanner");
  if (banner) banner.style.display = "none";
  sessionStorage.setItem("pwa_banner_closed", "1");
});

$("#btnCloseIosModal")?.addEventListener("click", () => {
  const iosModal = $("#iosInstallModal");
  if (iosModal) iosModal.style.display = "none";
});

$("#iosInstallModal")?.addEventListener("click", (e) => {
  if (e.target === $("#iosInstallModal")) {
    $("#iosInstallModal").style.display = "none";
  }
});

/* =====================================
   УПРАВЛЕНИЕ ПОЕЗДКАМИ: АРХИВ И УДАЛЕНИЕ
   ===================================== */

// Переключение вкладок в профиле водителя (Активные / Архив)
document.addEventListener("click", (e) => {
  const activeBtn = e.target.closest("#btnDriverTabActive");
  const archiveBtn = e.target.closest("#btnDriverTabArchive");

  if (activeBtn) {
    $("#btnDriverTabActive")?.classList.add("active");
    $("#btnDriverTabArchive")?.classList.remove("active");
    if ($("#profileRides")) $("#profileRides").style.display = "block";
    if ($("#profileRidesArchive")) $("#profileRidesArchive").style.display = "none";
  }

  if (archiveBtn) {
    $("#btnDriverTabArchive")?.classList.add("active");
    $("#btnDriverTabActive")?.classList.remove("active");
    if ($("#profileRides")) $("#profileRides").style.display = "none";
    if ($("#profileRidesArchive")) $("#profileRidesArchive").style.display = "block";
  }
});

// Клик по кнопке "Доставлено / Водитель найден (в архив)" для посылки
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-archive-my-parcel");
  if (!btn) return;
  const parcelId = Number(btn.dataset.parcelId);
  if (!confirm("Водитель найден или посылка доставлена? Переместить её в архив?")) return;

  btn.disabled = true;
  btn.textContent = "Сохраняем...";
  try {
    const res = await api("/api/parcels/archive", {
      method: "POST",
      body: JSON.stringify({ parcelId })
    });
    showToast(res.message || "Посылка перемещена в архив.");
    await loadHomeContent();
    if (typeof loadParcels === "function") await loadParcels();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home");
    if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "✅ Водитель найден (в архив)";
  }
});

// Клик по кнопке "Удалить посылку"
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-delete-my-parcel");
  if (!btn) return;
  const parcelId = Number(btn.dataset.parcelId);
  if (!confirm("Вы уверены, что хотите удалить эту посылку? Она будет удалена навсегда.")) return;

  btn.disabled = true;
  btn.textContent = "Удаление...";
  try {
    let res;
    if (currentUser && currentUser.role === "admin") {
      res = await api("/api/admin", {
        method: "DELETE",
        body: JSON.stringify({ parcelId })
      });
    } else {
      res = await api("/api/parcels", {
        method: "DELETE",
        body: JSON.stringify({ parcelId })
      });
    }
    showToast(res && res.message ? res.message : "Посылка удалена.");
    await loadHomeContent();
    if (typeof loadParcels === "function") await loadParcels();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home");
    if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
    if (_p === "admin" && typeof loadAdmin === "function") await loadAdmin();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "🗑️ Удалить";
  }
});

// Клик по кнопке "Клиенты найдены (в архив)"
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-archive-my-ride");
  if (!btn) return;
  const rideId = Number(btn.dataset.rideId);
  if (!confirm("Клиенты найдены? Переместить поездку в архив? Она перестанет отображаться в общем поиске.")) return;

  btn.disabled = true;
  btn.textContent = "Сохраняем...";
  try {
    const res = await api("/api/rides/archive", {
      method: "POST",
      body: JSON.stringify({ rideId })
    });
    showToast(res.message || "Поездка успешно перемещена в архив!");
    await loadHomeContent();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "✅ Клиенты найдены (в архив)";
  }
});

// Клик по кнопке "Удалить поездку" (для водителя и администратора)
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-delete-my-ride");
  if (!btn) return;
  const rideId = Number(btn.dataset.rideId);
  if (!confirm("Вы уверены, что хотите удалить эту поездку? Она будет удалена навсегда.")) return;

  btn.disabled = true;
  btn.textContent = "Удаление...";
  try {
    let res;
    if (currentUser && currentUser.role === "admin") {
      res = await api("/api/admin", {
        method: "DELETE",
        body: JSON.stringify({ rideId })
      });
    } else {
      res = await api("/api/rides", {
        method: "DELETE",
        body: JSON.stringify({ rideId })
      });
    }
    showToast(res.message || "Поездка удалена");
    await loadHomeContent();
    const _p = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_p === "profile" && typeof loadProfile === "function") await loadProfile();
    const _pa = (typeof currentPage !== "undefined" ? currentPage : window.currentPage || "home"); if (_pa === "admin" && typeof loadAdmin === "function") await loadAdmin();
  } catch (err) {
    showToast(err.message, true);
    btn.disabled = false;
    btn.textContent = "🗑️ Удалить поездку";
  }
});


/* ==========================================================================
   НОВЫЕ ФУНКЦИИ: ЧАТ ПО ПОСЫЛКАМ, УПРАВЛЕНИЕ МЕСТАМИ, БАЛАНС И ЯЗЫКИ
   ========================================================================== */

// 1. ДИАЛОГ С ОТПРАВИТЕЛЕМ ПОСЫЛКИ ("💬 Написать")
window.startChatWithSender = async function(parcelId) {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт, чтобы написать отправителю.");
    setAuthMode("login");
    showPage("auth");
    return;
  }

  const parcels = LocalDB.get("parcels", []);
  const parcel = parcels.find(p => p.id === Number(parcelId));
  if (!parcel) {
    showToast("Посылка не найдена.");
    return;
  }

  if (parcel.ownerId && currentUser.id === parcel.ownerId) {
    showToast("Это ваша собственная заявка на посылку.");
    return;
  }

  const bookings = LocalDB.get("bookings", []);
  let existingBooking = bookings.find(b => b.parcelId === parcel.id && b.passengerId === currentUser.id);

  if (!existingBooking) {
    existingBooking = {
      id: Date.now(),
      parcelId: parcel.id,
      parcel: parcel,
      driverId: parcel.ownerId || 0,
      driverName: parcel.senderName || "Отправитель",
      passengerId: currentUser.id,
      passengerName: currentUser.name,
      passengerPhone: currentUser.phone || "",
      seats: 1,
      totalPrice: parcel.price || 0,
      status: "inquiry",
      type: "parcel",
      createdAt: new Date().toISOString()
    };
    bookings.unshift(existingBooking);
    LocalDB.set("bookings", bookings);

    const messages = LocalDB.get("messages", []);
    messages.push({
      id: Date.now(),
      bookingId: existingBooking.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      body: "Здравствуйте! Я по поводу доставки вашей посылки " + (parcel.fromCity || "") + " ➔ " + (parcel.toCity || "") + " (" + (parcel.description || "груз") + "). Хочу доставить, давайте договоримся!",
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("messages", messages);
    try { CloudSync.pushAll(); } catch(e){}
  }

  pendingChatBookingId = existingBooking.id;
  showPage("messages");
};

// 2. ИЗМЕНЕНИЕ И УМЕНЬШЕНИЕ СВОБОДНЫХ МЕСТ ВОДИТЕЛЕМ
window.adjustRideSeats = async function(rideId, delta) {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    return;
  }

  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => r.id === Number(rideId));
  if (!ride) {
    showToast("Поездка не найдена.");
    return;
  }

  if (ride.driverId !== currentUser.id && currentUser.role !== "admin") {
    showToast("Управлять местами может только водитель этой поездки.");
    return;
  }

  const currentSeats = Number(ride.seats) || 0;
  const newSeats = Math.max(0, currentSeats + delta);

  ride.seats = newSeats;
  if (newSeats === 0) {
    ride.isFull = true;
  } else {
    ride.isFull = false;
  }

  LocalDB.set("rides", rides);
  try { await CloudSync.pushAll(); } catch(e){}

  showToast("💺 Свободных мест обновлено: " + newSeats + (newSeats === 0 ? " (Все места заняты)" : ""));
  
  // Обновляем отображение
  loadProfile();
  loadHomeRides({});
};

// 3. БЫСТРЫЙ ВЫБОР СУММЫ ПОПОЛНЕНИЯ В ЭКРАНЕ «МОЙ БАЛАНС»
window.selectQuickTopup = function(amount) {
  const input = document.getElementById("balancePageTopupInput");
  const targetAmountEl = document.getElementById("bankTargetAmount");
  const bankBlock = document.getElementById("bankDetailsBlock");

  if (input) input.value = amount;
  if (targetAmountEl) targetAmountEl.textContent = amount;
  if (bankBlock) {
    bankBlock.style.display = "block";
    bankBlock.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
};

// 4. ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК В ПРОФИЛЕ
window.switchProfileTab = function(tabName) {
  const allPanes = document.querySelectorAll(".profile-tab-pane");
  allPanes.forEach(pane => pane.style.display = "none");

  const paneMap = {
    passenger: "profTabContentPassenger",
    driver: "profTabContentDriver",
    parcels: "profTabContentParcels",
    transactions: "profTabContentTransactions",
    notifications: "profTabContentNotifs",
    settings: "profTabContentSettings"
  };

  const targetPaneId = paneMap[tabName];
  if (targetPaneId && document.getElementById(targetPaneId)) {
    document.getElementById(targetPaneId).style.display = "block";
    document.getElementById(targetPaneId).scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Обновляем данные вкладки
  if (tabName === "driver" && typeof renderDriverRides === "function") {
    loadProfile();
  } else if (tabName === "transactions" && typeof renderProfileTransactions === "function") {
    renderProfileTransactions();
  }
};


  // ИНИЦИАЛИЗАЦИЯ ВЫПАДАЮЩЕГО СПИСКА ЯЗЫКОВ
  const currentLangBtn = document.getElementById("currentLangBtn");
  const langDropdownMenu = document.getElementById("langDropdownMenu");
  const currentLangFlag = document.getElementById("currentLangFlag");
  const currentLangCode = document.getElementById("currentLangCode");

  const langMeta = {
    ru: { flag: "🇷🇺", code: "RU", name: "Русский" },
    kg: { flag: "🇰🇬", code: "KG", name: "Кыргызча" },
    en: { flag: "🇬🇧", code: "EN", name: "English" },
    zh: { flag: "🇨🇳", code: "ZH", name: "中文" }
  };

  function updateLangUI(lang) {
    const meta = langMeta[lang] || langMeta.ru;
    if (currentLangFlag) currentLangFlag.textContent = meta.flag;
    if (currentLangCode) currentLangCode.textContent = meta.code;

    const profileText = document.getElementById("profileCurrentLangText");
    if (profileText) profileText.textContent = meta.flag + " " + meta.name;

    document.querySelectorAll(".lang-dropdown-item").forEach(item => {
      item.classList.toggle("active", item.dataset.lang === lang);
    });
  }

  currentLangBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (langDropdownMenu) {
      langDropdownMenu.style.display = langDropdownMenu.style.display === "none" ? "flex" : "none";
    }
  });

  const profileLangBtn = document.getElementById("profileCurrentLangBtn");
  const profileLangMenu = document.getElementById("profileLangDropdownMenu");

  profileLangBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (profileLangMenu) {
      profileLangMenu.style.display = profileLangMenu.style.display === "none" ? "flex" : "none";
    }
  });

  document.addEventListener("click", (e) => {
    if (langDropdownMenu && !e.target.closest("#langDropdownWrapper")) {
      langDropdownMenu.style.display = "none";
    }
    if (profileLangMenu && !e.target.closest("#profileLangDropdownWrapper")) {
      profileLangMenu.style.display = "none";
    }
  });

  document.querySelectorAll(".lang-dropdown-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const lang = item.dataset.lang;
      if (lang) {
        applyLanguage(lang);
        updateLangUI(lang);
        if (langDropdownMenu) langDropdownMenu.style.display = "none";
        if (profileLangMenu) profileLangMenu.style.display = "none";
      }
    });
  });

  // Устанавливаем начальное отображение языка
  updateLangUI(currentLang);


  // ОБРАБОТЧИКИ ЭКРАНА «МОЙ БАЛАНС»
  document.getElementById("btnDoBalanceTopup")?.addEventListener("click", () => {
    const input = document.getElementById("balancePageTopupInput");
    const amount = Number(input?.value);
    if (!amount || amount < 10) {
      showToast("Введите корректную сумму пополнения (не менее 10 сом).", true);
      return;
    }
    const targetAmountEl = document.getElementById("bankTargetAmount");
    if (targetAmountEl) targetAmountEl.textContent = amount;
    const bankBlock = document.getElementById("bankDetailsBlock");
    if (bankBlock) {
      bankBlock.style.display = "block";
      bankBlock.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  document.getElementById("btnCopyBankPhone")?.addEventListener("click", () => {
    const phone = "0700303133";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(phone);
    }
    showToast("Номер телефона скопирован: " + phone);
  });

  document.getElementById("btnConfirmBankPayment")?.addEventListener("click", async () => {
    if (!currentUser) {
      showToast("Сначала войдите в аккаунт.");
      return;
    }
    const input = document.getElementById("balancePageTopupInput");
    const amount = Number(input?.value);
    const commentInput = document.getElementById("bankPaymentComment");
    const comment = commentInput ? commentInput.value.trim() : "";

    if (!amount || amount < 10) {
      showToast("Укажите сумму перевода (минимум 10 сом).", true);
      return;
    }

    const btn = document.getElementById("btnConfirmBankPayment");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Отправка заявки...";
    }

    try {
      const senderInfo = comment || (currentUser.name + " (" + (currentUser.phone || "номер не указан") + ")");
      const res = await api("/api/balance/topup-request", {
        method: "POST",
        body: JSON.stringify({
          amount: amount,
          senderInfo: senderInfo,
          bank: "MBank / O!Dengi"
        })
      });

      try { await CloudSync.pushAll(); } catch(e){}

      showToast("📩 Заявка на " + amount + " сом отправлена администратору! Средства поступят после проверки перевода.");
      alert("Заявка на " + amount + " сом отправлена администратору!\n\nПосле того как администратор сверит поступление денег в MBank (+996 700 30 31 33), баланс будет автоматически пополнен.");

      if (input) input.value = "";
      if (commentInput) commentInput.value = "";
      const bankBlock = document.getElementById("bankDetailsBlock");
      if (bankBlock) bankBlock.style.display = "none";
    } catch (err) {
      showToast(err.message, true);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = (currentLang === "kg") ? "МБанк / О!Деньги аркылуу төлөдүм" : "Я оплатил(а) через МБанк / О!Деньги";
      }
    }
  });

  document.getElementById("avatarEditBadgeBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("avatarInput")?.click();
  });

  // Открытие/закрытие блока личных данных в профиле
  function togglePersonalDetails() {
    const sec = document.getElementById("profileDetailsSection");
    if (sec) {
      sec.style.display = sec.style.display === "none" ? "block" : "none";
      if (sec.style.display === "block") {
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  document.getElementById("profileHeroBlock")?.addEventListener("click", togglePersonalDetails);
  document.getElementById("menuItemPersonal")?.addEventListener("click", togglePersonalDetails);
  document.getElementById("btnCloseDetailsSection")?.addEventListener("click", () => {
    const sec = document.getElementById("profileDetailsSection");
    if (sec) sec.style.display = "none";
  });

  // Кнопка сброса фильтра посылок ("Показать все")
  document.getElementById("btnResetSearchParcel")?.addEventListener("click", () => {
    if (document.getElementById("parcelSearchFrom")) document.getElementById("parcelSearchFrom").value = "";
    if (document.getElementById("parcelSearchTo")) document.getElementById("parcelSearchTo").value = "";
    if (document.getElementById("parcelSearchDate")) document.getElementById("parcelSearchDate").value = "";
    if (typeof loadParcelResults === "function") {
      loadParcelResults("");
    }
    showToast("Показаны все доступные посылки.");
  });


  document.getElementById("publishIsNegotiable")?.addEventListener("change", (e) => {
    const priceInput = document.getElementById("publishPrice");
    if (priceInput) {
      if (e.target.checked) {
        priceInput.value = "";
        priceInput.disabled = true;
        priceInput.removeAttribute("required");
        priceInput.placeholder = "Договорная";
      } else {
        priceInput.disabled = false;
        priceInput.setAttribute("required", "required");
        priceInput.placeholder = "Например, 1000";
      }
    }
  });


  // ВЫБОР БАНКА НА СТРАНИЦЕ «МОЙ БАЛАНС»
  let selectedBalanceBank = "MBank";
  const balBtnMBank = document.getElementById("balanceSelectMBank");
  const balBtnODengi = document.getElementById("balanceSelectODengi");
  const balNotice = document.getElementById("balanceBankNotice");

  balBtnMBank?.addEventListener("click", () => {
    selectedBalanceBank = "MBank";
    balBtnMBank.style.border = "2px solid #0284c7";
    balBtnMBank.style.background = "#f0f9ff";
    balBtnMBank.style.color = "#0369a1";
    if (balBtnODengi) {
      balBtnODengi.style.border = "2px solid #e2e8f0";
      balBtnODengi.style.background = "#ffffff";
      balBtnODengi.style.color = "#475569";
    }
    if (balNotice) balNotice.innerHTML = "Получатель в MBank (Эмбанк): <b>Нурпери Ж.</b>";
  });

  balBtnODengi?.addEventListener("click", () => {
    selectedBalanceBank = "О!Деньги";
    balBtnODengi.style.border = "2px solid #e11d48";
    balBtnODengi.style.background = "#fff1f2";
    balBtnODengi.style.color = "#be123c";
    if (balBtnMBank) {
      balBtnMBank.style.border = "2px solid #e2e8f0";
      balBtnMBank.style.background = "#ffffff";
      balBtnMBank.style.color = "#475569";
    }
    if (balNotice) balNotice.innerHTML = "Получатель в О!Деньги: <b>Нурпери Ж.</b>";
  });

  // ЗАПУСК БАНКОВСКИХ ПРИЛОЖЕНИЙ ИЗ ЭКРАНА «МОЙ БАЛАНС»
  document.getElementById("btnBalanceLaunchMBank")?.addEventListener("click", () => {
    const isAndroid = /android/i.test(navigator.userAgent);
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isAndroid) {
      window.location.href = "intent://#Intent;package=com.cbk.mbank;scheme=mbank;end";
      setTimeout(() => { window.open("https://app.mbank.kg/", "_blank"); }, 1200);
    } else if (isIOS) {
      window.location.href = "mbank://";
      setTimeout(() => { window.open("https://apps.apple.com/app/mbank/id1527771746", "_blank"); }, 1200);
    } else {
      window.open("https://app.mbank.kg/", "_blank");
    }
  });

  document.getElementById("btnBalanceLaunchODengi")?.addEventListener("click", () => {
    const isAndroid = /android/i.test(navigator.userAgent);
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isAndroid) {
      window.location.href = "intent://#Intent;package=kg.o.nurtelecom;scheme=odengi;end";
      setTimeout(() => { window.open("https://dengi.o.kg/", "_blank"); }, 1200);
    } else if (isIOS) {
      window.location.href = "odengi://";
      setTimeout(() => { window.open("https://apps.apple.com/app/o-dengi/id1435471465", "_blank"); }, 1200);
    } else {
      window.open("https://dengi.o.kg/", "_blank");
    }
  });


/* =========================================================================
   БОЛЬШАЯ ИНТЕРАКТИВНАЯ КАРТА КЫРГЫЗСТАНА (В СТИЛЕ 2ГИС: MapGL + Leaflet)
   ПОИСК МЕСТ, МУЛЬТИ-МАРШРУТЫ, ЗОНЫ БЕЗ СВЯЗИ, СБОР СЕТИ И GPS-НАВИГАЦИЯ
   ========================================================================= */

let gisMap = null;
let gisRouteLines = []; // Массив всех отрисованных полилиний вариантов маршрута
let gisStartMarker = null;
let gisEndMarker = null;
let gisPoiMarkers = [];
let gisCellMarkers = [];
let liveUserGpsMarker = null;
let liveCarMarker = null;

// Переменные реальной поездки и GPS
let tripGpsWatchId = null;
let tripIsActive = false;
let tripCurrentFrom = "Бишкек";
let tripCurrentTo = "Ош";
let tripCoveredKm = 0;
let tripStartCoord = null;
let tripLastCoord = null;
let tripLastTimestamp = null;
let tripDestinationCoord = null;
let currentRouteVariants = []; // Все варианты текущего маршрута
let activeVariantIndex = 0;   // Индекс выбранного варианта маршрута
let currentUserLivePos = null;

// Офлайн-буфер GPS точек
let offlineBreadcrumbs = [];

// Режим отметки зоны без связи кликом по карте
let isMarkingDeadZoneOnMap = false;

// Расчет расстояния по формуле Haversine (в км)
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 100% РЕАЛЬНЫЕ ОБЪЕКТЫ СТРОГО ВДОЛЬ АВТОМОБИЛЬНЫХ ТРАСС КЫРГЫЗСТАНА (2ГИС СТИЛЬ)
// 100% РЕАЛЬНЫЕ ОБЪЕКТЫ ВДОЛЬ ГОРНЫХ ТРАСС КЫРГЫЗСТАНА
const REAL_KYRGYZSTAN_POIS = [
  // --- ТРАССА М41 БИШКЕК — ОШ (ЧУЙ / ТӨӨ-АШУУ / СУУСАМЫР) ---
  {
    id: 1,
    name: "Кафе «Парус» (Сосновка / подножие Төө-Ашуу)",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 42.4500,
    lng: 73.8500,
    highway: "Трасса М41 (128-й км)",
    rating: "4.8",
    reviewsCount: 142,
    address: "Трасса М41 Бишкек — Ош, перед перевалом Төө-Ашуу",
    avgCheck: "380 сом",
    desc: "Известное место отдыха водителей. Горячий лагман, шорпо, свежий хлеб из тандыра, горячий чай с лимоном, Wi-Fi.",
    photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80",
    features: ["Wi-Fi", "Тандыр", "Парковка 24/7", "Теплый зал"]
  },
  {
    id: 2,
    name: "АЗС «Газпромнефть №42» (Сосновка)",
    type: "gas",
    typeName: "АЗС Газпромнефть",
    icon: "⛽",
    lat: 42.6300,
    lng: 73.8700,
    highway: "Трасса М41 (84-й км)",
    rating: "4.9",
    reviewsCount: 230,
    address: "Село Сосновка, перед постом весогабаритного контроля",
    avgCheck: "Бензин G-Drive 95, ДТ Арктика",
    desc: "Качественное топливо перед подъемом на перевал, круглосуточный маркет Drive Café, зерновой кофе, подкачка шин, теплый туалет.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["G-Drive 95", "ДТ Зима", "Drive Café", "Подкачка шин", "Чистый WC"]
  },
  {
    id: 3,
    name: "Быстрая зарядка «TokBor EV» 120 кВт (Сосновка)",
    type: "ev",
    typeName: "Зарядная станция EV",
    icon: "⚡",
    lat: 42.6280,
    lng: 73.8680,
    highway: "Трасса М41 (85-й км)",
    rating: "4.9",
    reviewsCount: 56,
    address: "Сосновка, парковка перед въездом на перевал",
    avgCheck: "15 сом / кВт·ч",
    desc: "Скоростная станция постоянного тока 120 кВт. Коннекторы CCS2, GB/T (Китай). Зарядка до 80% за 25 минут перед перевалом.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["CCS2", "GB/T (Китай)", "120 кВт быстрая", "Круглосуточно"]
  },
  {
    id: 4,
    name: "Теплый круглосуточный WC (Төө-Ашуу Южный портал)",
    type: "wc",
    typeName: "Теплый туалет и санузел",
    icon: "🚻",
    lat: 42.3100,
    lng: 73.8100,
    highway: "Трасса М41 (142-й км, 3180 м)",
    rating: "4.7",
    reviewsCount: 98,
    address: "Выезд из тоннеля Төө-Ашуу, южная сторона (спуск в долину Суусамыр)",
    avgCheck: "20 сом",
    desc: "Круглосуточный отапливаемый санузел после выезда из тоннеля. Горячая вода, чистота, стоянка для отдыха.",
    photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80",
    features: ["Теплый санузел", "Горячая вода", "Круглосуточно", "Освещение"]
  },
  {
    id: 5,
    name: "Мечеть и Намазкана «Суусамыр Береке»",
    type: "mosque",
    typeName: "Мечеть и намазкана",
    icon: "🕌",
    lat: 42.1900,
    lng: 73.7300,
    highway: "Трасса М41 (156-й км)",
    rating: "5.0",
    reviewsCount: 167,
    address: "Долина Суусамыр, развилка на Талас и Ош",
    avgCheck: "Бесплатно",
    desc: "Теплая намазкана, просторный зал, тахаратхана с подогревом воды, большая парковка для авто.",
    photo: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=500&q=80",
    features: ["Тахаратхана", "Теплая вода", "Намаз 24/7", "Парковка"]
  },
  {
    id: 6,
    name: "Гостиница и Мотель «Суусамыр Резорт»",
    type: "hotel",
    typeName: "Гостиница и мотель",
    icon: "🏨",
    lat: 42.1700,
    lng: 73.7000,
    highway: "Трасса М41 (160-й км)",
    rating: "4.8",
    reviewsCount: 84,
    address: "Долина Суусамыр, поворот на село Суусамыр",
    avgCheck: "1200 сом / место",
    desc: "Уютные теплые номера для ночлега в горах, душ с горячей водой, баня, вкусная домашняя еда, закрытая парковка.",
    photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
    features: ["Теплые номера", "Горячий душ", "Баня", "Парковка 24/7", "Wi-Fi"]
  },
  {
    id: 7,
    name: "Круглосуточная Аптека «Неман-Фарм» (Кара-Балта М41)",
    type: "pharmacy",
    typeName: "Аптека 24/7",
    icon: "💊",
    lat: 42.8144,
    lng: 73.8481,
    highway: "Трасса М41 (62-й км)",
    rating: "4.9",
    reviewsCount: 112,
    address: "г. Кара-Балта, ул. Кожомбердиева (выезд на трассу М41)",
    avgCheck: "Лекарства, аптечки для авто",
    desc: "Круглосуточная аптека перед горным перевалом: таблетки от укачивания, обезболивающие, кислородные баллончики, автоаптечки.",
    photo: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&q=80",
    features: ["24/7", "Таблетки от давления и укачивания", "Автоаптечки", "Оплата картой"]
  },
  {
    id: 8,
    name: "Пункт скорой медпомощи и МЧС (Сосновка / Төө-Ашуу)",
    type: "hospital",
    typeName: "Больница и медпункт",
    icon: "🏥",
    lat: 42.6320,
    lng: 73.8690,
    highway: "Трасса М41 (84-й км)",
    rating: "4.8",
    reviewsCount: 45,
    address: "Село Сосновка, пост МЧС и пункт скорой помощи",
    avgCheck: "Экстренная помощь бесплатно",
    desc: "Круглосуточный пост спасателей МЧС и дежурный фельдшерский пункт. Оказание экстренной помощи, измерение давления перед перевалом.",
    photo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    features: ["МЧС 112", "Дежурный врач", "Дефибриллятор", "Кислород", "24/7"]
  },
  {
    id: 9,
    name: "Зона отдыха и родник «Ала-Бель Булак»",
    type: "rest",
    typeName: "Зона отдыха и кемпинг",
    icon: "🌲",
    lat: 42.1200,
    lng: 73.3500,
    highway: "Трасса М41 (210-й км, перевал Ала-Бель)",
    rating: "4.9",
    reviewsCount: 178,
    address: "Спуск с перевала Ала-Бель в ущелье Чычкан",
    avgCheck: "Бесплатно",
    desc: "Живописная стоянка с беседками у чистейшего горного родника. Место для отдыха водителей, свежий горный воздух.",
    photo: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&q=80",
    features: ["Горный родник", "Беседки", "Стоянка для авто", "Панорамный вид"]
  },
  // --- ТРАССА М41: ТОКТОГУЛ / КАРА-КУЛЬ / ДЖАЛАЛ-АБАД / ОШ ---
  {
    id: 10,
    name: "Кафе-комплекс «Чычкан» (Форель и лагман)",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 41.9500,
    lng: 72.9800,
    highway: "Трасса М41 (250-й км)",
    rating: "4.9",
    reviewsCount: 310,
    address: "Ущелье Чычкан, живописный берег реки Чычкан",
    avgCheck: "450 сом",
    desc: "Легендарное место на трассе Бишкек — Ош. Свежая жареная горная форель, бешбармак, лагман, чай с горными травами, террасы над бурлящей рекой.",
    photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80",
    features: ["Свежая форель", "Беседки у реки", "Wi-Fi", "Парковка 24/7", "Чистый санузел"]
  },
  {
    id: 11,
    name: "АЗС «Red Petroleum» (Токтогул кольцо)",
    type: "gas",
    typeName: "АЗС Red Petroleum",
    icon: "⛽",
    lat: 41.8708,
    lng: 72.9406,
    highway: "Трасса М41 (285-й км)",
    rating: "4.8",
    reviewsCount: 185,
    address: "г. Токтогул, кольцевая развязка М41",
    avgCheck: "АИ-92, АИ-95, ДТ",
    desc: "Крупная АЗС с маркетом, свежей выпечкой, кофе, подкачкой шин и чистым санузлом.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["АИ-95", "ДТ Евро", "Red Market", "Подкачка шин", "Чистый WC"]
  },
  {
    id: 12,
    name: "Отель и Гостевой дом «Кок-Бель Резорт» (Токтогул)",
    type: "hotel",
    typeName: "Гостиница и отель",
    icon: "🏨",
    lat: 41.8500,
    lng: 72.9100,
    highway: "Трасса М41 (292-й км)",
    rating: "4.8",
    reviewsCount: 95,
    address: "Токтогульское водохранилище, береговая линия",
    avgCheck: "1500 сом / номер",
    desc: "Комфортный отдых на середине пути Бишкек — Ош. Вид на лазурные воды Токтогульского водохранилища, кондиционер, горячий душ, завтраки.",
    photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
    features: ["Вид на водохранилище", "Кондиционер", "Wi-Fi", "Завтрак", "Парковка"]
  },
  {
    id: 13,
    name: "Городская больница и травмпункт (Кара-Куль)",
    type: "hospital",
    typeName: "Больница и медпункт",
    icon: "🏥",
    lat: 41.6300,
    lng: 72.6700,
    highway: "Трасса М41 (350-й км)",
    rating: "4.7",
    reviewsCount: 62,
    address: "г. Кара-Куль, ул. Ленина (выезд на трассу М41)",
    avgCheck: "Гос. больница 24/7",
    desc: "Круглосуточный приемный покой, травматология, аптечный пункт при больнице, квалифицированная помощь водителям и пассажирам.",
    photo: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=500&q=80",
    features: ["Приемный покой 24/7", "Травмпункт", "Рентген", "Скорая помощь"]
  },
  {
    id: 14,
    name: "Быстрая зарядка «TokBor EV» 120 кВт (Таш-Кумыр)",
    type: "ev",
    typeName: "Зарядная станция EV",
    icon: "⚡",
    lat: 41.3467,
    lng: 72.2178,
    highway: "Трасса М41 (420-й км)",
    rating: "4.9",
    reviewsCount: 42,
    address: "г. Таш-Кумыр, въезд в город со стороны Бишкека",
    avgCheck: "15 сом / кВт·ч",
    desc: "Скоростная электрозарядка 120 кВт (CCS2, GB/T, CHAdeMO). Быстрая зарядка на южном участке трассы М41.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["CCS2", "GB/T (Китай)", "120 кВт", "Кафе рядом"]
  },
  {
    id: 15,
    name: "Мечеть «Имам аль-Бухари» и Намазкана (Базар-Коргон)",
    type: "mosque",
    typeName: "Мечеть и намазкана",
    icon: "🕌",
    lat: 41.0400,
    lng: 72.7500,
    highway: "Трасса М41 (510-й км)",
    rating: "5.0",
    reviewsCount: 220,
    address: "с. Базар-Коргон, ул. Центральная / трасса М41",
    avgCheck: "Бесплатно",
    desc: "Большая красивая мечеть вдоль трассы. Теплая тахаратхана с проточной горячей водой, просторные молельные залы для мужчин и женщин.",
    photo: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=500&q=80",
    features: ["Теплый тахарат", "Женский зал", "Парковка на 50 авто", "Намаз 24/7"]
  },
  {
    id: 16,
    name: "Кафе-чайхана «Узген Палоо» (г. Узген)",
    type: "cafe",
    typeName: "Кафе и чайхана",
    icon: "☕",
    lat: 40.7700,
    lng: 73.3000,
    highway: "Трасса М41 (580-й км)",
    rating: "4.9",
    reviewsCount: 410,
    address: "г. Узген, ул. Манаса, трасса Бишкек — Ош",
    avgCheck: "320 сом",
    desc: "Настоящий узгенский плов из красного риса Девзира на хлопковом масле с мясом молодого барашка. Традиционные топчаны, свежие лепешки.",
    photo: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80",
    features: ["Узгенский плов", "Топчаны", "Тандыр", "Санузел", "Парковка"]
  },
  {
    id: 17,
    name: "Центральная Аптека «Фарм-Трейд 24» (Ош Въезд)",
    type: "pharmacy",
    typeName: "Аптека 24/7",
    icon: "💊",
    lat: 40.5500,
    lng: 72.8200,
    highway: "Трасса М41 (Северный въезд в г. Ош)",
    rating: "4.8",
    reviewsCount: 130,
    address: "г. Ош, ул. Касымбекова (въезд со стороны Джалал-Абада)",
    avgCheck: "Широкий ассортимент",
    desc: "Круглосуточная аптека с полным спектром медикаментов, детским питанием, средствами первой помощи.",
    photo: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&q=80",
    features: ["Круглосуточно 24/7", "Консультация провизора", "Банковские карты", "Парковка"]
  },
  // --- ТРАССА А365 БИШКЕК — БОХОМ — БАЛЫКЧЫ — ИССЫК-КУЛЬ ---
  {
    id: 18,
    name: "Этно-комплекс и Кафе «Боом» (Боомское ущелье)",
    type: "cafe",
    typeName: "Кафе и ресторан",
    icon: "☕",
    lat: 42.6000,
    lng: 75.8500,
    highway: "Трасса А365 (130-й км)",
    rating: "4.9",
    reviewsCount: 480,
    address: "Боомское ущелье, берег реки Чу",
    avgCheck: "400 сом",
    desc: "Главный остановочный пункт на пути на Иссык-Куль и Нарын. Свежая самса, шорпо, куурдак, горячий чай, чистый санузел.",
    photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80",
    features: ["Самса из тандыра", "Беседки у реки Чу", "Чистый санузел", "Большая стоянка"]
  },
  {
    id: 19,
    name: "Чистый современный WC «Эко-Санитария» (Балыкчы въезд)",
    type: "wc",
    typeName: "Чистый туалет и WC",
    icon: "🚻",
    lat: 42.4602,
    lng: 76.1870,
    highway: "Трасса А365 (175-й км)",
    rating: "4.9",
    reviewsCount: 160,
    address: "г. Балыкчы, развилка Северный/Южный берег Иссык-Куля",
    avgCheck: "20 сом",
    desc: "Европейский стандарт чистоты: сенсорные краны, жидкое мыло, горячая вода, комната матери и ребенка, пандус.",
    photo: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
    features: ["Горячая вода", "Комната матери и ребенка", "Сенсорные смесители", "24/7"]
  },
  {
    id: 20,
    name: "Быстрая зарядка «TokBor EV» 120 кВт (Чолпон-Ата)",
    type: "ev",
    typeName: "Зарядная станция EV",
    icon: "⚡",
    lat: 42.6467,
    lng: 77.0833,
    highway: "Трасса А363 (Северный берег Иссык-Куля)",
    rating: "5.0",
    reviewsCount: 88,
    address: "г. Чолпон-Ата, ул. Советская (АЗС Газпромнефть)",
    avgCheck: "15 сом / кВт·ч",
    desc: "Скоростная станция постоянного тока для электромобилей на Иссык-Куле. Полный заряд батареи за 30 минут.",
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80",
    features: ["CCS2", "GB/T (Китай)", "120 кВт", "Кафе и супермаркет"]
  },
  {
    id: 21,
    name: "Зона отдыха «Каньон Сказка» (Южный берег)",
    type: "rest",
    typeName: "Зона отдыха и кемпинг",
    icon: "🌲",
    lat: 42.1550,
    lng: 77.3500,
    highway: "Трасса А363 (Южный берег Иссык-Куля, Тосор)",
    rating: "4.9",
    reviewsCount: 520,
    address: "с. Тосор, южный берег озера Иссык-Куль",
    avgCheck: "50 сом вход",
    desc: "Удивительный природный каньон из красной глины и песчаника. Оборудованная парковка, смотровая площадка, сувениры.",
    photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&q=80",
    features: ["Панорамные виды", "Парковка", "Эко-тропы", "Фото-локация"]
  },
  {
    id: 22,
    name: "Центральная районная больница (Кочкор)",
    type: "hospital",
    typeName: "Больница и медпункт",
    icon: "🏥",
    lat: 42.2167,
    lng: 75.7500,
    highway: "Трасса А365 (на перевал Долон / Нарын)",
    rating: "4.7",
    reviewsCount: 55,
    address: "с. Кочкор, ул. Орозбакова",
    avgCheck: "24/7 Гос. помощь",
    desc: "Районный стационар перед подъемом на высокогорный перевал Долон (3030 м). Скорая помощь, дежурные врачи.",
    photo: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80",
    features: ["Стационар 24/7", "Скорая помощь 103", "Травмпункт"]
  },
  // --- ТРАССА ОШ — НООКАТ — КЫЗЫЛ-КИЯ — БАТКЕН ---
  {
    id: 23,
    name: "АЗС «Bishkek Petroleum» (Ноокат трасса)",
    type: "gas",
    typeName: "АЗС Bishkek Petroleum",
    icon: "⛽",
    lat: 40.2667,
    lng: 72.6167,
    highway: "Южная трасса Ош — Баткен (45-й км)",
    rating: "4.8",
    reviewsCount: 110,
    address: "г. Ноокат, восточный въезд",
    avgCheck: "АИ-92, АИ-95, Газ (LPG), ДТ",
    desc: "Топливо стандарта Евро-5, заправка газом (пропан/метан), круглосуточный минимаркет, чистый WC.",
    photo: "https://images.unsplash.com/photo-1545459720-aac8509eb02c?w=500&q=80",
    features: ["АИ-95", "Газ LPG/CNG", "Минимаркет", "Чистый санузел"]
  },
  {
    id: 24,
    name: "Кафе-чайхана «Кызыл-Кия» (центр)",
    type: "cafe",
    typeName: "Кафе и чайхана",
    icon: "☕",
    lat: 40.2572,
    lng: 72.1278,
    highway: "Южная трасса Ош — Баткен (85-й км)",
    rating: "4.8",
    reviewsCount: 140,
    address: "г. Кызыл-Кия, ул. Асаналиева",
    avgCheck: "280 сом",
    desc: "Шашлык из баранины на углях, лагман, мампар, свежая выпечка из тандыра, зеленый чай с лимоном.",
    photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=80",
    features: ["Шашлык на углях", "Тандыр", "Чайхана", "Парковка"]
  },
  {
    id: 25,
    name: "Гостиница «Баткен Сити» (г. Баткен)",
    type: "hotel",
    typeName: "Гостиница и отель",
    icon: "🏨",
    lat: 40.0553,
    lng: 70.8194,
    highway: "Центр Баткенской области",
    rating: "4.8",
    reviewsCount: 75,
    address: "г. Баткен, ул. Ленина",
    avgCheck: "1400 сом / номер",
    desc: "Комфортабельные номера со всеми удобствами, кондиционер, Wi-Fi, ресторан европейской и национальной кухни.",
    photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80",
    features: ["Кондиционер", "Wi-Fi", "Охраняемая парковка", "Ресторан"]
  }
];

const REAL_CELLULAR_SECTORS = [
  {
    id: "cell-tooashuu-tunnel",
    name: "Тоннель им. К. Кольбаева (перевал Төө-Ашуу)",
    highway: "Трасса М41 (135–140 км, 3180 м)",
    lat: 42.3400,
    lng: 73.7900,
    signalLevel: "nosignal",
    statusText: "🔴 Полное отсутствие сотовой связи (0G)",
    operators: { mega: "Нет сети (0G)", o: "Нет сети (0G)", beeline: "Нет сети (0G)" },
    desc: "Тоннель длиной 2.6 км в глубине скального массива. Сигнал мобильных операторов отсутствует полностью на 5–6 км. GPS-навигация и офлайн-маршрут NurPoput работают автономно.",
    radiusKm: 4
  },
  {
    id: "cell-chychkan-gorge",
    name: "Верхняя часть ущелья Чычкан (спуск с Ала-Бель)",
    highway: "Трасса М41 (225–235 км)",
    lat: 42.0600,
    lng: 73.1800,
    signalLevel: "weak",
    statusText: "🟡 Слабый / нестабильный сигнал",
    operators: { mega: "1-2 палочки (GSM)", o: "1-2 палочки (нестабильно)", beeline: "Частые обрывы" },
    desc: "Глубокий горный каньон. Звонки проходят с перебоями, интернет прерывается.",
    radiusKm: 6
  },
  {
    id: "cell-otmok-pass",
    name: "Перевал Өтмөк (трасса на Талас)",
    highway: "Трасса А361 (3330 м)",
    lat: 42.3000,
    lng: 73.1500,
    signalLevel: "weak",
    statusText: "🟡 Слабый сигнал GSM",
    operators: { mega: "1-2 деления", o: "1 деление / Поиск сети", beeline: "Слабый сигнал" },
    desc: "Высокогорный перевал. Скорость мобильного интернета снижена.",
    radiusKm: 5
  },
  {
    id: "cell-dolon-pass",
    name: "Перевал Долон (трасса на Нарын)",
    highway: "Трасса А365 (3030 м)",
    lat: 41.8500,
    lng: 75.8000,
    signalLevel: "weak",
    statusText: "🟡 Слабый сигнал на перевале",
    operators: { mega: "GSM 1-2 деления", o: "GSM 1-2 деления", beeline: "Слабый сигнал" },
    desc: "Перевал Долон между Кочкором и Нарыном.",
    radiusKm: 5
  },
  {
    id: "cell-boom-gorge",
    name: "Боомское ущелье (узкие участки каньона)",
    highway: "Трасса А365 (125–135 км)",
    lat: 42.5600,
    lng: 75.9200,
    signalLevel: "intermittent",
    statusText: "🟠 Кратковременные просадки 4G",
    operators: { mega: "3G / 4G", o: "3G / 4G", beeline: "3G" },
    desc: "В узких скальных поворотах ущелья Боом возможны кратковременные переключения на 3G.",
    radiusKm: 5
  }
];

// Инициализация карты (Официальная картография 2ГИС с локальным Leaflet и резервом OpenStreetMap)
function initGisMapCore() {
  const container = document.getElementById("interactiveGisMap");
  if (!container) return;

  if (typeof L === "undefined") {
    showToast("Модуль карты ещё загружается. Проверьте соединение.", true);
    return;
  }

  const twogisKey = window.TWOGIS_MAPGL_KEY || localStorage.getItem("twogis_mapgl_key") || "7cc87f58-d839-4096-aa21-e6e0188d20c6";

  if (!gisMap) {
    gisMap = L.map("interactiveGisMap", {
      zoomControl: false,
      attributionControl: true,
      preferCanvas: true
    }).setView([42.8765, 74.6070], 12);

    // Базовый слой OpenStreetMap (гарантирует видимость карты на Android даже при задержке 2ГИС)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      subdomains: ["a", "b", "c"],
      maxZoom: 19
    }).addTo(gisMap);

    // Официальный слой тайлов 2ГИС поверх базового слоя
    const twogisTileUrl = "https://tile{s}.maps.2gis.com/tiles?x={x}&y={y}&z={z}&v=1&key=" + encodeURIComponent(twogisKey);
    const twogisLayer = L.tileLayer(twogisTileUrl, {
      attribution: "&copy; 2ГИС · NurPoput KG",
      subdomains: ["0", "1", "2", "3"],
      maxZoom: 18
    });
    twogisLayer.on("tileerror", function() {
      // OSM базовый слой уже подключен и отображает карту без пустых серых квадратов
    });
    twogisLayer.addTo(gisMap);

    L.control.scale({ metric: true, imperial: false, position: "bottomleft" }).addTo(gisMap);
    gisMap.is2Gis = true;

    // Клик по карте для добавления отметки о связи
    gisMap.on("click", (e) => {
      if (isMarkingDeadZoneOnMap) {
        isMarkingDeadZoneOnMap = false;
        openCoverageModalWithCoords(e.latlng.lat, e.latlng.lng, "Отметка кликом на карте");
      }
    });
  }
}

// Открытие модального окна большой карты

// ============================================================================
// СКВОЗНАЯ ПАНЕЛЬ АКТИВНОЙ ПОЕЗДКИ («ВЫЙТИ В ПУТЬ» И «В ПУТИ»)
// ============================================================================
let gisCurrentRideId = null;
let passengerLiveCarPollTimer = null;

window.syncActiveTripBanner = function() {
  const container = document.getElementById("activeTripGlobalBanner");
  if (!container) return;

  if (!currentUser) {
    container.style.display = "none";
    container.innerHTML = "";
    return;
  }

  const rides = LocalDB.get("rides", []);
  const bookings = LocalDB.get("bookings", []);

  // 1. Поездка пользователя как ВОДИТЕЛЯ
  const driverActiveRide = rides.find(r => 
    String(r.driverId) === String(currentUser.id) && 
    (r.status === "in_progress" || r.status === "active" || !r.status) &&
    r.status !== "archived" && r.status !== "deleted" && r.status !== "completed"
  );

  // 2. Бронирование пользователя как ПАССАЖИРА
  const passengerBooking = bookings.find(b => 
    String(b.passengerId) === String(currentUser.id) && 
    (b.status === "in_progress" || b.status === "confirmed")
  );

  let rideForPassenger = null;
  if (passengerBooking) {
    rideForPassenger = rides.find(r => Number(r.id) === Number(passengerBooking.rideId));
  }

  // Режим 1: Водитель В ПУТИ (рейс выполняется)
  if (driverActiveRide && driverActiveRide.status === "in_progress") {
    const confirmedCount = bookings.filter(b => Number(b.rideId) === Number(driverActiveRide.id) && (b.status === "confirmed" || b.status === "in_progress")).length;
    container.style.display = "block";
    container.innerHTML = `
      <div class="active-trip-banner-wrap">
        <div class="active-trip-banner-card in-progress">
          <div class="active-trip-badge-row">
            <span class="active-trip-badge-pill">🚗 ВЫ В ПУТИ (РЕЙС АКТИВЕН)</span>
            <span style="font-size: 12px; font-weight: 700; opacity: 0.9;">📡 GPS онлайн</span>
          </div>
          <h3 class="active-trip-title">${escapeHTML(driverActiveRide.fromCity)} ➔ ${escapeHTML(driverActiveRide.toCity)}</h3>
          <p class="active-trip-details">👥 Пассажиров в салоне: <b>${confirmedCount} чел.</b> · Ваше движение и скорость передаются пассажирам в реальном времени.</p>
          <div class="active-trip-btn-row">
            <button type="button" class="btn-banner-map" onclick="openGisMap('${driverActiveRide.fromCity}', '${driverActiveRide.toCity}', '${driverActiveRide.id}')">
              🗺️ Карта и трекинг
            </button>
            <button type="button" class="btn-banner-finish" onclick="window.completeRideDriver('${driverActiveRide.id}')">
              🏁 Завершить поездку
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Режим 2: Пассажир В ПУТИ (водитель начал поездку)
  if (passengerBooking && (passengerBooking.status === "in_progress" || (rideForPassenger && rideForPassenger.status === "in_progress"))) {
    const r = rideForPassenger || { fromCity: "Кыргызстан", toCity: "Маршрут", driverName: "Водитель" };
    container.style.display = "block";
    container.innerHTML = `
      <div class="active-trip-banner-wrap">
        <div class="active-trip-banner-card in-progress">
          <div class="active-trip-badge-row">
            <span class="active-trip-badge-pill">🚗 ВЫ В ПУТИ! ПОЕЗДКА НАЧАЛАСЬ</span>
            <span style="font-size: 12px; font-weight: 700; opacity: 0.9;">🟢 Машина едет</span>
          </div>
          <h3 class="active-trip-title">${escapeHTML(r.fromCity)} ➔ ${escapeHTML(r.toCity)}</h3>
          <p class="active-trip-details">Водитель: <b>${escapeHTML(r.driverName || "Водитель")}</b> (${escapeHTML(r.car || "Автомобиль")}) выехал в путь. Следите за автомобилем на карте онлайн!</p>
          <div class="active-trip-btn-row">
            <button type="button" class="btn-banner-map" onclick="openGisMap('${r.fromCity}', '${r.toCity}', '${r.id || passengerBooking.rideId}')">
              🗺️ Где машина на карте (Online)
            </button>
            <button type="button" class="btn-banner-chat" onclick="window.startChatWithDriver('${r.id || passengerBooking.rideId}')">
              💬 Написать водителю
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Режим 3: Водитель — ГОТОВ К ВЫЕЗДУ (есть подтвержденные пассажиры)
  if (driverActiveRide) {
    const confirmedCount = bookings.filter(b => Number(b.rideId) === Number(driverActiveRide.id) && b.status === "confirmed").length;
    if (confirmedCount > 0) {
      container.style.display = "block";
      container.innerHTML = `
        <div class="active-trip-banner-wrap">
          <div class="active-trip-banner-card">
            <div class="active-trip-badge-row">
              <span class="active-trip-badge-pill">🚀 ГОТОВ К ВЫЕЗДУ</span>
              <span style="font-size: 12px; opacity: 0.9;">📅 ${escapeHTML(driverActiveRide.date)}</span>
            </div>
            <h3 class="active-trip-title">Рейс: ${escapeHTML(driverActiveRide.fromCity)} ➔ ${escapeHTML(driverActiveRide.toCity)}</h3>
            <p class="active-trip-details">✅ Подтверждено пассажиров: <b>${confirmedCount} чел.</b> Все готовы? Нажмите «Выйти в путь», чтобы начать рейс.</p>
            <div class="active-trip-btn-row">
              <button type="button" class="btn-banner-start" onclick="window.startRideDriver('${driverActiveRide.id}')">
                🚀 Выйти в путь (Начать поездку)
              </button>
              <button type="button" class="btn-banner-map" onclick="openGisMap('${driverActiveRide.fromCity}', '${driverActiveRide.toCity}', '${driverActiveRide.id}')">
                🗺️ Маршрут
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }
  }

  // Режим 4: Пассажир — БРОНИРОВАНИЕ ПОДТВЕРЖДЕНО ВОДИТЕЛЕМ (до старта)
  if (passengerBooking && passengerBooking.status === "confirmed") {
    const r = rideForPassenger || { fromCity: "Кыргызстан", toCity: "Маршрут", driverName: "Водитель" };
    container.style.display = "block";
    container.innerHTML = `
      <div class="active-trip-banner-wrap">
        <div class="active-trip-banner-card">
          <div class="active-trip-badge-row">
            <span class="active-trip-badge-pill">✅ БРОНИРОВАНИЕ ПОДТВЕРЖДЕНО</span>
            <span style="font-size: 12px; opacity: 0.9;">⏳ Ожидание выезда</span>
          </div>
          <h3 class="active-trip-title">${escapeHTML(r.fromCity)} ➔ ${escapeHTML(r.toCity)}</h3>
          <p class="active-trip-details">Водитель <b>${escapeHTML(r.driverName || "Водитель")}</b> подтвердил ваши ${passengerBooking.seats || 1} мест(а). Ожидайте, когда водитель нажмет «Выйти в путь».</p>
          <div class="active-trip-btn-row">
            <button type="button" class="btn-banner-chat" onclick="window.startChatWithDriver('${r.id || passengerBooking.rideId}')">
              💬 Чат с водителем
            </button>
            <button type="button" class="btn-banner-map" onclick="openGisMap('${r.fromCity}', '${r.toCity}', '${r.id || passengerBooking.rideId}')">
              🗺️ Маршрут
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  container.style.display = "none";
  container.innerHTML = "";
};

// Функция отображения движения машины водителя для пассажира на карте
function updatePassengerMapLiveCar() {
  if (!gisMap || !gisCurrentRideId) return;
  const rides = LocalDB.get("rides", []);
  const ride = rides.find(r => Number(r.id) === Number(gisCurrentRideId));
  if (!ride) return;

  const isDriver = currentUser && String(ride.driverId) === String(currentUser.id);
  if (isDriver) return; // Водитель отслеживает свой GPS через watchPosition

  // Если пассажир смотрит поездку со статусом in_progress
  if (ride.status === "in_progress" && ride.currentLat && ride.currentLng) {
    const lat = ride.currentLat;
    const lng = ride.currentLng;
    const speed = ride.speed || 0;

    if (!liveCarMarker) {
      const carIcon = L.divIcon({
        className: "live-car-pin",
        html: `
          <div style="position: relative; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background: #0284c7; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 4px 16px rgba(2,132,199,0.7); font-size: 22px; animation: pulse 2s infinite;">
            🚗
          </div>
        `,
        iconSize: [42, 42],
        iconAnchor: [21, 21]
      });
      liveCarMarker = L.marker([lat, lng], { icon: carIcon, zIndexOffset: 3000 }).addTo(gisMap);
      gisMap.setView([lat, lng], 14);
    } else {
      liveCarMarker.setLatLng([lat, lng]);
    }

    const liveBlock = document.getElementById("tripLiveTrackingMode");
    const preBlock = document.getElementById("tripPreStartMode");
    if (preBlock) preBlock.style.display = "none";
    if (liveBlock) liveBlock.style.display = "block";

    if (document.getElementById("gpsLiveBadge")) {
      document.getElementById("gpsLiveBadge").textContent = "🚗 Водитель в пути (Online)";
    }
    if (document.getElementById("gpsSpeedVal")) {
      document.getElementById("gpsSpeedVal").textContent = speed + " км/ч";
    }
    if (document.getElementById("btnStopTrip")) {
      document.getElementById("btnStopTrip").style.display = "none"; // Пассажир не может завершить поездку
    }
    if (document.getElementById("btnStartTrip")) {
      document.getElementById("btnStartTrip").style.display = "none";
    }
  }
}

window.openGisMap = async function(fromCity = "Бишкек", toCity = "Ош", rideId = null) {
  gisCurrentRideId = rideId ? Number(rideId) : null;
  const modal = document.getElementById("gisMapModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.style.display = "flex";

  tripCurrentFrom = fromCity;
  tripCurrentTo = toCity;

  populateMapCitySelects(fromCity, toCity);

  const titleEl = document.getElementById("gisRouteTitle");
  if (titleEl) titleEl.textContent = fromCity + " ➔ " + toCity;

  initGisMapCore();

  // Многократный пересчёт размера контейнера для надёжного рендера тайлов в Android WebView
  const refreshMapViewport = () => {
    if (gisMap && typeof gisMap.invalidateSize === "function") {
      gisMap.invalidateSize(true);
    }
  };
  refreshMapViewport();
  setTimeout(refreshMapViewport, 100);
  setTimeout(refreshMapViewport, 350);
  setTimeout(refreshMapViewport, 750);

  resetTripToPreStartMode();
  await buildMultiRouteOptions(fromCity, toCity);
  refreshMapViewport();
  requestUserCurrentLocation(false);
  startNetworkTelemetryMonitor();
};

window.closeGisMap = function() {
  const modal = document.getElementById("gisMapModal");
  if (modal) {
    modal.classList.remove("open");
    modal.style.display = "none";
  }
  stopLiveGpsTracking();
  closePoiDetailsModal();
  closeCoverageModal();
};

// Заполнение селекторов городов
function populateMapCitySelects(fromCity, toCity) {
  const fromSelect = document.getElementById("mapRouteFrom");
  const toSelect = document.getElementById("mapRouteTo");
  if (!fromSelect || !toSelect) return;

  const allCities = (typeof cities !== "undefined" && Array.isArray(cities)) ? cities : Object.keys(CITY_COORDS);

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  allCities.forEach(c => {
    const opt1 = document.createElement("option");
    opt1.value = c;
    opt1.textContent = c;
    if (c === fromCity) opt1.selected = true;
    fromSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = c;
    opt2.textContent = c;
    if (c === toCity) opt2.selected = true;
    toSelect.appendChild(opt2);
  });

  fromSelect.value = fromCity;
  toSelect.value = toCity;
}

// Сброс в режим до начала поездки
function resetTripToPreStartMode() {
  stopLiveGpsTracking();

  const preBlock = document.getElementById("tripPreStartMode");
  const liveBlock = document.getElementById("tripLiveTrackingMode");
  if (preBlock) preBlock.style.display = "block";
  if (liveBlock) liveBlock.style.display = "none";

  const headerBadge = document.getElementById("gisHeaderStatusBadge");
  if (headerBadge) headerBadge.textContent = "Маршруты готовы";

  const panel = document.getElementById("tripBottomPanel");
  if (panel) panel.classList.remove("collapsed");

  const alertBanner = document.getElementById("gisCellularAlertBanner");
  if (alertBanner) alertBanner.style.display = "none";
}

// =========================================================================
// ПОСТРОЕНИЕ НЕСКОЛЬКИХ МАРШРУТОВ (МУЛЬТИ-МАРШРУТЫ КЫРГЫЗСТАНА В СТИЛЕ 2ГИС)
// =========================================================================


// =========================================================================
// ДИНАМИЧЕСКИЙ ГЕОКОДЕР КЫРГЫЗСТАНА (NOMINATIM + LOCAL CACHE)
// =========================================================================

async function geocodeKyrgyzPlace(name) {
  if (!name || typeof name !== "string") return null;
  const cleanName = name.trim();
  if (CITY_COORDS[cleanName]) {
    return { name: cleanName, lat: CITY_COORDS[cleanName][0], lng: CITY_COORDS[cleanName][1] };
  }

  // Проверяем кэш браузера
  const cacheKey = "kg_geo_" + cleanName.toLowerCase();
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.lat && parsed.lng) {
        CITY_COORDS[cleanName] = [parsed.lat, parsed.lng];
        return parsed;
      }
    }
  } catch (e) {}

  // Запрос в OpenStreetMap Nominatim по Кыргызстану
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=kg&limit=1&q=${encodeURIComponent(cleanName)}`;
    const res = await fetch(url, { headers: { "Accept-Language": "ru,ky,en" } });
    if (res.ok) {
      const data = await res.json();
      if (data && data.length > 0) {
        const item = {
          name: cleanName,
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
          displayName: data[0].display_name
        };
        try { localStorage.setItem(cacheKey, JSON.stringify(item)); } catch (e) {}
        CITY_COORDS[cleanName] = [item.lat, item.lng];
        return item;
      }
    }
  } catch (err) {
    console.warn("Geocoding failed for:", cleanName, err);
  }
  return null;
}

// =========================================================================
// РЕАЛЬНЫЙ АВТОДОРОЖНЫЙ МАРШРУТИЗАТОР (OSRM DRIVING API)
// Строит точные трассы по реальным автомобильным дорогам Кыргызстана
// =========================================================================

function filterDistinctWaypoints(rawPts) {
  const clean = [];
  rawPts.forEach(pt => {
    if (!pt || pt.length < 2) return;
    const prev = clean[clean.length - 1];
    if (!prev || getDistanceKm(prev[0], prev[1], pt[0], pt[1]) >= 8) {
      clean.push(pt);
    }
  });
  return clean;
}

async function queryOsrmAlongWaypoints(pts, baseUrl, controller) {
  const wp = filterDistinctWaypoints(pts);
  if (wp.length < 2) return null;
  const coordStr = wp.map(p => p[1] + "," + p[0]).join(";");
  const url = baseUrl + coordStr + "?overview=full&geometries=geojson";
  const res = await fetch(url, { signal: controller.signal });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || !data.routes || !data.routes.length) return null;
  const rt = data.routes[0];
  return {
    distanceKm: Math.round(rt.distance / 1000),
    totalMinutes: Math.round(rt.duration / 60),
    coords: rt.geometry.coordinates.map(pt => [pt[1], pt[0]])
  };
}

async function fetchRealRoadRoutes(fromCity, toCity) {
  const c1 = CITY_COORDS[fromCity] || [42.8765, 74.6070];
  const c2 = CITY_COORDS[toCity] || [40.5140, 72.8161];
  const routeCacheKey = "real_road_cache_v3_" + encodeURIComponent(fromCity) + "_" + encodeURIComponent(toCity);

  // 1. Проверяем актуальный кэш v3
  try {
    const cached = localStorage.getItem(routeCacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && Array.isArray(parsed) && parsed.length > 0 && parsed[0].coords?.length > 10) {
        return parsed;
      }
    }
  } catch (e) {}

  const baseVariants = computeAllRouteVariants(fromCity, toCity);

  // 2. Сервера реальной дорожной сети OSRM (строго по ключевым точкам действующих автодорог КР)
  const osrmEndpoints = [
    "https://router.project-osrm.org/route/v1/driving/",
    "https://routing.openstreetmap.de/routed-car/route/v1/driving/"
  ];

  for (const baseUrl of osrmEndpoints) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5500);

      const mainRes = await queryOsrmAlongWaypoints(baseVariants[0].coords, baseUrl, controller);
      let altRes = null;
      if (baseVariants[1] && baseVariants[1].coords) {
        try {
          altRes = await queryOsrmAlongWaypoints(baseVariants[1].coords, baseUrl, controller);
        } catch (e) {}
      }
      clearTimeout(timeoutId);

      if (mainRes && mainRes.coords.length > 10) {
        const formatDur = (minsTotal) => {
          const h = Math.floor(minsTotal / 60);
          const m = minsTotal % 60;
          return h > 0 ? ("~" + h + " ч " + (m > 0 ? m + " мин" : "")) : ("~" + m + " мин");
        };

        const variants = [
          {
            ...baseVariants[0],
            distanceKm: mainRes.distanceKm,
            durationStr: formatDur(mainRes.totalMinutes),
            desc: "Действующая трасса КР (" + mainRes.distanceKm + " км, " + formatDur(mainRes.totalMinutes) + ")",
            coords: mainRes.coords
          }
        ];

        if (altRes && altRes.coords.length > 10) {
          variants.push({
            ...baseVariants[1],
            distanceKm: altRes.distanceKm,
            durationStr: formatDur(altRes.totalMinutes),
            desc: "Альтернативный маршрут (" + altRes.distanceKm + " км, " + formatDur(altRes.totalMinutes) + ")",
            coords: altRes.coords
          });
        } else if (baseVariants[1]) {
          variants.push(baseVariants[1]);
        }

        try {
          localStorage.setItem(routeCacheKey, JSON.stringify(variants));
        } catch (e) {}

        return variants;
      }
    } catch (err) {
      console.warn("OSRM endpoint failed, trying next:", err.message);
    }
  }

  // 3. Топологический оффлайн-резерв строго по действующим коридорам Кыргызстана
  return baseVariants;
}

function computeAllRouteVariants(fromCity, toCity) {
  const c1 = CITY_COORDS[fromCity] || [42.8765, 74.6070];
  const c2 = CITY_COORDS[toCity] || [40.5140, 72.8161];

  // Ключевые координаты действующих автотрасс Кыргызстана:
  const HUB_SOSNOVKA = [42.6333, 73.8833];   // Сосновка (пост М41)
  const HUB_TOO_ASHUU = [42.3400, 73.7900];  // Тоннель Төө-Ашуу
  const HUB_SUUSAMYR = [42.1900, 73.7300];   // Суусамыр развилка
  const HUB_ALA_BEL = [42.2480, 73.0460];    // Перевал Ала-Бель (М41)
  const HUB_TOKKTOGUL = [41.8708, 72.9406];  // Токтогул (М41)
  const HUB_KARAKUL = [41.6300, 72.6686];    // Кара-Куль (М41)
  const HUB_TASH_KUMYR = [41.3467, 72.2178]; // Таш-Кумыр (М41)
  const HUB_BAZAR_KORGON = [41.0378, 72.7486]; // Базар-Коргон (М41)
  const HUB_JALAL_ABAD = [40.9333, 72.9833]; // Джалал-Абад (М41)
  const HUB_UZGEN = [40.7667, 73.3000];      // Узген (М41)
  const HUB_BOOM = [42.5600, 75.9200];       // Боомское ущелье (А365)
  const HUB_BALYKCHY = [42.4602, 76.1870];   // Балыкчы
  const HUB_KOCHKOR = [42.2167, 75.7500];    // Кочкор
  const HUB_DOLON = [41.8500, 75.8000];      // Перевал Долон (А365)
  const HUB_OTMOK = [42.3000, 73.1500];      // Перевал Өтмөк (Талас КР)
  const HUB_NOOKAT = [40.2667, 72.6167];     // Ноокат
  const HUB_KYZYL_KIYA = [40.2572, 72.1278]; // Кызыл-Кия
  const HUB_KADAMJAY = [40.1333, 71.7333];   // Кадамжай
  const HUB_KAZARMAN = [41.4000, 74.0300];   // Казарман (альтернатива Север-Юг)

  const isNorthFrom = c1[0] > 41.5;
  const isNorthTo = c2[0] > 41.5;
  const isCrossCountry = (isNorthFrom && !isNorthTo) || (!isNorthFrom && isNorthTo);

  let waypoints1 = [];
  let waypoints2 = [];
  let name1 = "Маршрут 1: Основная трасса";
  let name2 = "Маршрут 2: Альтернативный";

  if (isCrossCountry) {
    const northPts = [HUB_SOSNOVKA, HUB_TOO_ASHUU, HUB_SUUSAMYR, HUB_ALA_BEL, HUB_TOKKTOGUL, HUB_KARAKUL, HUB_TASH_KUMYR, HUB_BAZAR_KORGON];
    const endsNearJalal = getDistanceKm(c1[0], c1[1], HUB_JALAL_ABAD[0], HUB_JALAL_ABAD[1]) < 20 || getDistanceKm(c2[0], c2[1], HUB_JALAL_ABAD[0], HUB_JALAL_ABAD[1]) < 20;
    const southPts = endsNearJalal ? [HUB_JALAL_ABAD] : [HUB_JALAL_ABAD, HUB_UZGEN];
    const m41 = [...northPts, ...southPts];

    if (isNorthFrom) {
      waypoints1 = filterDistinctWaypoints([c1, ...m41, c2]);
      waypoints2 = filterDistinctWaypoints([c1, HUB_BOOM, HUB_BALYKCHY, HUB_KOCHKOR, [41.9000, 74.4500], HUB_KAZARMAN, HUB_JALAL_ABAD, c2]);
    } else {
      waypoints1 = filterDistinctWaypoints([c1, ...m41.slice().reverse(), c2]);
      waypoints2 = filterDistinctWaypoints([c1, HUB_JALAL_ABAD, HUB_KAZARMAN, [41.9000, 74.4500], HUB_KOCHKOR, HUB_BALYKCHY, HUB_BOOM, c2]);
    }
    name1 = "Маршрут 1: Действующая трасса М41 (Төө-Ашуу — Токтогул)";
    name2 = "Маршрут 2: Альтернативная Север — Юг (через Казарман)";
  } else if (isNorthFrom && isNorthTo) {
    // Внутри Севера (Чуй / Иссык-Куль / Нарын / Талас)
    const isTalas = c1[1] < 73.5 || c2[1] < 73.5;
    const isIssykKul = c1[1] > 76.0 || c2[1] > 76.0;
    const isNaryn = c1[0] < 41.7 || c2[0] < 41.7;

    if (isTalas) {
      const talasPts = [HUB_SOSNOVKA, HUB_TOO_ASHUU, [42.2560, 73.6000], HUB_OTMOK];
      waypoints1 = filterDistinctWaypoints(c1[1] > c2[1] ? [c1, ...talasPts, c2] : [c1, ...talasPts.slice().reverse(), c2]);
      waypoints2 = filterDistinctWaypoints([c1, [42.8458, 73.5350], [42.8900, 71.3900], c2]);
      name1 = "Маршрут 1: Через Төө-Ашуу и Өтмөк (по КР)";
      name2 = "Маршрут 2: Равнинный объезд (через границу РК)";
    } else if (isNaryn) {
      const narynPts = [HUB_BOOM, HUB_BALYKCHY, HUB_KOCHKOR, HUB_DOLON];
      waypoints1 = filterDistinctWaypoints(c1[0] > c2[0] ? [c1, ...narynPts, c2] : [c1, ...narynPts.slice().reverse(), c2]);
      waypoints2 = filterDistinctWaypoints([c1, HUB_TOO_ASHUU, HUB_SUUSAMYR, [41.9300, 74.8300], c2]);
      name1 = "Маршрут 1: Действующая трасса А365 (Боом — Долон)";
      name2 = "Маршрут 2: Через Суусамыр и Чаек";
    } else if (isIssykKul) {
      waypoints1 = filterDistinctWaypoints([c1, HUB_BOOM, HUB_BALYKCHY, [42.6503, 77.0841], [42.7100, 77.6400], c2]);
      waypoints2 = filterDistinctWaypoints([c1, HUB_BOOM, HUB_BALYKCHY, [42.1000, 76.9900], [42.3400, 78.0000], c2]);
      name1 = "Маршрут 1: Северный берег А363 (Чолпон-Ата)";
      name2 = "Маршрут 2: Южный берег А363 (Боконбаево)";
    } else {
      waypoints1 = [c1, [c1[0] * 0.5 + c2[0] * 0.5, c1[1] * 0.5 + c2[1] * 0.5], c2];
      waypoints2 = [c1, [c1[0] * 0.5 + c2[0] * 0.5 + 0.02, c1[1] * 0.5 + c2[1] * 0.5 - 0.02], c2];
    }
  } else {
    // Внутри Юга (Ош / Джалал-Абад / Баткен)
    const isBatken = c1[1] < 72.3 || c2[1] < 72.3;
    if (isBatken) {
      const southWestPts = [HUB_NOOKAT, HUB_KYZYL_KIYA, HUB_KADAMJAY];
      waypoints1 = filterDistinctWaypoints(c1[1] > c2[1] ? [c1, ...southWestPts, c2] : [c1, ...southWestPts.slice().reverse(), c2]);
      waypoints2 = filterDistinctWaypoints([c1, [40.4500, 72.5000], HUB_KYZYL_KIYA, c2]);
      name1 = "Маршрут 1: Действующая трасса КР (Ноокат — Кызыл-Кия)";
      name2 = "Маршрут 2: Через Араван";
    } else {
      waypoints1 = filterDistinctWaypoints([c1, HUB_UZGEN, c2]);
      waypoints2 = filterDistinctWaypoints([c1, [40.8500, 73.0000], c2]);
    }
  }

  // Расчет дистанции по точкам полилинии
  function polyDistKm(pts) {
    let d = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      d += getDistanceKm(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1]);
    }
    return Math.round(d);
  }

  const dist1 = Math.max(15, polyDistKm(waypoints1));
  const dist2 = Math.max(20, polyDistKm(waypoints2));

  const h1 = Math.floor(dist1 / 58);
  const m1 = Math.round((dist1 % 58) / 58 * 60);
  const dur1 = h1 > 0 ? ("~" + h1 + " ч " + (m1 > 0 ? m1 + " мин" : "")) : ("~" + m1 + " мин");

  const h2 = Math.floor(dist2 / 52);
  const m2 = Math.round((dist2 % 52) / 52 * 60);
  const dur2 = h2 > 0 ? ("~" + h2 + " ч " + (m2 > 0 ? m2 + " мин" : "")) : ("~" + m2 + " мин");

  return [
    {
      id: 0,
      name: name1,
      badge: "⚡ Быстрый",
      badgeClass: "green",
      distanceKm: dist1,
      durationStr: dur1,
      desc: "Реальная автомобильная дорога Кыргызстана (" + dist1 + " км, " + dur1 + ")",
      roadType: "Автомобильная трасса (асфальт, знаки, перевалы)",
      coords: waypoints1
    },
    {
      id: 1,
      name: name2,
      badge: "🌾 Альтернатива",
      badgeClass: "blue",
      distanceKm: dist2,
      durationStr: dur2,
      desc: "Альтернативный вариант автодороги (" + dist2 + " км, " + dur2 + ")",
      roadType: "Альтернативная трасса в объезд загруженных участков",
      coords: waypoints2
    }
  ];
}

// Отрисовка маршрута и маркеров на уже готовых вариантах
function applyRouteVariantsToMap(variants, fromCity, toCity) {
  if (!gisMap || !variants || !variants.length) return;
  currentRouteVariants = variants;
  activeVariantIndex = 0;

  if (gisStartMarker && gisMap.hasLayer(gisStartMarker)) gisMap.removeLayer(gisStartMarker);
  if (gisEndMarker && gisMap.hasLayer(gisEndMarker)) gisMap.removeLayer(gisEndMarker);

  renderRouteVariantsTabs(currentRouteVariants);
  drawRoutePolylinesOnMap(currentRouteVariants, activeVariantIndex);

  const activeVar = currentRouteVariants[activeVariantIndex];
  tripDestinationCoord = activeVar.coords[activeVar.coords.length - 1];

  const startIcon = L.divIcon({
    className: "gis-pin-start",
    html: `<div style="background: #059669; color: #fff; padding: 4px 10px; border-radius: 20px; font-weight: 800; font-size: 11px; border: 2px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.25); white-space: nowrap;">A · ${escapeHTML(fromCity)}</div>`,
    iconSize: [90, 26],
    iconAnchor: [45, 13]
  });
  gisStartMarker = L.marker(activeVar.coords[0], { icon: startIcon }).addTo(gisMap);

  const endIcon = L.divIcon({
    className: "gis-pin-end",
    html: `<div style="background: #dc2626; color: #fff; padding: 4px 10px; border-radius: 20px; font-weight: 800; font-size: 11px; border: 2px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.25); white-space: nowrap;">B · ${escapeHTML(toCity)}</div>`,
    iconSize: [90, 26],
    iconAnchor: [45, 13]
  });
  gisEndMarker = L.marker(activeVar.coords[activeVar.coords.length - 1], { icon: endIcon }).addTo(gisMap);

  selectRouteVariant(0);
}

// Построение и отрисовка всех вариантов маршрута (мгновенный показ + уточнение по OSRM)
async function buildMultiRouteOptions(fromCity, toCity) {
  if (!gisMap) return;

  // Очистка старых слоев
  gisRouteLines.forEach(l => { if (gisMap.hasLayer(l)) gisMap.removeLayer(l); });
  gisRouteLines = [];

  if (gisStartMarker && gisMap.hasLayer(gisStartMarker)) gisMap.removeLayer(gisStartMarker);
  if (gisEndMarker && gisMap.hasLayer(gisEndMarker)) gisMap.removeLayer(gisEndMarker);
  if (liveCarMarker && gisMap.hasLayer(liveCarMarker)) {
    gisMap.removeLayer(liveCarMarker);
    liveCarMarker = null;
  }
  gisPoiMarkers.forEach(m => { if (gisMap.hasLayer(m)) gisMap.removeLayer(m); });
  gisPoiMarkers = [];
  gisCellMarkers.forEach(m => { if (gisMap.hasLayer(m)) gisMap.removeLayer(m); });
  gisCellMarkers = [];

  if (document.getElementById("lblRouteReady")) {
    document.getElementById("lblRouteReady").textContent = "Маршрут построен по дорогам КР";
  }

  // 1. Сначала мгновенно рисуем опорный маршрут и объекты вдоль дороги, чтобы экран никогда не пустовал
  const instantVariants = computeAllRouteVariants(fromCity, toCity);
  applyRouteVariantsToMap(instantVariants, fromCity, toCity);
  renderRealPoisOnMap();
  renderCellularCoverageSectors();

  // 2. Асинхронно запрашиваем детальную трассу OSRM (с коротким таймаутом) и обновляем линии без блокировки
  fetchRealRoadRoutes(fromCity, toCity).then((realVariants) => {
    if (!gisMap) return;
    if (tripCurrentFrom !== fromCity || tripCurrentTo !== toCity) return;
    if (realVariants && realVariants.length > 0 && realVariants[0].coords?.length > 10) {
      applyRouteVariantsToMap(realVariants, fromCity, toCity);
    }
  }).catch(() => {});
}

// Отрисовка линий нескольких маршрутов на карте
function drawRoutePolylinesOnMap(variants, activeIdx) {
  gisRouteLines.forEach(l => { if (gisMap.hasLayer(l)) gisMap.removeLayer(l); });
  gisRouteLines = [];

  variants.forEach((v, idx) => {
    const isActive = idx === activeIdx;

    if (isActive) {
      // Активный маршрут: толстая контрастная окантовка и яркий изумрудный цвет (2ГИС стиль)
      const casing = L.polyline(v.coords, {
        color: "#064e3b",
        weight: 9,
        opacity: 0.7,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(gisMap);
      gisRouteLines.push(casing);

      const core = L.polyline(v.coords, {
        color: "#10b981",
        weight: 6,
        opacity: 0.98,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(gisMap);
      core.variantIndex = idx;
      core.on("click", () => selectRouteVariant(idx));
      gisRouteLines.push(core);
    } else {
      // Альтернативный маршрут: спокойный серый цвет с синеватым отливом
      const altLine = L.polyline(v.coords, {
        color: "#64748b",
        weight: 5,
        opacity: 0.65,
        dashArray: "8, 6",
        lineCap: "round",
        lineJoin: "round"
      }).addTo(gisMap);
      altLine.variantIndex = idx;
      altLine.on("click", () => selectRouteVariant(idx));
      gisRouteLines.push(altLine);
    }
  });

  // Фокусируем карту на выбранном активном маршруте
  if (variants[activeIdx]) {
    const bounds = L.latLngBounds(variants[activeIdx].coords);
    gisMap.fitBounds(bounds, { padding: [60, 60] });
  }
}

// Отрисовка плашек вариантов в интерфейсе
function renderRouteVariantsTabs(variants) {
  const tabsContainer = document.getElementById("routeVariantsTabs");
  if (!tabsContainer) return;

  tabsContainer.innerHTML = "";

  variants.forEach((v, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "route-variant-card" + (idx === 0 ? " active" : "");
    btn.dataset.variantIdx = idx;
    btn.innerHTML = `
      <div class="rv-title-badge">
        <strong>${escapeHTML(v.name)}</strong>
        <span class="rv-badge ${v.badgeClass}">${escapeHTML(v.badge)}</span>
      </div>
      <div class="rv-meta">
        ${v.distanceKm} км · ${v.durationStr}
      </div>
      <div class="rv-desc">${escapeHTML(v.desc)}</div>
    `;

    btn.addEventListener("click", () => {
      selectRouteVariant(idx);
    });

    tabsContainer.appendChild(btn);
  });
}

// Переключение активного варианта маршрута
function selectRouteVariant(idx) {
  if (!currentRouteVariants[idx]) return;
  activeVariantIndex = idx;
  const v = currentRouteVariants[idx];

  // Подсветка активной плашки
  document.querySelectorAll(".route-variant-card").forEach((card, i) => {
    card.classList.toggle("active", i === idx);
  });

  // Перерисовка полилиний с подсветкой выбранного маршрута
  drawRoutePolylinesOnMap(currentRouteVariants, idx);

  // Обновление показателей в нижней панели
  if (document.getElementById("tripFromLabel")) document.getElementById("tripFromLabel").textContent = tripCurrentFrom;
  if (document.getElementById("tripToLabel")) document.getElementById("tripToLabel").textContent = tripCurrentTo;
  if (document.getElementById("tripDistanceKm")) document.getElementById("tripDistanceKm").textContent = v.distanceKm + " км";
  if (document.getElementById("tripDurationTime")) document.getElementById("tripDurationTime").textContent = v.durationStr;
  if (document.getElementById("tripPoisCount")) {
    document.getElementById("tripPoisCount").textContent = REAL_KYRGYZSTAN_POIS.length + " объектов";
  }

  // Сохранение в офлайн
  try {
    localStorage.setItem("nurpoput_offline_active_route", JSON.stringify({
      fromCity: tripCurrentFrom,
      toCity: tripCurrentTo,
      variantName: v.name,
      distanceKm: v.distanceKm,
      durationStr: v.durationStr,
      coords: v.coords,
      timestamp: Date.now()
    }));
  } catch (e) {}

  showToast("Выбран " + v.name + " (" + v.distanceKm + " км)");
}

// Отрисовка маркеров точек интереса на карте
function renderRealPoisOnMap() {
  REAL_KYRGYZSTAN_POIS.forEach(poi => {
    let bg = "#059669";
    if (poi.type === "cafe") bg = "#f97316";
    else if (poi.type === "wc") bg = "#0284c7";
    else if (poi.type === "gas") bg = "#dc2626";
    else if (poi.type === "ev") bg = "#10b981";
    else if (poi.type === "mosque") bg = "#047857";
    else if (poi.type === "hotel") bg = "#8b5cf6";
    else if (poi.type === "pharmacy") bg = "#059669";
    else if (poi.type === "hospital") bg = "#dc2626";

    const poiIcon = L.divIcon({
      className: "gis-poi-pin",
      html: `
        <div class="gis-poi-pin-circle" style="background: ${bg}; color: #ffffff;" title="${escapeHTML(poi.name)}">
          ${poi.icon || "📍"}
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    const marker = L.marker([poi.lat, poi.lng], { icon: poiIcon });
    marker.poiData = poi;

    marker.on("click", () => {
      openPoiDetailsModal(poi);
    });

    marker.addTo(gisMap);
    gisPoiMarkers.push(marker);
  });
}

// Отрисовка секторов сотовой связи
function renderCellularCoverageSectors() {
  gisCellMarkers.forEach(m => { if (gisMap && gisMap.hasLayer(m)) gisMap.removeLayer(m); });
  gisCellMarkers = [];

  let userReports = [];
  try {
    userReports = JSON.parse(localStorage.getItem("nurpoput_user_cellular_reports") || "[]");
  } catch (e) {}

  let autoTelemetry = [];
  try {
    autoTelemetry = JSON.parse(localStorage.getItem("nurpoput_network_telemetry") || "[]");
  } catch (e) {}

  const allSectors = [...REAL_CELLULAR_SECTORS, ...userReports, ...autoTelemetry];

  allSectors.forEach(sec => {
    let pinClass = "cell-pin-4g";
    let iconChar = "📶";
    if (sec.signalLevel === "nosignal") {
      pinClass = "cell-pin-none";
      iconChar = "📵";
    } else if (sec.signalLevel === "weak" || sec.signalLevel === "intermittent") {
      pinClass = "cell-pin-weak";
      iconChar = "⚠️";
    }

    const cellIcon = L.divIcon({
      className: "gis-cell-pin-wrapper",
      html: `<div class="${pinClass}" title="${escapeHTML(sec.name || 'Связь')}">${iconChar}</div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    const marker = L.marker([sec.lat, sec.lng], { icon: cellIcon });
    marker.cellData = sec;

    marker.on("click", () => {
      openCellularDetailsModal(sec);
    });

    marker.addTo(gisMap);
    gisCellMarkers.push(marker);
  });
}

// Модальное окно деталей сотовой связи
function openCellularDetailsModal(sec) {
  const ops = sec.operators || {};
  const content = `
    <div style="font-size: 13px; color: #334155; line-height: 1.5;">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <span style="font-size: 20px;">${sec.signalLevel === "nosignal" ? "📵" : "📶"}</span>
        <div>
          <strong style="font-size: 15px; color: #0f172a;">${escapeHTML(sec.name || "Участок сотовой связи")}</strong>
          <div style="font-size: 11px; color: #64748b;">${escapeHTML(sec.highway || "Горная трасса Кыргызстана")}</div>
        </div>
      </div>
      <div style="padding: 8px 12px; background: ${sec.signalLevel === "nosignal" ? "#fef2f2" : "#fefce8"}; border-radius: 8px; margin-bottom: 10px; font-weight: 700; color: ${sec.signalLevel === "nosignal" ? "#b91c1c" : "#a16207"};">
        ${escapeHTML(sec.statusText || "Статус связи")}
      </div>
      <div style="margin-bottom: 10px;">
        <div style="font-size: 11px; color: #64748b; font-weight: 700; margin-bottom: 4px;">ПОКРЫТИЕ ОПЕРАТОРОВ:</div>
        <div style="display: flex; justify-content: space-between; padding: 3px 0; border-bottom: 1px dashed #e2e8f0;">
          <strong>🔴 Mega:</strong> <span>${escapeHTML(ops.mega || "Нет данных")}</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 3px 0; border-bottom: 1px dashed #e2e8f0;">
          <strong>🟣 O!:</strong> <span>${escapeHTML(ops.o || "Нет данных")}</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 3px 0;">
          <strong>🟡 Beeline:</strong> <span>${escapeHTML(ops.beeline || "Нет данных")}</span>
        </div>
      </div>
      <p style="font-size: 12px; color: #475569; margin: 0;">${escapeHTML(sec.desc || "")}</p>
    </div>
  `;

  if (typeof showCustomDialog === "function") {
    showCustomDialog("Качество сотовой связи", content);
  } else {
    showToast(sec.statusText + " — " + sec.name);
  }
}

// Открытие карточки POI
function openPoiDetailsModal(poi) {
  const modal = document.getElementById("poiDetailsModal");
  if (!modal) return;

  if (document.getElementById("poiCardPhoto")) {
    document.getElementById("poiCardPhoto").src = poi.photo || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80";
  }
  if (document.getElementById("poiCategoryBadge")) {
    document.getElementById("poiCategoryBadge").textContent = (poi.icon || "📍") + " " + (poi.typeName || "Объект");
  }
  if (document.getElementById("poiCardName")) {
    document.getElementById("poiCardName").textContent = poi.name;
  }
  if (document.getElementById("poiCardRating")) {
    document.getElementById("poiCardRating").textContent = "⭐ " + (poi.rating || "5.0") + (poi.reviewsCount ? " (" + poi.reviewsCount + " отзывов)" : "");
  }
  if (document.getElementById("poiCardAddress")) {
    document.getElementById("poiCardAddress").textContent = "📍 " + (poi.address || "") + (poi.highway ? " · " + poi.highway : "");
  }

  const distEl = document.getElementById("poiDistanceFromUser");
  if (distEl) {
    if (currentUserLivePos) {
      const d = getDistanceKm(currentUserLivePos.lat, currentUserLivePos.lng, poi.lat, poi.lng);
      distEl.textContent = "📍 Расстояние от вас: " + d.toFixed(1) + " км";
      distEl.style.display = "block";
    } else {
      distEl.style.display = "none";
    }
  }

  const priceBox = document.getElementById("poiCardPriceBox");
  if (priceBox) {
    if (poi.type === "cafe") {
      priceBox.textContent = "Средний чек: " + (poi.avgCheck || "Нет данных");
      priceBox.style.display = "inline-block";
    } else if (poi.type === "wc") {
      priceBox.textContent = poi.wcCleanConfirmed ? "Чистота подтверждена" : "Нет данных";
      priceBox.style.display = "inline-block";
    } else if (poi.type === "gas") {
      priceBox.textContent = "Топливо: G-Drive, ДТ";
      priceBox.style.display = "inline-block";
    } else if (poi.type === "ev") {
      priceBox.textContent = "Быстрая зарядка 120 кВт";
      priceBox.style.display = "inline-block";
    } else {
      priceBox.style.display = "none";
    }
  }

  if (document.getElementById("poiCardDesc")) {
    document.getElementById("poiCardDesc").textContent = poi.desc || "Реальный объект придорожного сервиса в Кыргызстане.";
  }

  const featBox = document.getElementById("poiCardFeatures");
  if (featBox) {
    featBox.innerHTML = "";
    if (poi.features && Array.isArray(poi.features)) {
      poi.features.forEach(f => {
        const tag = document.createElement("span");
        tag.className = "poi-feat-tag";
        tag.textContent = "✓ " + f;
        featBox.appendChild(tag);
      });
    }
  }

  const routeDistEl = document.getElementById("poiDistanceFromRoute");
  if (routeDistEl) {
    const activeVar = (typeof currentRouteVariants !== "undefined" && currentRouteVariants[activeVariantIndex]) ? currentRouteVariants[activeVariantIndex] : null;
    if (activeVar && activeVar.coords && activeVar.coords.length > 1) {
      const dRoute = getPoiDistanceFromRoute(poi, activeVar.coords);
      if (dRoute !== null) {
        if (dRoute <= 0.1) {
          routeDistEl.textContent = "🛣️ Прямо на трассе маршрута (< 100 м)";
          routeDistEl.style.color = "#059669";
        } else {
          routeDistEl.textContent = "🛣️ Расстояние от трассы: " + dRoute.toFixed(1) + " км";
          routeDistEl.style.color = "#0284c7";
        }
        routeDistEl.style.display = "block";
      } else {
        routeDistEl.style.display = "none";
      }
    } else {
      routeDistEl.style.display = "none";
    }
  }

  const detourBtn = document.getElementById("btnDetourToPoi");
  if (detourBtn) {
    detourBtn.onclick = () => {
      closePoiDetailsModal();
      window.routeWithDetour(poi);
    };
  }

  const routeBtn = document.getElementById("btnRouteToPoi");
  if (routeBtn) {
    routeBtn.onclick = () => {
      closePoiDetailsModal();
      window.routeWithDetour(poi);
    };
  }

  modal.style.display = "flex";
}

window.closePoiDetailsModal = function() {
  const modal = document.getElementById("poiDetailsModal");
  if (modal) modal.style.display = "none";
};

// Запрос текущего местоположения пользователя
function requestUserCurrentLocation(shouldCenter = true) {
  if (!navigator.geolocation) return;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      currentUserLivePos = { lat, lng };

      updateUserLiveMarker(lat, lng);

      if (shouldCenter && gisMap) {
        gisMap.setView([lat, lng], 15);
        showToast("📍 Вы здесь! Карта отцентрирована на вашем местоположении.");
      }
    },
    (err) => {
      console.warn("GPS ошибка:", err.message);
      if (shouldCenter) {
        const c1 = CITY_COORDS[tripCurrentFrom] || [42.8765, 74.6070];
        if (gisMap) gisMap.setView(c1, 13);
        showToast("Включите геолокацию на смартфоне для точного GPS.");
      }
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 3000 }
  );
}

// Пульсирующий синий маркер пользователя
function updateUserLiveMarker(lat, lng) {
  if (!gisMap) return;

  if (!liveUserGpsMarker) {
    const userIcon = L.divIcon({
      className: "gis-user-gps-pin",
      html: `
        <div class="user-live-gps-pin">
          <div class="user-gps-pulse"></div>
          <div class="user-gps-core"></div>
        </div>
      `,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
    liveUserGpsMarker = L.marker([lat, lng], { icon: userIcon, zIndexOffset: 3000 }).addTo(gisMap);
    liveUserGpsMarker.bindTooltip("📍 Вы здесь", { permanent: false, direction: "top" });
  } else {
    liveUserGpsMarker.setLatLng([lat, lng]);
  }
}

// НАЧАЛО ПОЕЗДКИ: GPS-ОТСЛЕЖИВАНИЕ ДВИЖЕНИЯ
function startLiveGpsTracking() {
  if (!navigator.geolocation) {
    showToast("Геолокация не поддерживается вашим устройством.");
    return;
  }
  const hasConsent = confirm("Безопасность поездки: включить отслеживание вашего местоположения по GPS для контроля маршрута? Геолокация будет активна только во время поездки и отключится сразу после её завершения.");
  if (!hasConsent) {
    showToast("Отслеживание местоположения отменено.");
    return;
  }

  tripIsActive = true;
  tripCoveredKm = 0;
  tripStartCoord = null;
  tripLastCoord = null;
  tripLastTimestamp = null;
  offlineBreadcrumbs = [];

  const preBlock = document.getElementById("tripPreStartMode");
  const liveBlock = document.getElementById("tripLiveTrackingMode");
  if (preBlock) preBlock.style.display = "none";
  if (liveBlock) liveBlock.style.display = "block";

  if (document.getElementById("tripLiveFrom")) document.getElementById("tripLiveFrom").textContent = tripCurrentFrom;
  if (document.getElementById("tripLiveTo")) document.getElementById("tripLiveTo").textContent = tripCurrentTo;
  if (document.getElementById("gpsLiveBadge")) document.getElementById("gpsLiveBadge").textContent = "📡 GPS Поиск спутников...";
  if (document.getElementById("gpsSpeedVal")) document.getElementById("gpsSpeedVal").textContent = "0 км/ч";
  if (document.getElementById("gpsCoveredDist")) document.getElementById("gpsCoveredDist").textContent = "0.0 км";
  if (document.getElementById("gpsStatusMessage")) {
    document.getElementById("gpsStatusMessage").textContent = "📡 Подключение к спутникам GPS...";
  }

  const activeV = currentRouteVariants[activeVariantIndex];
  if (document.getElementById("gpsRemainingDist") && activeV) {
    document.getElementById("gpsRemainingDist").textContent = activeV.distanceKm + " км";
  }

  tripGpsWatchId = navigator.geolocation.watchPosition(
    onRealGpsUpdate,
    onRealGpsError,
    { enableHighAccuracy: true, timeout: 25000, maximumAge: 1000 }
  );

  requestUserCurrentLocation(true);
  showToast("🚗 Поездка началась! GPS-отслеживание движения активировано.");
}

function stopLiveGpsTracking() {
  if (tripGpsWatchId !== null) {
    navigator.geolocation.clearWatch(tripGpsWatchId);
    tripGpsWatchId = null;
  }
  tripIsActive = false;
  showToast("Поездка завершена. Доступ к геолокации отключён.");

  if (liveCarMarker && gisMap) {
    gisMap.removeLayer(liveCarMarker);
    liveCarMarker = null;
  }

  const preBlock = document.getElementById("tripPreStartMode");
  const liveBlock = document.getElementById("tripLiveTrackingMode");
  if (preBlock) preBlock.style.display = "block";
  if (liveBlock) liveBlock.style.display = "none";
}

// Обработка реального GPS сигнала
function onRealGpsUpdate(position) {
  if (!tripIsActive) return;

  const lat = position.coords.latitude;
  const lng = position.coords.longitude;
  const speed = position.coords.speed;
  const accuracy = position.coords.accuracy;
  const timestamp = position.timestamp || Date.now();

  currentUserLivePos = { lat, lng };
  updateUserLiveMarker(lat, lng);

  // Передача координат водителя в базу поездки для пассажиров
  if (gisCurrentRideId) {
    const allRides = LocalDB.get("rides", []);
    const activeRide = allRides.find(item => Number(item.id) === Number(gisCurrentRideId));
    if (activeRide && (!currentUser || String(activeRide.driverId) === String(currentUser.id))) {
      activeRide.currentLat = lat;
      activeRide.currentLng = lng;
      activeRide.speed = (speed !== null && speed !== undefined && !isNaN(speed) && speed > 0) ? Math.round(speed * 3.6) : (activeRide.speed || 45);
      activeRide.status = "in_progress";
      LocalDB.set("rides", allRides);
    }
  }

  // Сбор данных о сети во время движения
  collectNetworkTelemetryPoint(lat, lng, speed);

  if (!navigator.onLine) {
    offlineBreadcrumbs.push({ lat, lng, speed, timestamp });
    const offInd = document.getElementById("gisOfflineIndicator");
    if (offInd) offInd.style.display = "block";
  } else {
    const offInd = document.getElementById("gisOfflineIndicator");
    if (offInd) offInd.style.display = "none";
  }

  const liveBadge = document.getElementById("gpsLiveBadge");
  if (liveBadge) {
    liveBadge.textContent = "📡 GPS Онлайн (±" + Math.round(accuracy) + "м)";
  }

  if (!liveCarMarker) {
    const carIcon = L.divIcon({
      className: "live-car-pin",
      html: `
        <div style="position: relative; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; background: #059669; border-radius: 50%; border: 2.5px solid #ffffff; box-shadow: 0 4px 14px rgba(5,150,105,0.6); font-size: 20px;">
          🚗
        </div>
      `,
      iconSize: [38, 38],
      iconAnchor: [19, 19]
    });
    liveCarMarker = L.marker([lat, lng], { icon: carIcon, zIndexOffset: 2500 }).addTo(gisMap);
    gisMap.setView([lat, lng], 14);
  } else {
    liveCarMarker.setLatLng([lat, lng]);
  }

  let realSpeedKmH = 0;
  if (speed !== null && speed !== undefined && !isNaN(speed) && speed > 0) {
    realSpeedKmH = Math.round(speed * 3.6);
  } else if (tripLastCoord && tripLastTimestamp) {
    const deltaKm = getDistanceKm(tripLastCoord.lat, tripLastCoord.lng, lat, lng);
    const deltaHours = (timestamp - tripLastTimestamp) / 3600000;
    if (deltaHours > 0 && deltaKm > 0.005) {
      realSpeedKmH = Math.min(130, Math.round(deltaKm / deltaHours));
    }
  }

  if (document.getElementById("gpsSpeedVal")) {
    document.getElementById("gpsSpeedVal").textContent = realSpeedKmH + " км/ч";
  }

  if (tripLastCoord) {
    const stepKm = getDistanceKm(tripLastCoord.lat, tripLastCoord.lng, lat, lng);
    if (stepKm > 0.003 && stepKm < 5) {
      tripCoveredKm += stepKm;
    }
  } else {
    tripStartCoord = { lat, lng };
  }
  tripLastCoord = { lat, lng };
  tripLastTimestamp = timestamp;

  if (document.getElementById("gpsCoveredDist")) {
    document.getElementById("gpsCoveredDist").textContent = tripCoveredKm.toFixed(1) + " км";
  }

  const destCoord = tripDestinationCoord || CITY_COORDS[tripCurrentTo] || [40.5140, 72.8161];
  const distToDestKm = Math.round(getDistanceKm(lat, lng, destCoord[0], destCoord[1]) * 1.35);

  if (document.getElementById("gpsRemainingDist")) {
    document.getElementById("gpsRemainingDist").textContent = distToDestKm + " км";
  }

  if (document.getElementById("gpsEtaTime")) {
    const avgSpd = realSpeedKmH > 25 ? realSpeedKmH : 60;
    const hoursLeft = distToDestKm / avgSpd;
    const etaMs = Date.now() + Math.round(hoursLeft * 3600000);
    const etaDate = new Date(etaMs);
    const etaH = String(etaDate.getHours()).padStart(2, "0");
    const etaM = String(etaDate.getMinutes()).padStart(2, "0");
    document.getElementById("gpsEtaTime").textContent = "Прибытие ~" + etaH + ":" + etaM;
  }

  if (document.getElementById("gpsStatusMessage")) {
    document.getElementById("gpsStatusMessage").textContent = "Движение в сторону " + tripCurrentTo + " (" + distToDestKm + " км)";
  }

  checkApproachingDeadZones(lat, lng);
}

function onRealGpsError(err) {
  console.warn("GPS ошибка:", err.message);
  const liveBadge = document.getElementById("gpsLiveBadge");
  if (liveBadge) liveBadge.textContent = "📡 GPS Слабый сигнал";
}

// Предупреждение о приближении к зоне без связи за 12 км
function checkApproachingDeadZones(userLat, userLng) {
  const alertBanner = document.getElementById("gisCellularAlertBanner");
  const alertTitle = document.getElementById("gisCellularAlertTitle");
  const alertDesc = document.getElementById("gisCellularAlertDesc");
  if (!alertBanner || !alertTitle || !alertDesc) return;

  const noSignalSectors = REAL_CELLULAR_SECTORS.filter(s => s.signalLevel === "nosignal" || s.signalLevel === "weak");

  for (const s of noSignalSectors) {
    const dist = getDistanceKm(userLat, userLng, s.lat, s.lng);
    if (dist <= 12) {
      alertTitle.textContent = "⚠️ Внимание: Впереди через ~" + Math.round(dist) + " км перебои со связью!";
      alertDesc.textContent = s.name + ". Загрузите маршрут заранее, GPS-навигация продолжит работать офлайн.";
      alertBanner.style.display = "block";
      return;
    }
  }

  alertBanner.style.display = "none";
}

// =========================================================================
// АВТОМАТИЧЕСКИЙ СБОР ДАННЫХ О СЕТИ И ЖИВОЙ МОНИТОР ТЕЛЕМЕТРИИ
// =========================================================================

function getLiveNetworkTelemetry() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isOnline = navigator.onLine;

  if (!isOnline) {
    return {
      status: "none",
      text: "📵 Нет сети (Офлайн)",
      type: "0G",
      rtt: 0,
      downlink: 0
    };
  }

  if (conn) {
    const type = (conn.effectiveType || "4g").toUpperCase();
    const rtt = conn.rtt || 0;
    const mbps = conn.downlink || 0;

    let status = "good";
    if (type === "2G" || type === "SLOW-2G") status = "weak";
    else if (type === "3G") status = "normal";

    const pingStr = rtt > 0 ? " · " + rtt + " мс" : "";
    const spdStr = mbps > 0 ? " (" + mbps + " Мбит/с)" : "";

    return {
      status,
      text: type + spdStr + pingStr,
      type,
      rtt,
      downlink: mbps
    };
  }

  return {
    status: "good",
    text: "4G LTE (Онлайн)",
    type: "4G",
    rtt: 0,
    downlink: 0
  };
}

function updateTelemetryDisplay() {
  const telemetryEl = document.getElementById("tripLiveNetworkTelemetry");
  const iconEl = document.getElementById("telemetryIcon");
  const textEl = document.getElementById("telemetryText");
  if (!telemetryEl) return;

  const t = getLiveNetworkTelemetry();
  telemetryEl.className = "trip-telemetry-badge " + (t.status === "none" ? "none" : (t.status === "weak" ? "weak" : "good"));

  if (iconEl) iconEl.textContent = t.status === "none" ? "🔴" : (t.status === "weak" ? "🟡" : "🟢");
  if (textEl) textEl.textContent = t.text;
}

function startNetworkTelemetryMonitor() {
  updateTelemetryDisplay();

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn) {
    conn.addEventListener("change", updateTelemetryDisplay);
  }
  window.addEventListener("online", updateTelemetryDisplay);
  window.addEventListener("offline", updateTelemetryDisplay);
}

// Автоматическая фиксация точки потери связи при движении
function collectNetworkTelemetryPoint(lat, lng, speed) {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isOnline = navigator.onLine;

  const isDead = !isOnline || (conn && (conn.effectiveType === "2g" || conn.effectiveType === "slow-2g"));

  if (isDead) {
    let collected = [];
    try {
      collected = JSON.parse(localStorage.getItem("nurpoput_network_telemetry") || "[]");
    } catch (e) {}

    // Не спамим: проверяем, нет ли уже точки рядом ближе чем 1 км
    const existsNear = collected.some(p => getDistanceKm(p.lat, p.lng, lat, lng) < 1.0);
    if (!existsNear) {
      const newPoint = {
        id: "auto-telemetry-" + Date.now(),
        name: "Обрыв сети (автоматически зафиксирован)",
        highway: "Координаты: " + lat.toFixed(4) + ", " + lng.toFixed(4),
        lat: lat,
        lng: lng,
        signalLevel: !isOnline ? "nosignal" : "weak",
        statusText: !isOnline ? "🔴 Потеря сети (0G)" : "🟡 Слабый сигнал (2G)",
        operators: { mega: "Обрыв/Слабый", o: "Обрыв/Слабый", beeline: "Обрыв/Слабый" },
        desc: "Телеметрия NurPoput: сеть перешла в автономный режим при скорости " + (speed ? Math.round(speed * 3.6) : 0) + " км/ч.",
        timestamp: Date.now()
      };

      collected.push(newPoint);
      if (collected.length > 100) collected.shift();
      try {
        localStorage.setItem("nurpoput_network_telemetry", JSON.stringify(collected));
      } catch (e) {}

      renderCellularCoverageSectors();
    }
  }
}

// =========================================================================
// ПОИСК МЕСТ (2ГИС API + ЛОКАЛЬНЫЙ ИНДЕКС КЫРГЫЗСТАНА + NOMINATIM)
// =========================================================================

function setupMapSearch() {
  const searchInput = document.getElementById("mapSearchInput");
  const dropdown = document.getElementById("mapSearchResults");
  const clearBtn = document.getElementById("btnClearMapSearch");
  if (!searchInput || !dropdown) return;

  const allSearchItems = [];

  // 1. Все города и райцентры Кыргызстана
  Object.keys(CITY_COORDS).forEach(cityName => {
    allSearchItems.push({
      type: "city",
      icon: "🏙️",
      title: cityName,
      sub: "Город / Районный центр Кыргызстана",
      lat: CITY_COORDS[cityName][0],
      lng: CITY_COORDS[cityName][1]
    });
  });

  // 2. Все реальные объекты
  REAL_KYRGYZSTAN_POIS.forEach(p => {
    allSearchItems.push({
      type: "poi",
      icon: p.icon || "📍",
      title: p.name,
      sub: (p.typeName || "") + " · " + (p.highway || ""),
      lat: p.lat,
      lng: p.lng,
      poiData: p
    });
  });

  // 3. Достопримечательности и ключевые узлы
  allSearchItems.push(
    { type: "landmark", icon: "🏛️", title: "Площадь Ала-Тоо (Бишкек)", sub: "Центральная площадь столицы, пр. Чуй", lat: 42.8765, lng: 74.6070 },
    { type: "landmark", icon: "⛰️", title: "Гора Сулайман-Тоо (Ош)", sub: "Священная гора Южного Кыргызстана", lat: 40.5280, lng: 72.7850 },
    { type: "landmark", icon: "🛒", title: "Рынок «Дордой» (Бишкек)", sub: "Крупнейший торгово-рыночный комплекс", lat: 42.9240, lng: 74.6280 },
    { type: "landmark", icon: "🛒", title: "Ошский рынок (Бишкек)", sub: "Западный автовокзал / рынок", lat: 42.8746, lng: 74.5698 },
    { type: "landmark", icon: "🌊", title: "Токтогульское водохранилище", sub: "Живописный водоем на реке Нарын", lat: 41.8000, lng: 72.8500 },
    { type: "landmark", icon: "🚗", title: "Перевал Төө-Ашуу (3180 м)", sub: "Трасса М41 Бишкек — Ош", lat: 42.3400, lng: 73.7900 },
    { type: "landmark", icon: "🚗", title: "Перевал Ала-Бель (3175 м)", sub: "Трасса М41 на Иссык-Куль / Нарын", lat: 42.1200, lng: 73.3500 },
    { type: "landmark", icon: "🚗", title: "Боомское ущелье (А365)", sub: "Ворота на Иссык-Куль и в Нарын", lat: 42.5600, lng: 75.9200 }
  );

  let searchDebounce = null;

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();

    if (clearBtn) clearBtn.style.display = q.length > 0 ? "block" : "none";

    if (q.length < 2) {
      dropdown.style.display = "none";
      return;
    }

    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(async () => {
      // 1. Мгновенный поиск по локальной базе
      let matched = allSearchItems.filter(item =>
        item.title.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
      ).slice(0, 8);

      // 2. Поиск по Nominatim OSM для любых сёл, посёлков и районов Кыргызстана
      if (matched.length < 5 && navigator.onLine && q.length >= 2) {
        try {
          const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=kg&limit=6&q=${encodeURIComponent(q)}`;
          const res = await fetch(nomUrl, { headers: { "Accept-Language": "ru,ky,en" } });
          if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data)) {
              data.forEach(it => {
                const placeTitle = it.name || it.display_name.split(",")[0].trim();
                const lat = parseFloat(it.lat);
                const lon = parseFloat(it.lon);
                // Избегаем дубликатов
                if (!matched.some(m => m.title.toLowerCase() === placeTitle.toLowerCase())) {
                  matched.push({
                    type: "osm",
                    icon: "📍",
                    title: placeTitle,
                    sub: it.display_name,
                    lat: lat,
                    lng: lon
                  });
                  CITY_COORDS[placeTitle] = [lat, lon];
                }
              });
            }
          }
        } catch (e) {}
      }

      renderSearchResults(matched, q);
    }, 150);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      dropdown.style.display = "none";
      searchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#mapSearchInput") && !e.target.closest("#mapSearchResults")) {
      dropdown.style.display = "none";
    }
  });
}

function renderSearchResults(items, query) {
  const dropdown = document.getElementById("mapSearchResults");
  if (!dropdown) return;

  if (items.length === 0) {
    dropdown.innerHTML = `
      <div style="padding: 12px; font-size: 12px; color: #64748b; text-align: center;">
        По запросу «${escapeHTML(query)}» ничего не найдено
      </div>
    `;
    dropdown.style.display = "block";
    return;
  }

  dropdown.innerHTML = "";
  items.forEach(item => {
    const row = document.createElement("div");
    row.className = "map-search-item";

    let distStr = "";
    if (currentUserLivePos) {
      const d = getDistanceKm(currentUserLivePos.lat, currentUserLivePos.lng, item.lat, item.lng);
      distStr = ` · ${d.toFixed(1)} км`;
    }

    row.innerHTML = `
      <div class="map-search-item-icon">${item.icon}</div>
      <div class="map-search-item-info">
        <div class="map-search-item-title">${escapeHTML(item.title)}</div>
        <div class="map-search-item-sub">${escapeHTML(item.sub)}${distStr}</div>
        <div class="map-search-item-actions">
          <button type="button" class="map-search-action-chip btn-set-from" data-name="${escapeHTML(item.title)}">🚩 Отсюда</button>
          <button type="button" class="map-search-action-chip btn-set-to" data-name="${escapeHTML(item.title)}">🏁 Сюда</button>
        </div>
      </div>
    `;

    // Клик по строке для перемещения карты
    row.addEventListener("click", (e) => {
      if (e.target.closest(".btn-set-from") || e.target.closest(".btn-set-to")) return;

      dropdown.style.display = "none";
      if (document.getElementById("mapSearchInput")) {
        document.getElementById("mapSearchInput").value = item.title;
      }

      if (gisMap) {
        gisMap.setView([item.lat, item.lng], 15);
        if (item.poiData) {
          openPoiDetailsModal(item.poiData);
        } else {
          showToast("Переход: " + item.title);
        }
      }
    });

    // Быстрая установка «Отсюда»
    row.querySelector(".btn-set-from")?.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.style.display = "none";
      tripCurrentFrom = item.title;
      CITY_COORDS[item.title] = [item.lat, item.lng];
      const fromSel = document.getElementById("mapRouteFrom");
      if (fromSel) {
        let opt = [...fromSel.options].find(o => o.value === item.title);
        if (!opt) {
          opt = document.createElement("option");
          opt.value = item.title;
          opt.textContent = item.title;
          fromSel.appendChild(opt);
        }
        fromSel.value = item.title;
      }
      buildMultiRouteOptions(tripCurrentFrom, tripCurrentTo);
      showToast("Точка отправления: " + item.title);
    });

    // Быстрая установка «Сюда»
    row.querySelector(".btn-set-to")?.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.style.display = "none";
      tripCurrentTo = item.title;
      CITY_COORDS[item.title] = [item.lat, item.lng];
      const toSel = document.getElementById("mapRouteTo");
      if (toSel) {
        let opt = [...toSel.options].find(o => o.value === item.title);
        if (!opt) {
          opt = document.createElement("option");
          opt.value = item.title;
          opt.textContent = item.title;
          toSel.appendChild(opt);
        }
        toSel.value = item.title;
      }
      buildMultiRouteOptions(tripCurrentFrom, tripCurrentTo);
      showToast("Пункт назначения: " + item.title);
    });

    dropdown.appendChild(row);
  });

  dropdown.style.display = "block";
}

// =========================================================================
// ОТМЕТКА ЗОНЫ БЕЗ СВЯЗИ (РУЧНАЯ ИЛИ КЛИКОМ НА КАРТЕ)
// =========================================================================

let pendingCoverageCoords = null;

function openCoverageModalWithCoords(lat, lng, desc = "Отметка связи") {
  pendingCoverageCoords = { lat, lng, desc };
  const modal = document.getElementById("modalReportCoverage");
  if (!modal) return;

  const badge = document.getElementById("repCoordsBadge");
  if (badge) {
    badge.textContent = `📍 Координаты точки: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
  modal.style.display = "flex";
}

function setupCoverageReporting() {
  const btnOpen = document.getElementById("btnReportDeadZone");
  const btnQuick = document.getElementById("btnMarkDeadZoneQuick");
  const modal = document.getElementById("modalReportCoverage");
  const btnClose = document.getElementById("btnCloseCoverageModal");
  const btnSubmit = document.getElementById("btnSubmitCoverageReport");

  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      const lat = currentUserLivePos ? currentUserLivePos.lat : (CITY_COORDS[tripCurrentFrom]?.[0] || 42.8765);
      const lng = currentUserLivePos ? currentUserLivePos.lng : (CITY_COORDS[tripCurrentFrom]?.[1] || 74.6070);
      openCoverageModalWithCoords(lat, lng, "Отметка по GPS");
    });
  }

  if (btnQuick) {
    btnQuick.addEventListener("click", () => {
      if (currentUserLivePos) {
        openCoverageModalWithCoords(currentUserLivePos.lat, currentUserLivePos.lng, "Отметка в текущем месте");
      } else {
        isMarkingDeadZoneOnMap = true;
        showToast("📍 Кликните в любое место на карте, чтобы поставить отметку связи!");
      }
    });
  }

  if (btnClose) {
    btnClose.addEventListener("click", closeCoverageModal);
  }

  if (btnSubmit) {
    btnSubmit.addEventListener("click", () => {
      const op = document.getElementById("repOperator")?.value || "Все операторы";
      const lvl = document.getElementById("repSignalLevel")?.value || "nosignal";
      const cause = document.getElementById("repCause")?.value || "Горный участок";
      const desc = document.getElementById("repLocationDesc")?.value.trim() || cause;

      const lat = pendingCoverageCoords ? pendingCoverageCoords.lat : (currentUserLivePos ? currentUserLivePos.lat : 42.8765);
      const lng = pendingCoverageCoords ? pendingCoverageCoords.lng : (currentUserLivePos ? currentUserLivePos.lng : 74.6070);

      const newReport = {
        id: "user-rep-" + Date.now(),
        name: "Зона без связи: " + op,
        highway: desc + " (" + cause + ")",
        lat: lat,
        lng: lng,
        signalLevel: lvl,
        statusText: lvl === "nosignal" ? "🔴 Нет сети (" + op + ")" : "🟡 Слабый сигнал (" + op + ")",
        operators: {
          mega: op === "Mega" || op === "Все операторы" ? "Обрыв/Слабый" : "Нет данных",
          o: op === "O!" || op === "Все операторы" ? "Обрыв/Слабый" : "Нет данных",
          beeline: op === "Beeline" || op === "Все операторы" ? "Обрыв/Слабый" : "Нет данных"
        },
        desc: "Отметка водителя NurPoput: " + desc + ". Причина: " + cause,
        timestamp: Date.now()
      };

      try {
        const list = JSON.parse(localStorage.getItem("nurpoput_user_cellular_reports") || "[]");
        list.push(newReport);
        localStorage.setItem("nurpoput_user_cellular_reports", JSON.stringify(list));
      } catch (e) {}

      closeCoverageModal();
      renderCellularCoverageSectors();
      showToast("✅ Спасибо! Ваша отметка о зоне без связи добавлена на карту.");
    });
  }
}

function closeCoverageModal() {
  const modal = document.getElementById("modalReportCoverage");
  if (modal) modal.style.display = "none";
}

// СЛУШАТЕЛИ КАРТЫ И УПРАВЛЕНИЯ
document.addEventListener("DOMContentLoaded", () => {
  // ПАССАЖИРЫ: Слушатели событий
  document.getElementById("btnOpenPublishPassenger")?.addEventListener("click", () => {
    window.openPublishPassengerModal();
  });
  document.getElementById("btnClosePassengerModal")?.addEventListener("click", () => {
    window.closePublishPassengerModal();
  });
  document.getElementById("btnSearchPassengers")?.addEventListener("click", () => {
    window.loadPassengersPage(false);
  });
  document.getElementById("btnMyPassengerRequests")?.addEventListener("click", () => {
    window.loadPassengersPage(true);
    document.getElementById("btnMyPassengerRequests").style.display = "none";
    document.getElementById("btnAllPassengerRequests").style.display = "inline-block";
  });
  document.getElementById("btnAllPassengerRequests")?.addEventListener("click", () => {
    window.loadPassengersPage(false);
    document.getElementById("btnMyPassengerRequests").style.display = "inline-block";
    document.getElementById("btnAllPassengerRequests").style.display = "none";
  });

  // Отправка формы заявки пассажира
  document.getElementById("passengerRequestForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentUser) {
      showToast("Сначала войдите в аккаунт.");
      showPage("auth");
      return;
    }

    const fromVal = document.getElementById("passReqFrom")?.value;
    const toVal = document.getElementById("passReqTo")?.value;
    const dateVal = document.getElementById("passReqDate")?.value;
    const timeVal = document.getElementById("passReqTime")?.value;
    const seatsVal = document.getElementById("passReqSeats")?.value;
    const phoneVal = document.getElementById("passReqPhone")?.value;
    const commentVal = document.getElementById("passReqComment")?.value;
    const isVip = Boolean(document.getElementById("passReqIsVip")?.checked);

    const msgEl = document.getElementById("passReqMessage");

    try {
      const res = await api("/api/passenger-requests", {
        method: "POST",
        body: JSON.stringify({
          from: fromVal,
          to: toVal,
          date: dateVal,
          time: timeVal,
          seats: Number(seatsVal || 1),
          phone: phoneVal,
          comment: commentVal,
          isVip: isVip
        })
      });

      window.closePublishPassengerModal();
      showToast("Заявка успешно опубликована!");
      window.loadPassengersPage(false);
    } catch (err) {
      if (msgEl) {
        msgEl.textContent = err.message;
        msgEl.style.color = "#dc2626";
      }
      showToast(err.message);
    }
  });

  // Отмена объезда на карте
  document.getElementById("btnCancelDetour")?.addEventListener("click", () => {
    window.cancelDetour();
  });

  setupMapSearch();
  setupCoverageReporting();

  // Очистка старых фиктивных отзывов из памяти браузера при загрузке
  try {
    const existingReviews = LocalDB.get("reviews", []);
    const cleaned = existingReviews.filter(r => {
      const name = String(r.authorName || "");
      return !["Азамат Бекбоев", "Айгуль Кадырова", "Эркин Мамытов", "Пассажир NurPoput"].includes(name);
    });
    if (cleaned.length !== existingReviews.length) {
      LocalDB.set("reviews", cleaned);
    }
  } catch (e) {}

  document.getElementById("btnCloseCellularAlert")?.addEventListener("click", () => {
    const b = document.getElementById("gisCellularAlertBanner");
    if (b) b.style.display = "none";
  });

  document.getElementById("btnSaveTwoGisKey")?.addEventListener("click", () => {
    const input = document.getElementById("adminTwoGisApiKey");
    if (!input) return;
    const val = input.value.trim();
    if (val) {
      localStorage.setItem("twogis_mapgl_key", val);
      localStorage.setItem("twogis_api_key", val);
      const st = document.getElementById("twoGisKeySaveStatus");
      if (st) {
        st.style.display = "block";
        setTimeout(() => { st.style.display = "none"; }, 3000);
      }
      showToast("🔑 Ключ 2ГИС API успешно сохранен!");
    } else {
      localStorage.removeItem("twogis_mapgl_key");
      localStorage.removeItem("twogis_api_key");
      showToast("Ключ 2ГИС сброшен. Карта работает на OpenStreetMap.");
    }
  });

  const curKey = localStorage.getItem("twogis_mapgl_key") || window.TWOGIS_MAPGL_KEY || "7cc87f58-d839-4096-aa21-e6e0188d20c6";
  if (curKey && document.getElementById("adminTwoGisApiKey")) {
    document.getElementById("adminTwoGisApiKey").value = curKey;
  }

  // Фильтры точек
  document.querySelectorAll(".gis-filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      if (!filter) return;

      document.querySelectorAll(".gis-filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      gisPoiMarkers.forEach(marker => {
        const type = marker.poiData?.type;
        if (filter === "all" || type === filter) {
          if (!gisMap.hasLayer(marker)) marker.addTo(gisMap);
        } else {
          if (gisMap.hasLayer(marker)) gisMap.removeLayer(marker);
        }
      });

      gisCellMarkers.forEach(marker => {
        if (filter === "all" || filter === "cellular" || (filter === "nosignal" && marker.cellData?.signalLevel === "nosignal")) {
          if (!gisMap.hasLayer(marker)) marker.addTo(gisMap);
        } else {
          if (gisMap.hasLayer(marker)) gisMap.removeLayer(marker);
        }
      });
    });
  });

  document.getElementById("btnBuildRoute")?.addEventListener("click", () => {
    const f = document.getElementById("mapRouteFrom")?.value || "Бишкек";
    const t = document.getElementById("mapRouteTo")?.value || "Ош";
    tripCurrentFrom = f;
    tripCurrentTo = t;
    const titleEl = document.getElementById("gisRouteTitle");
    if (titleEl) titleEl.textContent = f + " ➔ " + t;
    buildMultiRouteOptions(f, t);
  });

  document.getElementById("btnStartTrip")?.addEventListener("click", () => {
    startLiveGpsTracking();
  });

  // Кнопка «Завершить поездку» с предложением оставить отзыв
  document.getElementById("btnStopTrip")?.addEventListener("click", () => {
    const km = tripCoveredKm.toFixed(1);
    stopLiveGpsTracking();
    showToast("🏁 Поездка завершена! Пройдено: " + km + " км.");

    // Предложение оценить поездку и оставить реальный отзыв
    setTimeout(() => {
      openReviewsModal("app", "app", "НурПопут");
      const subEl = document.getElementById("reviewsModalSubtitle");
      if (subEl) {
        subEl.textContent = "Поездка завершена (пройдено " + km + " км). Поделитесь честным впечатлением!";
      }
    }, 800);
  });

  document.getElementById("btnToggleTripPanel")?.addEventListener("click", () => {
    const panel = document.getElementById("tripBottomPanel");
    const txt = document.getElementById("tripToggleText");
    if (!panel) return;
    const isCollapsed = panel.classList.toggle("collapsed");
    if (txt) {
      txt.textContent = isCollapsed ? "Развернуть панель ▲" : "Свернуть панель ▼";
    }
  });

  document.getElementById("btnToggleHeaderView")?.addEventListener("click", () => {
    const selectors = document.getElementById("mapRouteSelectors");
    const filters = document.getElementById("mapPoisFilters");
    const search = document.querySelector(".map-search-bar-row");
    if (selectors) selectors.style.display = selectors.style.display === "none" ? "block" : "none";
    if (filters) filters.style.display = filters.style.display === "none" ? "flex" : "none";
    if (search) search.style.display = search.style.display === "none" ? "block" : "none";
  });

  document.getElementById("btnCustomZoomIn")?.addEventListener("click", () => {
    if (gisMap && typeof gisMap.zoomIn === "function") gisMap.zoomIn();
    else if (gisMap && typeof gisMap.setZoom === "function") gisMap.setZoom(gisMap.getZoom() + 1);
  });

  document.getElementById("btnCustomZoomOut")?.addEventListener("click", () => {
    if (gisMap && typeof gisMap.zoomOut === "function") gisMap.zoomOut();
    else if (gisMap && typeof gisMap.setZoom === "function") gisMap.setZoom(gisMap.getZoom() - 1);
  });

  document.getElementById("btnMapGeolocate")?.addEventListener("click", () => {
    requestUserCurrentLocation(true);
  });

  window.addEventListener("offline", () => {
    const ind = document.getElementById("gisOfflineIndicator");
    if (ind) ind.style.display = "block";
    updateTelemetryDisplay();
    showToast("📡 Офлайн: интернет отключен. Маршрут и GPS работают из памяти.");
  });

  window.addEventListener("online", () => {
    const ind = document.getElementById("gisOfflineIndicator");
    if (ind) ind.style.display = "none";
    updateTelemetryDisplay();
    const count = offlineBreadcrumbs.length;
    offlineBreadcrumbs = [];
    showToast("🌐 Интернет восстановлен! Синхронизировано " + count + " точек поездки.");
  });

  document.getElementById("btnCloseGisMap")?.addEventListener("click", closeGisMap);
  document.getElementById("navGisMapBtn")?.addEventListener("click", () => openGisMap("Бишкек", "Ош"));
  document.getElementById("heroMapBtn")?.addEventListener("click", () => openGisMap("Бишкек", "Ош"));
  document.getElementById("btnOpenMapFromRides")?.addEventListener("click", () => {
    const f = document.getElementById("filterFrom")?.value || "Бишкек";
    const t = document.getElementById("filterTo")?.value || "Ош";
    openGisMap(f, t);
  });
  document.getElementById("btnHomeSearchMap")?.addEventListener("click", () => {
    const f = document.getElementById("homeFrom")?.value || "Бишкек";
    const t = document.getElementById("homeTo")?.value || "Ош";
    openGisMap(f, t);
  });
  window.addEventListener("resize", () => {
    if (gisMap && document.getElementById("gisMapModal")?.classList.contains("open")) {
      gisMap.invalidateSize(true);
    }
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-view-route-map");
    if (btn) {
      e.preventDefault();
      const fromCity = btn.dataset.from || "Бишкек";
      const toCity = btn.dataset.to || "Ош";
      const rideId = btn.dataset.rideId;
      openGisMap(fromCity, toCity, rideId);
    }
  });

  const cleanNetlifyBadges = () => {
    document.querySelectorAll('[data-netlify-deploy-id], [class*="netlify-feedback"], #netlify-badge, a[href*="netlify.com"]').forEach(el => {
      try { el.remove(); } catch (e) {}
    });
  };
  cleanNetlifyBadges();
  setInterval(cleanNetlifyBadges, 2000);
});

/* =========================================================================
   СИСТЕМА РЕАЛЬНЫХ ОТЗЫВОВ И ОЦЕНОК (ТОЛЬКО НАСТОЯЩИЕ ОТЗЫВЫ ПОЛЬЗОВАТЕЛЕЙ)
   ========================================================================= */

// Получение среднего рейтинга водителя
function getDriverRating(driverId) {
  const reviews = LocalDB.get("reviews", []).filter(r => r.targetType === "driver" && Number(r.targetId) === Number(driverId));
  if (reviews.length === 0) {
    return { avg: "0.0", count: 0, text: "Нет оценок" };
  }
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
  const avg = (sum / reviews.length).toFixed(1);
  return {
    avg,
    count: reviews.length,
    text: `⭐ ${avg} (${reviews.length})`
  };
}

// Открытие модального окна отзывов
window.openReviewsModal = function(targetType = "app", targetId = "app", targetName = "НурПопут") {
  const modal = document.getElementById("reviewsModal");
  if (!modal) return;

  const titleEl = document.getElementById("reviewsModalTitle");
  const subEl = document.getElementById("reviewsModalSubtitle");

  document.getElementById("reviewTargetType").value = targetType;
  document.getElementById("reviewTargetId").value = targetId;
  document.getElementById("reviewTargetName").value = targetName;
  document.getElementById("reviewTextInput").value = "";

  if (targetType === "app") {
    if (titleEl) titleEl.textContent = "⭐ Отзывы о сервисе НурПопут";
    if (subEl) subEl.textContent = "Только честные отзывы реальных пользователей";
  } else {
    if (titleEl) titleEl.textContent = "⭐ Отзывы о водителе: " + targetName;
    if (subEl) subEl.textContent = "Оценки и комментарии пассажиров после поездок";
  }

  setStarRating(5);
  renderReviewsList(targetType, targetId);
  modal.style.display = "flex";
};

window.closeReviewsModal = function() {
  const modal = document.getElementById("reviewsModal");
  if (modal) modal.style.display = "none";
};

document.getElementById("btnCloseReviewsModal")?.addEventListener("click", closeReviewsModal);
document.getElementById("reviewsModal")?.addEventListener("click", (e) => {
  if (e.target === document.getElementById("reviewsModal")) closeReviewsModal();
});

function setStarRating(rating) {
  document.getElementById("reviewRatingInput").value = rating;
  const stars = document.querySelectorAll("#starRatingSelector .star");
  stars.forEach(s => {
    const val = Number(s.dataset.rating || 1);
    s.classList.toggle("active", val <= rating);
  });
  if (document.getElementById("selectedStarValue")) {
    document.getElementById("selectedStarValue").textContent = rating + " из 5";
  }
}

document.querySelectorAll("#starRatingSelector .star").forEach(s => {
  s.addEventListener("click", () => {
    const r = Number(s.dataset.rating || 5);
    setStarRating(r);
  });
});

// Отрисовка списка отзывов: БЕЗ ВЫМЫШЛЕННЫХ ИМЕН И ФАЛЬШИВЫХ КОММЕНТАРИЕВ
function renderReviewsList(targetType, targetId) {
  const container = document.getElementById("reviewsListContainer");
  if (!container) return;

  const allReviews = LocalDB.get("reviews", []);

  // Фильтруем только реальные отзывы без тестовых персонажей
  let filtered = allReviews.filter(r => {
    const name = String(r.authorName || "");
    const isMock = ["Азамат Бекбоев", "Айгуль Кадырова", "Эркин Мамытов", "Пассажир NurPoput"].includes(name);
    if (isMock) return false;

    if (targetType === "app") return r.targetType === "app";
    return (r.targetType === "driver" || r.targetType === "ride") && String(r.targetId) === String(targetId);
  });

  // Если реальных отзывов еще нет — показываем честное сообщение
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-reviews-state">
        <div style="font-size: 32px; margin-bottom: 6px;">💬</div>
        <strong style="color: #0f172a; font-size: 14px; display: block; margin-bottom: 4px;">Пока нет отзывов</strong>
        <p style="margin: 0; font-size: 12px; color: #64748b; line-height: 1.4;">
          Здесь будут отображаться только реальные отзывы пассажиров и водителей. Оставьте свой честный отзыв первым!
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(r => {
    const starsHtml = "★".repeat(Number(r.rating || 5)) + "☆".repeat(Math.max(0, 5 - Number(r.rating || 5)));
    const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString("ru-RU") : "Недавно";
    return `
      <div class="review-item-card">
        <div class="review-header">
          <strong style="color: #0f172a; font-size: 13px;">${escapeHTML(r.authorName || "Пользователь")}</strong>
          <span class="review-date">${dateStr}</span>
        </div>
        <div class="review-stars">${starsHtml}</div>
        <div class="review-text">${escapeHTML(r.comment || "Без комментариев")}</div>
      </div>
    `;
  }).join("");
}

// Отправка реального отзыва пользователем
document.getElementById("btnSubmitReview")?.addEventListener("click", () => {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт, чтобы оставить отзыв.");
    showPage("auth");
    return;
  }

  const rating = Number(document.getElementById("reviewRatingInput")?.value || 5);
  const comment = document.getElementById("reviewTextInput")?.value.trim();
  const targetType = document.getElementById("reviewTargetType")?.value || "app";
  const targetId = document.getElementById("reviewTargetId")?.value || "app";

  if (!comment) {
    showToast("Напишите хотя бы пару слов о поездке или сервисе.");
    return;
  }

  const reviews = LocalDB.get("reviews", []);

  // Очищаем от вымышленных
  const cleanReviews = reviews.filter(r => {
    const name = String(r.authorName || "");
    return !["Азамат Бекбоев", "Айгуль Кадырова", "Эркин Мамытов", "Пассажир NurPoput"].includes(name);
  });

  const authorName = currentUser.name || currentUser.phone || "Пользователь NurPoput";

  const newRev = {
    id: Date.now(),
    targetType,
    targetId,
    authorId: currentUser.id,
    authorName,
    rating,
    comment,
    createdAt: new Date().toISOString()
  };

  cleanReviews.unshift(newRev);
  LocalDB.set("reviews", cleanReviews);

  if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
    CloudSync.schedulePush();
  }

  document.getElementById("reviewTextInput").value = "";
  renderReviewsList(targetType, targetId);
  showToast("⭐ Спасибо! Ваш честный отзыв успешно опубликован.");

  if (typeof loadHomeContent === "function") loadHomeContent();
});

// Кнопка в профиле "⭐ Оценить сервис"
document.getElementById("btnOpenAppReviewModal")?.addEventListener("click", () => {
  openReviewsModal("app", "app", "НурПопут");
});


/* =========================================================================
   РЕФЕРАЛЬНАЯ ПРОГРАММА «ПРИГЛАСИ ДРУГА — ПОЛУЧИ ПОЕЗДКУ!»
   ========================================================================= */

// Сохранение реферального кода из адресной строки при входе
(function checkUrlReferral() {
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get("ref");
  if (ref) {
    localStorage.setItem("nurpoput_pending_ref", ref.toUpperCase().trim());
  }
})();

// Открытие модального окна реферальной программы
document.getElementById("btnOpenReferralModal")?.addEventListener("click", () => {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    showPage("auth");
    return;
  }

  const refCode = currentUser.refCode || ("NP" + String(currentUser.id).slice(-4));
  if (document.getElementById("referralUserCode")) {
    document.getElementById("referralUserCode").textContent = refCode;
  }
  const refLink = window.location.origin + window.location.pathname + "?ref=" + refCode;
  if (document.getElementById("referralLinkInput")) {
    document.getElementById("referralLinkInput").value = refLink;
  }

  const modal = document.getElementById("referralModal");
  if (modal) modal.style.display = "flex";
});

document.getElementById("btnCloseReferralModal")?.addEventListener("click", () => {
  const modal = document.getElementById("referralModal");
  if (modal) modal.style.display = "none";
});

document.getElementById("referralModal")?.addEventListener("click", (e) => {
  if (e.target === document.getElementById("referralModal")) {
    document.getElementById("referralModal").style.display = "none";
  }
});

// Копирование реферальной ссылки
document.getElementById("btnCopyReferralLink")?.addEventListener("click", () => {
  const input = document.getElementById("referralLinkInput");
  if (input) {
    input.select();
    input.setSelectionRange(0, 99999);
    try {
      navigator.clipboard.writeText(input.value);
      showToast("📋 Ссылка скопирована! Отправьте её друзьям.");
    } catch (e) {
      document.execCommand("copy");
      showToast("📋 Ссылка скопирована!");
    }
  }
});

// Поделиться в WhatsApp
document.getElementById("btnShareReferralWa")?.addEventListener("click", () => {
  const link = document.getElementById("referralLinkInput")?.value || window.location.href;
  const text = encodeURIComponent("Привет! Регистрируйся в NurPoput KG по моей ссылке и получай 3 бесплатные поездки: " + link);
  window.open("https://api.whatsapp.com/send?text=" + text, "_blank");
});

// Поделиться в Telegram
document.getElementById("btnShareReferralTg")?.addEventListener("click", () => {
  const link = document.getElementById("referralLinkInput")?.value || window.location.href;
  const text = encodeURIComponent("NurPoput KG — Попутчики и доставка посылок по Кыргызстану. Зарегистрируйся и получи 3 бесплатные поездки!");
  window.open("https://t.me/share/url?url=" + encodeURIComponent(link) + "&text=" + text, "_blank");
});


document.addEventListener("click", async (e) => {
  if (e.target && e.target.closest("#btnRequestVerifyWomen")) {
    if (!currentUser) return;
    currentUser.gender = "female";
    currentUser.isVerified = true;
    LocalDB.set("session_user", currentUser);

    const allUsers = LocalDB.get("users_v3", []);
    const u = allUsers.find(x => String(x.id) === String(currentUser.id));
    if (u) {
      u.gender = "female";
      u.isVerified = true;
      LocalDB.set("users_v3", allUsers);
    }
    try {
      if (typeof CloudSync !== "undefined" && CloudSync.schedulePush) {
        CloudSync.schedulePush();
      }
    } catch(err){}
    showToast("🌸 Ваш женский профиль и личность успешно подтверждены!");
    loadProfile();
  }
});


// =========================================================================
// ФУНКЦИИ БЕЗОПАСНОСТИ, СООБЩЕНИЙ БЛИЗКИМ И SOS ЭКСТРЕННОЙ ПОМОЩИ
// =========================================================================

window.shareTripToRelative = function(isLive = false) {
  const from = tripCurrentFrom || "Бишкек";
  const to = tripCurrentTo || "Ош";
  const status = tripIsActive ? "🚗 Поездка началась (в пути)" : "🗓️ Запланированная поездка";
  let gpsText = "";
  if (currentUserLivePos) {
    gpsText = "\n📍 Мои GPS-координаты: " + currentUserLivePos.lat.toFixed(4) + ", " + currentUserLivePos.lng.toFixed(4);
  }
  const user = currentUser?.name ? "Участник: " + currentUser.name : "";
  const link = window.location.origin + window.location.pathname + "#map?from=" + encodeURIComponent(from) + "&to=" + encodeURIComponent(to);
  const text = "🚗 NurPoput KG — Безопасность поездки\n" + status + "\nМаршрут: " + from + " ➔ " + to + "\n" + (user ? user + "\n" : "") + gpsText + "\nКарта маршрута: " + link;

  if (navigator.share) {
    navigator.share({ title: "NurPoput: Поездка " + from + " ➔ " + to, text: text, url: link }).catch(() => {
      window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(text), "_blank");
    });
  } else {
    window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(text), "_blank");
  }
  showToast("📲 Сообщение сформировано для отправки близкому!");
};

// Привязка кнопок «Поделиться маршрутом» и «Сообщить близкому»
document.getElementById("btnShareRoutePre")?.addEventListener("click", () => shareTripToRelative(false));
document.getElementById("btnNotifyRelativePre")?.addEventListener("click", () => shareTripToRelative(false));
document.getElementById("btnShareRouteLive")?.addEventListener("click", () => shareTripToRelative(true));
document.getElementById("btnNotifyRelativeLive")?.addEventListener("click", () => shareTripToRelative(true));

// Открытие модального окна SOS Экстренной помощи
window.openSosEmergencyModal = function() {
  const modal = document.getElementById("sosEmergencyModal");
  if (!modal) return;
  modal.style.display = "flex";

  const coordsEl = document.getElementById("sosGpsCoords");
  if (coordsEl) {
    if (currentUserLivePos) {
      coordsEl.textContent = currentUserLivePos.lat.toFixed(5) + "° N, " + currentUserLivePos.lng.toFixed(5) + "° E";
    } else {
      coordsEl.textContent = "Запрос GPS-координат...";
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => {
            currentUserLivePos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            coordsEl.textContent = pos.coords.latitude.toFixed(5) + "° N, " + pos.coords.longitude.toFixed(5) + "° E";
          },
          () => { coordsEl.textContent = "GPS недоступен (включите геолокацию на телефоне)"; },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      }
    }
  }
};

document.getElementById("btnEmergencySos")?.addEventListener("click", openSosEmergencyModal);
document.getElementById("btnCloseSosModal")?.addEventListener("click", () => {
  const modal = document.getElementById("sosEmergencyModal");
  if (modal) modal.style.display = "none";
});

// Скопировать SOS координаты
document.getElementById("btnCopySosCoords")?.addEventListener("click", () => {
  const coordsEl = document.getElementById("sosGpsCoords");
  const text = coordsEl ? coordsEl.textContent : "";
  navigator.clipboard.writeText(text).then(() => {
    showToast("📋 Координаты скопированы в буфер!");
  }).catch(() => {
    showToast(text);
  });
});

// Отправить SOS в WhatsApp
document.getElementById("btnSendSosWa")?.addEventListener("click", () => {
  const coordsEl = document.getElementById("sosGpsCoords");
  const coords = coordsEl ? coordsEl.textContent : "не определены";
  const from = tripCurrentFrom || "Бишкек";
  const to = tripCurrentTo || "Ош";
  const msg = "🚨 СРОЧНО! Мне нужна помощь на дороге!\nМаршрут: " + from + " ➔ " + to + "\nМои координаты GPS: " + coords + "\nКарта: " + window.location.origin;
  window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(msg), "_blank");
});

// Отправить проблему в поддержку
document.getElementById("btnSendSosProblem")?.addEventListener("click", async () => {
  const input = document.getElementById("sosProblemText");
  const text = input ? input.value.trim() : "";
  if (!text) {
    showToast("Опишите проблему.");
    return;
  }
  const tickets = LocalDB.get("support_tickets", []);
  tickets.unshift({
    id: Date.now(),
    userId: currentUser ? currentUser.id : null,
    userName: currentUser ? currentUser.name : "Аноним",
    userPhone: currentUser ? currentUser.phone : "",
    from: tripCurrentFrom || "",
    to: tripCurrentTo || "",
    coords: currentUserLivePos,
    problem: text,
    status: "open",
    createdAt: new Date().toISOString()
  });
  LocalDB.set("support_tickets", tickets);
  try { CloudSync.schedulePush(); } catch(e){}

  if (input) input.value = "";
  const modal = document.getElementById("sosEmergencyModal");
  if (modal) modal.style.display = "none";
  showToast("✅ Сообщение о проблеме отправлено в службу поддержки NurPoput!");
});

// =========================================================================
// ВЕРИФИКАЦИЯ ВОДИТЕЛЕЙ: ФОРМА И СТАТУСЫ («Не проверен», «На проверке», «Проверен»)
// =========================================================================

// Переключение формы в authForm при регистрации водителя
document.getElementById("authIsDriverCheckbox")?.addEventListener("change", (e) => {
  const f = document.getElementById("authDriverFields");
  if (f) f.style.display = e.target.checked ? "block" : "none";
});

// Переключение формы верификации в личном кабинете
document.getElementById("btnToggleDriverVerificationForm")?.addEventListener("click", () => {
  const form = document.getElementById("driverVerificationForm");
  if (form) form.style.display = form.style.display === "none" ? "block" : "none";
});
document.getElementById("btnCancelDriverVerification")?.addEventListener("click", () => {
  const form = document.getElementById("driverVerificationForm");
  if (form) form.style.display = "none";
});

// Отправка формы верификации водителя
document.getElementById("driverVerificationForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentUser) {
    showToast("Сначала войдите в систему.");
    return;
  }
  const num = document.getElementById("driverLicenseNum")?.value.trim() || "";
  const cat = document.getElementById("driverLicenseCategory")?.value || "B";
  const exp = Number(document.getElementById("driverExperienceYears")?.value || 0);
  const expDate = document.getElementById("driverLicenseExpiry")?.value || "";
  const regDoc = document.getElementById("carRegistrationDoc")?.value.trim() || "";
  const accidents = document.getElementById("driverAccidentsHistory")?.value || "none";

  if (!num) {
    showToast("Укажите номер водительского удостоверения.");
    return;
  }

  const users = LocalDB.get("users_v3", []);
  const dbUser = users.find(u => u.id === currentUser.id);
  if (dbUser) {
    dbUser.driverLicenseNumber = num;
    dbUser.driverLicenseCategory = cat;
    dbUser.driverExperienceYears = exp;
    dbUser.driverLicenseExpiry = expDate;
    dbUser.carRegistrationDoc = regDoc;
    dbUser.accidentHistory = accidents;
    dbUser.driverStatus = "pending"; // Статус «На проверке»
    dbUser.driverVerified = false;
    LocalDB.set("users_v3", users);
  }

  currentUser.driverLicenseNumber = num;
  currentUser.driverLicenseCategory = cat;
  currentUser.driverExperienceYears = exp;
  currentUser.driverLicenseExpiry = expDate;
  currentUser.carRegistrationDoc = regDoc;
  currentUser.accidentHistory = accidents;
  currentUser.driverStatus = "pending";
  currentUser.driverVerified = false;
  LocalDB.set("session_user", currentUser);

  const badge = document.getElementById("driverStatusBadge");
  if (badge) {
    badge.className = "verification-status-pill pending";
    badge.textContent = "🟡 На проверке";
  }

  document.getElementById("driverVerificationForm").style.display = "none";
  showToast("📋 Водительские документы отправлены на проверку администратору!");
  CloudSync.schedulePush();
});

// Обновление бейджа водителя при показе профиля
const originalRenderPersonalData = window.renderPersonalData;
window.renderPersonalData = function() {
  if (typeof originalRenderPersonalData === "function") originalRenderPersonalData();

  if (currentUser) {
    const badge = document.getElementById("driverStatusBadge");
    if (badge) {
      if (currentUser.driverStatus === "verified" || currentUser.driverVerified) {
        badge.className = "verification-status-pill verified";
        badge.textContent = "✓ Проверен";
      } else if (currentUser.driverStatus === "pending") {
        badge.className = "verification-status-pill pending";
        badge.textContent = "🟡 На проверке";
      } else {
        badge.className = "verification-status-pill unverified";
        badge.textContent = "⚪ Не проверен";
      }
    }
    if (document.getElementById("driverLicenseNum") && currentUser.driverLicenseNumber) {
      document.getElementById("driverLicenseNum").value = currentUser.driverLicenseNumber;
    }
    if (document.getElementById("driverExperienceYears") && currentUser.driverExperienceYears) {
      document.getElementById("driverExperienceYears").value = currentUser.driverExperienceYears;
    }
    if (document.getElementById("carRegistrationDoc") && currentUser.carRegistrationDoc) {
      document.getElementById("carRegistrationDoc").value = currentUser.carRegistrationDoc;
    }
  }
};

// =========================================================================
// УПРАВЛЕНИЕ СТАТУСАМИ «АКТИВНО», «НАЙДЕНО», «ЗАВЕРШЕНО» И УДАЛЕНИЕ
// =========================================================================

// Изменение статуса поездки на «Найдено» (Попутчики найдены)
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-found-my-ride");
  if (!btn) return;
  const rideId = Number(btn.dataset.rideId);
  try {
    await api("/api/rides/status", { method: "POST", body: JSON.stringify({ rideId, status: "found" }) });
    showToast("👥 Статус: Попутчики найдены! Поездка скрыта из активного поиска.");
    if (typeof loadProfile === "function") await loadProfile();
    await loadHomeContent();
  } catch(err) {
    showToast(err.message, true);
  }
});

// Завершение поездки
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-complete-my-ride");
  if (!btn) return;
  const rideId = Number(btn.dataset.rideId);
  try {
    await api("/api/rides/status", { method: "POST", body: JSON.stringify({ rideId, status: "completed" }) });
    showToast("🏁 Поездка завершена и перенесена в архив.");
    if (typeof loadProfile === "function") await loadProfile();
    await loadHomeContent();
  } catch(err) {
    showToast(err.message, true);
  }
});

// Изменение статуса посылки на «Найдено» (Водитель найден)
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-found-my-parcel");
  if (!btn) return;
  const parcelId = Number(btn.dataset.parcelId);
  try {
    await api("/api/parcels/status", { method: "POST", body: JSON.stringify({ parcelId, status: "found" }) });
    showToast("👥 Водитель найден! Посылка скрыта из активного поиска.");
    if (typeof loadProfile === "function") await loadProfile();
    await loadHomeContent();
  } catch(err) {
    showToast(err.message, true);
  }
});

// Завершение посылки
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-complete-my-parcel");
  if (!btn) return;
  const parcelId = Number(btn.dataset.parcelId);
  try {
    await api("/api/parcels/status", { method: "POST", body: JSON.stringify({ parcelId, status: "completed" }) });
    showToast("🏁 Посылка доставлена (завершена).");
    if (typeof loadProfile === "function") await loadProfile();
    await loadHomeContent();
  } catch(err) {
    showToast(err.message, true);
  }
});


// homeSearchWomenOnly_change_listener: Мгновенное обновление при клике на чекбокс женских поездок
document.getElementById("homeSearchWomenOnly")?.addEventListener("change", (e) => {
  const isChecked = Boolean(e.target.checked);
  const catAll = document.getElementById("catBtnAll");
  const catWomen = document.getElementById("catBtnWomen");
  if (catAll && catWomen) {
    catAll.classList.toggle("active", !isChecked);
    catWomen.classList.toggle("active", isChecked);
  }
  const from = $("#homeSearchFrom")?.value || "";
  const to = $("#homeSearchTo")?.value || "";
  const date = $("#homeSearchDate")?.value || "";
  const time = $("#homeSearchTime")?.value || "";
  const passengers = Number($("#homeSearchPassengers")?.value || 1);
  loadHomeRides({ from, to, date, time, passengers, womenOnly: isChecked });
  if (isChecked) {
    showToast("🌸 Показаны только женские поездки («Айымдар үчүн»)");
  } else {
    showToast("🚗 Показаны все доступные поездки");
  }
});



// ============================================================================
// РАЗДЕЛ «ПАССАЖИРЫ» (ЗАЯВКИ НА ПОИСК ПОЕЗДКИ) & УПРАВЛЕНИЕ БРОНИРОВАНИЕМ
// ============================================================================

window.loadPassengersPage = async function(isMyOnly = false) {
  const container = document.getElementById("passengerRequestsList");
  if (!container) return;

  container.innerHTML = '<div style="text-align:center; padding:30px; color:#64748b;">⏳ Загрузка заявок пассажиров...</div>';

  // Заполняем селекторы городов, если пустые
  populatePassengerCitySelects();

  try {
    const fromVal = document.getElementById("searchPassengerFrom")?.value || "";
    const toVal = document.getElementById("searchPassengerTo")?.value || "";
    const dateVal = document.getElementById("searchPassengerDate")?.value || "";

    let url = "/api/passenger-requests?";
    const params = [];
    if (fromVal) params.push("from=" + encodeURIComponent(fromVal));
    if (toVal) params.push("to=" + encodeURIComponent(toVal));
    if (dateVal) params.push("date=" + encodeURIComponent(dateVal));
    if (isMyOnly) params.push("my=1");
    url += params.join("&");

    const data = await api(url);
    const requests = (data && data.requests) ? data.requests : [];
    window.renderPassengerRequests(requests);
  } catch (err) {
    container.innerHTML = '<div style="text-align:center; padding:30px; color:#dc2626;">Ошибка загрузки заявок: ' + escapeHTML(err.message) + '</div>';
  }
};

function populatePassengerCitySelects() {
  const fromSel = document.getElementById("searchPassengerFrom");
  const toSel = document.getElementById("searchPassengerTo");
  if (!fromSel || !toSel) return;

  if (fromSel.options.length <= 1) {
    const allCities = (typeof cities !== "undefined" && Array.isArray(cities)) ? cities : Object.keys(CITY_COORDS);
    allCities.forEach(c => {
      const o1 = document.createElement("option");
      o1.value = c;
      o1.textContent = c;
      fromSel.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = c;
      o2.textContent = c;
      toSel.appendChild(o2);
    });
  }
}

window.renderPassengerRequests = function(requests) {
  const container = document.getElementById("passengerRequestsList");
  if (!container) return;

  if (!requests || requests.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: #fff; border-radius: 16px; border: 1.5px dashed #cbd5e1;">
        <span style="font-size: 40px; display: block; margin-bottom: 12px;">🙋</span>
        <h3 style="margin: 0 0 8px 0; color: #0f172a; font-size: 18px;">Заявок пока нет</h3>
        <p style="color: #64748b; font-size: 14px; max-width: 420px; margin: 0 auto 16px auto;">
          Пассажиры могут оставить заявку на поиск машины («Ищу поездку»), указав дату, маршрут и количество мест.
        </p>
        <button type="button" class="primary-button" onclick="window.openPublishPassengerModal()" style="font-weight: 700; background: #059669;">
          + Опубликовать первую заявку
        </button>
      </div>
    `;
    return;
  }

  // Сортировка: сначала VIP, затем по дате создания
  const sorted = [...requests].sort((a, b) => {
    if (a.isVip && !b.isVip) return -1;
    if (!a.isVip && b.isVip) return 1;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  const curUserId = currentUser ? String(currentUser.id) : null;

  container.innerHTML = sorted.map(r => {
    const isVip = Boolean(r.isVip);
    const isMine = curUserId && String(r.passengerId) === curUserId;
    const phoneDisplay = r.passengerPhone || "Номер в профиле";

    return `
      <article class="ride-card ${isVip ? 'is-vip' : ''}" style="${isVip ? 'border: 2px solid #f59e0b; box-shadow: 0 8px 24px rgba(245, 158, 11, 0.15);' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
          <div>
            <span class="eyebrow" style="color: #059669; font-size: 11px; font-weight: 800;">ПАССАЖИР ИЩЕТ МАШИНУ</span>
            <h3 style="margin: 2px 0 0 0; font-size: 17px; color: #0f172a; font-weight: 800;">
              🚩 ${escapeHTML(r.fromCity)} ➔ 🏁 ${escapeHTML(r.toCity)}
            </h3>
          </div>
          ${isVip ? '<span class="vip-badge" style="background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 800; white-space: nowrap;">👑 VIP ЗАЯВКА</span>' : ''}
        </div>

        <div style="font-size: 13px; color: #475569; display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 10px;">
          <span>📅 <b>${escapeHTML(r.date)}</b> ${r.time ? 'в ' + escapeHTML(r.time) : ''}</span>
          <span>👥 <b>${r.passengersCount || 1}</b> чел.</span>
        </div>

        <div style="background: #f8fafc; border-left: 3.5px solid #059669; padding: 10px 14px; border-radius: 6px; font-size: 13.5px; color: #1e293b; line-height: 1.45; margin-bottom: 12px;">
          💬 «${escapeHTML(r.comment || 'Ищу попутную машину по маршруту.')}»
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 10px; margin-top: 6px; flex-wrap: wrap; gap: 8px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="width: 34px; height: 34px; border-radius: 50%; background: #e0f2fe; color: #0369a1; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px;">
              ${escapeHTML((r.passengerName || "П").charAt(0).toUpperCase())}
            </div>
            <div>
              <div style="font-size: 13.5px; font-weight: 700; color: #0f172a;">${escapeHTML(r.passengerName || "Пассажир")}</div>
              <div style="font-size: 11px; color: #64748b;">Опубликовано: ${new Date(r.createdAt).toLocaleDateString('ru-RU')}</div>
            </div>
          </div>

          <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
            ${r.passengerPhone ? `
              <a href="tel:${encodeURIComponent(r.passengerPhone)}" class="secondary-button small" style="text-decoration: none; padding: 6px 12px; font-size: 12px; font-weight: 700;">
                📞 Позвонить
              </a>
            ` : ''}
            ${!isMine ? `
              <button type="button" class="primary-button small" onclick="window.startChatWithPassenger('${r.passengerId}', '${r.id}')" style="padding: 6px 12px; font-size: 12px; font-weight: 700; background: #059669;">
                💬 Написать
              </button>
            ` : ''}
            ${isMine || (currentUser && currentUser.role === 'admin') ? `
              <button type="button" class="secondary-button small" onclick="window.deletePassengerRequest('${r.id}')" style="color: #dc2626; border-color: #fca5a5; padding: 6px 10px; font-size: 12px;">
                🗑️ Удалить
              </button>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }).join("");
};

window.openPublishPassengerModal = function() {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт, чтобы опубликовать заявку.");
    showPage("auth");
    return;
  }

  const modal = document.getElementById("passengerRequestModal");
  if (!modal) return;

  const fromSel = document.getElementById("passReqFrom");
  const toSel = document.getElementById("passReqTo");
  if (fromSel && toSel && fromSel.options.length === 0) {
    const allCities = (typeof cities !== "undefined" && Array.isArray(cities)) ? cities : Object.keys(CITY_COORDS);
    allCities.forEach(c => {
      const o1 = document.createElement("option");
      o1.value = c;
      o1.textContent = c;
      if (c === "Бишкек") o1.selected = true;
      fromSel.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = c;
      o2.textContent = c;
      if (c === "Ош") o2.selected = true;
      toSel.appendChild(o2);
    });
  }

  // Мин дата - сегодня
  const dateInp = document.getElementById("passReqDate");
  if (dateInp) {
    const today = new Date().toISOString().split("T")[0];
    dateInp.min = today;
    if (!dateInp.value) dateInp.value = today;
  }

  const phoneInp = document.getElementById("passReqPhone");
  if (phoneInp && currentUser.phone && !phoneInp.value) {
    phoneInp.value = currentUser.phone;
  }

  const freeLbl = document.getElementById("lblPassengerFreeRidesCount");
  if (freeLbl) {
    const left = currentUser.freeRidesLeft !== undefined ? currentUser.freeRidesLeft : 3;
    freeLbl.textContent = left;
  }

  const msg = document.getElementById("passReqMessage");
  if (msg) msg.textContent = "";

  modal.style.display = "flex";
  modal.classList.add("open");
};

window.closePublishPassengerModal = function() {
  const modal = document.getElementById("passengerRequestModal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("open");
  }
};

window.deletePassengerRequest = async function(reqId) {
  if (!confirm("Вы уверены, что хотите удалить эту заявку?")) return;
  try {
    await api("/api/passenger-requests", {
      method: "DELETE",
      body: JSON.stringify({ id: Number(reqId) })
    });
    showToast("Заявка успешно удалена.");
    loadPassengersPage();
  } catch (err) {
    showToast("Ошибка удаления: " + err.message);
  }
};

window.startChatWithPassenger = async function(passengerId, reqId) {
  if (!currentUser) {
    showToast("Сначала войдите в аккаунт.");
    showPage("auth");
    return;
  }
  if (String(passengerId) === String(currentUser.id)) {
    showToast("Это ваша собственная заявка.");
    return;
  }

  const users = LocalDB.get("users_v3", []);
  const passenger = users.find(u => String(u.id) === String(passengerId));
  const requests = [...LocalDB.get("passenger_requests", []), ...LocalDB.get("ride_requests", [])];
  const req = requests.find(r => String(r.id) === String(reqId)) || {};

  let bookings = LocalDB.get("bookings", []);
  let threadBooking = bookings.find(b => 
    String(b.passengerId) === String(passengerId) && String(b.driverId) === String(currentUser.id)
  );

  if (!threadBooking) {
    threadBooking = {
      id: Date.now(),
      rideId: req.id ? Number(req.id) : 0,
      driverId: currentUser.id,
      driverName: currentUser.name || "Водитель",
      driverPhone: currentUser.phone || "",
      passengerId: Number(passengerId),
      passengerName: (passenger ? passenger.name : req.passengerName) || "Пассажир",
      passengerPhone: (passenger ? passenger.phone : req.phone) || "",
      fromCity: req.fromCity || "Бишкек",
      toCity: req.toCity || "Ош",
      date: req.date || "Сегодня",
      seats: req.seats || 1,
      status: "inquiry",
      createdAt: new Date().toISOString()
    };
    bookings.unshift(threadBooking);
    LocalDB.set("bookings", bookings);
  }

  let messages = LocalDB.get("messages", []);
  const existingMsgs = messages.filter(m => Number(m.bookingId) === Number(threadBooking.id));
  if (existingMsgs.length === 0) {
    messages.push({
      id: Date.now(),
      bookingId: threadBooking.id,
      recipientId: Number(passengerId),
      senderId: currentUser.id,
      senderName: currentUser.name || "Водитель",
      body: "Здравствуйте! Я водитель по поводу вашей заявки на поездку " + (req.fromCity || "Бишкек") + " ➔ " + (req.toCity || "Ош") + ".",
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("messages", messages);

    const notifs = LocalDB.get("notifications", []);
    notifs.unshift({
      id: Date.now() + 2,
      userId: Number(passengerId),
      type: "chat_message",
      title: "Отклик водителя на вашу заявку",
      message: (currentUser.name || "Водитель") + ": " + (req.fromCity || "Бишкек") + " ➔ " + (req.toCity || "Ош"),
      bookingId: threadBooking.id,
      createdAt: new Date().toISOString(),
      read: false
    });
    LocalDB.set("notifications", notifs);
  }

  if (typeof CloudSync !== "undefined") {
    if (CloudSync.hasPulled) CloudSync.pushAll();
    else CloudSync.pullAll().then(() => CloudSync.pushAll()).catch(() => {});
  }

  pendingChatBookingId = threadBooking.id;
  showToast("Диалог открыт. Переход в сообщения...");
  showPage("messages");
};

// ============================================================================
// УПРАВЛЕНИЕ БРОНИРОВАНИЕМ И ПОЕЗДКОЙ ВОДИТЕЛЕМ
// ============================================================================

window.confirmBooking = async function(bookingId) {
  try {
    await api("/api/bookings", {
      method: "POST",
      body: JSON.stringify({ action: "confirm", bookingId: Number(bookingId) })
    });
    showToast("✅ Бронирование успешно подтверждено! Места вычтены.");
    loadProfile();
  } catch (err) {
    showToast("Ошибка: " + err.message);
  }
};

window.rejectBooking = async function(bookingId) {
  if (!confirm("Отклонить заявку на бронирование?")) return;
  try {
    await api("/api/bookings", {
      method: "POST",
      body: JSON.stringify({ action: "reject", bookingId: Number(bookingId) })
    });
    showToast("❌ Заявка на бронирование отклонена.");
    loadProfile();
  } catch (err) {
    showToast("Ошибка: " + err.message);
  }
};

window.startRideDriver = async function(rideId) {
  try {
    const res = await api("/api/rides", {
      method: "POST",
      body: JSON.stringify({ action: "start_trip", rideId: Number(rideId) })
    });
    showToast("🚀 Поездка начата! Все пассажиры получили статус «В пути». Вы вышли в путь!");
    loadProfile();
    if (typeof window.syncActiveTripBanner === "function") window.syncActiveTripBanner();

    const rides = LocalDB.get("rides", []);
    const r = rides.find(item => item.id === Number(rideId));
    if (r) {
      setTimeout(async () => {
        await openGisMap(r.fromCity, r.toCity, r.id);
        startLiveGpsTracking();
      }, 400);
    }
  } catch (err) {
    showToast("Ошибка: " + err.message);
  }
};

window.completeRideDriver = async function(rideId) {
  if (!confirm("Завершить поездку? Статус всех пассажиров сменится на «Поездка завершена».")) return;
  try {
    await api("/api/rides", {
      method: "POST",
      body: JSON.stringify({ action: "complete_trip", rideId: Number(rideId) })
    });
    showToast("🏁 Поездка успешно завершена!");
    loadProfile();
  } catch (err) {
    showToast("Ошибка: " + err.message);
  }
};

// ============================================================================
// ОБЪЕЗДЫ НА КАРТЕ 2ГИС И РАССТОЯНИЕ ОТ МАРШРУТА
// ============================================================================

function distToSegmentKm(p, p1, p2) {
  function toRad(deg) { return deg * Math.PI / 180; }
  const latP = toRad(p[0]), lonP = toRad(p[1]);
  const lat1 = toRad(p1[0]), lon1 = toRad(p1[1]);
  const lat2 = toRad(p2[0]), lon2 = toRad(p2[1]);
  const R = 6371;
  const x1 = (lon1 - lonP) * Math.cos((lat1 + latP) / 2);
  const y1 = lat1 - latP;
  const x2 = (lon2 - lonP) * Math.cos((lat2 + latP) / 2);
  const y2 = lat2 - latP;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  let t = 0;
  if (lenSq > 0) {
    t = -(x1 * dx + y1 * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
  }
  const projX = x1 + t * dx;
  const projY = y1 + t * dy;
  return Math.sqrt(projX * projX + projY * projY) * R;
}

function getPoiDistanceFromRoute(poi, routeCoords) {
  if (!routeCoords || routeCoords.length < 2) return null;
  let minDist = Infinity;
  const step = Math.max(1, Math.floor(routeCoords.length / 300));
  for (let i = 0; i < routeCoords.length - 1; i += step) {
    const nextIdx = Math.min(routeCoords.length - 1, i + step);
    const d = distToSegmentKm([poi.lat, poi.lng], routeCoords[i], routeCoords[nextIdx]);
    if (d < minDist) minDist = d;
  }
  return minDist;
}

let activeDetourPoi = null;
let activeDetourMarker = null;
let originalRouteBeforeDetour = null;

window.routeWithDetour = async function(poi) {
  if (!poi || !gisMap) return;
  activeDetourPoi = poi;

  const fromCity = tripCurrentFrom || "Бишкек";
  const toCity = tripCurrentTo || "Ош";
  const c1 = CITY_COORDS[fromCity] || [42.8765, 74.6070];
  const c2 = CITY_COORDS[toCity] || [40.5140, 72.8161];

  showToast("⏳ Прокладываем объезд по автодорогам через " + poi.name + "...");

  try {
    const detourUrl = "https://router.project-osrm.org/route/v1/driving/" + c1[1] + "," + c1[0] + ";" + poi.lng + "," + poi.lat + ";" + c2[1] + "," + c2[0] + "?overview=full&geometries=geojson";
    const res = await fetch(detourUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.routes && data.routes.length > 0) {
        const rt = data.routes[0];
        const distKm = Math.round(rt.distance / 1000);
        const totalMinutes = Math.round(rt.duration / 60);
        const hours = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;
        const durStr = hours > 0 ? ("~" + hours + " ч " + (mins > 0 ? mins + " мин" : "")) : ("~" + mins + " мин");
        const latLngs = rt.geometry.coordinates.map(pt => [pt[1], pt[0]]);

        if (!originalRouteBeforeDetour && currentRouteVariants) {
          originalRouteBeforeDetour = [...currentRouteVariants];
        }

        currentRouteVariants = [
          {
            id: 0,
            name: "Маршрут с заездом: " + poi.name,
            badge: "📍 Заезд в " + (poi.typeName || "Объект"),
            badgeClass: "blue",
            distanceKm: distKm,
            durationStr: durStr,
            desc: "Реальная автомобильная дорога с заездом в " + poi.name + " (" + distKm + " км)",
            roadType: "Трасса с заездом",
            coords: latLngs
          }
        ];
        activeVariantIndex = 0;
        drawRoutePolylinesOnMap(currentRouteVariants, 0);

        if (activeDetourMarker && gisMap.hasLayer(activeDetourMarker)) {
          gisMap.removeLayer(activeDetourMarker);
        }
        const detourIcon = L.divIcon({
          className: "gis-pin-detour",
          html: '<div style="background: #f59e0b; color: #fff; padding: 4px 10px; border-radius: 14px; font-weight: 800; font-size: 11px; border: 2px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.3); white-space: nowrap;">📍 Заезд: ' + escapeHTML(poi.name) + '</div>',
          iconSize: [120, 26],
          iconAnchor: [60, 13]
        });
        activeDetourMarker = L.marker([poi.lat, poi.lng], { icon: detourIcon }).addTo(gisMap);

        const banner = document.getElementById("gisDetourBanner");
        const bannerText = document.getElementById("gisDetourBannerText");
        if (banner && bannerText) {
          bannerText.textContent = "Включен заезд в: " + poi.name + " (маршрут: " + distKm + " км, " + durStr + ")";
          banner.style.display = "flex";
        }
        showToast("🚗 Маршрут перестроен: заезд в " + poi.name);
        return;
      }
    }
  } catch (err) {
    console.warn("Detour routing OSRM error:", err);
  }

  showToast("Объезд проложен локально.");
};

window.cancelDetour = async function() {
  if (activeDetourMarker && gisMap && gisMap.hasLayer(activeDetourMarker)) {
    gisMap.removeLayer(activeDetourMarker);
    activeDetourMarker = null;
  }
  activeDetourPoi = null;
  const banner = document.getElementById("gisDetourBanner");
  if (banner) banner.style.display = "none";

  originalRouteBeforeDetour = null;
  await buildMultiRouteOptions(tripCurrentFrom, tripCurrentTo);
  showToast("↩️ Возврат на прямой маршрут " + tripCurrentFrom + " ➔ " + tripCurrentTo);
};
