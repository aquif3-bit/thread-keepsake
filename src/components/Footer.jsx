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

        <div className="space-y-2">
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Payments</h4>
          <p className="text-white/80">PayPal Only Accepted · Protected US Checkout</p>
          <span className="inline-block mt-1 px-3 py-1 rounded-full bg-[#0070ba] text-white text-xs font-bold">
            PayPal Verified
          </span>
        </div>
      </div>

      <div className="border-t border-white/15 py-5 text-center text-xs text-white/75">
        Copyright © 2026 Thread &amp; Keepsake Co. · Portland, OR. All rights reserved.
      </div>
    </footer>
  );
}
