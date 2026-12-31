import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, PackageSearch } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { activeNavLinks, cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      {/* Top Announcement Bar */}
      <div className="bg-[#417746] text-white text-xs py-2 px-4 text-center flex items-center justify-center gap-2.5 flex-wrap">
        <span className="bg-white text-[#417746] font-extrabold px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase">
          Going fast
        </span>
        <span>Only 10 custom spots left in this week&apos;s Portland studio run</span>
        <Link to="/shop" className="underline font-bold hover:opacity-90">
          Claim yours →
        </Link>
      </div>

      {/* Utility Row */}
      <div className="container-site grid grid-cols-[1fr_auto_1fr] items-center h-16 gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 -ml-2 text-[#230051]"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-[#f4f9f3] border border-gray-200 rounded-full px-4 py-1.5 text-xs text-[#6e7a7a] hover:border-[#417746] cursor-pointer w-52"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search our store</span>
          </button>
        </div>

        {/* Brand Wordmark */}
        <Link to="/" className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight text-[#230051]">
          <span>Thread</span>
          <span className="w-6 h-6 rounded-full bg-[#417746] text-white text-xs flex items-center justify-center">
            &amp;
          </span>
          <span>Keepsake</span>
        </Link>

        {/* Right Utility Icons */}
        <div className="flex items-center justify-end gap-2.5 text-xs font-bold text-[#230051]">
          <Link
            to="/track-order"
            title="Track Order"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#eef6ee] hover:bg-[#c1eac4] text-[#2f5a34] text-[11px] font-bold transition-colors whitespace-nowrap"
          >
            <PackageSearch className="w-3.5 h-3.5" />
            <span>Track</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 hover:text-[#417746] cursor-pointer"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#417746] text-white text-[10px] flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav aria-label="Main" className="hidden md:flex items-center justify-center gap-8 py-2.5 border-t border-gray-100 text-sm font-bold text-[#230051]">
        {activeNavLinks.map((l) => (
          <Link key={l.id || l.to} to={l.to} className="hover:text-[#417746] transition-colors">
            {l.label}
          </Link>
        ))}
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-5 py-4 space-y-2.5">
          {activeNavLinks.map((l) => (
            <Link
              key={l.id || l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 font-bold text-[#230051]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/track-order"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 font-bold text-[#417746]"
          >
            Track Order
          </Link>
        </div>
      )}
    </header>
  );
}
