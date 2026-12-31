import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Lock, ExternalLink, CheckCircle2, Plus, Trash2, Save, RotateCcw, Eye, EyeOff, Check, Copy } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const IMAGE_OPTIONS = [
  { label: 'Crochet Doll', value: '/images/tk-doll.jpg' },
  { label: 'Carry-Me Tote', value: '/images/tk-tote.jpg' },
  { label: 'Nursery Mobile', value: '/images/tk-nursery.jpg' },
  { label: 'Studio Collection', value: '/images/tk-hero.jpg' },
];

export function CheckoutPage() {
  const { cart, cartSubtotal, formatPrice, siteConfig, clearCart } = useStore();
  const [searchParams] = useSearchParams();
  const [routedItems, setRoutedItems] = useState([]);
  const [customer, setCustomer] = useState({ fullName: '', email: '', address: '', city: '', state: '', zip: '' });
  const [done, setDone] = useState(false);

  useEffect(() => {
    const itemsParam = searchParams.get('items');
    if (itemsParam) {
      try {
        const parsed = JSON.parse(itemsParam);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRoutedItems(parsed);
        }
      } catch {
        // ignore invalid json
      }
      setCustomer({
        fullName: searchParams.get('fullName') || '',
        email: searchParams.get('email') || '',
        address: searchParams.get('address') || '',
        city: searchParams.get('city') || '',
        state: searchParams.get('state') || '',
        zip: searchParams.get('zip') || '',
      });
    }
  }, [searchParams]);

  const activeCart = routedItems.length > 0 ? routedItems : cart;
  const activeSubtotal =
    routedItems.length > 0
      ? routedItems.reduce((sum, item) => sum + Number(item.price) * Number(item.qty || 1), 0)
      : cartSubtotal;

  const paypalLink = `${siteConfig.paypalMeUrl.replace(/\/$/, '')}/${activeSubtotal.toFixed(2)}`;

  if (done) {
    return (
      <main className="py-16 bg-white">
        <div className="container-site max-w-lg text-center space-y-5 bg-[#f4f9f3] rounded-3xl p-8 border border-gray-200">
          <CheckCircle2 className="w-12 h-12 text-[#417746] mx-auto" />
          <h1 className="text-3xl font-extrabold text-[#230051]">Complete with PayPal</h1>
          <p className="text-sm text-[#4a5454]">
            Thank you, {customer.fullName || 'friend'}! Complete your PayPal payment to{' '}
            <strong>{siteConfig.paypalEmail}</strong> below.
          </p>
          <a
            href={paypalLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#0070ba] hover:bg-[#005ea6] text-white font-extrabold text-sm px-8 py-4 rounded-full"
          >
            <span>Open PayPal — {formatPrice(activeSubtotal)}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <div>
            <Link to="/" className="text-xs font-bold text-[#417746] underline">
              Back to Thread &amp; Keepsake
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 bg-white">
      <div className="container-site max-w-5xl space-y-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#417746]">Secure US Checkout</span>
          <h1 className="text-3xl font-extrabold text-[#230051]">PayPal Checkout</h1>
          <p className="text-sm text-[#6e7a7a]">PayPal Only Accepted · Dispatched from Portland, Oregon</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
              clearCart();
            }}
            className="lg:col-span-7 bg-[#f4f9f3] rounded-3xl p-6 sm:p-8 space-y-4 border border-gray-200"
          >
            <h2 className="text-xl font-extrabold text-[#230051]">US Shipping Details</h2>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={customer.fullName}
              onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={customer.email}
              onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              required
              placeholder="Street Address"
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="City"
                value={customer.city}
                onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="State"
                value={customer.state}
                onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="ZIP"
                value={customer.zip}
                onChange={(e) => setCustomer({ ...customer, zip: e.target.value })}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <div className="pt-3 border-t border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#230051]">Payment</span>
                <span className="px-3 py-1 rounded-full bg-[#0070ba] text-white text-xs font-bold">PayPal Only Accepted</span>
              </div>
              <button
                type="submit"
                disabled={activeCart.length === 0}
                className="w-full bg-[#0070ba] hover:bg-[#005ea6] disabled:opacity-40 text-white font-extrabold text-sm py-4 rounded-full cursor-pointer"
              >
                Pay with PayPal — {formatPrice(activeSubtotal)}
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5 bg-[#fdfdfb] border border-gray-200 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#230051]">Order Summary</h2>
            {activeCart.length === 0 ? (
              <p className="text-sm text-[#6e7a7a]">Your cart is empty.</p>
            ) : (
              <div className="space-y-3">
                {activeCart.map((c, idx) => (
                  <div key={`${c.id}-${idx}`} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      {c.image && <img src={c.image} alt={c.name} className="w-11 h-11 rounded-xl object-cover" />}
                      <div>
                        <div className="font-bold text-[#230051]">{c.name}</div>
                        <div className="text-xs text-[#6e7a7a]">{c.variantLabel} × {c.qty}</div>
                      </div>
                    </div>
                    <span className="font-extrabold text-[#230051]">{formatPrice(c.price * c.qty)}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-200 flex justify-between font-extrabold text-lg text-[#230051]">
                  <span>Total</span>
                  <span>{formatPrice(activeSubtotal)}</span>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

export function AdminPage() {
  const { siteConfig, saveSiteConfig, resetSiteConfig } = useStore();
  const [authed, setAuthed] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(siteConfig)));
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const shortUrl = `${window.location.origin}/?ref=${draft.shortLinkSlug || 'tk-gift'}`;

  if (!authed) {
    return (
      <main className="py-16 bg-[#f4f9f3] min-h-[70vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-5">
          <div className="text-center space-y-1.5">
            <span className="w-12 h-12 rounded-full bg-[#c1eac4] text-[#2f5a34] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-extrabold text-[#230051]">Studio Secret Admin</h1>
            <p className="text-xs text-[#6e7a7a]">Manage menu, custom gifting items, pricing, and short link.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (username === 'admin' && password === 'password') {
                setAuthed(true);
                setDraft(JSON.parse(JSON.stringify(siteConfig)));
              } else {
                setErr('Invalid username or password.');
              }
            }}
            className="space-y-3"
          >
            <input
              type="text"
              required
              placeholder="Username (admin)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            {err && <p className="text-xs text-red-600">{err}</p>}
            <button type="submit" className="w-full bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-sm py-3.5 rounded-full cursor-pointer">
              Unlock Admin Panel
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 bg-[#f4f9f3]">
      <div className="container-site max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#417746]">Thread &amp; Keepsake</p>
            <h1 className="text-3xl font-extrabold text-[#230051]">Secret Admin &amp; Short Link</h1>
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => {
                resetSiteConfig();
                setTimeout(() => {
                  const raw = localStorage.getItem('thread_keepsake_config_v1');
                  if (raw) setDraft(JSON.parse(raw));
                }, 50);
              }}
              className="inline-flex items-center gap-1.5 border border-gray-300 bg-white px-4 py-2.5 rounded-full text-xs font-bold text-[#230051] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={() => {
                saveSiteConfig(draft);
                setSaved(true);
                setTimeout(() => setSaved(false), 2500);
              }}
              className="inline-flex items-center gap-1.5 bg-[#417746] hover:bg-[#356239] text-white px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
            >
              {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{saved ? 'Saved & Synced!' : 'Save & Sync Live'}</span>
            </button>
          </div>
        </div>

        {/* Short Link Card */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 space-y-3">
          <h2 className="text-xl font-extrabold text-[#230051]">Custom Gifting Short Link</h2>
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <input
              type="text"
              value={draft.shortLinkSlug || ''}
              onChange={(e) => setDraft({ ...draft, shortLinkSlug: e.target.value })}
              placeholder="tk-gift"
              className="border border-gray-200 rounded-xl px-3.5 py-2 text-sm w-44"
            />
            <div className="flex-1 bg-[#f4f9f3] px-4 py-2 rounded-xl text-sm font-bold text-[#417746] truncate w-full">
              {shortUrl}
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(shortUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 bg-[#c1eac4] text-[#2f5a34] font-extrabold text-xs px-4 py-2.5 rounded-full cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied!' : 'Copy Short Link'}</span>
            </button>
          </div>
        </section>

        {/* Menu Editor */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 space-y-4">
          <h2 className="text-xl font-extrabold text-[#230051]">Header Navigation Menu</h2>
          <div className="space-y-2.5">
            {draft.navLinks.map((l, idx) => (
              <div key={l.id || idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2.5 items-center">
                <input
                  type="text"
                  value={l.label}
                  onChange={(e) => {
                    const next = [...draft.navLinks];
                    next[idx].label = e.target.value;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  value={l.to}
                  onChange={(e) => {
                    const next = [...draft.navLinks];
                    next[idx].to = e.target.value;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  className="border border-gray-200 rounded-xl px-3 py-2 text-sm text-[#6e7a7a]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = [...draft.navLinks];
                    next[idx].enabled = next[idx].enabled === false ? true : false;
                    setDraft({ ...draft, navLinks: next });
                  }}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    l.enabled !== false ? 'bg-[#c1eac4] text-[#2f5a34]' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {l.enabled !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{l.enabled !== false ? 'Visible' : 'Hidden'}</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Products Editor */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#230051]">Gifting Listings</h2>
            <button
              type="button"
              onClick={() => {
                const id = `custom-${Date.now()}`;
                setDraft({
                  ...draft,
                  products: [
                    ...draft.products,
                    {
                      id,
                      slug: id,
                      name: 'New Custom Keepsake',
                      badge: 'NEW',
                      category: 'Custom Gifts',
                      subtitle: 'Personalized from your photo.',
                      description: 'Custom keepsake stitched in our studio.',
                      image: '/images/tk-doll.jpg',
                      rating: 5.0,
                      reviewCount: 18,
                      enabled: true,
                      variants: [
                        { id: `${id}-std`, label: 'Standard', price: 84.0, available: true },
                        { id: `${id}-dlx`, label: 'Heirloom', price: 144.0, available: true },
                      ],
                    },
                  ],
                });
              }}
              className="inline-flex items-center gap-1 bg-[#417746] text-white text-xs font-extrabold px-4 py-2 rounded-full cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Gift Item
            </button>
          </div>

          <div className="space-y-4">
            {draft.products.map((p, idx) => (
              <div key={p.id} className="border border-gray-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-11 h-11 rounded-xl object-cover" />
                    <span className="font-extrabold text-[#230051]">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = [...draft.products];
                        next[idx].enabled = next[idx].enabled === false ? true : false;
                        setDraft({ ...draft, products: next });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                        p.enabled !== false ? 'bg-[#c1eac4] text-[#2f5a34]' : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {p.enabled !== false ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, products: draft.products.filter((_, i) => i !== idx) })}
                      className="p-1.5 text-gray-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => {
                      const next = [...draft.products];
                      next[idx].name = e.target.value;
                      setDraft({ ...draft, products: next });
                    }}
                    className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
                  />
                  <select
                    value={p.image}
                    onChange={(e) => {
                      const next = [...draft.products];
                      next[idx].image = e.target.value;
                      setDraft({ ...draft, products: next });
                    }}
                    className="border border-gray-200 rounded-xl px-3 py-2 text-sm"
                  >
                    {IMAGE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    {p.variants?.map((v, vIdx) => (
                      <input
                        key={v.id}
                        type="number"
                        step="0.01"
                        value={v.price}
                        onChange={(e) => {
                          const next = [...draft.products];
                          next[idx].variants[vIdx].price = parseFloat(e.target.value) || 0;
                          setDraft({ ...draft, products: next });
                        }}
                        className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-sm"
                      />
                    ))}
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={p.description}
                  onChange={(e) => {
                    const next = [...draft.products];
                    next[idx].description = e.target.value;
                    setDraft({ ...draft, products: next });
                  }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
