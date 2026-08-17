import { useMemo, useState } from 'react';

function initialCart() {
  try { return JSON.parse(localStorage.getItem('novamarket-cart')) || []; } catch { return []; }
}

export function useCart() {
  const [items, setItems] = useState(initialCart);
  const [lastAdded, setLastAdded] = useState('');
  const update = (next) => { setItems(next); localStorage.setItem('novamarket-cart', JSON.stringify(next)); };
  const addItem = (product, quantity = 1) => {
    const existing = items.find((item) => item.id === product.id);
    update(existing ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item) : [...items, { ...product, quantity }]);
    setLastAdded(product.title); window.setTimeout(() => setLastAdded(''), 1800);
  };
  const setQuantity = (id, quantity) => update(items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const removeItem = (id) => update(items.filter((item) => item.id !== id));
  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  return { items, count, total, lastAdded, addItem, setQuantity, removeItem };
}
