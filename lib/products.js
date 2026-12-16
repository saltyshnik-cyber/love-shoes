export const DELIVERY = [
  {
    id: "pickup",
    label: "Самовывоз",
    price: 0,
    note: "г. Полевской, ул. Коммунистическая, 5 — ежедневно 11:00–20:00, бесплатно",
  },
  {
    id: "cdek",
    label: "СДЭК",
    price: 400,
    note: "2–5 рабочих дней, до пункта выдачи или курьером",
  },
  {
    id: "post",
    label: "Почта России",
    price: 350,
    note: "3–7 рабочих дней, до отделения",
  },
];

export const ADULT_SIZES = [35, 36, 37, 38, 39, 40, 41];
export const KIDS_SIZES = [26, 27, 28, 29, 30, 31, 32, 33, 34, 35];
export const ALL_SIZES = [...KIDS_SIZES, ...ADULT_SIZES];

export const CATEGORIES = ["Все", "Сапоги", "Ботинки", "Кроссовки", "Лоферы", "Детская"];
export const SEASONS = ["Все", "Зима", "Демисезон", "Лето"];

// Замеры стельки в сантиметрах для размерной сетки.
export const INSOLE_CM = {
  26: 16.5,
  27: 17,
  28: 17.5,
  29: 18,
  30: 18.5,
  31: 19,
  32: 19.5,
  33: 20.5,
  34: 21,
  35: 22,
  36: 23,
  37: 23.5,
  38: 24.5,
  39: 25,
  40: 25.5,
  41: 26.5,
};

export const CONTACTS = {
  brand: "Люблю обувь",
  seller: "ИП Попова Ольга Анатольевна",
  inn: "662608015094",
  phone: "+7 912 250 45 35",
  phoneHref: "tel:+79122504535",
  email: "olganatolevnap@gmail.com",
  city: "Полевской",
  address: "г. Полевской, ул. Коммунистическая, 5",
  hours: "Ежедневно 11:00–20:00",
  instagramHandle: "@27floor",
  instagram: "https://www.instagram.com/27floor",
  vk: "https://vk.ru/27floor",
  vkHandle: "@27floor",
  mapUrl: "https://yandex.ru/maps/org/lyublyu_obuv/59553484",
};

