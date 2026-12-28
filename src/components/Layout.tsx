import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, Menu, X } from 'lucide-react';
import {
  ASSETS,
  FOOTER_COLUMNS,
  MOBILE_EXTRA_NAV,
  PRIMARY_NAV,
  SITE_DOMAIN,
  SITE_NAME,
} from '../data/siteConfig';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    if (hash) {
      const id = hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 420);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900 overflow-x-clip">
      {/* Live scroll progress indicator */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B3A7A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Clean single-row header matching competitor POP717 layout */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_0_rgba(15,23,42,0.03)]">
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand wordmark with real POP717 logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0B3A7A] whitespace-nowrap shrink-0 group"
            aria-label={`${SITE_NAME} home`}
          >
            <img
              src={ASSETS.logo}
              alt="POP717 logo"
              width={36}
              height={36}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-lg object-cover border border-amber-400/70 shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-[19px]">POP717</span>
          </Link>

          {/* Primary desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] font-semibold text-slate-700"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#0D6EBD] border-[#0D6EBD]'
                      : 'border-transparent hover:text-[#0B3A7A] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Primary glowing CTA button */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/register"
              className="glow-amber-sm cta-sheen hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-4 py-2 text-[13.5px] font-extrabold text-slate-950 whitespace-nowrap shrink-0"
            >
              Register Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <button
            type="button"
            aria-label="Close navigation backdrop"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-slate-950/40"
          />
          <nav
            id="mobile-nav-drawer"
            className="animate-accordion-in fixed top-16 inset-x-0 max-h-[calc(100vh-4rem)] overflow-y-auto bg-white border-b border-slate-200 px-4 py-5 shadow-lg"
          >
            <div className="mx-auto max-w-lg space-y-5">
              <div className="grid grid-cols-2 gap-2">
                {PRIMARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold border transition-colors ${
                        isActive
                          ? 'border-[#0D6EBD] bg-[#EFF4FA] text-[#0B3A7A]'
                          : 'border-slate-200 text-slate-800 hover:bg-slate-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-4">
                <p className="mb-2 px-1 text-xs font-medium text-slate-500">More pages</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {MOBILE_EXTRA_NAV.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center min-h-[40px] rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B3A7A]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/register"
                  className="glow-amber-sm flex w-full min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-4 py-2.5 text-sm font-extrabold text-slate-950"
                >
                  Register Now — Up to ₹999 Bonus
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* Main page content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Deep navy footer */}
      <footer className="mt-16 bg-[#0D1B2A] text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4 space-y-3">
              <Link to="/" className="inline-flex items-center gap-2.5 text-white font-extrabold text-lg">
                <img
                  src={ASSETS.logo}
                  alt="POP717 logo"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-lg object-cover border border-amber-400/60"
                />
                <span>POP717 Hub</span>
              </Link>
              <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                <span className="text-slate-200 font-semibold">{SITE_DOMAIN}</span> — POP717 app download, login,
                register, gift codes, deposit &amp; withdrawal, live casino games, and agent rewards for India.
              </p>
              <p className="text-xs text-slate-400">
                18+ only · Real-money games carry financial risk · Help: Tele-MANAS 14416
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-sm font-semibold text-white mb-3">POP717 Pages</h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_COLUMNS.guides.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-slate-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-sm font-semibold text-white mb-3">Explore</h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_COLUMNS.explore.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-slate-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="text-sm font-semibold text-white mb-3">Info</h2>
              <ul className="space-y-2 text-sm">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-slate-400 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 {SITE_NAME} · {SITE_DOMAIN} · Informational site, 18+ only.</p>
            <p>Play responsibly · Help: Tele-MANAS 14416</p>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="animate-fade-up fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B3A7A] text-white shadow-lg hover:bg-[#0D6EBD] transition-colors"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
