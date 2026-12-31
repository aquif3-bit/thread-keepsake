import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, Search } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { ShopPage, ProductDetailPage } from './pages/ShopAndDetailPages';
import { CheckoutPage, AdminPage, TrackOrderPage } from './pages/CheckoutAndAdminPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Drawers() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    formatPrice,
    isSearchOpen,
    setIsSearchOpen,
    activeProducts,
  } = useStore();
  const [q, setQ] = useState('');

  return (
    <>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45">
          <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#230051]">Your Cart</h2>
              <button type="button" onClick={() => setIsCartOpen(false)} className="p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <p className="text-center text-sm text-[#6e7a7a] py-12">Your cart is empty.</p>
              ) : (
                cart.map((c, idx) => (
                  <div key={`${c.id}-${c.variantId}`} className="flex gap-3 pb-4 border-b border-gray-100">
                    <img src={c.image} alt={c.name} className="w-16 h-16 rounded-xl object-cover bg-[#f4f9f3]" />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="font-extrabold text-sm text-[#230051]">{c.name}</span>
                        <button type="button" onClick={() => removeFromCart(idx)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs text-[#6e7a7a]">{c.variantLabel}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-gray-200 rounded-full">
                          <button type="button" onClick={() => updateCartQty(idx, -1)} className="px-2 py-0.5 cursor-pointer"><Minus className="w-3 h-3" /></button>
                          <span className="px-2 text-xs font-bold">{c.qty}</span>
                          <button type="button" onClick={() => updateCartQty(idx, 1)} className="px-2 py-0.5 cursor-pointer"><Plus className="w-3 h-3" /></button>
                        </div>
                        <span className="font-extrabold text-sm text-[#230051]">{formatPrice(c.price * c.qty)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-200 bg-[#f4f9f3] space-y-3">
                <div className="flex justify-between font-extrabold text-lg text-[#230051]">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block text-center bg-[#0070ba] hover:bg-[#005ea6] text-white font-extrabold text-sm py-3.5 rounded-full"
                >
                  Proceed to PayPal Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#417746]" />
              <input
                type="text"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search dolls, totes, nursery mobiles..."
                className="flex-1 text-sm focus:outline-none"
              />
              <button type="button" onClick={() => setIsSearchOpen(false)} className="p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-2 max-h-72 overflow-y-auto">
              {activeProducts
                .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
                .map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4f9f3]"
                  >
                    <img src={p.image} alt={p.name} className="w-11 h-11 rounded-lg object-cover" />
                    <div>
                      <div className="font-extrabold text-sm text-[#230051]">{p.name}</div>
                      <div className="text-xs text-[#6e7a7a]">{p.subtitle}</div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SiteUnavailableError() {
  useEffect(() => {
    document.title = window.location.hostname || 'Site not found';
  }, []);
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#5f6368] flex items-center justify-center px-6 font-sans">
      <div className="max-w-lg w-full space-y-5">
        <div className="w-12 h-14 border-2 border-[#5f6368]/60 rounded-sm flex items-center justify-center text-2xl text-[#5f6368]">
          !
        </div>
        <h1 className="text-2xl font-normal text-[#202124]">This site can&rsquo;t be reached</h1>
        <p className="text-sm text-[#5f6368]">
          <strong>{window.location.hostname}</strong>&rsquo;s server IP address could not be found.
        </p>
        <div className="text-xs text-[#5f6368] space-y-1">
          <p>Try:</p>
          <ul className="list-disc pl-5 space-y-0.5">
            <li>Checking the connection</li>
            <li>Checking the proxy, firewall, and DNS configuration</li>
          </ul>
        </div>
        <p className="text-xs font-mono text-[#5f6368] pt-2">ERR_NAME_NOT_RESOLVED</p>
      </div>
    </div>
  );
}

function AppShell() {
  const { siteConfig } = useStore();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isMinimalCheckout = location.pathname === '/checkout' && params.get('from') === 'wadigold';

  if (siteConfig.siteEnabled === false && location.pathname !== '/admin') {
    return <SiteUnavailableError />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!isMinimalCheckout && <Header />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/nursery" element={<ShopPage title="Baby & Nursery Keepsakes" filterCategory="Nursery" />} />
          <Route path="/pets" element={<ShopPage title="For Pet Lovers" filterCategory="Totes" />} />
          <Route path="/gifts" element={<ShopPage title="Custom Gifts" />} />
          <Route path="/ornaments" element={<ShopPage title="Custom Ornaments" />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      {!isMinimalCheckout && <Footer />}
      <Drawers />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
