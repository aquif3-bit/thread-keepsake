import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2, Plus, Trash2, Save, RotateCcw, Eye, EyeOff, Check, Copy, ArrowLeft, MapPin } from 'lucide-react';
import { State, City } from 'country-state-city';
import { useStore } from '../context/StoreContext';
import { ALL_COUNTRIES } from '../data/countries';

const COUNTRY_DATA = {
  us: {
    name: 'United States',
    phoneCode: '+1',
    postalLabel: 'ZIP / PIN Code',
    streets: [
      { street: 'W Burnside St', city: 'Portland', state: 'OR', zip: '97209' },
      { street: 'Congress Ave', city: 'Austin', state: 'TX', zip: '78701' },
      { street: 'N Michigan Ave', city: 'Chicago', state: 'IL', zip: '60611' },
      { street: 'Broadway', city: 'New York', state: 'NY', zip: '10012' },
      { street: 'Market St', city: 'San Francisco', state: 'CA', zip: '94103' },
      { street: 'Pike St', city: 'Seattle', state: 'WA', zip: '98101' },
    ],
  },
  ca: {
    name: 'Canada',
    phoneCode: '+1',
    postalLabel: 'Postal Code',
    streets: [
      { street: 'Yonge St', city: 'Toronto', state: 'ON', zip: 'M5B 2H1' },
      { street: 'Robson St', city: 'Vancouver', state: 'BC', zip: 'V6B 2B8' },
      { street: 'Rue Sainte-Catherine', city: 'Montreal', state: 'QC', zip: 'H3B 1A7' },
    ],
  },
  gb: {
    name: 'United Kingdom',
    phoneCode: '+44',
    postalLabel: 'Postcode',
    streets: [
      { street: 'Oxford St', city: 'London', state: 'Greater London', zip: 'W1D 1BS' },
      { street: 'Deansgate', city: 'Manchester', state: 'Greater Manchester', zip: 'M3 4LQ' },
    ],
  },
  au: {
    name: 'Australia',
    phoneCode: '+61',
    postalLabel: 'Postcode',
    streets: [
      { street: 'George St', city: 'Sydney', state: 'NSW', zip: '2000' },
      { street: 'Collins St', city: 'Melbourne', state: 'VIC', zip: '3000' },
    ],
  },
  in: {
    name: 'India',
    phoneCode: '+91',
    postalLabel: 'PIN Code',
    streets: [
      { street: 'MG Road', city: 'Bengaluru', state: 'Karnataka', zip: '560001' },
      { street: 'Connaught Place', city: 'New Delhi', state: 'Delhi', zip: '110001' },
      { street: 'Marine Drive', city: 'Mumbai', state: 'Maharashtra', zip: '400020' },
    ],
  },
  worldwide: {
    name: 'Other / Worldwide',
    phoneCode: '+1',
    postalLabel: 'Postal / PIN Code',
    streets: [],
  },
};

const PHONE_CODES = [
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+49', label: 'DE (+49)' },
  { code: '+33', label: 'FR (+33)' },
  { code: '+966', label: 'SA (+966)' },
];

function inferStateFromPostal(country, postal) {
  const c = (country || 'us').toLowerCase();
  const p = (postal || '').trim().toUpperCase();
  if (!p) return null;
  if (c === 'us') {
    const clean = p.replace(/\D/g, '');
    if (clean.length < 3) return null;
    const p3 = parseInt(clean.slice(0, 3), 10);
    if (p3 >= 100 && p3 <= 149) return { state: 'NY', city: 'New York' };
    if (p3 >= 750 && p3 <= 799) return { state: 'TX', city: 'Austin' };
    if (p3 >= 900 && p3 <= 961) return { state: 'CA', city: 'Los Angeles' };
    if (p3 >= 970 && p3 <= 979) return { state: 'OR', city: 'Portland' };
    if (p3 >= 980 && p3 <= 994) return { state: 'WA', city: 'Seattle' };
    if (p3 >= 600 && p3 <= 629) return { state: 'IL', city: 'Chicago' };
    if (p3 >= 800 && p3 <= 816) return { state: 'CO', city: 'Denver' };
  }
  if (c === 'in' && /^\d{6}$/.test(p)) {
    if (p[0] === '1') return { state: 'Delhi', city: 'New Delhi' };
    if (p[0] === '4') return { state: 'Maharashtra', city: 'Mumbai' };
    if (p[0] === '5') return { state: 'Karnataka', city: 'Bengaluru' };
  }
  if (c === 'ca' && p.length >= 1) {
    if (p[0] === 'M') return { state: 'ON', city: 'Toronto' };
    if (p[0] === 'V') return { state: 'BC', city: 'Vancouver' };
    if (p[0] === 'H') return { state: 'QC', city: 'Montreal' };
  }
  if (c === 'au' && /^\d{4}$/.test(p)) {
    if (p[0] === '2') return { state: 'NSW', city: 'Sydney' };
    if (p[0] === '3') return { state: 'VIC', city: 'Melbourne' };
  }
  return null;
}

