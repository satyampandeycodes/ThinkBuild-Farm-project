import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        overHero
          ? 'bg-transparent py-2.5 lg:py-5'
          : 'bg-white/95 backdrop-blur-md border-b border-[#DCE5DE] py-2 lg:py-3 shadow-[0_4px_20px_rgba(20,36,25,0.05)]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="DSE FRESH Home" className="shrink-0">
          <BrandLogo variant={overHero ? 'light' : 'dark'} />
        </Link>

        {/* Center Floating Pill Nav (matching reference video) */}
        <nav
          aria-label="Main Navigation"
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-all ${
            overHero
              ? 'bg-white/15 backdrop-blur-md border border-white/25'
              : 'bg-[#F7FAF7] border border-[#DCE5DE]'
          }`}
        >
          {COMPANY.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                  overHero
                    ? isActive
                      ? 'bg-white/25 text-white shadow-xs'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                    : isActive
                      ? 'bg-[#E8F5E9] text-[#1B5E20] font-semibold'
                      : 'text-[#526358] hover:text-[#142419] hover:bg-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={`hidden lg:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-all ${
              overHero
                ? 'bg-white/20 hover:bg-white text-white hover:text-[#142419] border border-white/30 backdrop-blur-md'
                : 'bg-[#1B5E20] hover:bg-[#43A047] text-white shadow-xs'
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              overHero
                ? 'border-white/30 bg-white/15 text-white backdrop-blur-md'
                : 'border-[#DCE5DE] bg-[#F7FAF7] text-[#142419]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4 stroke-[2]" /> : <Menu className="h-4 w-4 stroke-[2]" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE5DE] bg-white px-4 pb-4 pt-2.5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {COMPANY.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F5E9] text-[#1B5E20] font-semibold'
                      : 'text-[#142419] hover:bg-[#F7FAF7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1B5E20] hover:bg-[#43A047] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2]" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

