import { useState } from 'react';
import { useRouter } from './hooks/useRouter.js';
import { useProducts } from './hooks/useProducts.js';
import { useCart } from './hooks/useCart.js';
import { authenticate } from './services/products.js';
import { authenticateLocalUser, registerLocalUser } from './services/auth.js';
import { ShopLayout } from './layouts/ShopLayout.jsx';
import { Home } from './pages/Home.jsx';
import { Products } from './pages/Products.jsx';
import { Categories } from './pages/Categories.jsx';
import { ProductDetail } from './pages/ProductDetail.jsx';
import { Cart } from './pages/Cart.jsx';
import { Account } from './pages/Account.jsx';

export default function App() {
  const router = useRouter();
  const catalog = useProducts();
  const cart = useCart();
  const [token, setToken] = useState(() => sessionStorage.getItem('novamarket-token'));
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const auth = {
    token,
    error: authError,
    loading: authLoading,
    async login(event, credentials) {
      event.preventDefault(); setAuthError(''); setAuthLoading(true);
      try {
        const localResult = authenticateLocalUser(credentials.username, credentials.password);
        const result = localResult || await authenticate(credentials.username, credentials.password);
        sessionStorage.setItem('novamarket-token', result.token); setToken(result.token);
      }
      catch { setAuthError('Identifiants invalides ou service indisponible.'); }
      finally { setAuthLoading(false); }
    },
    async register(details) {
      setAuthError(''); setAuthLoading(true);
      try { registerLocalUser(details); return { success: true }; }
      catch (error) {
        const message = error.message === 'EMAIL_EXISTS' ? 'Un compte existe déjà avec cette adresse e-mail.' : error.message === 'USERNAME_EXISTS' ? 'Ce nom d’utilisateur est déjà utilisé.' : 'Impossible de créer le compte pour le moment.';
        setAuthError(message); return { success: false };
      }
      finally { setAuthLoading(false); }
    },
    clearError() { setAuthError(''); },
    logout() { sessionStorage.removeItem('novamarket-token'); setToken(null); },
  };
  const detailMatch = router.path.match(/^\/products\/(\d+)$/);
  let page;
  if (router.path === '/') page = <Home products={catalog.products} loading={catalog.loading} navigate={router.navigate} onAdd={cart.addItem}/>;
  else if (router.path === '/products') page = <Products {...catalog} navigate={router.navigate} onAdd={cart.addItem}/>;
  else if (router.path === '/categories') page = <Categories products={catalog.products} navigate={router.navigate}/>;
  else if (detailMatch) page = <ProductDetail product={catalog.products.find((item) => item.id === Number(detailMatch[1]))} loading={catalog.loading} navigate={router.navigate} onAdd={cart.addItem}/>;
  else if (router.path === '/cart') page = <Cart cart={cart} navigate={router.navigate}/>;
  else if (router.path === '/account') page = <Account auth={auth}/>;
  else page = <div className="shop-page not-found"><h1>Page introuvable</h1><button className="btn primary" onClick={() => router.navigate('/')}>Revenir à l’accueil</button></div>;
  return <ShopLayout router={router} cart={cart} authenticated={Boolean(token)}>{page}</ShopLayout>;
}
