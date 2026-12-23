import { useCallback, useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { DemoBadge } from './components/DemoBadge';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { useStore } from './store/useStore';
import type { RoutePath } from './types';
import { formatRs } from './utils/format';

function parseRouteFromLocation(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  const path = window.location.pathname.toLowerCase();

  const check = (candidate: string): RoutePath | null => {
    if (candidate === '/admin' || candidate.startsWith('/admin/')) return 'admin';
    if (candidate === '/menu' || candidate.startsWith('/menu/')) return 'menu';
    if (candidate === '/about' || candidate.startsWith('/about/')) return 'about';
    if (candidate === '/contact' || candidate.startsWith('/contact/')) return 'contact';
    if (candidate === '/' || candidate === '') return 'home';
    return null;
  };

  if (hash) {
    const matched = check(hash.startsWith('/') ? hash : `/${hash}`);
    if (matched) return matched;
  }

  return check(path) ?? 'home';
}

export default function App() {
  const store = useStore();
  const [route, setRoute] = useState<RoutePath>(() => parseRouteFromLocation());
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Listen to both pathname popstate and hashchange (supports /admin and #/admin)
  useEffect(() => {
    const sync = () => setRoute(parseRouteFromLocation());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((target: RoutePath) => {
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (id: string) => {
      const dish = store.menu.find((m) => m.id === id);
      store.addToCart(id);
      if (dish) showToast(`Added ${dish.name} to bag`);
    },
    [store, showToast]
  );

  const showMobileStickyCart = route !== 'admin' && store.cartCount > 0 && !cartOpen;

  return (
    <div className="flex min-h-screen flex-col bg-[#111113] text-[#F5F3EF]">
      <DemoBadge />

      <Header
        route={route}
        onNavigate={navigate}
        cartCount={store.cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main content offset for fixed 28px DemoBadge + 56px Header = 84px */}
      <main className={`flex-1 pt-[84px] ${showMobileStickyCart ? 'pb-20 md:pb-0' : ''}`}>
        {route === 'home' && (
          <HomePage
            menu={store.menu}
            reviews={store.reviews}
            cart={store.cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={store.updateCartQty}
            onNavigate={navigate}
            onSubmitReview={store.addReview}
          />
        )}

        {route === 'menu' && (
          <MenuPage
            menu={store.menu}
            cart={store.cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={store.updateCartQty}
          />
        )}

        {route === 'about' && <AboutPage onNavigate={navigate} />}

        {route === 'contact' && <ContactPage />}

        {route === 'admin' && (
          <AdminPage
            isAuthed={store.isAdminAuthed}
            onLogin={store.loginAdmin}
            onLogout={store.logoutAdmin}
            onNavigate={navigate}
            menu={store.menu}
            orders={store.orders}
            reviews={store.reviews}
            customers={store.customers}
            onUpdateOrderStatus={store.updateOrderStatus}
            onAddMenuItem={store.addMenuItem}
            onUpdateMenuItem={store.updateMenuItem}
            onDeleteMenuItem={store.deleteMenuItem}
            onToggleAvailability={store.toggleMenuAvailability}
            onUpdateReviewStatus={store.updateReviewStatus}
            onDeleteReview={store.deleteReview}
            onResetDemo={store.resetDemoData}
            onToast={showToast}
          />
        )}
      </main>

      {route !== 'admin' && <Footer onNavigate={navigate} />}

      {/* Sticky Cart Button (mobile) */}
      {showMobileStickyCart && (
        <div className="fixed right-4 bottom-3 left-4 z-30 md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-11 w-full items-center justify-between rounded-xl bg-[#E69B2E] px-4 text-sm font-semibold text-[#111113] shadow-xl shadow-black/40 transition-transform active:scale-[0.98]"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              View Bag ({store.cartCount})
            </span>
            <span className="font-mono-tabular">{formatRs(store.cartSubtotal)}</span>
          </button>
        </div>
      )}

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={store.cartDetailed}
        subtotal={store.cartSubtotal}
        onUpdateQty={store.updateCartQty}
        onRemove={store.removeFromCart}
        onClear={store.clearCart}
        onPlaceOrder={store.placeOrder}
        onGoToMenu={() => navigate('menu')}
        onOrderCreatedToast={(orderNum) => showToast(`Order ${orderNum} placed`)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-18 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#E69B2E]/35 bg-[#202025] px-4 py-2 text-xs font-medium text-[#F5F3EF] shadow-xl md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
