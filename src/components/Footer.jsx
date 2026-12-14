import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Globe2, ArrowUpRight, Sprout } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY, PRODUCTS } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="relative bg-[#F7FAF7]">
      {/* =========================================================
          COMPACT DEDICATED MOBILE FOOTER (< md)
         ========================================================= */}
      <div
        className="md:hidden relative bg-cover bg-bottom bg-no-repeat pt-6 pb-4"
        style={{ backgroundImage: "url('/media/footer-fields.jpg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #F7FAF7 0%, rgba(247,250,247,0.95) 22%, rgba(247,250,247,0.45) 48%, rgba(20,36,25,0.38) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-lg px-4">
          {/* Compact Mobile CTA */}
          <div className="text-center mb-4">
            <h2 className="text-[22px] font-semibold tracking-tight text-[#142419] leading-tight">
              Bringing Indian harvests to global{' '}
              <span className="font-editorial text-[1.08em] font-normal text-[#1B5E20]">
                markets.
              </span>
            </h2>
            <p className="mt-1.5 text-xs text-[#526358] leading-snug">
              Reliable agricultural exports from {COMPANY.location}.
            </p>
            <div className="mt-2.5 flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2]" />
              </Link>
            </div>
          </div>

          {/* Compact Mobile White Card */}
          <div className="rounded-[20px] bg-white border border-[#DCE5DE] p-4 shadow-[0_16px_40px_rgba(20,36,25,0.14)]">
            <div className="flex items-center justify-between gap-2">
              <Link to="/" className="inline-block">
                <BrandLogo variant="dark" />
              </Link>
              <span className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5DE] bg-[#E8F5E9]/70 px-2 py-1 text-[10px] font-medium text-[#1B5E20]">
                <Globe2 className="h-3 w-3" />
                <span>Global Exports</span>
              </span>
            </div>

            <p className="mt-2.5 text-xs text-[#526358] leading-snug">
              Connecting Indian agricultural producers with international buyers for reliable
              sourcing and export services.
            </p>

            <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-[#142419]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#43A047]" />
              <span>{COMPANY.location}</span>
            </div>

            {/* Compact 2-Column Mobile Links */}
            <div className="mt-3 pt-3 border-t border-[#DCE5DE]/80 grid grid-cols-2 gap-x-4">
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-wider text-[#142419]">
                  Pages
                </h3>
                <ul className="mt-1.5 space-y-1">
                  {COMPANY.navLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-xs text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-wider text-[#142419]">
                  Products &amp; Trade
                </h3>
                <ul className="mt-1.5 space-y-1">
                  {PRODUCTS.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/products#${product.id}`}
                        className="text-xs text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B5E20]"
                    >
                      <span>Business Enquiry</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-3 text-center text-[11px] text-white/95 drop-shadow-xs">
            © {new Date().getFullYear()} DSE FRESH · {COMPANY.location}
          </div>
        </div>
      </div>

      {/* =========================================================
          DESKTOP & LAPTOP FOOTER (md and above — UNCHANGED)
         ========================================================= */}
      <div
        className="hidden md:block relative bg-cover bg-bottom bg-no-repeat pt-14 pb-6"
        style={{ backgroundImage: "url('/media/footer-fields.jpg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #F7FAF7 0%, rgba(247,250,247,0.95) 24%, rgba(247,250,247,0.45) 48%, rgba(20,36,25,0.34) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-7">
            <h2 className="text-4xl lg:text-[42px] font-semibold tracking-tight text-[#142419] leading-[1.12]">
              Bringing Indian harvests
              <br />
              to global{' '}
              <span className="font-editorial text-[1.08em] font-normal text-[#1B5E20]">
                markets.
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-[#526358] max-w-lg mx-auto leading-relaxed">
              Partner with DSE FRESH for reliable sourcing, consistent quality standards, and
              professional agricultural export services from Nashik, India.
            </p>
            <div className="mt-4 flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-[24px] bg-white border border-[#DCE5DE] p-7 lg:p-8 shadow-[0_24px_64px_rgba(20,36,25,0.14)]">
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-5 flex flex-col justify-between">
                <div>
                  <Link to="/" className="inline-block">
                    <BrandLogo variant="dark" />
                  </Link>
                  <p className="mt-3 text-[13.5px] text-[#526358] leading-relaxed max-w-md">
                    {COMPANY.about}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5DE] bg-[#F7FAF7] px-3 py-1.5 text-xs font-medium text-[#142419]">
                      <MapPin className="h-3.5 w-3.5 text-[#43A047]" />
                      <span>{COMPANY.location}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5DE] bg-[#E8F5E9]/70 px-3 py-1.5 text-xs font-medium text-[#1B5E20]">
                      <Globe2 className="h-3.5 w-3.5 text-[#1B5E20]" />
                      <span>Worldwide Importers</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#DCE5DE]/80 flex items-center gap-2.5 text-xs text-[#526358]">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#E8F5E9] text-[#1B5E20]">
                    <Sprout className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <strong className="font-semibold text-[#142419]">Tagline:</strong>{' '}
                    {COMPANY.tagline}
                  </span>
                </div>
              </div>

              <div className="col-span-7 grid grid-cols-3 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142419]">
                    Quick Links
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {COMPANY.navLinks.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        to="/contact"
                        className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142419]">
                    Main Products
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {PRODUCTS.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/products#${product.id}`}
                          className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#142419]">
                    Trade &amp; Export
                  </h3>
                  <ul className="mt-3 space-y-2">
                    <li>
                      <Link
                        to="/quality-sourcing"
                        className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        Product Sourcing
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/quality-sourcing"
                        className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        Quality Assurance
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/export-markets"
                        className="text-[13.5px] text-[#526358] hover:text-[#1B5E20] transition-colors"
                      >
                        Global Capabilities
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#1B5E20] hover:text-[#43A047] transition-colors"
                      >
                        <span>Business Enquiry</span>
                        <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-row items-center justify-between gap-2 text-xs text-white/95 drop-shadow-xs px-2">
            <p>© {new Date().getFullYear()} DSE FRESH. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>{COMPANY.industry}</span>
              <span aria-hidden="true">•</span>
              <span>{COMPANY.location}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
