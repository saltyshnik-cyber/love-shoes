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
  rating: "5.0",
  instagramHandle: "@27floor",
  instagram: "https://www.instagram.com/27floor",
  vk: "https://vk.ru/27floor",
  vkHandle: "@27floor",
  mapUrl: "https://yandex.ru/maps/org/lyublyu_obuv/59553484",
};

export const PRODUCTS = [
  {
    id: "p01",
    slug: "zamsh-botinki-meh",
    name: "Замшевые ботинки с натуральным мехом",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 9800,
    oldPrice: 11900,
    badge: "Новинка",
    material: "Натуральная замша, натуральный мех",
    image: "/products/vk01.jpg",
    gallery: ["/products/vk01.jpg", "/products/vk02.jpg"],
    description:
      "Тёплые ботинки из натуральной замши с натуральным мехом внутри. Доступны в классическом чёрном и горчичном цвете — форма держится весь сезон.",
  },
  {
    id: "p02",
    slug: "botilony-marsala",
    name: "Демисезонные ботильоны цвета марсала",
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
      "Элегантные ботильоны из натуральной кожи глубокого винного оттенка: аккуратная колодка, устойчивый каблук и посадка, которая украшает образ.",
  },
  {
    id: "p03",
    slug: "sapogi-glazkaya-kozha",
    name: "Высокие сапоги из гладкой кожи",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 10700,
    oldPrice: null,
    badge: "Хит",
    material: "Натуральная кожа",
    image: "/products/vk04.jpg",
    gallery: ["/products/vk04.jpg", "/products/vk05.jpg"],
    description:
      "Изысканные сапоги из натуральной кожи с узким мысом и широким голенищем: свобода движения и утончённый силуэт на каждый день.",
  },
  {
    id: "p04",
    slug: "zamsh-botforty",
    name: "Замшевые ботфорты",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 12900,
    oldPrice: 14500,
    badge: null,
    material: "Натуральная замша",
    image: "/products/vk06.jpg",
    gallery: ["/products/vk06.jpg", "/products/vk07.jpg"],
    description:
      "Высокие ботфорты из мягкой натуральной замши, которые повторяют линию ноги. Сочетаются с юбками и платьями любой длины.",
  },
  {
    id: "p05",
    slug: "lakovye-botilony",
    name: "Лаковые ботильоны на устойчивом каблуке",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8900,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа с лаковым покрытием",
    image: "/products/vk08.jpg",
    gallery: ["/products/vk08.jpg"],
    description:
      "Глянцевые ботильоны с устойчивым каблуком: строгий вечерний акцент, который уверенно держит образ с утра до вечера.",
  },
  {
    id: "p06",
    slug: "zamsh-botinki-pryazhka",
    name: "Замшевые ботинки с пряжкой",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7900,
    oldPrice: null,
    badge: null,
    material: "Натуральная замша, металлическая фурнитура",
    image: "/products/vk09.jpg",
    gallery: ["/products/vk09.jpg"],
    description:
      "Ботинки из натуральной замши с выразительной пряжкой. Мягкая подошва и комфортная колодка для долгих прогулок.",
  },
  {
    id: "p07",
    slug: "sapogi-kabluk",
    name: "Сапоги из гладкой кожи на каблуке",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 11900,
    oldPrice: 13500,
    badge: null,
    material: "Натуральная кожа, тёплая подкладка",
    image: "/products/vk10.jpg",
    gallery: ["/products/vk10.jpg"],
    description:
      "Классические сапоги из гладкой натуральной кожи на устойчивом каблуке. Тёплая подкладка и строгий силуэт для города.",
  },
  {
    id: "p08",
    slug: "botinki-shnurovka-meh",
    name: "Ботинки на шнуровке с мехом",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 9600,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа, натуральный мех",
    image: "/products/vk11.jpg",
    gallery: ["/products/vk11.jpg"],
    description:
      "Утеплённые ботинки на шнуровке: точная фиксация по ноге, меховая подкладка и надёжная подошва для зимних улиц.",
  },
  {
    id: "p09",
    slug: "lofery-kozha",
    name: "Лоферы из натуральной кожи",
    category: "Лоферы",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 6900,
    oldPrice: 7900,
    badge: null,
    material: "Натуральная кожа",
    image: "/products/vk12.jpg",
    gallery: ["/products/vk12.jpg"],
    description:
      "Лоферы из мягкой натуральной кожи: универсальная пара для офиса, прогулок и путешествий.",
  },
  {
    id: "p10",
    slug: "zamsh-chelsi",
    name: "Замшевые челси",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8400,
    oldPrice: null,
    badge: null,
    material: "Натуральная замша",
    image: "/products/vk13.jpg",
    gallery: ["/products/vk13.jpg"],
    description:
      "Лаконичные челси из натуральной замши с боковыми резинками. Удобно надеваются и подходят к любому образу.",
  },
  {
    id: "p11",
    slug: "krossovki-kozha-zamsha",
    name: "Кроссовки из кожи и замши",
    category: "Кроссовки",
    season: "Лето",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7300,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа, замша",
    image: "/products/vk14.jpg",
    gallery: ["/products/vk14.jpg"],
    description:
      "Лёгкие кроссовки из сочетания натуральной кожи и замши: дышащий верх, мягкая амортизация и аккуратный городской силуэт.",
  },
  {
    id: "p12",
    slug: "sapogi-myagkaya-zamsha",
    name: "Высокие сапоги из мягкой замши",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 12400,
    oldPrice: null,
    badge: null,
    material: "Натуральная замша, меховая подкладка",
    image: "/products/vk15.jpg",
    gallery: ["/products/vk15.jpg"],
    description:
      "Высокие сапоги из мягкой натуральной замши с тёплой подкладкой. Мягко садятся по ноге и держат форму.",
  },
  {
    id: "p13",
    slug: "detskie-botinki-meh",
    name: "Детские ботинки из натуральной кожи с мехом",
    category: "Детская",
    season: "Зима",
    segment: "kids",
    sizes: [28, 29, 30, 31, 32, 33, 34],
    price: 6900,
    oldPrice: null,
    badge: null,
    material: "Натуральная кожа, натуральный мех",
    image: "/products/vk16.jpg",
    gallery: ["/products/vk16.jpg"],
    description:
      "Тёплые детские ботинки из натуральной кожи с мехом. Удобная застёжка, гибкая подошва и надёжная фиксация на ноге.",
  },
  {
    id: "p14",
    slug: "zamsh-polusapogi-shnurovka",
    name: "Замшевые полусапоги на шнуровке",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8200,
    oldPrice: null,
    badge: null,
    material: "Натуральная замша",
    image: "/products/vk17.jpg",
    gallery: ["/products/vk17.jpg", "/products/vk18.jpg"],
    description:
      "Полусапоги из натуральной замши на шнуровке: выразительная фактура, комфортная колодка и уверенная посадка.",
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
