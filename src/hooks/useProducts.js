import { useEffect, useState } from 'react';
import { getProducts } from '../services/products.js';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    getProducts().then((items) => { if (active) setProducts(items); }).catch(() => { if (active) setError('Impossible de charger les produits.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { products, loading, error };
}
