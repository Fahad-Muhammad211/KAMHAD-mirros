"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getProduct } from "./data";

const Ctx = createContext(null);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export const SHIPPING = {
  standard: { label: "White-Glove Standard", eta: "3–5 business days", fee: 0 },
  express: { label: "Express Concierge", eta: "1–2 business days", fee: 5000 },
};
export const PROMOS = { ELITE15: 0.15 };

export function lineItems(cart) {
  return cart.map((c) => {
    const p = getProduct(c.id);
    return { ...c, p, unit: p.price + Math.max(0, p.sizes.indexOf(c.size)) * 9000 };
  }).filter((x) => x.p);
}
export function totals(cart, promo, ship = "standard") {
  const sub = lineItems(cart).reduce((s, x) => s + x.unit * x.qty, 0);
  const disc = Math.round(sub * (PROMOS[promo] || 0));
  const fee = SHIPPING[ship]?.fee || 0;
  return { sub, disc, fee, total: sub - disc + fee };
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [orders, setOrders] = useState([]);
  const [promo, setPromo] = useState("");
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCart(load("km_cart", [])); setWish(load("km_wish", []));
    setOrders(load("km_orders", [])); setPromo(load("km_promo", ""));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("km_cart", JSON.stringify(cart));
    localStorage.setItem("km_wish", JSON.stringify(wish));
    localStorage.setItem("km_orders", JSON.stringify(orders));
    localStorage.setItem("km_promo", JSON.stringify(promo));
  }, [cart, wish, orders, promo, ready]);

  const notify = useCallback((msg) => {
    setToast(msg);
    clearTimeout(window.__kmT);
    window.__kmT = setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = (id, size, finish, qty = 1) => {
    const key = `${id}|${size}|${finish}`;
    setCart((c) => {
      const f = c.find((x) => x.key === key);
      return f ? c.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...c, { key, id, size, finish, qty }];
    });
    notify("Added to your bag");
  };
  const setQty = (key, qty) => setCart((c) => (qty < 1 ? c.filter((x) => x.key !== key) : c.map((x) => (x.key === key ? { ...x, qty } : x))));
  const toggleWish = (id) => {
    const has = wish.includes(id);
    setWish((w) => (has ? w.filter((x) => x !== id) : [...w, id]));
    notify(has ? "Removed from wishlist" : "Saved to wishlist");
  };
  const applyPromo = (code) => {
    const c = code.trim().toUpperCase();
    if (PROMOS[c]) { setPromo(c); notify(`${c} applied — ${PROMOS[c] * 100}% off`); return true; }
    notify("Invalid promo code"); return false;
  };
  const placeOrder = (info) => {
    const id = "KM" + Date.now().toString().slice(-8);
    const t = totals(cart, promo, info.shipping);
    const order = {
      id, date: new Date().toISOString(), status: "Placed", promo, ...t, info,
      items: lineItems(cart).map(({ p, ...x }) => ({ ...x, name: p.name, img: p.img })),
    };
    setOrders((o) => [order, ...o]);
    setCart([]); setPromo("");
    return id;
  };

  return (
    <Ctx.Provider value={{ ready, cart, wish, orders, promo, toast, addToCart, setQty, toggleWish, applyPromo, setPromo, placeOrder, notify, cartCount: cart.reduce((s, x) => s + x.qty, 0) }}>
      {children}
    </Ctx.Provider>
  );
}
export const useStore = () => useContext(Ctx);
