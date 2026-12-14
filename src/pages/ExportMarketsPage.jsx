import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Ship, FileCheck2, MessageSquareText } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPANY, PRODUCTS } from '../data/siteData';

const CAPABILITIES = [
  {
    icon: Globe2,
    title: 'Global Buyer Alignment',
    desc: 'Structured around the requirements of international importers, wholesale distributors, and food-sector buyers across worldwide markets.',
  },
  {
    icon: Ship,
    title: 'Export-Ready Logistics Coordination',
    desc: 'End-to-end coordination from Nashik origin collection through grading, protective export packing, and port-ready dispatch.',
  },
  {
    icon: FileCheck2,
    title: 'Consistent Trade Standards',
    desc: 'Disciplined product selection, specification matching, and documentation handling tailored for cross-border agricultural trade.',
  },
  {
    icon: MessageSquareText,
    title: 'Responsive Buyer Communication',
    desc: 'Clear, transparent trade communication from initial product enquiry through shipment preparation and fulfillment.',
  },
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Buyer Enquiry & Specification',
    text: 'International buyers share target product categories, destination market details, and volume or packaging preferences.',
  },
  {
    num: '02',
    title: 'Origin Sourcing & Quality Check',
    text: 'DSE FRESH sources directly from Indian agricultural producers and inspects each batch against agreed quality parameters.',
  },
  {
    num: '03',
    title: 'Export Packing & Preparation',
    text: 'Produce is graded and packed appropriately for banana leaves, onions, corn, or spices to safeguard freshness in transit.',
  },
  {
    num: '04',
    title: 'International Dispatch',
    text: 'Shipments are coordinated professionally for international export, keeping buyers informed at every milestone.',
  },
];

export default function ExportMarketsPage() {
  return (
    <div>
      {/* Full-Width Port & Maritime Trade Hero */}
      <section className="relative overflow-hidden bg-[#142419] pt-24 pb-10 md:pt-40 md:pb-20 text-white">
        <img
          src="/media/export-hero.jpg"
          alt="International container ship docked beside stacked export cargo containers at port"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,36,25,0.88) 0%, rgba(20,36,25,0.62) 50%, rgba(20,36,25,0.24) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,36,25,0.52) 0%, transparent 40%, rgba(20,36,25,0.65) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8F5E9]/90">
              <span className="h-px w-8 bg-[#7CB342]" />
              <span>International Trade &amp; Logistics</span>
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08]">
              Export{' '}
              <span className="font-editorial text-[1.12em] font-normal text-[#E8F5E9]">
                Markets
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/95 leading-relaxed">
              Serving {COMPANY.targetMarket} with quality Indian agricultural produce and reliable
              export coordination.
            </p>
          </div>
        </div>
      </section>

      {/* International Focus Split */}
      <section className="bg-white border-b border-[#DCE5DE] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="border-l-2 border-[#43A047] pl-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526358]">
                Worldwide Reach
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#142419] leading-[1.15]">
                From Nashik Farms to{' '}
                <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                  Global Importers
                </span>
              </h2>
              <p className="mt-5 text-base text-[#526358] leading-relaxed">
                DSE FRESH operates with a clear international mandate: bringing quality Indian
                agricultural products to overseas buyers and importers across worldwide markets.
              </p>
              <p className="mt-4 text-base text-[#526358] leading-relaxed">
                By anchoring our sourcing in <strong className="font-semibold text-[#142419]">{COMPANY.location}</strong>{' '}
                and focusing on professional export services, we provide international trade
                partners with a single dependable point of contact for Indian produce.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {PRODUCTS.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products#${item.id}`}
                    className="rounded-lg border border-[#DCE5DE] bg-[#F7FAF7] hover:border-[#43A047] hover:bg-white px-4 py-2 text-xs font-semibold text-[#142419] transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </Reveal>

            <Reveal variant="image" delay={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCE5DE] bg-[#E8F5E9] aspect-[4/3] shadow-[0_14px_36px_rgba(20,36,25,0.08)]">
                <img
                  src="/media/export-logistics.jpg"
                  alt="International shipping containers staged for global export trade"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Export Capabilities Grid */}
      <section className="bg-[#F7FAF7] py-10 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-6 sm:mb-12">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526358]">
              <span className="h-px w-8 bg-[#43A047]" />
              <span>Export Capabilities</span>
            </div>
            <h2 className="mt-2 sm:mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#142419]">
              Built for International{' '}
              <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                Trade Partners
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 70} className="h-full">
                  <div className="h-full rounded-2xl border border-[#DCE5DE] bg-white p-4 sm:p-6 transition-all duration-300 hover:border-[#43A047]/40 hover:shadow-sm">
                    <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1B5E20]">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <h3 className="mt-3 sm:mt-5 text-sm sm:text-base font-semibold text-[#142419]">{cap.title}</h3>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#526358] leading-relaxed">{cap.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Export Process */}
      <section className="bg-white border-t border-[#DCE5DE] pt-10 pb-8 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1B5E20]">
                Trade Process
              </p>
              <h2 className="mt-2 sm:mt-3 text-2xl sm:text-4xl font-semibold tracking-tight text-[#142419]">
                From Enquiry to{' '}
                <span className="font-editorial text-[1.1em] font-normal text-[#1B5E20]">
                  Global Dispatch
                </span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <span>Request Export Discussion</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {WORKFLOW_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 75} className="h-full">
                <div className="h-full rounded-2xl border border-[#DCE5DE] bg-[#F7FAF7] p-4 sm:p-6 transition-colors hover:bg-white">
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-[#1B5E20] text-xs font-semibold text-white">
                    {step.num}
                  </span>
                  <h3 className="mt-3 sm:mt-5 text-sm sm:text-base font-semibold text-[#142419]">{step.title}</h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#526358] leading-relaxed">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
