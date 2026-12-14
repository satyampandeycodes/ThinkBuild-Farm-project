import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { PRODUCTS, COMPANY } from '../data/siteData';

export default function ProductsPage() {
  const [activeProductId, setActiveProductId] = useState(PRODUCTS[0].id);

  const jumpToProduct = (id) => {
    setActiveProductId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div>
      {/* =========================================================
          STAGE 1: COMPACT HERO WITH AGRICULTURAL BACKDROP + ALL 4 CATEGORIES
         ========================================================= */}
      <section className="relative overflow-hidden bg-[#142419] pt-22 pb-8 md:pt-32 md:pb-14 text-white">
        <img
          src="/media/nashik-farmland.jpg"
          alt="Cultivated green agricultural terraces in India"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,36,25,0.82) 0%, rgba(20,36,25,0.68) 45%, rgba(20,36,25,0.92) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-end mb-5 md:mb-8">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8F5E9]/90">
                <span className="h-px w-8 bg-[#7CB342]" />
                <span>Export Catalogue</span>
              </div>
              <h1 className="mt-2.5 sm:mt-4 text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.08]">
                Our Agricultural{' '}
                <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                  Products
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-[15px] text-white/80 leading-relaxed">
                Explore all four core Indian export categories sourced from {COMPANY.location}.
                Select any category below to jump straight to its specifications.
              </p>
            </div>
          </div>

          {/* 4-Category Overview Grid — 2x2 on Mobile, 4-Across on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {PRODUCTS.map((product, index) => {
              const isSelected = activeProductId === product.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => jumpToProduct(product.id)}
                  className={`group relative text-left rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[#7CB342] ring-2 ring-[#7CB342]/30 shadow-[0_14px_34px_rgba(0,0,0,0.35)]'
                      : 'border-white/15 hover:border-white/40'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B5E20]/30">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(20,36,25,0.12) 0%, rgba(20,36,25,0.45) 55%, rgba(20,36,25,0.92) 100%)',
                      }}
                    />
                    <span
                      className="absolute top-3 left-3 rounded-md px-2.5 py-0.5 text-[10px] font-semibold tracking-wide shadow-xs"
                      style={{
                        backgroundColor: product.badgeBg,
                        color: product.badgeText,
                      }}
                    >
                      {product.badge}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-end justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                          0{index + 1} / Category
                        </span>
                        <h2 className="text-base sm:text-lg font-semibold text-white leading-tight">
                          {product.name}
                        </h2>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white group-hover:bg-[#43A047] transition-colors">
                        <ArrowDown className="h-4 w-4 stroke-[2]" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          STAGE 2: COMPACT ALTERNATING EDITORIAL PRODUCT SHOWCASES
         ========================================================= */}
      <section className="bg-[#F7FAF7]">
        {PRODUCTS.map((product, index) => {
          const reversed = index % 2 === 1;
          const isEvenBg = index % 2 === 0;
          return (
            <article
              key={product.id}
              id={product.id}
              className={`scroll-mt-24 border-b border-[#DCE5DE] ${
                isEvenBg ? 'bg-white' : 'bg-[#F7FAF7]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7 md:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
                  {/* Strict Uniform Aspect Ratio Image Frame */}
                  <Reveal
                    variant="image"
                    className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="group relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#E8F5E9] shadow-[0_14px_34px_rgba(20,36,25,0.08)]">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <span
                        className="absolute top-3.5 left-3.5 rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-xs"
                        style={{
                          backgroundColor: product.badgeBg,
                          color: product.badgeText,
                        }}
                      >
                        {product.badge}
                      </span>
                    </div>
                  </Reveal>

                  {/* Editorial Detail Content */}
                  <Reveal
                    delay={80}
                    className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526358]">
                        0{index + 1} — Export Category
                      </span>
                      <span
                        className="h-[2px] w-8"
                        style={{ backgroundColor: product.accentColor }}
                      />
                    </div>

                    <h2 className="mt-2 text-2xl sm:text-[34px] font-semibold tracking-tight text-[#142419]">
                      {product.name}
                    </h2>

                    <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#526358] leading-relaxed max-w-2xl">
                      {product.fullDesc}
                    </p>

                    <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                      {product.highlights.map((point) => (
                        <div
                          key={point}
                          className="rounded-xl border border-[#DCE5DE] bg-[#F7FAF7]/80 p-2.5 sm:p-3.5 flex items-start gap-2 sm:gap-2.5"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: product.accentColor }}
                          />
                          <span className="text-xs sm:text-[13px] text-[#142419] leading-snug">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 sm:mt-6 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between pt-4 sm:pt-5 border-t border-[#DCE5DE]/80">
                      <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-8">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#526358]">
                            Origin
                          </span>
                          <span className="mt-0.5 block text-xs sm:text-[13px] font-semibold text-[#142419]">
                            {COMPANY.location}
                          </span>
                        </div>
                        <div className="sm:border-l sm:border-[#DCE5DE] sm:pl-8">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#526358]">
                            Target Market
                          </span>
                          <span className="mt-0.5 block text-xs sm:text-[13px] font-semibold text-[#142419]">
                            Worldwide Importers
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors self-start sm:self-center"
                      >
                        <span>Enquire for {product.name}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
