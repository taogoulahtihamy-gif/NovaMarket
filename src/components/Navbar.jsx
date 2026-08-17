import { useEffect, useState } from 'react';
import { Icon } from './Icon.jsx';
import { Link } from './Link.jsx';

export function Navbar({ path, navigate, cartCount, authenticated }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 16); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  const links = [['/', 'Accueil'], ['/products', 'Boutique'], ['/categories', 'Catégories']];
  return <><header className={`navbar premium-nav ${scrolled ? 'scrolled' : ''}`}><div className="nav-inner"><Link to="/" navigate={navigate} className="shop-brand"><b>Nova<em>Market</em></b></Link><nav className={open ? 'open' : ''} aria-label="Navigation principale">{links.map(([to, label]) => <Link key={to} to={to} navigate={navigate} className={path === to ? 'active' : ''}>{label}</Link>)}<a href="/#promotions">Promotions</a><Link to="/account" navigate={navigate} className="mobile-account">{authenticated ? 'Mon compte' : 'Connexion'}</Link></nav><div className="nav-actions"><Link to="/products" navigate={navigate} className="icon-link desktop-action" aria-label="Rechercher"><Icon name="search"/></Link><Link to="/products" navigate={navigate} className="icon-link desktop-action" aria-label="Favoris"><Icon name="heart"/></Link><Link to="/account" navigate={navigate} className="icon-link" aria-label={authenticated ? 'Mon compte' : 'Connexion'}><Icon name="user"/></Link><Link to="/cart" navigate={navigate} className="cart-link" aria-label={`Panier, ${cartCount} article${cartCount > 1 ? 's' : ''}`}><Icon name="cart"/><span>Panier</span>{cartCount > 0 && <b>{cartCount}</b>}</Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}><Icon name={open ? 'close' : 'menu'}/></button></div></div></header>{open && <button className="menu-overlay" onClick={() => setOpen(false)} aria-label="Fermer le menu"/>}</>;
}
