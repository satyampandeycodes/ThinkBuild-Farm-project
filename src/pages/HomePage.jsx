import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Plus,
  Minus,
  MapPin,
  ShieldCheck,
  Sprout,
  PackageCheck,
  Globe2,
  MessageSquareText,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import {
  COMPANY,
  PRODUCTS,
  CAPABILITIES_ACCORDION,
  BUYER_FAQS,
} from '../data/siteData';

const CAPABILITY_ICONS = {
  sourcing: Sprout,
  quality: ShieldCheck,
  handling: PackageCheck,
  'global-focus': Globe2,
};

export default function HomePage() {
  const [activeCapability, setActiveCapability] = useState(CAPABILITIES_ACCORDION[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const aboutVisualRef = useRef(null);

  // Subtle cross-fade cycle for the About section harvest gallery
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveShowcaseIdx((prev) => (prev + 1) % PRODUCTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Gentle scroll-linked vertical parallax for the About section farmland frame
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = aboutVisualRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(-1, Math.min(1, progress));
        setParallaxOffset(clamped * -14);
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const activeCapabilityObj =
    CAPABILITIES_ACCORDION.find((c) => c.id === activeCapability) || CAPABILITIES_ACCORDION[0];

  return (
    <div>
      {/* =========================================================
          1. HERO SECTION — ONLY VIDEO ON THE ENTIRE HOMEPAGE
             Full viewport coverage, native enhanced video quality
         ========================================================= */}
      <section className="hero-viewport relative w-full flex flex-col justify-end overflow-hidden bg-[#142419]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Aerial view of lush green agricultural fields"
            className="block h-full w-full object-cover object-center"
            style={{ objectFit: 'cover', objectPosition: 'center center' }}
          >
            <source src="/media/hero-farm.mp4?v=enhanced" type="video/mp4" />
          </video>
        </div>

        {/* Directional atmospheric scrim for crisp contrast & depth without dulling video */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,36,25,0.34) 0%, rgba(20,36,25,0.12) 42%, rgba(20,36,25,0.68) 84%, rgba(20,36,25,0.84) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,36,25,0.48) 0%, rgba(20,36,25,0.12) 55%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-7 sm:pb-9 md:pb-11">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-[40px] sm:text-[56px] lg:text-[66px] font-semibold tracking-[-0.03em] text-white leading-[1.05]">
              {COMPANY.hero.headlineLine1}
              <br />
              {COMPANY.hero.headlineLine2Prefix}{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                {COMPANY.hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-sm sm:text-base text-white/90 leading-relaxed animate-fade-up-delay-1">
              {COMPANY.hero.subtitle}
            </p>

            {/* Dual Pill CTAs matching reference video */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5 animate-fade-up-delay-2">
              <Link
                to={COMPANY.hero.primaryCta.to}
                className="group inline-flex items-center gap-3 rounded-full bg-[#43A047] hover:bg-[#1B5E20] pl-6 pr-2.5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-200"
              >
                <span>{COMPANY.hero.primaryCta.label}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 group-hover:bg-white/25 transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                to={COMPANY.hero.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#E8F5E9] px-6 py-3 text-sm font-semibold text-[#142419] shadow-md transition-all duration-200"
              >
                <span>{COMPANY.hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          {/* Bottom Hero Baseline Bar */}
          <div className="mt-10 sm:mt-14 pt-5 border-t border-white/20 flex flex-wrap items-center justify-end gap-4 text-xs text-white/90">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#7CB342]" />
                <span>{COMPANY.location}</span>
              </span>
              <span className="hidden sm:inline text-white/40">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#7CB342]" />
                <span>{COMPANY.industry}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. EDITORIAL BUSINESS OVERVIEW (Asymmetrical Split + Parallax & Transitions)
         ========================================================= */}
      <section id="business-overview" className="bg-white border-b border-[#DCE5DE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center">
            {/* Left Editorial Narrative & Structured Facts */}
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E20]">
                <span className="h-px w-8 bg-[#43A047]" />
                <span>About {COMPANY.name}</span>
              </div>

              <h2 className="mt-3 sm:mt-4 text-2xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-[#142419] leading-[1.12]">
                Connecting Indian Farms
                <br />
                to Global{' '}
                <span className="font-editorial text-[1.12em] font-normal text-[#1B5E20]">
                  Buyers
                </span>
              </h2>

              <p className="mt-3.5 sm:mt-5 text-sm sm:text-base text-[#526358] leading-relaxed">
                {COMPANY.about}
              </p>

              {/* Clean 2x2 Architectural Fact Grid (stays 2x2 on mobile to stay compact) */}
              <div className="mt-5 sm:mt-8 grid grid-cols-2 border-t border-l border-[#DCE5DE] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(20,36,25,0.03)]">
                <div className="border-r border-b border-[#DCE5DE] bg-[#F7FAF7]/70 p-3 sm:p-5 transition-colors hover:bg-[#E8F5E9]/45">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#526358]">
                    Location
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#142419] leading-snug">
                    {COMPANY.location}
                  </p>
                </div>
                <div className="border-r border-b border-[#DCE5DE] bg-[#F7FAF7]/70 p-3 sm:p-5 transition-colors hover:bg-[#E8F5E9]/45">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#526358]">
                    Industry
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#142419] leading-snug">
                    {COMPANY.industry}
                  </p>
                </div>
                <div className="border-r border-b border-[#DCE5DE] bg-white p-3 sm:p-5 transition-colors hover:bg-[#E8F5E9]/35">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#526358]">
                    Core Categories
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#142419] leading-snug">
                    Banana Leaves, Onion, Corn &amp; Spices
                  </p>
                </div>
                <div className="border-r border-b border-[#DCE5DE] bg-white p-3 sm:p-5 transition-colors hover:bg-[#E8F5E9]/35">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#526358]">
                    Target Market
                  </p>
                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-semibold text-[#142419] leading-snug">
                    Worldwide Buyers &amp; Importers
                  </p>
                </div>
              </div>

              <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                >
                  <span>About Our Company</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/quality-sourcing"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#142419] hover:text-[#1B5E20] transition-colors"
                >
                  <span>Quality &amp; Sourcing</span>
                  <ArrowUpRight className="h-4 w-4 text-[#43A047]" />
                </Link>
              </div>
            </Reveal>

            {/* Right Asymmetrical Editorial Photo & Dynamic Harvest Gallery */}
            <div ref={aboutVisualRef} className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4">
              <Reveal variant="image" delay={80} className="col-span-12">
                <div className="group relative overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#E8F5E9] aspect-[16/9] sm:aspect-[16/10] shadow-[0_14px_38px_rgba(20,36,25,0.08)]">
                  <img
                    src="/media/nashik-farmland.jpg"
                    alt="Cultivated green agricultural terraces and farmland in India"
                    loading="lazy"
                    style={{ transform: `translateY(${parallaxOffset}px) scale(1.06)` }}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out will-change-transform"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142419]/85 via-[#142419]/40 to-transparent p-3.5 sm:p-5 flex items-end justify-between gap-4">
                    <p className="text-[11px] sm:text-[13px] font-medium tracking-wide text-white/95">
                      Sourced directly from Indian agricultural regions anchored in{' '}
                      <span className="font-semibold text-white">{COMPANY.location}</span>
                    </p>
                    <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 px-3 py-1 text-[11px] font-medium text-white">
                      Origin Hub
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160} className="col-span-7">
                <div className="group relative h-full min-h-[155px] sm:min-h-[205px] overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#142419] p-4 sm:p-7 text-white flex flex-col justify-between shadow-[0_12px_30px_rgba(20,36,25,0.12)]">
                  <img
                    src="/media/about-hero-farm.jpg"
                    alt="Sunlit agricultural farmland stretching toward the horizon"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,36,25,0.45) 0%, rgba(27,94,32,0.72) 55%, rgba(20,36,25,0.92) 100%)',
                    }}
                  />
                  <span className="relative z-10 inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs border border-white/20 text-[#7CB342]">
                    <Sprout className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div className="relative z-10 mt-3 sm:mt-6">
                    <p className="text-base sm:text-2xl font-medium tracking-tight leading-snug">
                      From Indian Farms to{' '}
                      <span className="font-editorial text-[1.15em] font-normal text-[#E8F5E9]">
                        Global Markets.
                      </span>
                    </p>
                    <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-sm text-white/90 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      Built on reliable sourcing, strict quality standards, and professional export
                      coordination.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Cross-fading produce showcase tile */}
              <Reveal variant="image" delay={220} className="col-span-5">
                <div className="group relative overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#142419] min-h-[155px] sm:min-h-[205px] h-full shadow-[0_10px_28px_rgba(20,36,25,0.08)]">
                  {PRODUCTS.map((item, idx) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                        idx === activeShowcaseIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142419]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                    <div>
                      <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8F5E9]/85">
                        Export Focus
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white">
                        {PRODUCTS[activeShowcaseIdx].name}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {PRODUCTS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveShowcaseIdx(idx)}
                          aria-label={`Preview ${item.name}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === activeShowcaseIdx
                              ? 'w-3.5 sm:w-4 bg-[#7CB342]'
                              : 'w-1.5 bg-white/45 hover:bg-white/80'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. MAIN PRODUCT HIGHLIGHTS (Compact Horizontal on Mobile, 4-Card Grid on Desktop)
         ========================================================= */}
      <section className="bg-[#F7FAF7] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 pb-5 mb-6 md:pb-8 md:mb-10 border-b border-[#DCE5DE]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#526358]">
                Main Products
              </p>
              <h2 className="mt-2 sm:mt-2.5 text-2xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#142419] leading-[1.1]">
                Agricultural Produce for
                <br />
                <span className="font-editorial text-[1.12em] font-normal text-[#1B5E20]">
                  Worldwide Markets
                </span>
              </h2>
            </div>

            <Link
              to="/products"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1B5E20]/25 bg-white hover:bg-[#1B5E20] hover:border-[#1B5E20] px-5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-[15px] font-semibold text-[#142419] hover:text-white shadow-xs transition-all duration-200 self-start sm:self-end"
            >
              <span>View All Products</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2] text-[#1B5E20] group-hover:text-white transition-colors" />
            </Link>
          </Reveal>

          {/* Compact Horizontal Rows on Mobile (< sm), 4-Column Grid on sm/lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-stretch">
            {PRODUCTS.map((product, index) => (
              <Reveal key={product.id} delay={index * 60} className="h-full">
                <Link
                  to={`/products#${product.id}`}
                  className="group relative flex h-full flex-row sm:flex-col rounded-2xl border border-[#DCE5DE] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-1.5 hover:border-[#43A047]/50 hover:shadow-[0_22px_48px_rgba(20,36,25,0.09)]"
                >
                  {/* Uniform Framed Photography */}
                  <div className="relative w-28 sm:w-full shrink-0 sm:aspect-[4/3] overflow-hidden bg-[#E8F5E9]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#142419]/35 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"
                    />
                    <span
                      className="hidden sm:inline-block absolute top-3.5 left-3.5 rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-xs"
                      style={{
                        backgroundColor: product.badgeBg,
                        color: product.badgeText,
                      }}
                    >
                      {product.badge}
                    </span>
                  </div>

                  {/* Balanced Card Body */}
                  <div className="flex flex-1 flex-col p-3.5 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526358]">
                        0{index + 1} / Export Line
                      </span>
                      <span
                        className="h-[2px] w-5 sm:w-6 transition-all duration-300 group-hover:w-10"
                        style={{ backgroundColor: product.accentColor }}
                      />
                    </div>

                    <h3 className="mt-1 sm:mt-2.5 text-base sm:text-xl font-semibold tracking-tight text-[#142419] group-hover:text-[#1B5E20] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-1 sm:mt-2.5 text-xs sm:text-sm text-[#526358] leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {product.shortDesc}
                    </p>

                    <div className="mt-auto pt-2.5 sm:pt-5">
                      <div className="pt-2 sm:pt-4 border-t border-[#DCE5DE]/80 flex items-center justify-between text-xs font-semibold text-[#1B5E20]">
                        <span>Explore {product.name}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. EXPORT STANDARDS & CAPABILITIES (Matched to Reference + Aligned Bottoms)
         ========================================================= */}
      <section className="bg-white border-y border-[#DCE5DE] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-6 mb-6 md:pb-10 md:mb-12 border-b border-[#DCE5DE]">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B5E20]">
                Quality &amp; Export Standards
              </p>
              <h2 className="mt-2 sm:mt-3 text-2xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight text-[#142419] leading-[1.1]">
                Export Standards
                <br />
                <span className="font-editorial text-[1.12em] font-normal text-[#1B5E20]">
                  Built on Reliability
                </span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <div className="border-l-2 border-[#43A047] pl-4 sm:pl-6 py-0.5 sm:py-1 max-w-xl lg:ml-auto">
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#526358]">
                  Our Export Principle
                </p>
                <p className="mt-1 sm:mt-2 text-sm sm:text-[17px] font-medium text-[#142419] leading-relaxed">
                  Our goal is to present Indian agriculture with integrity—combining dependable farm
                  sourcing, attentive handling, and clear buyer communication.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-stretch">
            {/* Left Clean Architectural Accordion — Stretches Flush to Match Right Card Bottom */}
            <Reveal className="lg:col-span-6 flex flex-col border-t border-[#DCE5DE]">
              {CAPABILITIES_ACCORDION.map((item, idx) => {
                const isOpen = activeCapability === item.id;
                const Icon = CAPABILITY_ICONS[item.id] || ShieldCheck;
                return (
                  <div
                    key={item.id}
                    className={`flex-1 flex flex-col justify-center border-b border-[#DCE5DE] transition-colors duration-300 ${
                      isOpen
                        ? 'bg-[#F7FAF7] border-l-2 border-l-[#1B5E20]'
                        : 'bg-white hover:bg-[#F7FAF7]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCapability(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-5 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 sm:gap-4">
                        <span
                          className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                            isOpen
                              ? 'bg-[#1B5E20] text-white'
                              : 'bg-[#F7FAF7] text-[#526358] border border-[#DCE5DE]'
                          }`}
                        >
                          <Icon className="h-4 w-4 stroke-[2]" />
                        </span>
                        <span>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#526358]">
                            0{idx + 1} — Capability
                          </span>
                          <span className="block text-sm sm:text-[17px] font-semibold text-[#142419] mt-0.5">
                            {item.title}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                          isOpen
                            ? 'bg-[#1B5E20] text-white'
                            : 'text-[#526358]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4 stroke-[2]" /> : <Plus className="h-4 w-4 stroke-[2]" />}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pt-0 pl-[56px] sm:px-5 sm:pb-6 sm:pl-[72px]">
                          <p className="text-xs sm:text-sm text-[#526358] leading-relaxed">{item.summary}</p>
                          <Link
                            to={item.to}
                            className="mt-2.5 sm:mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] hover:text-[#43A047] transition-colors"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>

            {/* Right Framed Produce Handling Visual — Aligned Flush Top & Bottom */}
            <Reveal variant="image" delay={120} className="lg:col-span-6 flex">
              <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] shadow-[0_16px_42px_rgba(20,36,25,0.07)]">
                <div className="relative flex-1 min-h-[200px] sm:min-h-[260px] lg:min-h-[300px] overflow-hidden">
                  <img
                    src="/media/quality-sorting.jpg"
                    alt="Fresh agricultural produce sorted in wooden crates for quality selection"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="shrink-0 border-t border-[#DCE5DE] bg-white px-4 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B5E20]">
                      {activeCapabilityObj.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#526358] mt-1 leading-relaxed">
                      {activeCapabilityObj.summary}
                    </p>
                  </div>
                  <Link
                    to="/export-markets"
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#DCE5DE] bg-[#F7FAF7] hover:bg-[#1B5E20] hover:border-[#1B5E20] hover:text-white px-4 py-2 text-xs font-semibold text-[#142419] transition-colors self-start sm:self-center"
                  >
                    <span>Export Markets</span>
                    <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. COMMON BUYER QUESTIONS (Balanced 2-Column Editorial FAQ)
         ========================================================= */}
      <section className="bg-[#F7FAF7] pt-10 pb-8 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
            {/* Left Sticky Buyer Guide Intro & Direct Enquiry Callout */}
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E20]">
                <span className="h-px w-8 bg-[#43A047]" />
                <span>Buyer Guide</span>
              </div>
              <h2 className="mt-2.5 sm:mt-4 text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#142419] leading-[1.12]">
                Common Buyer{' '}
                <span className="font-editorial text-[1.12em] font-normal text-[#1B5E20]">
                  Questions
                </span>
              </h2>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-base text-[#526358] leading-relaxed max-w-md">
                Clear answers for international buyers and importers exploring sourcing, product
                categories, and trade enquiries with DSE FRESH.
              </p>

              <div className="mt-4 sm:mt-7 rounded-2xl border border-[#DCE5DE] bg-white p-4 sm:p-6 shadow-[0_8px_24px_rgba(20,36,25,0.04)]">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                    <MessageSquareText className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#142419]">
                      Have a specific sourcing requirement?
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#526358] leading-relaxed">
                      Share your product interest and destination market directly with our team in{' '}
                      {COMPANY.location}.
                    </p>
                    <Link
                      to="/contact"
                      className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <span>Send Business Enquiry</span>
                      <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Smooth Accordion Questions */}
            <Reveal delay={100} className="lg:col-span-7 space-y-2.5 sm:space-y-3.5">
              {BUYER_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-[#43A047]/45 bg-white shadow-[0_12px_30px_rgba(20,36,25,0.06)]'
                        : 'border-[#DCE5DE] bg-white/85 hover:bg-white hover:border-[#43A047]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="flex items-baseline gap-2.5 sm:gap-3.5">
                        <span className="text-xs font-semibold tracking-wider text-[#43A047]">
                          0{idx + 1}
                        </span>
                        <span className="text-xs sm:text-base font-semibold text-[#142419]">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen
                            ? 'bg-[#1B5E20] text-white'
                            : 'bg-[#F7FAF7] text-[#526358] border border-[#DCE5DE]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4 stroke-[2]" /> : <Plus className="h-4 w-4 stroke-[2]" />}
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pt-2.5 pl-9 sm:px-6 sm:pb-5 sm:pl-14 sm:pt-3.5 text-xs sm:text-sm text-[#526358] leading-relaxed border-t border-[#DCE5DE]/50">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
