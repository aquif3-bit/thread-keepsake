import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <footer className="bg-[#2f5a34] text-white">
      {/* Newsletter Strip */}
      <div className="bg-[#3a6b3f] py-8 px-4">
        <div className="container-site flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="text-xl font-extrabold text-white">Get 10% off your first order</h3>
            <p className="text-sm text-white/85">Deals, new drops and gift ideas — straight from our Portland, OR studio.</p>
          </div>
          {joined ? (
            <p className="text-sm font-bold text-[#c1eac4]">Welcome! Use code KEEPSAKE10 at checkout.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setJoined(true);
              }}
              className="flex gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 md:w-64 rounded-full bg-white text-[#230051] px-4 py-2.5 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#c1eac4] hover:bg-white text-[#230051] font-extrabold text-sm px-6 py-2.5 cursor-pointer transition-colors"
              >
                Get my 10%
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer Columns */}
      <div className="container-site py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div className="space-y-2.5">
          <h4 className="text-lg font-extrabold text-white">Thread &amp; Keepsake™</h4>
          <p className="text-white/80">Handmade crochet keepsakes, stitched from your photos.</p>
          <p className="text-white/80">Portland, Oregon · (503) 741-9264</p>
          <p className="text-white/80">Email: studio@cottoncraftportland.com</p>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Information</h4>
          <ul className="space-y-1.5 text-white/80">
            <li><Link to="/shop" className="hover:text-white">Shop All Keepsakes</Link></li>
            <li><Link to="/nursery" className="hover:text-white">Baby &amp; Nursery</Link></li>
            <li><Link to="/pets" className="hover:text-white">For Pet Lovers</Link></li>
            <li><Link to="/admin" className="hover:text-white">Studio Admin</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Policies</h4>
          <ul className="space-y-1.5 text-white/80">
            <li><Link to="/checkout" className="hover:text-white">PayPal Checkout</Link></li>
            <li><Link to="/shop" className="hover:text-white">US Shipping Policy</Link></li>
            <li><Link to="/shop" className="hover:text-white">Unlimited Preview Edits</Link></li>
            <li><Link to="/shop" className="hover:text-white">Returns &amp; Guarantee</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Payments &amp; Social</h4>
          <p className="text-white/80">PayPal Only Accepted · Protected US Checkout</p>
          <span className="inline-block px-3 py-1 rounded-full bg-[#0070ba] text-white text-xs font-bold">
            PayPal Verified
          </span>
          <div className="flex items-center gap-2 pt-1">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a
              href="https://wa.me/15037419264"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Chat"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/35 border border-[#25D366]/50 text-[#c1eac4] text-xs font-bold transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12.03 2a9.94 9.94 0 0 0-8.48 15.14L2 22l5.02-1.52A9.95 9.95 0 1 0 12.03 2zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.34.03.54-.1.2-.15.34-.3.52-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.21.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.36.08.13.08.75-.16 1.43z"/></svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 py-5 text-center text-xs text-white/75">
        Copyright © 2026 Thread &amp; Keepsake Co. · Portland, OR. All rights reserved.
      </div>
    </footer>
  );
}
