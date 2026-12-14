import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Target, Handshake, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPANY } from '../data/siteData';

const VALUES = [
  {
    icon: Handshake,
    title: 'Direct Producer Connections',
    desc: 'We work directly alongside Indian agricultural producers to bridge rural cultivation with international commercial buyers.',
  },
  {
    icon: ShieldCheck,
    title: 'Disciplined Quality Standards',
    desc: 'Every shipment begins with attentive selection, grading, and handling tailored to preserve natural freshness and quality.',
  },
  {
    icon: Target,
    title: 'Reliable Export Execution',
    desc: 'Structured coordination and professional export services designed to give overseas importers dependable supply continuity.',
  },
  {
    icon: Compass,
    title: 'Global Market Orientation',
    desc: 'Focused strictly on the expectations, presentation, and responsiveness valued by international buyers across worldwide markets.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Full-Width Photographic Agricultural Hero */}
      <section className="relative overflow-hidden bg-[#142419] pt-24 pb-10 md:pt-40 md:pb-20 text-white">
        <img
          src="/media/about-hero-farm.jpg"
          alt="Golden agricultural farmland under morning sunlight across rolling hills"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,36,25,0.88) 0%, rgba(20,36,25,0.62) 52%, rgba(20,36,25,0.24) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,36,25,0.52) 0%, transparent 45%, rgba(20,36,25,0.72) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8F5E9]/90">
              <span className="h-px w-8 bg-[#7CB342]" />
              <span>{COMPANY.location}</span>
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight leading-[1.06]">
              About{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                {COMPANY.name}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/90 leading-relaxed">
              {COMPANY.tagline} Connecting Indian agricultural producers with international buyers
              through reliable sourcing and disciplined export standards.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#43A047] hover:bg-[#1B5E20] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#E8F5E9] px-6 py-3 text-sm font-semibold text-[#142419] shadow-sm transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-white border-b border-[#DCE5DE] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="border-l-2 border-[#43A047] pl-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526358]">
                Who We Are
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#142419] leading-[1.15]">
                Connecting Indian Farms with{' '}
                <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                  International Buyers
                </span>
              </h2>
              <p className="mt-5 text-base text-[#526358] leading-relaxed">
                {COMPANY.about}
              </p>
              <p className="mt-4 text-base text-[#526358] leading-relaxed">
                Based in <strong className="font-semibold text-[#142419]">{COMPANY.location}</strong>,
                we operate in the heart of one of India’s most productive horticultural belts. Our
                initial export portfolio—comprising Banana Leaves, Onion, Corn, and Spices—reflects
                India’s agricultural strengths and global buyer demand.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/quality-sourcing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Quality &amp; Sourcing</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/export-markets"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DE] bg-[#F7FAF7] hover:border-[#43A047] px-6 py-3 text-sm font-semibold text-[#142419] transition-colors"
                >
                  <span>Export Markets</span>
                </Link>
              </div>
            </Reveal>

            <Reveal variant="image" delay={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#E8F5E9] aspect-[4/3] shadow-[0_14px_36px_rgba(20,36,25,0.08)]">
                <img
                  src="/media/nashik-farmland.jpg"
                  alt="Indian green agricultural farmland and hillside cultivation"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F7FAF7] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            <Reveal className="h-full">
              <div className="h-full rounded-2xl border border-[#DCE5DE] bg-white p-5 sm:p-10 transition-shadow hover:shadow-md">
                <p className="border-b border-[#DCE5DE] pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E20]">
                  01 — Our Vision
                </p>
                <h3 className="mt-5 text-2xl font-semibold text-[#142419]">
                  A trusted Indian agricultural export partner worldwide
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#526358] leading-relaxed">
                  To represent Indian agricultural products in the global market with an identity
                  defined by trust, freshness, consistent quality, and dependability—making
                  international buyers confident in partnering with DSE FRESH for long-term trade.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100} className="h-full">
              <div className="h-full rounded-2xl border border-[#DCE5DE] bg-white p-5 sm:p-10 transition-shadow hover:shadow-md">
                <p className="border-b border-[#DCE5DE] pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E20]">
                  02 — Our Mission
                </p>
                <h3 className="mt-5 text-2xl font-semibold text-[#142419]">
                  Reliable sourcing and professional export delivery
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#526358] leading-relaxed">
                  To bring quality Indian agricultural products—including banana leaves, onion, corn,
                  and spices—to international markets through reliable producer sourcing, rigorous
                  quality standards, and responsive export service.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Business Values */}
      <section className="bg-white border-t border-[#DCE5DE] pt-10 pb-8 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-6 sm:mb-12">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526358]">
              <span className="h-px w-8 bg-[#43A047]" />
              <span>Business Values</span>
            </div>
            <h2 className="mt-2.5 sm:mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#142419]">
              Principles Guiding Every{' '}
              <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                Export Partnership
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] p-4 sm:p-6 transition-all duration-300 hover:bg-white hover:border-[#43A047]/40 hover:shadow-sm">
                    <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <h3 className="mt-3 sm:mt-5 text-sm sm:text-base font-semibold text-[#142419]">{val.title}</h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#526358] leading-relaxed">{val.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
