import { ProductCard } from './ProductCard.jsx';
export function ProductGrid({ products, navigate, onAdd, featured = false }) { return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} navigate={navigate} onAdd={onAdd} featured={featured}/>)}</div>; }