export const PRODUCTS = [
  {
    id: "p01",
    slug: "sapogi-avrora",
    name: "Сапоги из натуральной кожи «Аврора»",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 10700,
    oldPrice: 12900,
    badge: "Хит",
    material: "Натуральная кожа, меховая подкладка",
    image: "/products/p01.jpg",
    gallery: ["/products/p01.jpg"],
    description:
      "Высокие сапоги из мягкой натуральной кожи: устойчивый каблук, тёплая подкладка и колодка, которая держит форму весь сезон.",
  },
  {
    id: "p02",
    slug: "botinki-myata",
    name: "Замшевые ботинки с мехом «Мята»",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 9800,
    oldPrice: 11500,
    badge: "Новинка",
    material: "Натуральная замша, мех",
    image: "/products/p02.jpg",
    gallery: ["/products/p02.jpg"],
    description:
      "Уютные ботинки на шнуровке с тёплым мехом внутри. Натуральная замша, удобная посадка на полную ногу.",
  },
  {
    id: "p03",
    slug: "krossovki-kometa",
    name: "Кроссовки «Комета»",
    category: "Кроссовки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 6900,
    oldPrice: 8200,
    badge: null,
    material: "Кожа, текстиль",
    image: "/products/p03.jpg",
    gallery: ["/products/p03.jpg"],
    description:
      "Лёгкие городские кроссовки на мягкой амортизирующей подошве. Подходят к джинсам, юбкам и платьям.",
  },
  {
    id: "p04",
    slug: "botinki-oliva",
    name: "Ботинки на шнуровке «Олива»",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40],
    price: 8400,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/p04.jpg",
    gallery: ["/products/p04.jpg"],
    description:
      "Классические ботинки в стиле милитари: плотная кожа, прочная подошва и аккуратный силуэт на каждый день.",
  },
  {
    id: "p05",
    slug: "lofery-sofi",
    name: "Лоферы «Софи»",
    category: "Лоферы",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40],
    price: 6200,
    oldPrice: 7400,
    badge: "Хит",
    material: "Натуральная кожа",
    image: "/products/p05.jpg",
    gallery: ["/products/p05.jpg"],
    description:
      "Лоферы на низком ходу с мягкой стелькой. Строгие на вид и лёгкие на ноге — от офиса до прогулки.",
  },
  {
    id: "p06",
    slug: "botilony-venera",
    name: "Ботильоны на каблуке «Венера»",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 7900,
    oldPrice: null,
    badge: null,
    material: "Эко-кожа премиум",
    image: "/products/p06.jpg",
    gallery: ["/products/p06.jpg"],
    description:
      "Женственные ботильоны на устойчивом каблуке: удачная высота голенища и колодка, в которой удобно весь день.",
  },
  {
    id: "p07",
    slug: "sapogi-tayna",
    name: "Сапоги-чулки «Тайна»",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 8800,
    oldPrice: 10500,
    badge: "Новинка",
    material: "Натуральная кожа, эластичное голенище",
    image: "/products/p07.jpg",
    gallery: ["/products/p07.jpg"],
    description:
      "Высокие сапоги с эластичной вставкой: плотно облегают ногу и визуально вытягивают силуэт.",
  },
  {
    id: "p08",
    slug: "krossovki-pudra",
    name: "Кроссовки белые «Пудра»",
    category: "Кроссовки",
    season: "Лето",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 5900,
    oldPrice: 6800,
    badge: null,
    material: "Кожа, текстиль",
    image: "/products/p08.jpg",
    gallery: ["/products/p08.jpg"],
    description:
      "Базовые белые кроссовки, с которыми собирается любой летний образ. Дышащий верх и лёгкая подошва.",
  },
  {
    id: "p09",
    slug: "sandalii-laguna",
    name: "Сандалии «Лагуна»",
    category: "Лоферы",
    season: "Лето",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40],
    price: 4600,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/p09.jpg",
    gallery: ["/products/p09.jpg"],
    description:
      "Летние сандалии на комфортной колодке с регулируемыми ремешками. Для города и отпуска.",
  },
  {
    id: "p10",
    slug: "detskie-botinki-topotun",
    name: "Детские ботинки с мехом «Топотун»",
    category: "Детская",
    season: "Зима",
    segment: "kids",
    sizes: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
    price: 3900,
    oldPrice: 4600,
    badge: "Хит",
    material: "Натуральная кожа, мех",
    image: "/products/p10.jpg",
    gallery: ["/products/p10.jpg"],
    description:
      "Тёплые детские ботинки на липучках: легко надевать самому, нескользящая подошва и натуральный мех.",
  },
  {
    id: "p11",
    slug: "detskie-krossovki-skorohod",
    name: "Детские кроссовки «Скороход»",
    category: "Детская",
    season: "Демисезон",
    segment: "kids",
    sizes: [26, 27, 28, 29, 30, 31, 32, 33],
    price: 3200,
    oldPrice: null,
    badge: null,
    material: "Кожа, текстиль",
    image: "/products/p11.jpg",
    gallery: ["/products/p11.jpg"],
    description:
      "Лёгкие кроссовки для садика и прогулок: гибкая подошва, дышащий верх и надёжная фиксация на липучке.",
  },
  {
    id: "p12",
    slug: "detskie-sapogi-luzha",
    name: "Детские сапоги «Лужа»",
    category: "Детская",
    season: "Демисезон",
    segment: "kids",
    sizes: [26, 27, 28, 29, 30, 31, 32, 33, 34],
    price: 2400,
    oldPrice: 2900,
    badge: null,
    material: "Резина, текстильный утеплитель",
    image: "/products/p12.jpg",
    gallery: ["/products/p12.jpg"],
    description:
      "Непромокаемые сапоги для слякоти и дождя. Лёгкие, с широким голенищем — надеваются прямо на колготки.",
  },
  {
    id: "p13",
    slug: "detskie-tufi-pervyy-zvonok",
    name: "Детские туфли «Первый звонок»",
    category: "Детская",
    season: "Лето",
    segment: "kids",
    sizes: [28, 29, 30, 31, 32, 33, 34, 35],
    price: 2800,
    oldPrice: null,
    badge: null,
    material: "Эко-кожа",
    image: "/products/p13.jpg",
    gallery: ["/products/p13.jpg"],
    description:
      "Нарядные туфли для утренников и выпускных: мягкая стелька, удобная застёжка и аккуратная колодка.",
  },
  {
    id: "p14",
    slug: "mokasiny-uyut",
    name: "Мокасины «Уют» из натуральной замши",
    category: "Лоферы",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 7100,
    oldPrice: null,
    badge: null,
    material: "Натуральная замша",
    image: "/products/p14.jpg",
    gallery: ["/products/p14.jpg"],
    description:
      "Мягкие мокасины из натуральной замши с ручной строчкой. Практично и комфортно на каждый день.",
  },
];

export function formatPrice(value) {
  return `${Number(value).toLocaleString("ru-RU")} ₽`;
}

export function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id) || null;
}

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

export function getDelivery(id) {
  return DELIVERY.find((delivery) => delivery.id === id) || null;
}