const IMAGE_OPTIONS = [
  { label: 'Crochet Doll', value: '/images/tk-doll.jpg' },
  { label: 'Carry-Me Tote', value: '/images/tk-tote.jpg' },
  { label: 'Nursery Mobile', value: '/images/tk-nursery.jpg' },
  { label: 'Studio Collection', value: '/images/tk-hero.jpg' },
];

export function CheckoutPage() {
  const { cart, cartSubtotal, formatPrice, siteConfig, clearCart } = useStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [routedItems, setRoutedItems] = useState([]);
  const [purchasedSummary, setPurchasedSummary] = useState([]);
  const [purchasedTotal, setPurchasedTotal] = useState(0);
  const [cachedName, setCachedName] = useState('');
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tk_last_customer_v1') || 'null');
      if (saved && saved.fullName) return { country: 'us', phoneCode: '+1', ...saved };
    } catch {
      // ignore
    }
    return { country: 'us', phoneCode: '+1', fullName: '', email: '', phone: '', address: '', city: '', state: '', zip: '' };
  });
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [pinMatchedState, setPinMatchedState] = useState('');
  const timerRef = useRef(null);
  const [done, setDone] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const isMinimal = searchParams.get('from') === 'wadigold';

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tk_last_customer_v1') || 'null');
      if (saved && saved.fullName) setCachedName(saved.fullName);
    } catch {
      // ignore
    }
  }, []);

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
        country: searchParams.get('country') || 'us',
        fullName: searchParams.get('fullName') || '',
        email: searchParams.get('email') || '',
        phone: searchParams.get('phone') || '',
        address: searchParams.get('address') || '',
        city: searchParams.get('city') || '',
        state: searchParams.get('state') || '',
        zip: searchParams.get('zip') || '',
      });
    }
  }, [searchParams]);

  useEffect(() => {
    const q = customer.address.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const cCode = customer.country || 'us';
    const cInfo = COUNTRY_DATA[cCode] || COUNTRY_DATA.us;
    const numMatch = q.match(/^(\d+)\s*(.*)$/);
    const houseNum = numMatch ? numMatch[1] : '412';
    const streetPart = (numMatch ? numMatch[2] : q).toLowerCase();
    const localMatches = cInfo.streets.filter(
      (s) => !streetPart || s.street.toLowerCase().includes(streetPart) || s.city.toLowerCase().includes(streetPart)
    )
      .slice(0, 4)
      .map((s) => ({
        address: `${houseNum} ${s.street}`,
        city: s.city,
        state: s.state,
        zip: s.zip,
        label: `${houseNum} ${s.street}, ${s.city}, ${s.state} ${s.zip}`,
      }));
    setSuggestions(localMatches);
    if (localMatches.length > 0 && streetPart.length >= 3) {
      setCustomer((prev) => ({
        ...prev,
        city: localMatches[0].city,
        state: localMatches[0].state,
        zip: localMatches[0].zip,
      }));
      setPinMatchedState(`Matched state: ${localMatches[0].state}`);
    }

    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      try {
        const ccParam = cCode && cCode !== 'worldwide' ? `&countrycodes=${cCode}` : '';
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1${ccParam}&limit=5&q=${encodeURIComponent(q)}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const remote = data
            .filter((d) => d.address)
            .map((d) => {
              const a = d.address;
              const st = [a.house_number, a.road].filter(Boolean).join(' ') || d.display_name.split(',')[0];
              const city = a.city || a.town || a.village || a.county || '';
              const state = a.state || '';
              const zip = a.postcode || '';
              return { address: st, city, state, zip, label: [st, city, state, zip].filter(Boolean).join(', ') };
            });
          if (remote.length > 0) setSuggestions(remote);
        }
      } catch {
        // keep local suggestions
      }
    }, 300);

    return () => clearTimeout(timerRef.current);
  }, [customer.address, customer.country]);

  const activeCart = routedItems.length > 0 ? routedItems : cart;
  const activeSubtotal =
    routedItems.length > 0
      ? routedItems.reduce((sum, item) => sum + Number(item.price) * Number(item.qty || 1), 0)
      : cartSubtotal;

  const isoUpper = (customer.country || 'us').toUpperCase();
  const countryStates = isoUpper !== 'WORLDWIDE' ? State.getStatesOfCountry(isoUpper) : [];
  const selectedStateObj = countryStates.find(
    (s) =>
      s.isoCode.toLowerCase() === (customer.state || '').toLowerCase() ||
      s.name.toLowerCase() === (customer.state || '').toLowerCase()
  );
  const countryCities =
    isoUpper !== 'WORLDWIDE'
      ? selectedStateObj
        ? City.getCitiesOfState(isoUpper, selectedStateObj.isoCode)
        : City.getCitiesOfCountry(isoUpper)
      : [];

  const handleCitySelect = async (cityName) => {
    const cityObj = countryCities.find((c) => c.name === cityName);
    const stObj = cityObj ? countryStates.find((s) => s.isoCode === cityObj.stateCode) : null;
    const cInfo = COUNTRY_DATA[customer.country || 'us'] || COUNTRY_DATA.worldwide;
    const preset = cInfo.streets?.find((s) => s.city.toLowerCase() === cityName.toLowerCase());
    setCustomer((prev) => ({
      ...prev,
      city: cityName,
      state: stObj ? stObj.name : preset ? preset.state : prev.state,
      zip: preset ? preset.zip : prev.zip,
    }));
    if (stObj) setPinMatchedState(`Matched state: ${stObj.name}`);
    if (!preset && cityName) {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&city=${encodeURIComponent(cityName)}&countrycodes=${customer.country || 'us'}&limit=1`
        );
        const data = await res.json();
        if (Array.isArray(data) && data[0]?.address?.postcode) {
          setCustomer((prev) => ({ ...prev, zip: data[0].address.postcode }));
        }
      } catch {
        // ignore
      }
    }
  };

  // Map first item to its Thread & Keepsake product route for Back navigation
  const firstItemId = activeCart[0]?.id || 'memorial-doll';
  const slugMap = {
    'memorial-doll': 'the-memorial-doll',
    'dad-doll': 'the-dad-doll',
    'grandma-doll': 'the-grandma-doll',
    'sweet-bow-tote': 'sweet-bow-carry-me-tote',
    'pet-moon-mobile': 'pet-moon-nursery-mobile',
    'family-collector-set': 'family-collector-gift-set',
  };
  const targetProductPath = `/products/${slugMap[firstItemId] || 'the-memorial-doll'}`;

  useEffect(() => {
    if (!isMinimal) return;
    window.history.pushState({ tkBackToProduct: true }, '', window.location.href);
    const onPopState = () => {
      navigate(targetProductPath, { replace: true });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [isMinimal, navigate, targetProductPath]);

  if (done) {
    const paypalLink = `${siteConfig.paypalMeUrl.replace(/\/$/, '')}/${purchasedTotal.toFixed(2)}`;
    const handleSaveReceipt = () => {
      const text = [
        `Order Number: ${orderNumber}`,
        `Status: Payment Confirmed`,
        `Total: ${formatPrice(purchasedTotal)}`,
        `Email: ${customer.email}`,
        `Phone: ${customer.phone}`,
        `Shipping: ${customer.address}, ${customer.city}, ${customer.state} ${customer.zip}`,
      ].join('\n');
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${orderNumber}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <main className="py-16 bg-white min-h-[75vh] flex items-center justify-center px-4">
        <div className="container-site max-w-lg text-center space-y-5 bg-[#f4f9f3] rounded-3xl p-8 border border-gray-200">
          <CheckCircle2 className="w-14 h-14 text-[#417746] mx-auto" />
          <div className="space-y-1">
            <span className="inline-block bg-[#c1eac4] text-[#2f5a34] font-extrabold text-xs px-3 py-1 rounded-full">
              Order #{orderNumber}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">
              Payment Confirmed
            </h1>
          </div>
          <p className="text-base text-[#4a5454] leading-relaxed">
            Your payment is received and you will get the item delivered shortly.
          </p>
          {!isMinimal && purchasedSummary.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-gray-200 text-left space-y-2.5 text-sm">
              <div className="font-extrabold text-[#230051]">Order Receipt · PayPal ({siteConfig.paypalEmail})</div>
              {purchasedSummary.map((item, i) => (
                <div key={i} className="flex justify-between text-[#4a5454]">
                  <span>{item.name} ({item.variantLabel}) × {item.qty}</span>
                  <span className="font-bold text-[#230051]">{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100 flex justify-between font-extrabold text-[#230051]">
                <span>Total Paid</span>
                <span>{formatPrice(purchasedTotal)}</span>
              </div>
              <a
                href={paypalLink}
                target="_blank"
                rel="noreferrer"
                className="block text-center mt-2 bg-[#0070ba] hover:bg-[#005ea6] text-white font-extrabold text-xs py-2.5 rounded-full"
              >
                Open PayPal Receipt / Checkout ({formatPrice(purchasedTotal)})
              </a>
            </div>
          )}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSaveReceipt}
              className="inline-flex items-center gap-2 border-2 border-[#417746] text-[#417746] hover:bg-[#417746] hover:text-white font-extrabold text-xs px-5 py-2.5 rounded-full cursor-pointer"
            >
              Save Order
            </button>
            <button
              type="button"
              onClick={() => navigate(`/track-order?order=${orderNumber}`)}
              className="inline-flex items-center gap-2 bg-[#230051] hover:opacity-90 text-white font-extrabold text-xs px-5 py-2.5 rounded-full cursor-pointer"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => navigate(targetProductPath)}
              className="inline-flex items-center gap-2 bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-xs px-5 py-2.5 rounded-full cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Item</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 bg-white min-h-screen">
      <div className="container-site max-w-4xl space-y-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[#230051]">Checkout</h1>
            <p className="text-sm text-[#6e7a7a]">PayPal Only Accepted · Protected US Checkout</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(targetProductPath)}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#417746] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              try {
                localStorage.setItem('tk_last_customer_v1', JSON.stringify(customer));
              } catch {
                // ignore
              }
              const newOrd = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
              setOrderNumber(newOrd);
              setPurchasedSummary(activeCart);
              setPurchasedTotal(activeSubtotal);
              try {
                const existing = JSON.parse(localStorage.getItem('tk_saved_orders_v1') || '[]');
                existing.unshift({
                  orderNumber: newOrd,
                  customer: { ...customer },
                  total: activeSubtotal,
                  status: 'Order Confirmed — Redirected to PayPal',
                  createdAt: new Date().toLocaleDateString(),
                });
                localStorage.setItem('tk_saved_orders_v1', JSON.stringify(existing.slice(0, 20)));
              } catch {
                // ignore
              }
              const rawMe = (siteConfig.paypalMeUrl || '').trim();
              const amt = activeSubtotal.toFixed(2);
              let realPaypalUrl = '';
              if (rawMe) {
                const baseMe = rawMe.startsWith('http')
                  ? rawMe.replace(/\/$/, '')
                  : `https://www.paypal.com/paypalme/${rawMe.replace(/^@/, '')}`;
                realPaypalUrl = `${baseMe}/${amt}`;
              } else {
                realPaypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(
                  siteConfig.paypalEmail || 'billing@cottoncraftportland.com'
                )}&amount=${amt}&currency_code=USD&item_name=${encodeURIComponent(`Order #${newOrd}`)}`;
              }
              setDone(true);
              clearCart();
              window.location.href = realPaypalUrl;
            }}
            className="lg:col-span-7 bg-[#f4f9f3] rounded-3xl p-6 sm:p-8 space-y-4 border border-gray-200"
          >
            {cachedName && (
              <div className="bg-[#c1eac4]/60 border border-[#417746]/30 rounded-xl px-4 py-2.5 text-sm font-bold text-[#2f5a34]">
                Welcome back, {cachedName}! Your last saved address is ready below.
              </div>
            )}
            <h2 className="text-xl font-extrabold text-[#230051]">Shipping &amp; Tracking</h2>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={customer.fullName}
              onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                required
                pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                placeholder="Email (for Tracking)"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              />
              <div className="flex gap-1.5">
                <select
                  aria-label="Country calling code"
                  value={customer.phoneCode || '+1'}
                  onChange={(e) => setCustomer({ ...customer, phoneCode: e.target.value })}
                  className="bg-white border border-gray-200 rounded-xl px-2 py-2.5 text-xs shrink-0 max-w-[140px]"
                >
                  {ALL_COUNTRIES.map((c) => (
                    <option key={`${c.code}-${c.dial}`} value={c.dial}>
                      {c.code.toUpperCase()} ({c.dial})
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  required
                  placeholder="Phone (for Tracking)"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full min-w-0 bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            </div>
            <select
              value={customer.country || 'us'}
              onChange={(e) => {
                const nextC = e.target.value;
                const cMeta = ALL_COUNTRIES.find((c) => c.code === nextC);
                const cObj = COUNTRY_DATA[nextC] || COUNTRY_DATA.worldwide;
                const first = cObj.streets?.[0];
                setCustomer((prev) => ({
                  ...prev,
                  country: nextC,
                  phoneCode: cMeta ? cMeta.dial : cObj.phoneCode || '+1',
                  city: first ? first.city : '',
                  state: first ? first.state : '',
                  zip: first ? first.zip : '',
                }));
                setPinMatchedState(first ? `Matched state: ${first.state}` : '');
              }}
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {countryStates.length > 0 && (
                <select
                  aria-label="Select state"
                  value={selectedStateObj ? selectedStateObj.name : '__custom__'}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '__custom__') return;
                    const cInfo = COUNTRY_DATA[customer.country || 'us'] || COUNTRY_DATA.us;
                    const m = cInfo.streets.find((s) => s.state.toLowerCase() === val.toLowerCase());
                    setCustomer((prev) => ({
                      ...prev,
                      state: val,
                      city: '',
                      zip: m ? m.zip : prev.zip,
                    }));
                    setPinMatchedState(`Selected state: ${val}`);
                  }}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs text-[#230051]"
                >
                  <option value="__custom__">Select State...</option>
                  {countryStates.map((st) => (
                    <option key={st.isoCode} value={st.name}>
                      {st.name}
                    </option>
                  ))}
                </select>
              )}
              {countryCities.length > 0 && (
                <select
                  aria-label="Select city"
                  value={
                    countryCities.some((c) => c.name.toLowerCase() === (customer.city || '').toLowerCase())
                      ? countryCities.find((c) => c.name.toLowerCase() === (customer.city || '').toLowerCase()).name
                      : '__custom__'
                  }
                  onChange={(e) => {
                    if (e.target.value !== '__custom__') handleCitySelect(e.target.value);
                  }}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs text-[#230051]"
                >
                  <option value="__custom__">Select City...</option>
                  {countryCities.slice(0, 1500).map((c, idx) => (
                    <option key={`${c.name}-${c.stateCode}-${idx}`} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                required
                list="tk-state-list"
                placeholder="Type or select state..."
                value={customer.state}
                onChange={(e) => {
                  const val = e.target.value;
                  const cInfo = COUNTRY_DATA[customer.country || 'us'] || COUNTRY_DATA.us;
                  const m = cInfo.streets.find((s) => s.state.toLowerCase() === val.trim().toLowerCase());
                  setCustomer((prev) => ({ ...prev, state: val, zip: m ? m.zip : prev.zip }));
                  if (m) setPinMatchedState(`PIN auto-matched for ${m.state}`);
                }}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
              <datalist id="tk-state-list">
                {countryStates.map((st) => (
                  <option key={st.isoCode} value={st.name} />
                ))}
              </datalist>
              <input
                type="text"
                required
                list="tk-city-list"
                placeholder="Type or select city..."
                value={customer.city}
                onChange={(e) => handleCitySelect(e.target.value)}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
              <datalist id="tk-city-list">
                {countryCities.slice(0, 1500).map((c, idx) => (
                  <option key={`${c.name}-${idx}`} value={c.name} />
                ))}
              </datalist>
              <input
                type="text"
                required
                placeholder={(COUNTRY_DATA[customer.country || 'us'] || COUNTRY_DATA.us).postalLabel}
                value={customer.zip}
                onChange={(e) => {
                  const val = e.target.value;
                  const inf = inferStateFromPostal(customer.country || 'us', val);
                  if (inf) {
                    setCustomer((prev) => ({ ...prev, zip: val, state: inf.state, city: prev.city || inf.city }));
                    setPinMatchedState(`Matched state: ${inf.state}`);
                  } else {
                    setCustomer((prev) => ({ ...prev, zip: val }));
                    setPinMatchedState('');
                  }
                }}
                className="bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm"
              />
            </div>
            <div className="relative">
              <input
                type="text"
                required
                autoComplete="off"
                placeholder="Full Street Address (start typing house number or street...)"
                value={customer.address}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                onChange={(e) => {
                  setCustomer({ ...customer, address: e.target.value });
                  setShowSuggestions(true);
                }}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute left-0 right-0 top-full mt-1 z-30 bg-white border border-[#417746]/40 rounded-xl shadow-lg max-h-48 overflow-y-auto divide-y divide-gray-100">
                  {suggestions.map((s, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          setCustomer((prev) => ({
                            ...prev,
                            address: s.address,
                            city: s.city,
                            state: s.state,
                            zip: s.zip,
                          }));
                          setPinMatchedState(`Matched state: ${s.state}`);
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left px-3.5 py-2.5 text-xs text-[#230051] hover:bg-[#f4f9f3] flex items-center gap-2 cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#417746] shrink-0" />
                        <span>{s.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {pinMatchedState && (
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#417746]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{pinMatchedState}</span>
              </div>
            )}

            <div className="pt-3 border-t border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-[#230051]">Payment</span>
                <span className="px-3 py-1 rounded-full bg-[#0070ba] text-white text-xs font-bold">PayPal Only Accepted</span>
              </div>
              <button
                type="submit"
                disabled={activeCart.length === 0 && !isMinimal}
                className="w-full bg-[#0070ba] hover:bg-[#005ea6] disabled:opacity-40 text-white font-extrabold text-sm py-4 rounded-full cursor-pointer"
              >
                Pay with PayPal — {formatPrice(activeSubtotal)}
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5 bg-[#fdfdfb] border border-gray-200 rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#230051]">Payment Summary</h2>
            {isMinimal ? (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[#6e7a7a]">
                  <span>Shipping</span>
                  <span className="font-bold text-[#417746]">Free</span>
                </div>
                <div className="pt-3 border-t border-gray-200 flex justify-between font-extrabold text-lg text-[#230051]">
                  <span>Total</span>
                  <span>{formatPrice(activeSubtotal)}</span>
                </div>
              </div>
            ) : activeCart.length === 0 ? (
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

export function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const [orderInput, setOrderInput] = useState(searchParams.get('order') || '');
  const [foundOrders, setFoundOrders] = useState([]);
  const [searched, setSearched] = useState(false);
  const [savedNoticeId, setSavedNoticeId] = useState('');

  const lookup = (query) => {
    const clean = (query || '').trim().toLowerCase();
    if (!clean) return;
    setSearched(true);
    setSavedNoticeId('');
    try {
      const list = JSON.parse(localStorage.getItem('tk_saved_orders_v1') || '[]');
      const matches = list.filter(
        (o) =>
          o.orderNumber.toLowerCase() === clean ||
          (o.customer?.email || '').toLowerCase() === clean
      );
      setFoundOrders(matches);
    } catch {
      setFoundOrders([]);
    }
  };

  useEffect(() => {
    const initial = searchParams.get('order');
    if (initial) lookup(initial);
  }, [searchParams]);

  return (
    <main className="py-12 bg-white min-h-[70vh]">
      <div className="container-site max-w-2xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#417746]">Order Tracking</span>
          <h1 className="text-3xl font-extrabold text-[#230051]">Track Your Order</h1>
          <p className="text-sm text-[#6e7a7a]">
            Search past orders using your <strong>Order ID</strong> (e.g. ORD-123456) or <strong>Email Address</strong>.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            lookup(orderInput);
          }}
          className="flex gap-2.5 bg-[#f4f9f3] p-4 rounded-2xl border border-gray-200"
        >
          <input
            type="text"
            required
            value={orderInput}
            onChange={(e) => setOrderInput(e.target.value)}
            placeholder="Enter Order ID (ORD-XXXXXX) or Email Address"
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-xs px-6 py-2.5 rounded-full cursor-pointer"
          >
            Search
          </button>
        </form>

        {searched && foundOrders.length === 0 && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-4 text-center">
            No past orders found for <strong>{orderInput}</strong>.
          </div>
        )}

        {foundOrders.map((ord) => (
          <div key={ord.orderNumber} className="bg-[#fdfdfb] border border-gray-200 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="font-extrabold text-lg text-[#230051]">Order ID: #{ord.orderNumber}</span>
                {ord.createdAt && <span className="text-xs text-[#6e7a7a] ml-2">Placed {ord.createdAt}</span>}
              </div>
              <span className="bg-[#c1eac4] text-[#2f5a34] text-xs font-extrabold px-3 py-1 rounded-full">
                {ord.status}
              </span>
            </div>
            <div className="text-sm text-[#4a5454] space-y-1">
              <div><strong>Tracking Email:</strong> {ord.customer?.email}</div>
              <div><strong>Tracking Phone:</strong> {ord.customer?.phone}</div>
            </div>
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <label className="block text-xs font-extrabold text-[#230051]">Modify Delivery Address</label>
              <input
                type="text"
                value={ord.customer?.address || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setFoundOrders((prev) =>
                    prev.map((item) =>
                      item.orderNumber === ord.orderNumber
                        ? { ...item, customer: { ...item.customer, address: val } }
                        : item
                    )
                  );
                }}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm"
              />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const list = JSON.parse(localStorage.getItem('tk_saved_orders_v1') || '[]');
                      const next = list.map((o) => (o.orderNumber === ord.orderNumber ? ord : o));
                      localStorage.setItem('tk_saved_orders_v1', JSON.stringify(next));
                      setSavedNoticeId(ord.orderNumber);
                    } catch {
                      // ignore
                    }
                  }}
                  className="bg-[#417746] text-white text-xs font-extrabold px-4 py-2 rounded-full cursor-pointer"
                >
                  Save Updated Address
                </button>
                {savedNoticeId === ord.orderNumber && (
                  <span className="text-xs font-bold text-[#417746]">Address updated!</span>
                )}
              </div>
            </div>
          </div>
        ))}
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
              const expectedUser = siteConfig.adminUsername || 'admin';
              const expectedPass = siteConfig.adminPassword || 'password';
              if (username === expectedUser && password === expectedPass) {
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

        {/* Website Power / Online Status */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#230051]">Website Online Status</h2>
            <p className="text-xs text-[#6e7a7a]">
              Turn OFF to block all public access with a &ldquo;This site can&rsquo;t be reached&rdquo; error. <code>/admin</code> stays accessible.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDraft({ ...draft, siteEnabled: draft.siteEnabled === false ? true : false })}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold cursor-pointer shrink-0 ${
              draft.siteEnabled !== false
                ? 'bg-[#c1eac4] text-[#2f5a34]'
                : 'bg-red-600 text-white'
            }`}
          >
            {draft.siteEnabled !== false ? 'Website is ON (Live)' : 'Website is OFF (Blocked)'}
          </button>
        </section>

        {/* Admin Credentials */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 space-y-3">
          <h2 className="text-xl font-extrabold text-[#230051]">Admin Login Credentials</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#6e7a7a] mb-1">Admin Username</label>
              <input
                type="text"
                value={draft.adminUsername || 'admin'}
                onChange={(e) => setDraft({ ...draft, adminUsername: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#6e7a7a] mb-1">Admin Password</label>
              <input
                type="text"
                value={draft.adminPassword || 'password'}
                onChange={(e) => setDraft({ ...draft, adminPassword: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </section>

        {/* PayPal Account Settings */}
        <section className="bg-white rounded-3xl p-6 border border-gray-200 space-y-3">
          <h2 className="text-xl font-extrabold text-[#230051]">PayPal Checkout Account</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#6e7a7a] mb-1">PayPal Business Email</label>
              <input
                type="email"
                value={draft.paypalEmail || ''}
                onChange={(e) => setDraft({ ...draft, paypalEmail: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#6e7a7a] mb-1">PayPal.Me ID / URL</label>
              <input
                type="text"
                value={draft.paypalMeUrl || ''}
                onChange={(e) => setDraft({ ...draft, paypalMeUrl: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </section>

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
