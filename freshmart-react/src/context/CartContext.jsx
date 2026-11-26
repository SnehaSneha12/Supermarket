import { createContext, useContext, useEffect, useState } from 'react';
import { salePrice } from '../data/products';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const load = () => { try { return JSON.parse(localStorage.getItem('fm-cart')) || []; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  const [toast, setToast] = useState(null);

  useEffect(() => { localStorage.setItem('fm-cart', JSON.stringify(items)); }, [items]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const add = (p, qty = 1) => {
    setItems((old) =>
      old.some((x) => x.id === p.id)
        ? old.map((x) => (x.id === p.id ? { ...x, qty: x.qty + qty } : x))
        : [...old, { id: p.id, name: p.name, detail: p.detail, image: p.image, price: salePrice(p), qty }]
    );
    setToast(p.name);
  };
  const setQty = (id, qty) => setItems((old) => old.map((x) => (x.id === id ? { ...x, qty } : x)).filter((x) => x.qty > 0));
  const remove = (id) => setItems((old) => old.filter((x) => x.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((s, x) => s + x.qty, 0);
  const subtotal = items.reduce((s, x) => s + x.price * x.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, setQty, remove, clear, count, subtotal, toast }}>
      {children}
    </CartContext.Provider>
  );
}