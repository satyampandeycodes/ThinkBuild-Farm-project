import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sprout, PackageCheck, ClipboardCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPANY } from '../data/siteData';

const PILLARS = [
  {
    step: '01',
    icon: Sprout,
    title: 'Farm-Level Producer Sourcing',
    desc: 'We connect directly with Indian agricultural producers in and around Nashik, Maharashtra and trusted regional farms to source fresh banana leaves, onions, corn, and spices at origin.',
  },
  {
    step: '02',
    icon: ClipboardCheck,
    title: 'Sorting, Grading & Inspection',
    desc: 'Harvested lots are carefully evaluated for natural freshness, size uniformity, physical cleanliness, and freedom from transit-compromising defects before export packing.',
  },
  {
    step: '03',
    icon: PackageCheck,
    title: 'Commodity-Specific Handling',
    desc: 'Each product requires distinct post-harvest care—from ventilated handling for cured onions and intact protective layering for banana leaves to clean, dry containment for spices and fresh corn.',
  },
];

export default function QualitySourcingPage() {
  return (
    <div>
      {/* Full-Width Atmospheric Crop Photography Hero */}
      <section className="relative overflow-hidden bg-[#142419] pt-24 pb-8 md:pt-40 md:pb-16 text-white">
        <img
          src="/media/quality-hero.jpg"
          alt="Lush green sunlit agricultural crop field at peak harvest readiness"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,36,25,0.62) 0%, rgba(20,36,25,0.40) 45%, rgba(20,36,25,0.86) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,36,25,0.72) 0%, rgba(20,36,25,0.22) 65%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <p className="border-l-2 border-[#7CB342] pl-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8F5E9]/90">
              Sourcing &amp; Quality Standards
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight leading-[1.06]">
              Quality &amp;{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                Sourcing
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/90 leading-relaxed">
              Our commitment to international buyers rests on reliable producer sourcing, clear
              quality standards, and attentive post-harvest handling from {COMPANY.location}.
            </p>
          </div>

          {/* Bottom 3-Pillar Indicator Bar */}
          <div className="mt-6 sm:mt-10 pt-4 sm:pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-xs text-white/85">
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-[#7CB342]">01</span>
              <span>Direct Indian Farm Producer Sourcing</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-[#7CB342]">02</span>
              <span>Lot-Level Sorting, Grading &amp; Visual Checks</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-[#7CB342]">03</span>
              <span>Commodity-Specific Export Handling</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Split */}
      <section className="bg-[#F7FAF7] border-b border-[#DCE5DE] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <Reveal variant="image" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#E8F5E9] aspect-[4/3] shadow-[0_14px_36px_rgba(20,36,25,0.08)]">
                <img
                  src="/media/quality-sorting.jpg"
                  alt="Sorted fresh agricultural produce in clean handling crates"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526358]">
                <span className="h-px w-8 bg-[#43A047]" />
                <span>Origin to Export</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#142419] leading-[1.15]">
                Disciplined Handling from{' '}
                <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                  Indian Farms
                </span>
              </h2>
              <p className="mt-5 text-base text-[#526358] leading-relaxed">
                International buyers rely on consistency across every consignment. Based in{' '}
                <strong className="font-semibold text-[#142419]">{COMPANY.location}</strong>, DSE
                FRESH works closely with agricultural producers to select produce that aligns with
                commercial import requirements.
              </p>
              <p className="mt-4 text-base text-[#526358] leading-relaxed">
                From harvest timing and initial cleaning to visual quality checks and protective
                export packaging, every stage is structured to maintain freshness and presentation
                until destination arrival.
              </p>

              <div className="mt-7 rounded-2xl border border-[#DCE5DE] bg-white p-5">
                <p className="text-sm font-semibold text-[#1B5E20]">Core Sourcing Principle</p>
                <p className="mt-1 text-sm text-[#526358]">
                  Connecting Indian agricultural producers directly with international buyers through
                  reliable sourcing, quality standards, and professional export services.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3-Step Sourcing & Quality Process */}
      <section className="bg-white pt-10 pb-8 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-6 sm:mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B5E20]">
              Handling Workflow
            </p>
            <h2 className="mt-2 sm:mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#142419]">
              How We Maintain{' '}
              <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                Product Integrity
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 80} className="h-full">
                  <div className="h-full rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:bg-white hover:border-[#43A047]/40 hover:shadow-sm">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                        <span className="text-xs font-semibold tracking-widest text-[#526358]">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="mt-3.5 sm:mt-6 text-base sm:text-lg font-semibold text-[#142419]">{item.title}</h3>
                      <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[#526358] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <Link
              to="/export-markets"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-7 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>Explore Export Markets &amp; Capabilities</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
