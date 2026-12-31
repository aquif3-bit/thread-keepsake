import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Plus, Upload } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export function ShopPage({ title = 'All Custom Keepsakes', filterCategory = null }) {
  const { activeProducts, formatPrice } = useStore();
  const list = filterCategory
    ? activeProducts.filter((p) => p.category.toLowerCase().includes(filterCategory.toLowerCase()))
    : activeProducts;

  return (
    <main className="py-12 bg-white">
      <div className="container-site space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#417746]">Thread &amp; Keepsake Studio</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#230051]">{title}</h1>
          <p className="text-sm text-[#6e7a7a]">Handmade to order from your photo · Shipped directly from Yemen</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(list.length > 0 ? list : activeProducts).map((p) => (
            <article key={p.id} className="bg-[#fdfdfb] border border-gray-200 rounded-3xl overflow-hidden flex flex-col justify-between">
              <div>
                <Link to={`/products/${p.slug}`} className="block aspect-square bg-[#f4f9f3]">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </Link>
                <div className="p-5 space-y-1.5">
                  <h2 className="text-lg font-extrabold text-[#230051]">{p.name}</h2>
                  <p className="text-sm text-[#6e7a7a]">{p.subtitle}</p>
                </div>
              </div>
              <div className="px-5 pb-5 flex items-center justify-between">
                <span className="font-extrabold text-[#230051]">from {formatPrice(p.variants?.[0]?.price || 84)}</span>
                <Link to={`/products/${p.slug}`} className="bg-[#417746] hover:bg-[#356239] text-white text-xs font-extrabold px-4 py-2.5 rounded-full">
                  Personalize →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const { activeProducts, formatPrice, addToCart } = useStore();
  const product = activeProducts.find((p) => p.slug === slug) || activeProducts[0];

  const [variantId, setVariantId] = useState(product.variants?.[0]?.id);
  const [customName, setCustomName] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [addPreviewEdit, setAddPreviewEdit] = useState(true);

  const selectedVariant = product.variants.find((v) => v.id === variantId) || product.variants[0];

  return (
    <main className="py-12 bg-white">
      <div className="container-site space-y-14">
        <nav className="text-xs text-[#6e7a7a] flex items-center gap-2">
          <Link to="/" className="hover:text-[#417746]">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#417746]">Shop</Link>
          <span>/</span>
          <span className="text-[#230051] font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-3xl overflow-hidden bg-[#f4f9f3] border border-gray-200 aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#417746]">{product.category}</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#230051]">{product.name}</h1>
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#f5c346] text-[#f5c346]" />
                ))}
                <span className="text-sm font-bold text-[#230051] ml-1">{product.rating}</span>
                <span className="text-xs text-[#6e7a7a]">({product.reviewCount} US reviews)</span>
              </div>
              <p className="text-base text-[#4a5454] pt-2 leading-relaxed">{product.description}</p>
            </div>

            {/* Size / Variant Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#230051]">1. Choose Size / Edition</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    className={`p-3 rounded-2xl text-left border-2 transition-colors cursor-pointer ${
                      v.id === selectedVariant.id
                        ? 'border-[#417746] bg-[#eef6ee]'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-xs font-extrabold text-[#230051]">{v.label}</div>
                    <div className="text-sm font-bold text-[#417746] mt-0.5">{formatPrice(v.price)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Personalization */}
            <div className="space-y-3 bg-[#f4f9f3] p-5 rounded-2xl border border-gray-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#230051]">2. Personalize Your Keepsake</span>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Enter Name / Date (optional)"
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#417746]"
              />
              <textarea
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Outfit, hair color, or special notes..."
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#417746]"
              />
              <label className="flex items-center justify-center gap-2 border-2 border-dashed border-[#417746]/50 bg-white rounded-xl py-3 px-4 text-xs font-bold text-[#417746] cursor-pointer hover:bg-[#eef6ee]">
                <Upload className="w-4 h-4" />
                <span>{photoName ? `Uploaded: ${photoName}` : 'Upload Your Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
                />
              </label>
              <label className="flex items-center gap-2.5 text-xs font-bold text-[#230051] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={addPreviewEdit}
                  onChange={(e) => setAddPreviewEdit(e.target.checked)}
                  className="accent-[#417746] w-4 h-4"
                />
                <span>Include Unlimited Pre-Ship Preview &amp; Edits (Free)</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  variantId: selectedVariant.id,
                  variantLabel: selectedVariant.label,
                  price: selectedVariant.price,
                  image: product.image,
                  customName,
                })
              }
              className="w-full bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-sm py-4 rounded-full transition-colors cursor-pointer"
            >
              Add to Cart — {formatPrice(selectedVariant.price)}
            </button>
          </div>
        </div>

        {/* FAQ */}
        <section className="pt-8 border-t border-gray-200 max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl font-extrabold text-[#230051] text-center">Good to know</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group bg-[#f4f9f3] rounded-2xl p-4 border border-gray-100">
                <summary className="flex items-center justify-between cursor-pointer list-none font-extrabold text-sm text-[#230051]">
                  <span>{f.q}</span>
                  <span className="w-6 h-6 rounded-full bg-[#c1eac4] text-[#2f5a34] flex items-center justify-center shrink-0">
                    <Plus className="w-3.5 h-3.5 transition-transform group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-2.5 text-sm text-[#4a5454]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
