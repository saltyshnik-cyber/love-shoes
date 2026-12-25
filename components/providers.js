"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getImage } from "@/lib/products";

const CartContext = createContext(null);
const STORAGE_KEY = "love-shoes-cart";

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      // Позиции из старой версии корзины без цвета сервер не примет.
      if (Array.isArray(parsed)) setItems(parsed.filter((item) => item.color));
    } catch {
      setItems([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* приватный режим — корзина живёт только в памяти */
    }
  }, [items, hydrated]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  }, []);

  const addItem = useCallback(
    (product, size, color, qty = 1) => {
      setItems((prev) => {
        const key = `${product.id}-${size}-${color}`;
        const index = prev.findIndex((item) => item.key === key);
        if (index >= 0) {
          const next = [...prev];
          next[index] = { ...next[index], qty: Math.min(9, next[index].qty + qty) };
          return next;
        }
        return [
          ...prev,
          {
            key,
            color,
            id: product.id,
            slug: product.slug,
            name: product.name,
            image: getImage(product),
            price: product.price,
            size,
            qty: Math.min(9, Math.max(1, qty)),
          },
        ];
      });
      showToast(`Товар добавлен: размер ${size}`);
    },
    [showToast]
  );

  const changeQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, qty: Math.min(9, Math.max(0, item.qty + delta)) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      open,
      toast,
      addItem,
      changeQty,
      removeItem,
      clear,
      openCart,
      closeCart,
    }),
    [items, count, subtotal, open, toast, addItem, changeQty, removeItem, clear, openCart, closeCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
