import React from 'react';
import { CLINIC_PHOTOS, CREDENTIALS_LIST, Language, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface CredentialsSectionProps {
  lang: Language;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];

  return (
    <section id="credentials" className="bg-white py-20 lg:py-28 border-b border-[#E2E6EA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky left editorial anchor with uploaded MCh poster */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
                {copy.credentialsKicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#0F172A] leading-[1.15]">
                {copy.credentialsTitle}
              </h2>
              <p className="text-base text-[#475569] leading-[1.7]">
                {copy.credentialsSubtitle}
              </p>
            </div>

            <figure>
              <div className="lux-card aspect-[1122/1402] w-full overflow-hidden rounded-2xl bg-white border border-[#E7DEC9] shadow-[0_14px_38px_rgba(8,43,54,0.08)]">
                <SafeImage
                  src={CLINIC_PHOTOS.mchPoster}
                  alt={
                    lang === 'en'
                      ? 'MCh super-specialty pediatric surgery training journey poster — MBBS to AIIMS New Delhi'
                      : 'শিশুর অস্ত্রোপচারে চাই বিশেষ প্রশিক্ষিত ডাক্তার — MCh মানে সুপার-স্পেশালিটি ডিগ্রি'
                  }
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#64748B]">
                {lang === 'en'
                  ? 'MBBS (Cal) · MCh Pediatric Surgery (AIIMS, New Delhi)'
                  : 'এম.বি.বি.এস (কলিকাতা) · এম.সি.এইচ শিশু সার্জারি (AIIMS, নতুন দিল্লি)'}
              </figcaption>
            </figure>
          </div>

          {/* Right hairline institutional ledger */}
          <div className="lg:col-span-7 border-t border-[#E2E6EA]">
            {CREDENTIALS_LIST.map((item, idx) => (
              <div
                key={item.id}
                className="group py-8 px-3 -mx-3 border-b border-[#E2E6EA] grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline transition-colors duration-250 lux-ease hover:bg-[#FAF9F7]"
              >
                <div className="sm:col-span-4 space-y-1">
                  <span className="text-xs font-semibold tabular-nums text-[#9F7C47] transition-colors group-hover:text-[#0B3B3C]">
                    0{idx + 1}.
                  </span>
                  <p className="text-xs font-medium text-[#64748B]">
                    {lang === 'en' ? item.periodLabelEn : item.periodLabelBn}
                  </p>
                </div>

                <div className="sm:col-span-8 space-y-1.5 transition-transform duration-250 lux-ease group-hover:translate-x-1">
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] group-hover:text-[#0B3B3C] transition-colors leading-snug">
                    {lang === 'en' ? item.roleEn : item.roleBn}
                  </h3>
                  <p className="text-sm font-semibold text-[#0B3B3C]">
                    {lang === 'en' ? item.institutionEn : item.institutionBn}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed pt-1">
                    {lang === 'en' ? item.noteEn : item.noteBn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
