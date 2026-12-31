import React, { createContext, useContext, useState, useEffect } from 'react';
import { NAV_LINKS, PRODUCTS } from '../data/siteData';

const StoreContext = createContext(null);

const STORAGE_KEY = 'thread_keepsake_config_v1';
const SYNC_CHANNEL = 'thread_keepsake_sync';

const DEFAULT_CONFIG = {
  siteEnabled: true,
  navLinks: NAV_LINKS,
  products: PRODUCTS,
  paypalEmail: 'billing@cottoncraftportland.com',
  paypalMeUrl: 'https://www.paypal.com/paypalme/cottoncraftportland',
  shortLinkSlug: 'tk-gift',
  adminUsername: 'admin',
  adminPassword: 'password',
};

function loadConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      siteEnabled: parsed.siteEnabled !== false,
      navLinks: Array.isArray(parsed.navLinks) ? parsed.navLinks : DEFAULT_CONFIG.navLinks,
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_CONFIG.products,
      paypalEmail: parsed.paypalEmail || DEFAULT_CONFIG.paypalEmail,
      paypalMeUrl: parsed.paypalMeUrl || DEFAULT_CONFIG.paypalMeUrl,
      shortLinkSlug: parsed.shortLinkSlug || DEFAULT_CONFIG.shortLinkSlug,
      adminUsername: parsed.adminUsername || DEFAULT_CONFIG.adminUsername,
      adminPassword: parsed.adminPassword || DEFAULT_CONFIG.adminPassword,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [siteConfig, setSiteConfig] = useState(loadConfig);

  useEffect(() => {
    let bc;
    try {
      bc = new BroadcastChannel(SYNC_CHANNEL);
      bc.onmessage = (e) => {
        if (e.data) setSiteConfig(e.data);
      };
    } catch {
      // ignore
    }
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setSiteConfig(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      if (bc) bc.close();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const saveSiteConfig = (next) => {
    setSiteConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      const bc = new BroadcastChannel(SYNC_CHANNEL);
      bc.postMessage(next);
      bc.close();
    } catch {
      // ignore
    }
  };

  const resetSiteConfig = () => saveSiteConfig(DEFAULT_CONFIG);

  const formatPrice = (amt) => `$${Number(amt || 0).toFixed(2)}`;

  const addToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id && c.variantId === item.variantId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === index ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeFromCart = (index) => setCart((prev) => prev.filter((_, i) => i !== index));
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartSubtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const activeNavLinks = siteConfig.navLinks.filter((l) => l.enabled !== false);
  const activeProducts = siteConfig.products.filter((p) => p.enabled !== false);

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        formatPrice,
        siteConfig,
        saveSiteConfig,
        resetSiteConfig,
        activeNavLinks,
        activeProducts,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
