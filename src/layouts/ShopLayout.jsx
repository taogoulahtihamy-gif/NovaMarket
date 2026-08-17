import { Navbar } from '../components/Navbar.jsx';
import { Footer } from '../components/Footer.jsx';
export function ShopLayout({ router, cart, authenticated, children }) { return <div className="shop-shell"><Navbar path={router.path} navigate={router.navigate} cartCount={cart.count} authenticated={authenticated}/><main className="page-transition" key={router.path}>{children}</main><Footer navigate={router.navigate}/>{cart.lastAdded && <div className="cart-toast" role="status">✓ {cart.lastAdded} ajouté au panier</div>}</div>; }
