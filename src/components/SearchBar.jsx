import { Icon } from './Icon.jsx';
export function SearchBar({ value, onChange }) { return <label className="search-bar"><Icon name="search" size={19}/><span className="sr-only">Rechercher un produit</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Rechercher un produit…"/></label>; }
