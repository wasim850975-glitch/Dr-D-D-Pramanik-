import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_PHOTOS, Language, PRACTICE_CONTACT } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  onBookClick: () => void;
}

type OverviewMode = 'both' | 'en' | 'bn';

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onLangChange,
  onBookClick,
}) => {
  const [overviewMode, setOverviewMode] = useState<OverviewMode>('both');

  const handleOverviewSwitch = (mode: OverviewMode) => {
    setOverviewMode(mode);
    if (mode === 'en') onLangChange('en');
    if (mode === 'bn') onLangChange('bn');
  };

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#FCFBF8] via-white to-[#FAF9F7] border-b border-[#E2E6EA]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* First Column — Arched Doctor Portrait Frame (left on desktop, top on mobile) */}
          <div className="lg:col-span-5 order-1 flex justify-center lg:justify-start">
            <div className="group relative w-full max-w-[430px] p-2.5 bg-white rounded-t-[240px] rounded-b-3xl border border-[#EFE6D5] hover:border-[#C5A675]/80 shadow-[0_24px_60px_rgba(8,43,54,0.12)] hover:shadow-[0_28px_72px_rgba(8,43,54,0.16)] transition-all duration-300 lux-ease hover:-translate-y-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[230px] rounded-b-2xl bg-[#EFF6FA]">
                <SafeImage
                  src={CLINIC_PHOTOS.heroPortrait}
                  alt={
                    lang === 'en'
                      ? 'Dr. D D Pramanik examining a smiling baby — Advance Pediatric Care'
                      : 'হাস্যোজ্জ্বল শিশুর যত্নশীল পরীক্ষা করছেন ডা. ডি ডি প্রামাণিক'
                  }
                  loading="eager"
                  className="w-full h-full object-cover object-[96%_10%] scale-[1.12] group-hover:scale-[1.15] origin-right transition-transform duration-500 lux-ease"
                  containerClassName="w-full h-full"
                />

                {/* Top Photos button linking directly to real ward photos */}
                <a
                  href="#gallery"
                  className="absolute top-6 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#082B36]/80 hover:bg-[#082B36] backdrop-blur-sm rounded-full transition-colors whitespace-nowrap"
                >
                  <Camera className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{lang === 'en' ? 'Photos' : 'ছবিসমূহ'}</span>
                </a>

                {/* Bottom contrast scrim with doctor name & affiliation */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082B36]/95 via-[#082B36]/65 to-transparent px-6 pt-16 pb-6 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#E6C78B]">
                    MCh · AIIMS, New Delhi
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-[28px] font-semibold leading-tight mt-0.5">
                    {lang === 'en' ? 'Dr. D D Pramanik' : 'ডা. ডি ডি প্রামাণিক'}
                  </h2>
                  <p className="text-xs text-white/90 mt-1 leading-relaxed">
                    MBBS (Cal) · Consultant Pediatric Surgeon
                    <br />
                    Assistant Professor, R. G. Kar Medical College
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Column — Name, Bilingual Overview Card & Booking CTA */}
          <div className="lg:col-span-7 order-2 space-y-6">
            {/* Hairline kicker */}
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[#0B5A68] uppercase">
              <span className="h-[1.5px] w-7 bg-[#C5A675]" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Pediatric Surgeon · Kolkata & Berhampore'
                  : 'শিশু সার্জন · কলকাতা ও বহরমপুর'}
              </span>
            </div>

            {/* Name + Specialty */}
            <div className="space-y-2">
              <h1
                className="font-editorial font-bold text-[#082B36] tracking-[-0.02em] leading-[1.04]"
                style={{ fontSize: 'clamp(2.85rem, 5.2vw, 4.35rem)' }}
              >
                {lang === 'en' ? 'Dr. D D Pramanik' : 'ডা. ডি ডি প্রামাণিক'}
              </h1>
              <p className="font-editorial text-xl sm:text-2xl font-medium text-[#0B5A68]">
                {lang === 'en'
                  ? 'Super-Specialty Pediatric Surgery for Children'
                  : 'নবজাতক ও শিশুদের সুপার-স্পেশালিটি শল্যচিকিৎসা'}
              </p>
            </div>

            {/* Highlight credential line (clean subtle warm border) */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#FBF7EE] border border-[#E7D8BA] rounded-full text-sm font-medium text-[#0F172A]">
              <Award className="w-4 h-4 text-[#9F7C47] shrink-0" strokeWidth={1.85} />
              <span>
                {lang === 'en'
                  ? 'MCh Child Super Specialist Surgeon · AIIMS, New Delhi'
                  : 'MCh সুপার-স্পেশালিটি শিশু সার্জন · AIIMS, নতুন দিল্লি'}
              </span>
            </div>

            {/* Doctor Overview Bilingual Card */}
            <div className="bg-white border border-[#E2E6EA] hover:border-[#C5A675]/65 rounded-2xl shadow-[0_12px_36px_rgba(11,59,60,0.05)] hover:shadow-[0_18px_46px_rgba(11,59,60,0.09)] transition-all duration-300 lux-ease overflow-hidden max-w-2xl">
              {/* Top bar inside card */}
              <div className="px-5 sm:px-6 py-3.5 border-b border-[#EEF1F4] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#64748B]">
                  {lang === 'en' ? 'Doctor Overview' : 'চিকিৎসক পরিচিতি'}
                </span>

                <div
                  role="group"
                  aria-label="Overview language"
                  className="inline-flex items-center gap-1 p-0.5 bg-[#F1F5F9] rounded-md"
                >
                  <button
                    type="button"
                    onClick={() => handleOverviewSwitch('both')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      overviewMode === 'both'
                        ? 'bg-[#0B3B3C] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Both · উভয়
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOverviewSwitch('en')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      overviewMode === 'en'
                        ? 'bg-[#0B3B3C] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOverviewSwitch('bn')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      overviewMode === 'bn'
                        ? 'bg-[#0B3B3C] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    বাংলা
                  </button>
                </div>
              </div>

              {/* Overview content */}
              <div className="px-5 sm:px-6 py-5 space-y-4">
                {(overviewMode === 'both' || overviewMode === 'en') && (
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#0B5A68]">
                      English
                    </p>
                    <p className="text-sm text-[#334155] leading-[1.7]">
                      <strong className="font-semibold text-[#0F172A]">
                        Dr. D D Pramanik (Dr. Dibyarup Dutta Pramanik)
                      </strong>{' '}
                      is a Consultant Pediatric Surgeon —{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        MBBS (Cal), MCh (AIIMS, New Delhi)
                      </strong>
                      , serving as{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        Assistant Professor at R. G. Kar Medical College &amp; Hospital
                      </strong>
                      . Ex Assistant Professor at ICH Kolkata &amp; Ex NRS Medical College.
                      Compassionate, child-friendly surgical care for newborns, infants, and
                      children.
                    </p>
                  </div>
                )}

                {overviewMode === 'both' && <div className="h-px bg-[#EEF1F4]" />}

                {(overviewMode === 'both' || overviewMode === 'bn') && (
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#0B5A68]">
                      বাংলা
                    </p>
                    <p className="text-sm text-[#334155] leading-[1.75] lang-bn">
                      কলকাতা ও বহরমপুরের বিশিষ্ট শিশু শল্যচিকিৎসক{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        ডা. ডি ডি প্রামাণিক
                      </strong>{' '}
                      —{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        MBBS (Cal), MCh (AIIMS, নতুন দিল্লি)
                      </strong>
                      । বর্তমানে{' '}
                      <strong className="font-semibold text-[#0F172A]">
                        আর. জি. কর মেডিক্যাল কলেজের সহকারী অধ্যাপক
                      </strong>{' '}
                      (প্রাক্তন ICH কলকাতা ও NRS মেডিক্যাল কলেজ)। নবজাতক ও শিশুদের নিরাপদ ও
                      মমতাময় অস্ত্রোপচারে বিশ্বস্ত চিকিৎসা।
                    </p>
                  </div>
                )}

                {/* Bottom location row inside overview card */}
                <div className="pt-3.5 border-t border-[#EEF1F4] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9F7C47] shrink-0" />
                    <span>Plasma Diagnostic, Laldighi, Berhampore</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-[#0B5A68] shrink-0" />
                    <a
                      href={PRACTICE_CONTACT.phoneHref}
                      className="font-semibold text-[#0B3B3C] hover:underline"
                    >
                      {PRACTICE_CONTACT.phoneDisplay}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Primary CTA + Call link */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-gradient-to-r from-[#0B3B3C] to-[#0B5A68] hover:from-[#082D2E] hover:to-[#084550] shadow-[0_10px_24px_rgba(11,59,60,0.22)] hover:shadow-[0_14px_30px_rgba(11,59,60,0.28)] transition-all duration-200 lux-ease hover:-translate-y-0.5 rounded-full whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2"
              >
                <span>
                  {lang === 'en'
                    ? 'Book Online Appointment'
                    : 'অনলাইন অ্যাপয়েন্টমেন্ট নিন'}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.85} />
              </button>

              <a
                href={PRACTICE_CONTACT.phoneHref}
                className="group inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#0B3B3C] border border-[#CBD5E1] hover:border-[#C5A675] hover:bg-[#FBF7EE] bg-white rounded-full transition-all duration-200 lux-ease hover:-translate-y-0.5 whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 transition-transform duration-200 group-hover:rotate-6" strokeWidth={1.75} />
                <span>{PRACTICE_CONTACT.phoneDisplay}</span>
              </a>
            </div>

            {/* Bottom 3 quiet credential checkmarks */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B5A68]" strokeWidth={1.75} />
                <span>AIIMS, New Delhi (MCh)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-[#0B5A68]" strokeWidth={1.75} />
                <span>R. G. Kar Medical College</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B5A68]" strokeWidth={1.75} />
                <span>Ex ICH Kolkata &amp; NRS</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
