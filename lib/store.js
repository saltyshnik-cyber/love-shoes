// Данные магазина: товары, заказы и настройки. Хранение — Vercel Blob (папка data/),
// локально без BLOB_STORE_ID — те же JSON-файлы в ./data.
import { get as getBlob, put as putBlob } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";
import { PRODUCTS } from "@/lib/products";
import { SELLER } from "@/lib/site-config";

const PREFIX = "data";

function useBlob() {
  return Boolean(process.env.BLOB_STORE_ID);
}

function storeOptions() {
  return process.env.BLOB_STORE_ID ? { storeId: process.env.BLOB_STORE_ID } : {};
}

function localFile(name) {
  return path.join(process.cwd(), "data", `${name}.json`);
}

// strict: при сбое чтения бросает ошибку, чтобы запись не затёрла данные пустым списком.
export async function readData(name, fallback, { strict = false } = {}) {
  if (useBlob()) {
    try {
      const blob = await getBlob(`${PREFIX}/${name}.json`, {
        access: "private",
        useCache: false,
        ...storeOptions(),
      });
      if (!blob) return fallback;
      return JSON.parse(await new Response(blob.stream).text());
    } catch (error) {
      console.error("Чтение данных из Blob не удалось:", name, error?.message);
      if (strict) throw error;
      return fallback;
    }
  }

  try {
    return JSON.parse(await fs.readFile(localFile(name), "utf8"));
  } catch {
    return fallback;
  }
}

export async function writeData(name, value) {
  const body = JSON.stringify(value, null, 2);

  if (useBlob()) {
    await putBlob(`${PREFIX}/${name}.json`, body, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      ...storeOptions(),
    });
    return value;
  }

  const file = localFile(name);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body, "utf8");
  return value;
}

export const DEFAULT_SETTINGS = {
  brand: SELLER.brand,
  logo: "/logo.png",
  heroImage: "/products/sapogi-kozha-demi-chernye/1.jpg",
  heroTitle: "Коллекция, в которой каждая пара — событие",
  heroLead:
    "Сапоги, ботильоны и ботинки из натуральной кожи и замши. Подбор по размеру и доставка по всей России.",
  description: "Интернет-магазин женской обуви из натуральной кожи и замши.",
  sellerName: SELLER.name,
  inn: SELLER.inn,
  ogrnip: SELLER.ogrnip,
  phone: SELLER.phone,
  email: SELLER.email,
  messengerHandle: SELLER.messengerHandle,
  vk: SELLER.vk,
  instagram: SELLER.instagram,
};

export async function getProducts() {
  const stored = await readData("products", null);
  return Array.isArray(stored) && stored.length ? stored : PRODUCTS;
}

export function saveProducts(list) {
  return writeData("products", list);
}

export async function getProductBySlug(slug) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) || null;
}

export async function getOrders() {
  const stored = await readData("orders", [], { strict: true });
  return Array.isArray(stored) ? stored : [];
}

export async function addOrder(order) {
  const orders = await getOrders();
  orders.push(order);
  await writeData("orders", orders);
  return order;
}

export function saveOrders(list) {
  return writeData("orders", list);
}

export async function getSettings() {
  const stored = await readData("settings", null);
  const saved = stored && typeof stored === "object" ? stored : {};
  // Реквизиты и контакты задаются только в site-config: старые сохранённые значения их не перекрывают.
  const { brand, ...requisites } = SELLER;
  return { ...DEFAULT_SETTINGS, ...saved, ...requisites, sellerName: SELLER.name };
}

export function saveSettings(settings) {
  return writeData("settings", { ...DEFAULT_SETTINGS, ...settings });
}
