import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_PHOTOS, Language, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onBookClick }) => {
  const copy = UI_COPY[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#about', label: copy.nav.about },
    { href: '#expertise', label: copy.nav.expertise },
    { href: '#credentials', label: copy.nav.credentials },
    { href: '#gallery', label: copy.nav.gallery },
    { href: '#chambers', label: copy.nav.chambers },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E6EA]'
          : 'bg-white border-b border-[#F1F3F5]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark with circular logo + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-editorial text-2xl font-semibold tracking-tight text-[#0B3B3C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2 rounded-sm"
        >
          <SafeImage
            src={CLINIC_PHOTOS.logo}
            alt={copy.brand}
            loading="eager"
            className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#E2E6EA]"
            containerClassName="w-10 h-10 rounded-full shrink-0"
          />
          <span>{copy.brand}</span>
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#0B3B3C] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#0B3B3C] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger below lg) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#0B3B3C] to-[#0B5A68] hover:from-[#082D2E] hover:to-[#084550] shadow-[0_6px_18px_rgba(11,59,60,0.16)] transition-all duration-200 hover:-translate-y-0.5 rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2"
          >
            {copy.bookBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#0F172A] hover:bg-[#F2F6F6] transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Clean mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E6EA] bg-white px-6 py-5 space-y-1">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#F1F3F5]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#0F172A] hover:text-[#0B3B3C] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-5 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm cursor-pointer"
            >
              {copy.bookBtn}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
