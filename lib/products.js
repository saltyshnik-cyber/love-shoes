// C:\Users\yaego\love-shoes\lib\products.js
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
    image: "/products/vk01.jpg",
    gallery: ["/products/vk01.jpg", "/products/vk15.jpg"],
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
    image: "/products/vk02.jpg",
    gallery: ["/products/vk02.jpg"],
    description:
      "Тёплые ботинки из натуральной замши с меховой подкладкой. Удобная колодка и нескользящая подошва для холодных дней.",
  },
  {
    id: "p03",
    slug: "botinki-marsala",
    name: "Ботинки из натуральной кожи «Марсала»",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8700,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/vk03.jpg",
    gallery: ["/products/vk03.jpg"],
    description:
      "Элегантные ботинки цвета марсала из натуральной кожи: утончённый силуэт, устойчивый каблук и комфорт на весь день.",
  },
  {
    id: "p04",
    slug: "botilony-rivera",
    name: "Ботильоны на устойчивом каблуке «Ривьера»",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 9200,
    oldPrice: 10900,
    badge: "Хит",
    material: "Натуральная кожа",
    image: "/products/vk04.jpg",
    gallery: ["/products/vk04.jpg"],
    description:
      "Ботильоны с аккуратным каблуком и мягкой стелькой. Отлично сочетаются с платьями, джинсами и офисными брюками.",
  },
  {
    id: "p05",
    slug: "botinki-nord",
    name: "Ботинки на шнуровке «Норд»",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 8400,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа, утеплитель",
    image: "/products/vk05.jpg",
    gallery: ["/products/vk05.jpg"],
    description:
      "Практичные зимние ботинки на шнуровке: плотный верх, тёплая подкладка и рифлёная подошва, которая не скользит.",
  },
  {
    id: "p06",
    slug: "krossovki-aero",
    name: "Кожаные кроссовки «Аэро»",
    category: "Кроссовки",
    season: "Лето",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 6900,
    oldPrice: 8200,
    badge: "Новинка",
    material: "Натуральная кожа, текстиль",
    image: "/products/vk06.jpg",
    gallery: ["/products/vk06.jpg"],
    description:
      "Лёгкие кроссовки из натуральной кожи с гибкой подошвой. Дышащий верх и мягкий ворот — удобно с утра до вечера.",
  },
  {
    id: "p07",
    slug: "lofery-klassika",
    name: "Лоферы «Классика» из натуральной кожи",
    category: "Лоферы",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 6400,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/vk07.jpg",
    gallery: ["/products/vk07.jpg"],
    description:
      "Строгие лоферы с удобной колодкой и устойчивой подошвой. Универсальная пара к брюкам, юбке и джинсам.",
  },
  {
    id: "p08",
    slug: "sapogi-sibir",
    name: "Зимние сапоги «Сибирь» на меху",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 11500,
    oldPrice: 13400,
    badge: "Хит",
    material: "Натуральная кожа, натуральный мех",
    image: "/products/vk08.jpg",
    gallery: ["/products/vk08.jpg", "/products/vk16.jpg"],
    description:
      "Тёплые сапоги для настоящей зимы: натуральный мех, плотная подошва и колодка, в которой комфортно даже в мороз.",
  },
  {
    id: "p09",
    slug: "botinki-milan",
    name: "Челси «Милан» из натуральной кожи",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40],
    price: 7900,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/vk09.jpg",
    gallery: ["/products/vk09.jpg"],
    description:
      "Лаконичные челси без шнуровки: мягкая кожа, эластичные вставки и удобная колодка — надеваются за секунду.",
  },
  {
    id: "p10",
    slug: "krossovki-siti",
    name: "Кроссовки на платформе «Сити»",
    category: "Кроссовки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 7300,
    oldPrice: 8600,
    badge: "Новинка",
    material: "Натуральная замша, текстиль",
    image: "/products/vk10.jpg",
    gallery: ["/products/vk10.jpg", "/products/vk17.jpg"],
    description:
      "Кроссовки на аккуратной платформе: добавляют роста и отлично смотрятся с юбками, брюками и джинсами.",
  },
  {
    id: "p11",
    slug: "detskie-krossovki-topotushki",
    name: "Детские кроссовки «Топотушки»",
    category: "Детская",
    season: "Лето",
    segment: "kids",
    sizes: [26, 27, 28, 29, 30, 31, 32, 33, 34],
    price: 2900,
    oldPrice: 3400,
    badge: "Новинка",
    material: "Эко-кожа, текстиль",
    image: "/products/vk11.jpg",
    gallery: ["/products/vk11.jpg"],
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
    image: "/products/vk12.jpg",
    gallery: ["/products/vk12.jpg"],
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
    image: "/products/vk13.jpg",
    gallery: ["/products/vk13.jpg"],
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
    image: "/products/vk14.jpg",
    gallery: ["/products/vk14.jpg", "/products/vk18.jpg"],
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
