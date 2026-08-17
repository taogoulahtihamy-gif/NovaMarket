import { useMemo, useState } from 'react';
import { CategoryFilter } from '../components/CategoryFilter.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { Loader } from '../components/Loader.jsx';
import { ProductGrid } from '../components/ProductGrid.jsx';
import { SearchBar } from '../components/SearchBar.jsx';

export function Products({ products, loading, error, navigate, onAdd }) {
  const params = new URLSearchParams(window.location.search);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [sort, setSort] = useState('featured');
  const categories = [...new Set(products.map((product) => product.category))];
  const visible = useMemo(() => {
    const filtered = products.filter((product) => (category === 'all' || product.category === category) && product.title.toLowerCase().includes(search.toLowerCase()));
    return [...filtered].sort((a,b) => sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : sort === 'rating' ? (b.rating?.rate || 0) - (a.rating?.rate || 0) : 0);
  }, [products, search, category, sort]);
  return <div className="shop-page"><header className="catalog-header"><span className="eyebrow">La boutique</span><h1>Tout ce qu’il vous faut,<br/>rien de superflu.</h1><p>Découvrez une collection pensée pour embellir le quotidien.</p></header><div className="catalog-tools"><SearchBar value={search} onChange={setSearch}/><select aria-label="Trier les produits" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Notre sélection</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option><option value="rating">Mieux notés</option></select></div><CategoryFilter categories={categories} value={category} onChange={setCategory}/><div className="results-meta"><span>{visible.length} produit{visible.length !== 1 ? 's' : ''}</span></div>{loading ? <Loader/> : error ? <EmptyState title="La boutique est indisponible" description={error}/> : visible.length ? <ProductGrid products={visible} navigate={navigate} onAdd={onAdd}/> : <EmptyState title="Aucun produit trouvé" description="Essayez une autre recherche ou une autre catégorie."/>}</div>;
}
