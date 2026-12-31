import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, Globe, RefreshCw, Headphones, Heart } from 'lucide-react';
import { OCCASIONS, CATEGORIES, HOW_IT_WORKS, REVIEWS } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function HomePage() {
  const { activeProducts, formatPrice } = useStore();

  return (
    <main>
      {/* 1. Hero Section */}
      <section className="bg-[#eef6ee] py-12 md:py-16">
        <div className="container-site grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-block bg-[#c1eac4] text-[#2f5a34] font-extrabold text-xs tracking-wider uppercase px-3.5 py-1.5 rounded-full">
              Handmade from your photo
            </span>

            <h1
              className="font-extrabold text-[#230051] leading-tight"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.3rem)' }}
            >
              The faces you love, crocheted by hand
            </h1>

            <p className="text-base sm:text-lg text-[#4a5454] leading-relaxed max-w-xl">
              Send one photo. Our artisans stitch a keepsake you can hold — and nothing ships from our Portland, OR studio until you approve the preview.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/shop"
                className="bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-sm px-7 py-3.5 rounded-full transition-colors"
              >
                Shop best sellers
              </Link>
              <a
                href="#how-it-works"
                className="border-2 border-[#417746] text-[#417746] hover:bg-[#417746] hover:text-white font-extrabold text-sm px-7 py-3.5 rounded-full transition-colors"
              >
                See how it works
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#4a5454] font-semibold">
              {[
                'Handmade, never printed',
                'You approve before we ship',
                "Unlimited edits until it's right",
                'Tracked US & global shipping',
              ].map((t) => (
                <div key={t} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#c1eac4] text-[#2f5a34] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span>{t}</span>
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-xs font-bold text-[#230051]">
              <span className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#f5c346] text-[#f5c346]" />
                ))}
              </span>
              <span>Loved by 100,000+ US customers</span>
            </div>
          </div>

          {/* 3-Photo Collage */}
          <div className="grid grid-cols-2 gap-4">
            <Link to="/pets" className="row-span-2 rounded-3xl overflow-hidden shadow-md bg-white block">
              <img src="/images/tk-tote.jpg" alt="Carry-Me Tote" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
            </Link>
            <Link to="/shop" className="rounded-3xl overflow-hidden shadow-md bg-white aspect-square block">
              <img src="/images/tk-doll.jpg" alt="Custom Crochet Doll" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
            </Link>
            <Link to="/nursery" className="rounded-3xl overflow-hidden shadow-md bg-white aspect-square block">
              <img src="/images/tk-nursery.jpg" alt="Pet Nursery Mobile" className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Who is it for? */}
      <section className="py-12 bg-white">
        <div className="container-site">
          <div className="bg-[#f4f9f3] rounded-3xl p-6 sm:p-10 space-y-6">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">Who is it for?</h2>
              <p className="text-sm text-[#6e7a7a]">Pick a person and we will show you what people gift them most.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {OCCASIONS.map((o) => (
                <Link
                  key={o.label}
                  to={o.to}
                  className="bg-white hover:border-[#417746] border border-gray-100 rounded-2xl p-4 text-center space-y-2 shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <div className="w-12 h-12 rounded-full bg-[#eef6ee] flex items-center justify-center text-2xl mx-auto">
                    {o.emoji}
                  </div>
                  <div className="font-extrabold text-sm text-[#230051]">{o.label}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Piece */}
      <section className="py-12 bg-white">
        <div className="container-site space-y-8">
          <div className="text-center space-y-1.5">
            <p className="text-xs font-extrabold tracking-widest uppercase text-[#417746]">What we make</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">Shop by piece</h2>
            <p className="text-sm text-[#6e7a7a]">Every one starts from your photo and is crocheted to order.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((c) => (
              <Link
                key={c.name}
                to={c.to}
                className="group bg-[#fdfdfb] border border-gray-200 rounded-2xl overflow-hidden hover:border-[#417746] transition-colors"
              >
                <div className="relative aspect-square bg-[#f4f9f3] overflow-hidden">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  {c.badge && (
                    <span className="absolute top-2 left-2 bg-[#417746] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                      {c.badge}
                    </span>
                  )}
                </div>
                <div className="p-3 text-center">
                  <div className="font-extrabold text-sm text-[#230051]">{c.name}</div>
                  <div className="text-xs text-[#6e7a7a] mt-0.5">from {formatPrice(c.priceFrom)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Loved Most This Month (Synced with Admin) */}
      <section className="py-12 bg-white">
        <div className="container-site space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">Loved most this month</h2>
            <p className="text-sm text-[#6e7a7a]">Handmade keepsakes our Portland studio is asked for again and again.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeProducts.map((p) => {
              const lowestPrice = p.variants?.length ? p.variants[0].price : 84.0;
              return (
                <article
                  key={p.id}
                  className="bg-[#fdfdfb] border border-gray-200 rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow"
                >
                  <div>
                    <Link to={`/products/${p.slug}`} className="relative block aspect-square bg-[#f4f9f3] overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      {p.badge && (
                        <span className="absolute top-3 left-3 bg-[#417746] text-white text-[10px] font-extrabold px-3 py-1 rounded-full">
                          {p.badge}
                        </span>
                      )}
                    </Link>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#f5c346] text-[#f5c346]" />
                        ))}
                        <span className="text-xs text-[#6e7a7a] ml-1">({p.reviewCount})</span>
                      </div>
                      <Link to={`/products/${p.slug}`}>
                        <h3 className="text-lg font-extrabold text-[#230051] hover:text-[#417746]">{p.name}</h3>
                      </Link>
                      <p className="text-sm text-[#6e7a7a]">{p.subtitle}</p>
                      {p.colors && (
                        <div className="flex items-center gap-1.5 pt-1">
                          {p.colors.map((hex) => (
                            <span key={hex} className="w-3.5 h-3.5 rounded-full border border-gray-300" style={{ backgroundColor: hex }} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-extrabold text-[#230051]">from {formatPrice(lowestPrice)}</span>
                    <Link
                      to={`/products/${p.slug}`}
                      className="bg-[#417746] hover:bg-[#356239] text-white font-extrabold text-xs px-4 py-2.5 rounded-full transition-colors"
                    >
                      Personalize yours →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section id="how-it-works" className="py-12 bg-white">
        <div className="container-site">
          <div className="bg-[#f4f9f9] rounded-3xl p-6 sm:p-10 space-y-8">
            <div className="text-center space-y-1.5">
              <p className="text-xs font-extrabold tracking-widest uppercase text-[#417746]">How it works</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">
                Four steps, from your photo to your doorstep
              </h2>
              <p className="text-sm text-[#6e7a7a]">Made to order — and nothing ships until you approve the preview.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW_IT_WORKS.map((s) => (
                <div key={s.step} className="bg-white rounded-2xl p-5 space-y-2 shadow-sm">
                  <span className="text-[11px] font-extrabold tracking-wider text-[#417746]">{s.step}</span>
                  <h3 className="text-base font-extrabold text-[#230051]">{s.title}</h3>
                  <p className="text-xs text-[#6e7a7a] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Real Moments, Real Love (US Customer Reviews) */}
      <section className="py-12 bg-white">
        <div className="container-site space-y-8">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051]">Real moments, real love</h2>
            <p className="text-sm text-[#6e7a7a]">Over 100,000 US families have trusted Thread &amp; Keepsake with the faces they love.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REVIEWS.map((r) => (
              <div key={r.id} className="bg-[#f4f9f3] rounded-2xl p-5 flex flex-col justify-between gap-4 border border-gray-100">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#f5c346] text-[#f5c346]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#230051] leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
                </div>
                <div className="text-xs text-[#6e7a7a]">
                  <span className="font-extrabold text-[#230051]">{r.author}</span> · {r.location}
                  <div className="text-[#417746] font-bold mt-0.5">{r.product}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us + Workshop Note */}
      <section className="py-12 bg-white">
        <div className="container-site space-y-8">
          <div className="bg-[#f4f9f9] rounded-3xl p-6 sm:p-10 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#230051] text-center">Why choose us?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: Globe, title: 'Tracked US & Global Delivery', desc: 'Dispatched from Portland, OR with full tracking.' },
                { icon: RefreshCw, title: 'Unlimited Revisions', desc: 'Preview your keepsake and request edits until it is right.' },
                { icon: Headphones, title: 'Top US Support', desc: 'Our Oregon team replies 24/7 over email and chat.' },
                { icon: Heart, title: '100,000+ Customers', desc: 'Hundreds of thousands of keepsakes gifted — and counting.' },
              ].map((b) => (
                <div key={b.title} className="bg-white rounded-2xl p-5 space-y-2.5 shadow-sm text-center">
                  <div className="w-11 h-11 rounded-full bg-[#c1eac4] text-[#2f5a34] flex items-center justify-center mx-auto">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#230051]">{b.title}</h3>
                  <p className="text-xs text-[#6e7a7a]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#eef6ee] rounded-2xl p-6 text-center max-w-3xl mx-auto space-y-1.5">
            <h3 className="font-extrabold text-base text-[#230051]">A note from our Portland workshop</h3>
            <p className="text-xs sm:text-sm text-[#4a5454] leading-relaxed">
              Every piece is handmade by our studio artisans, so orders are stitched first-come, first-served. Questions? We answer fast —{' '}
              <a href="mailto:studio@cottoncraftportland.com" className="text-[#417746] font-bold underline">
                studio@cottoncraftportland.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
