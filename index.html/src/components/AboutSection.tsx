import React from 'react';
import { CLINIC_PHOTOS, Language, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];

  return (
    <section id="about" className="bg-white py-20 lg:py-28 border-b border-[#E2E6EA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Authentic surgeon portrait figure — edge-to-edge luxury rounded card */}
          <figure className="lg:col-span-5">
            <div className="lux-card group relative aspect-[1072/1440] w-full overflow-hidden rounded-3xl bg-[#082B36] border border-[#E7DEC9] shadow-[0_20px_54px_rgba(8,43,54,0.10)]">
              <SafeImage
                src={CLINIC_PHOTOS.aboutPortrait}
                alt={
                  lang === 'en'
                    ? 'Dr. Dibyarup Dutta Pramanik holding and comforting a young child in the pediatric clinic'
                    : 'হাসপাতালে এক ছোট্ট শিশুকে কোলে নিয়ে স্নেহের সাথে দেখছেন ডা. দিব্যরূপ দত্ত প্রামাণিক'
                }
                className="w-full h-full object-cover object-top brightness-[1.02] contrast-[1.03] saturate-[0.96] transition-transform duration-500 lux-ease group-hover:scale-[1.03]"
                containerClassName="w-full h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082B36]/85 via-[#082B36]/35 to-transparent px-6 pt-16 pb-6 text-white">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#E6C78B]">
                  {lang === 'en' ? 'Compassionate Care' : 'মমতাময় শিশু চিকিৎসা'}
                </p>
                <p className="font-editorial text-xl font-semibold leading-snug mt-0.5">
                  {lang === 'en'
                    ? 'Dr. Dibyarup Dutta Pramanik'
                    : 'ডা. দিব্যরূপ দত্ত প্রামাণিক'}
                </p>
                <p className="text-xs text-white/85 mt-1 leading-relaxed">
                  {copy.aboutFigureCaption}
                </p>
              </div>
            </div>
          </figure>

          {/* Main editorial biography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
                {copy.aboutKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F172A] leading-[1.15]">
                {copy.aboutTitle}
              </h2>
              <p className="text-sm text-[#475569]">
                {copy.aboutFullName}
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span>MBBS (Cal), MCh (AIIMS, New Delhi)</span>
              </p>
            </div>

            <div className="h-px bg-[#E2E6EA] w-full" />

            <div className="space-y-5 text-[16px] leading-[1.8] text-[#334155] max-w-[66ch]">
              <p className={lang === 'en' ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#0B3B3C]' : ''}>
                {copy.aboutParagraph1}
              </p>
              <p>{copy.aboutParagraph2}</p>
            </div>

            {/* Quiet bilingual companion note so both languages stay accessible */}
            <div className="pt-4 border-t border-[#E2E6EA]">
              <p className="text-sm leading-relaxed text-[#475569] italic">
                {lang === 'en'
                  ? 'বাংলায় পড়তে উপরের “বাংলা” বোতামে ক্লিক করুন — প্রতিটি শিশুর রোগ ও চিকিৎসা পদ্ধতি সহজ বাংলায় সাজানো রয়েছে।'
                  : 'To read the full biography and clinical guides in English, switch to “English” at the top of the page.'}
              </p>
            </div>
          </div>
        </div>

        {/* Hairline-framed editorial pull quote */}
        <div className="mt-16 lg:mt-24 pt-12 pb-12 border-t border-b border-[#E2E6EA] max-w-4xl mx-auto text-center">
          <blockquote className="font-editorial italic text-2xl sm:text-3xl text-[#0B3B3C] leading-[1.4]">
            {copy.aboutPullQuote}
          </blockquote>
          <p className="mt-5 text-xs tracking-[0.05em] text-[#64748B]">
            {lang === 'en'
              ? 'Dr. D D Pramanik · Consultant Pediatric Surgeon'
              : 'ডা. ডি ডি প্রামাণিক · কনসালট্যান্ট শিশু সার্জন'}
          </p>
        </div>
      </div>
    </section>
  );
};
