import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { CLINIC_PHOTOS, Language, PRACTICE_CONTACT, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  lang: Language;
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onBookClick }) => {
  const copy = UI_COPY[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white">
      {/* Closing calm call-to-action band */}
      <div className="bg-[#0B3B3C] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.15]">
              {copy.ctaBandTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {copy.ctaBandSub}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0B3B3C] bg-white hover:bg-[#FAF7F0] shadow-sm transition-all duration-200 hover:-translate-y-0.5 rounded-full whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{copy.heroPrimaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={PRACTICE_CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-[#E6C78B] transition-colors rounded-full whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>{PRACTICE_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={PRACTICE_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-[#0F5C40] hover:bg-[#0B4731] ring-1 ring-inset ring-white/15 transition-colors rounded-full whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Quiet institutional footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E2E6EA]">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-flex items-center gap-3 font-editorial text-2xl font-semibold text-[#0B3B3C] w-fit"
            >
              <SafeImage
                src={CLINIC_PHOTOS.logo}
                alt={copy.brand}
                className="w-12 h-12 rounded-full object-cover shrink-0 ring-1 ring-[#E2E6EA]"
                containerClassName="w-12 h-12 rounded-full shrink-0"
              />
              <span>{copy.brand}</span>
            </a>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-sm">
              {copy.footerNote}
            </p>
            <p className="text-xs text-[#64748B]">
              MBBS (Cal) · MCh Pediatric Surgery (AIIMS, New Delhi)
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-[#0F172A]">
              {lang === 'en' ? 'Navigation' : 'বিভাগসমূহ'}
            </p>
            <nav className="flex flex-col gap-2 text-sm text-[#475569]">
              <a href="#about" className="hover:text-[#0B3B3C] transition-colors w-fit">
                {copy.nav.about}
              </a>
              <a href="#expertise" className="hover:text-[#0B3B3C] transition-colors w-fit">
                {copy.nav.expertise}
              </a>
              <a href="#credentials" className="hover:text-[#0B3B3C] transition-colors w-fit">
                {copy.nav.credentials}
              </a>
              <a href="#gallery" className="hover:text-[#0B3B3C] transition-colors w-fit">
                {copy.nav.gallery}
              </a>
              <a href="#chambers" className="hover:text-[#0B3B3C] transition-colors w-fit">
                {copy.nav.chambers}
              </a>
            </nav>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm text-[#475569]">
            <p className="text-xs font-semibold text-[#0F172A]">
              {lang === 'en' ? 'Contact & Chambers' : 'যোগাযোগ ও চেম্বার'}
            </p>
            <p>
              <a
                href={PRACTICE_CONTACT.phoneHref}
                className="font-semibold text-[#0B3B3C] tabular-nums hover:underline"
              >
                {PRACTICE_CONTACT.phoneDisplay}
              </a>
            </p>
            <p className="leading-relaxed">
              {lang === 'en'
                ? PRACTICE_CONTACT.berhamporeClinicEn
                : PRACTICE_CONTACT.berhamporeClinicBn}
            </p>
            <p className="leading-relaxed">
              {lang === 'en'
                ? PRACTICE_CONTACT.kolkataAffiliationEn
                : PRACTICE_CONTACT.kolkataAffiliationBn}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {currentYear} {copy.brand}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'সর্বস্বত্ব সংরক্ষিত।'}
          </p>
          <p>{copy.footerDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
};
