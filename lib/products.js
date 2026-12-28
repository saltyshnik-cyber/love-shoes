export const DELIVERY = [
  {
    id: "ekb-fitting",
    label: "Доставка с примеркой по Екатеринбургу",
    term: "срок согласует менеджер",
    price: 400,
    note: "Курьер привезёт пару, вы примерите её перед получением.",
  },
  {
    id: "russia",
    label: "Доставка по России (СДЭК, Почта России, Яндекс, WB, Ozon)",
    term: "срок зависит от службы и города",
    price: 400,
    note: "Отправим удобной вам службой до пункта выдачи или адреса.",
  },
];

// У товара может быть список colors; у старых позиций — один color.
export function getColors(product) {
  if (product.colors?.length) return product.colors;
  return [product.color || "Как на фото"];
}

export const PLACEHOLDER_IMAGE = "/placeholder.svg";

// Поддерживаем и новые поля (colors, photo, gallery), и старые (color, image).
export function getImage(product) {
  return product.gallery?.[0] || product.image || product.photo || PLACEHOLDER_IMAGE;
}

export function getGallery(product) {
  if (product.gallery?.length) return product.gallery;
  if (product.images?.length) return product.images;
  if (product.photo) return [product.photo];
  if (product.image) return [product.image];
  return [PLACEHOLDER_IMAGE];
}

export const ADULT_SIZES = [35, 36, 37, 38, 39, 40, 41];
export const ALL_SIZES = [...ADULT_SIZES];

export const CATEGORIES = ["Все", "Сапоги", "Ботинки", "Ботильоны", "Кроссовки", "Лоферы"];
export const SEASONS = ["Все", "Зима", "Демисезон", "Лето"];

// Замеры стельки в сантиметрах для размерной сетки.
export const INSOLE_CM = {
  35: 22,
  36: 23,
  37: 23.5,
  38: 24.5,
  39: 25,
  40: 25.5,
  41: 26.5,
};

