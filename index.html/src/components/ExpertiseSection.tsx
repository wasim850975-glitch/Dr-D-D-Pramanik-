import React, { useState, useEffect } from 'react';
import { ArrowUpRight, X, ArrowRight, Maximize2, Download } from 'lucide-react';
import {
  CLINIC_PHOTOS,
  EXPERTISE_CATEGORIES,
  EXPERTISE_ITEMS,
  ExpertiseCategory,
  ExpertiseItem,
  Language,
  UI_COPY,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface ExpertiseSectionProps {
  lang: Language;
  onBookCondition: (conditionId: string) => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  lang,
  onBookCondition,
}) => {
  const copy = UI_COPY[lang];
  const [selectedCategory, setSelectedCategory] = useState<ExpertiseCategory>('all');
  const [activeGuide, setActiveGuide] = useState<ExpertiseItem | null>(null);
  const [posterLightboxOpen, setPosterLightboxOpen] = useState(false);

  const visibleItems =
    selectedCategory === 'all'
      ? EXPERTISE_ITEMS
      : EXPERTISE_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeGuide && !posterLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveGuide(null);
        setPosterLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeGuide, posterLightboxOpen]);

  return (
    <section id="expertise" className="bg-[#FAF9F7] py-20 lg:py-28 border-b border-[#E2E6EA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2E6EA]">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
              {copy.expertiseKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F172A] leading-[1.15]">
              {copy.expertiseTitle}
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              {copy.expertiseSubtitle}
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter surgical expertise"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EAECEF]/80 rounded-sm self-start lg:self-end"
          >
            {EXPERTISE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] ${
                    isActive
                      ? 'bg-white text-[#0B3B3C] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {lang === 'en' ? cat.labelEn : cat.labelBn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Bilingual Child Surgery Services Poster Overview */}
        <figure className="py-10 lg:py-12 border-b border-[#E2E6EA]">
          <button
            type="button"
            onClick={() => setPosterLightboxOpen(true)}
            aria-label={
              lang === 'en'
                ? 'Open Child Surgery Services overview chart in full screen'
                : 'শিশু সার্জারি পরিষেবার তালিকাটি বড় করে দেখুন'
            }
            className="lux-card group relative block w-full overflow-hidden rounded-2xl bg-white border border-[#E7DEC9] shadow-[0_14px_38px_rgba(8,43,54,0.07)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
          >
            <div className="relative w-full aspect-[1672/941] overflow-hidden bg-white">
              <SafeImage
                src={CLINIC_PHOTOS.servicesPoster}
                alt={
                  lang === 'en'
                    ? 'Dr. D D Pramanik — Child Surgery Services poster showing all nine pediatric surgical specialties in English and Bengali'
                    : 'ডা. ডি ডি প্রামাণিক — শিশু সার্জারি বিশেষজ্ঞের ৯টি চিকিৎসা পরিষেবার সম্পূর্ণ তালিকা'
                }
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 lux-ease group-hover:scale-[1.015]"
                containerClassName="w-full h-full"
              />
              <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-4 px-4 py-2 text-xs font-medium text-[#0B3B3C] bg-white/95 backdrop-blur-sm border border-[#E7DEC9] shadow-sm opacity-95 group-hover:opacity-100 transition-opacity rounded-full">
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{lang === 'en' ? 'View Full Size' : 'বড় করে দেখুন'}</span>
              </span>
            </div>
          </button>

          <figcaption className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#64748B]">
            <span>
              {lang === 'en'
                ? 'Quick-reference bilingual chart of Dr. D D Pramanik’s nine pediatric surgical specialties. Click any card below for detailed parent guidance.'
                : 'ডা. ডি ডি প্রামাণিকের ৯টি শিশু শল্যচিকিৎসা পরিষেবার একনজরে তালিকা। বিস্তারিত জানতে নিচের যেকোনো কার্ডে ক্লিক করুন।'}
            </span>
            <a
              href={CLINIC_PHOTOS.servicesPoster}
              download="Dr-D-D-Pramanik-Child-Surgery-Services.webp"
              className="inline-flex items-center gap-1.5 font-medium text-[#0B3B3C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{lang === 'en' ? 'Save Chart' : 'চার্ট সেভ করুন'}</span>
            </a>
          </figcaption>
        </figure>

        {/* Clean editorial 3-column grid with hairline separation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#E2E6EA] bg-white">
          {visibleItems.map((item) => {
            const primaryTitle = lang === 'en' ? item.titleEn : item.titleBn;
            const secondaryTitle = lang === 'en' ? item.titleBn : item.titleEn;
            const summary = lang === 'en' ? item.summaryEn : item.summaryBn;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveGuide(item)}
                className="lux-gold-sweep group relative text-left p-8 lg:p-9 border-b md:border-r border-[#E2E6EA] flex flex-col justify-between gap-7 hover:bg-[#FCFBF8] transition-colors duration-250 lux-ease cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3B3C]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tabular-nums text-[#9F7C47] tracking-[0.04em]">
                      {item.index}.
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0B3B3C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] group-hover:text-[#0B3B3C] transition-colors leading-snug">
                      {primaryTitle}
                    </h3>
                    <p
                      className={`text-sm font-medium text-[#0B3B3C]/80 leading-snug ${
                        lang === 'en' ? 'lang-bn' : ''
                      }`}
                    >
                      {secondaryTitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#475569] leading-[1.7]">{summary}</p>
                </div>

                <span className="text-xs font-semibold text-[#0B3B3C] inline-flex items-center gap-1.5 group-hover:underline underline-offset-4">
                  {copy.viewGuide}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parent Guide Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white border border-[#E2E6EA] shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-[#E2E6EA] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tabular-nums text-[#9F7C47]">
                  {activeGuide.index}.{' '}
                  {lang === 'en' ? 'Pediatric Surgical Guide' : 'শিশু শল্যচিকিৎসা নির্দেশিকা'}
                </p>
                <h3
                  id="guide-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A] leading-tight"
                >
                  {lang === 'en' ? activeGuide.titleEn : activeGuide.titleBn}
                </h3>
                <p className="text-sm text-[#0B3B3C]">
                  {lang === 'en' ? activeGuide.titleBn : activeGuide.titleEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close guide"
                className="w-10 h-10 inline-flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-[#F2F6F6] rounded-sm shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 sm:px-8 py-7 space-y-7">
              <p className="text-base text-[#334155] leading-[1.75]">
                {lang === 'en' ? activeGuide.summaryEn : activeGuide.summaryBn}
              </p>

              <div className="space-y-3 pt-5 border-t border-[#E2E6EA]">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  {copy.modalWhenTitle}
                </h4>
                <ul className="space-y-2.5 text-sm text-[#475569] leading-relaxed">
                  {(lang === 'en'
                    ? activeGuide.whenToConsultEn
                    : activeGuide.whenToConsultBn
                  ).map((point, i) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="text-xs font-semibold tabular-nums text-[#9F7C47] mt-0.5 shrink-0">
                        0{i + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-[#E2E6EA]">
                <h4 className="text-sm font-semibold text-[#0F172A]">
                  {copy.modalApproachTitle}
                </h4>
                <p className="text-sm text-[#475569] leading-[1.75]">
                  {lang === 'en' ? activeGuide.careApproachEn : activeGuide.careApproachBn}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E6EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeGuide.id;
                    setActiveGuide(null);
                    onBookCondition(id);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
                >
                  <span>{copy.modalBookCondition}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="px-5 py-3 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-screen Child Surgery Services Poster Lightbox */}
      {posterLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Child Surgery Services poster full view"
          className="fixed inset-0 z-50 bg-[#0F172A]/92 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPosterLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setPosterLightboxOpen(false)}
            aria-label="Close full-size poster"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="max-w-6xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full bg-white p-2 sm:p-3 shadow-2xl">
              <SafeImage
                src={CLINIC_PHOTOS.servicesPoster}
                alt={
                  lang === 'en'
                    ? 'Dr. D D Pramanik — Child Surgery Services poster'
                    : 'ডা. ডি ডি প্রামাণিক — শিশু সার্জারি পরিষেবার সম্পূর্ণ পোস্টার'
                }
                className="w-full max-h-[80vh] object-contain"
                containerClassName="w-full h-96"
              />
            </div>
            <div className="flex items-center gap-4 text-xs sm:text-sm text-white/90">
              <span>
                {lang === 'en'
                  ? 'Dr. D D Pramanik · Child Surgery Services'
                  : 'ডা. ডি ডি প্রামাণিক · শিশু সার্জারি বিশেষজ্ঞ'}
              </span>
              <a
                href={CLINIC_PHOTOS.servicesPoster}
                download="Dr-D-D-Pramanik-Child-Surgery-Services.webp"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-[#0B3B3C] font-medium rounded-sm hover:bg-[#F2F6F6] transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{lang === 'en' ? 'Download' : 'ডাউনলোড'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
