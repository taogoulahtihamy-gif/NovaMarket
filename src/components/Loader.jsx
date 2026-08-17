export function Loader() { return <div className="loader-grid" role="status" aria-label="Chargement des produits">{[1,2,3,4].map((item) => <i key={item}/>)}</div>; }