export const PRODUCTS = [
  {
    id: "p27",
    slug: "sapogi-zamsh-bajka-chernye",
    name: "Демисезонные сапоги из натуральной замши с байкой",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 9800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Чёрный"],
    image: "/products/sapogi-zamsh-bajka-chernye/1.jpg",
    gallery: [
      "/products/sapogi-zamsh-bajka-chernye/1.jpg",
      "/products/sapogi-zamsh-bajka-chernye/2.jpg",
      "/products/sapogi-zamsh-bajka-chernye/3.jpg",
    ],
    description:
      "Демисезонные сапоги из натуральной замши чёрного цвета с байковой подкладкой. Высокое голенище, острый мыс и устойчивый каблук — строгий силуэт на каждый день.",
  },
  {
    id: "p28",
    slug: "botilony-kozha-tekstil-bajka-chernye",
    name: "Демисезонные ботильоны из натуральной кожи с текстилем и байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 7800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, текстиль, байка",
    colors: ["Чёрный"],
    image: "/products/botilony-kozha-tekstil-bajka-chernye/1.jpg",
    gallery: [
      "/products/botilony-kozha-tekstil-bajka-chernye/1.jpg",
      "/products/botilony-kozha-tekstil-bajka-chernye/2.jpg",
    ],
    description:
      "Демисезонные ботильоны чёрного цвета: верх из натуральной кожи и текстиля, внутри байка. Острый мыс, тонкий каблук и мягкое голенище.",
  },
  {
    id: "p29",
    slug: "botinki-zamsh-bajka-shokolad",
    name: "Демисезонные ботинки из натуральной замши с байкой",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 6800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Шоколад"],
    image: "/products/botinki-zamsh-bajka-shokolad/1.jpg",
    gallery: [
      "/products/botinki-zamsh-bajka-shokolad/1.jpg",
      "/products/botinki-zamsh-bajka-shokolad/2.jpg",
    ],
    description:
      "Демисезонные ботинки шоколадного цвета из натуральной замши с байковой подкладкой. Удобная колодка, эластичные вставки по бокам и плотная подошва.",
  },
  {
    id: "p30",
    slug: "botilony-kozha-bajka-shokolad",
    name: "Демисезонные ботильоны из натуральной кожи с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 10700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, байка",
    colors: ["Шоколад"],
    image: "/products/botilony-kozha-bajka-shokolad/1.jpg",
    gallery: ["/products/botilony-kozha-bajka-shokolad/1.jpg"],
    description:
      "Демисезонные ботильоны из натуральной кожи шоколадного цвета с байковой подкладкой. Мягкое голенище в сборку, острый мыс и тонкий каблук.",
  },
  {
    id: "p23",
    slug: "botilony-zamsh-bajka-chernye",
    name: "Демисезонные ботильоны из натуральной замши с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Чёрный"],
    image: "/products/botilony-zamsh-bajka-chernye/1.jpg",
    gallery: ["/products/botilony-zamsh-bajka-chernye/1.jpg"],
    description:
      "Демисезонные ботильоны из натуральной замши чёрного цвета с тёплой байковой подкладкой. Острый мыс, устойчивый каблук и мягкий голенище — на каждый день.",
  },
  {
    id: "p24",
    slug: "botilony-kozha-bajka-bordo",
    name: "Демисезонные ботильоны из натуральной кожи с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, байка",
    colors: ["Бордо"],
    image: "/products/botilony-kozha-bajka-bordo/1.jpg",
    gallery: [
      "/products/botilony-kozha-bajka-bordo/1.jpg",
      "/products/botilony-kozha-bajka-bordo/2.jpg",
    ],
    description:
      "Демисезонные ботильоны из натуральной кожи винно-бордового цвета с байковой подкладкой. Чёткий мыс, аккуратный силуэт и каблучок средней высоты.",
  },
  {
    id: "p25",
    slug: "botinki-zamsh-meh-shokolad",
    name: "Демисезонные ботинки из натуральной замши с мехом",
    category: "Ботинки",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8200,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральный мех, байка",
    colors: ["Шоколад"],
    image: "/products/botinki-zamsh-meh-shokolad/1.jpg",
    gallery: ["/products/botinki-zamsh-meh-shokolad/1.jpg"],
    description:
      "Демисезонные ботинки шоколадного цвета: верх из натуральной замши, натуральный мех и байка внутри. Шнуровка, округлый мыс и толстая рельефная подошва.",
  },
  {
    id: "p21",
    slug: "botinki-zamsh-sherst-kofe",
    name: "Зимние ботинки из натуральной замши с натуральной шерстью",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральная шерсть",
    colors: ["Кофейный"],
    image: "/products/botinki-zamsh-kofe/1.jpg",
    gallery: ["/products/botinki-zamsh-kofe/1.jpg"],
    description:
      "Зимние ботинки из натуральной замши кофейного цвета с натуральной шерстью внутри. Молния сбоку, аккуратный мыс и устойчивый каблук.",
  },
  {
    id: "p22",
    slug: "botilony-zamsh-bajka-shokolad",
    name: "Демисезонные ботильоны из натуральной замши с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 8700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Шоколад"],
    image: "/products/botilony-zamsh-shokolad/1.jpg",
    gallery: [
      "/products/botilony-zamsh-shokolad/1.jpg",
      "/products/botilony-zamsh-shokolad/2.jpg",
    ],
    description:
      "Демисезонные ботильоны из натуральной замши шоколадного цвета с байковой подкладкой. Устойчивый каблук, аккуратный мыс и мягкая посадка на каждый день.",
  },
  {
    id: "p26",
    slug: "sapogi-kozha-bajka-chernye",
    name: "Демисезонные сапоги из натуральной кожи с байкой",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 10700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, байка",
    colors: ["Чёрный"],
    image: "/products/sapogi-kozha-demi-chernye/1.jpg",
    gallery: [
      "/products/sapogi-kozha-demi-chernye/1.jpg",
      "/products/sapogi-kozha-demi-chernye/2.jpg",
    ],
    description:
      "Демисезонные сапоги из гладкой натуральной кожи чёрного цвета с байковой подкладкой. Молния сбоку, круглый мыс и устойчивый каблук.",
  },
  {
    id: "p18",
    slug: "sapogi-zamsh-sherst-shokolad",
    name: "Зимние сапоги из натуральной замши с натуральной шерстью",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 10700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральная шерсть",
    colors: ["Шоколад"],
    image: "/products/sapogi-zamsh-shokolad/1.jpg",
    gallery: [
      "/products/sapogi-zamsh-shokolad/1.jpg",
      "/products/sapogi-zamsh-shokolad/2.jpg",
    ],
    description:
      "Высокие зимние сапоги из натуральной замши шоколадного цвета с натуральной шерстью внутри. Молния сбоку, круглый мыс и невысокий устойчивый каблук.",
  },
  {
    id: "p19",
    slug: "krossovki-zamsh-sherst-bordo",
    name: "Зимние кроссовки из натуральной замши с натуральной шерстью",
    category: "Кроссовки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 6800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральная шерсть",
    colors: ["Бордо"],
    image: "/products/krossovki-zamsh-bordo/1.jpg",
    gallery: [
      "/products/krossovki-zamsh-bordo/1.jpg",
      "/products/krossovki-zamsh-bordo/2.jpg",
      "/products/krossovki-zamsh-bordo/3.jpg",
    ],
    description:
      "Зимние кроссовки из натуральной замши бордового цвета с натуральной шерстью внутри. Шнуровка и плотная подошва на платформе в тон.",
  },
  {
    id: "p20",
    slug: "sapogi-kozha-sherst-chernye",
    name: "Зимние сапоги из натуральной кожи с натуральной шерстью",
    category: "Сапоги",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 10700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, натуральная шерсть",
    colors: ["Чёрный"],
    image: "/products/sapogi-kozha-chernye/1.jpg",
    gallery: ["/products/sapogi-kozha-chernye/1.jpg"],
    description:
      "Высокие зимние сапоги из гладкой натуральной кожи чёрного цвета с натуральной шерстью внутри. Квадратный мыс и устойчивый каблук.",
  },
  {
    id: "p17",
    slug: "botinki-zamsh-sherst-shokolad",
    name: "Зимние ботинки из натуральной замши с натуральной шерстью",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40],
    price: 8700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральная шерсть",
    colors: ["Шоколад"],
    image: "/products/botinki-zamsh-shokolad/1.jpg",
    gallery: [
      "/products/botinki-zamsh-shokolad/1.jpg",
      "/products/botinki-zamsh-shokolad/2.jpg",
    ],
    description:
      "Зимние ботинки из натуральной замши шоколадного цвета с натуральной шерстью внутри. Молния сзади, декоративная пряжка на голенище и невысокий устойчивый каблук.",
  },
  {
    id: "p15",
    slug: "botilony-kozha-meh-bordo",
    name: "Ботильоны из натуральной кожи с натуральным мехом",
    category: "Ботильоны",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40, 41],
    price: 9800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, натуральный мех",
    colors: ["Бордо", "Чёрный"],
    image: "/products/botilony-kozha-zima/1.jpg",
    gallery: [
      "/products/botilony-kozha-zima/1.jpg",
      "/products/botilony-kozha-zima/2.jpg",
    ],
    description:
      "Зимние ботильоны из гладкой натуральной кожи с натуральным мехом внутри. Устойчивый каблук, аккуратный мыс и мягкая посадка — тепло и удобно на весь холодный сезон.",
  },
  {
    id: "p16",
    slug: "botinki-zamsh-zima",
    name: "Зимние ботинки из натуральной замши с натуральным мехом",
    category: "Ботинки",
    season: "Зима",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 9800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, натуральный мех",
    colors: ["Чёрный", "Горчичный"],
    image: "/products/botinki-zamsh-zima/1.jpg",
    gallery: [
      "/products/botinki-zamsh-zima/1.jpg",
      "/products/botinki-zamsh-zima/2.jpg",
      "/products/botinki-zamsh-zima/3.jpg",
    ],
    description:
      "Зимние ботинки из натуральной замши с натуральным мехом внутри. Застёжка-молния, пряжка на голенище и устойчивый каблук — тепло и аккуратный силуэт на каждый день.",
  },
  {
    id: "p31",
    slug: "botilony-kozha-bajka-chernye-kabluk",
    name: "Демисезонные ботильоны из натуральной кожи с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 6800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, байка",
    colors: ["Чёрный"],
    image: "/products/botilony-kozha-bajka-chernye-kabluk/1.jpg",
    gallery: [
      "/products/botilony-kozha-bajka-chernye-kabluk/1.jpg",
      "/products/botilony-kozha-bajka-chernye-kabluk/2.jpg",
      "/products/botilony-kozha-bajka-chernye-kabluk/3.jpg",
    ],
    description:
      "Демисезонные ботильоны чёрного цвета из гладкой натуральной кожи с байковой подкладкой. Острый мыс, невысокий каблук и аккуратное голенище — строгий силуэт на каждый день.",
  },
  {
    id: "p32",
    slug: "botilony-zamsh-bajka-shokolad-kabluk",
    name: "Демисезонные ботильоны из натуральной замши с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 9600,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Шоколад"],
    image: "/products/botilony-zamsh-bajka-shokolad-kabluk/1.jpg",
    gallery: [
      "/products/botilony-zamsh-bajka-shokolad-kabluk/1.jpg",
      "/products/botilony-zamsh-bajka-shokolad-kabluk/2.jpg",
    ],
    description:
      "Демисезонные ботильоны из натуральной замши шоколадного цвета с байковой подкладкой. Мягкое голенище, округлый мыс и устойчивый каблук — удобная модель на каждый день.",
  },
  {
    id: "p33",
    slug: "botilony-zamsh-bajka-shokolad-ostryj-nos",
    name: "Демисезонные ботильоны из натуральной замши с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 8600,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Шоколад"],
    image: "/products/botilony-zamsh-ostryj-nos-shokolad/1.jpg",
    gallery: [
      "/products/botilony-zamsh-ostryj-nos-shokolad/1.jpg",
      "/products/botilony-zamsh-ostryj-nos-shokolad/2.jpg",
    ],
    description:
      "Демисезонные ботильоны из натуральной замши шоколадного цвета с байковой подкладкой. Острый мыс, аккуратный каблук и мягкое голенище — изящный силуэт под брюки и юбки.",
  },

  {
    id: "p34",
    slug: "sapogi-zamsh-chulki-chernye",
    name: "Демисезонные сапоги-чулки из натуральной замши с байкой",
    category: "Сапоги",
    season: "Демисезон",
    segment: "adult",
    sizes: [35, 36, 37, 38, 39, 40, 41],
    price: 11700,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная замша, байка",
    colors: ["Чёрный"],
    image: "/products/sapogi-zamsh-chulki-chernye/1.jpg",
    gallery: ["/products/sapogi-zamsh-chulki-chernye/1.jpg"],
    description:
      "Демисезонные сапоги-чулки из натуральной замши чёрного цвета с байковой подкладкой. Мягкое голенище повторяет линию ноги, острый мыс и невысокий устойчивый каблук.",
  },
  {
    id: "p35",
    slug: "botilony-kozha-krokodil-bajka-chernye",
    name: "Демисезонные ботильоны из натуральной кожи с байкой",
    category: "Ботильоны",
    season: "Демисезон",
    segment: "adult",
    sizes: [36, 37, 38, 39, 40],
    price: 7800,
    oldPrice: null,
    badge: "Новинка",
    material: "Натуральная кожа, байка",
    colors: ["Чёрный"],
    image: "/products/botilony-kozha-krokodil-chernye/1.jpg",
    gallery: [
      "/products/botilony-kozha-krokodil-chernye/1.jpg",
      "/products/botilony-kozha-krokodil-chernye/2.jpg",
    ],
    description:
      "Демисезонные ботильоны чёрного цвета: верх из натуральной кожи с фактурой крокодила, внутри байка. Острый мыс, тонкий каблук и мягкое гофре на голенище.",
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
