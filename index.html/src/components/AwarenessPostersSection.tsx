import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Download } from 'lucide-react';
import { AWARENESS_POSTERS, AwarenessPoster, Language } from '../data/content';
import { SafeImage } from './SafeImage';

interface AwarenessPostersSectionProps {
  lang: Language;
}

export const AwarenessPostersSection: React.FC<AwarenessPostersSectionProps> = ({
  lang,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const wideBanner = AWARENESS_POSTERS.find((p) => p.ratio === '16:9');
  const squarePosters = AWARENESS_POSTERS.filter((p) => p.ratio === '1:1');
  const portraitPosters = AWARENESS_POSTERS.filter((p) => p.ratio === '4:5');

  const openById = (id: string) => {
    const idx = AWARENESS_POSTERS.findIndex((p) => p.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % AWARENESS_POSTERS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + AWARENESS_POSTERS.length) % AWARENESS_POSTERS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activePoster: AwarenessPoster | null =
    lightboxIndex !== null ? AWARENESS_POSTERS[lightboxIndex] : null;

  const renderPosterCard = (poster: AwarenessPoster, aspectClass: string) => (
    <article
      key={poster.id}
      className="lux-card group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E7DEC9] shadow-[0_10px_30px_rgba(8,43,54,0.06)]"
    >
      {/* Full-bleed poster surface matching exact native aspect ratio (zero gutters or cropping) */}
      <button
        type="button"
        onClick={() => openById(poster.id)}
        aria-label={`${lang === 'en' ? 'View poster' : 'পোস্টার বড় করে দেখুন'}: ${
          lang === 'en' ? poster.titleEn : poster.titleBn
        }`}
        className={`relative block w-full ${aspectClass} overflow-hidden bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3B3C]`}
      >
        <SafeImage
          src={poster.src}
          alt={lang === 'en' ? poster.titleEn : poster.titleBn}
          className="w-full h-full object-cover transition-transform duration-500 lux-ease group-hover:scale-[1.025]"
          containerClassName="w-full h-full"
        />

        {/* Subtle luxury dark vignette reveal on hover */}
        <div className="pointer-events-none absolute inset-0 bg-[#082B36]/0 group-hover:bg-[#082B36]/22 transition-colors duration-300 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#082B36] bg-white/95 backdrop-blur-sm rounded-full shadow-md opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-250 lux-ease">
            <Maximize2 className="w-3.5 h-3.5 text-[#0B3B3C]" strokeWidth={1.85} />
            <span>{lang === 'en' ? 'Preview' : 'বড় করে দেখুন'}</span>
          </span>
        </div>
      </button>

      {/* Clean integrated gallery footer bar */}
      <div className="px-5 py-4 border-t border-[#F0ECE2] bg-white flex items-center justify-between gap-3 mt-auto">
        <div className="space-y-0.5 min-w-0">
          <h3 className="text-sm font-semibold text-[#082B36] leading-snug truncate">
            {lang === 'en' ? poster.titleEn : poster.titleBn}
          </h3>
          <p className="text-xs text-[#64748B] leading-relaxed line-clamp-1">
            {lang === 'en' ? poster.captionEn : poster.captionBn}
          </p>
        </div>

        <a
          href={poster.src}
          download={poster.downloadName}
          aria-label={`${lang === 'en' ? 'Download' : 'ডাউনলোড'} ${poster.titleEn}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F6F4EE] text-[#0B3B3C] hover:bg-[#0B3B3C] hover:text-white transition-colors duration-200 shrink-0"
        >
          <Download className="w-4 h-4" strokeWidth={1.75} />
        </a>
      </div>
    </article>
  );

  return (
    <section
      id="awareness"
      className="bg-gradient-to-b from-[#FCFBF8] via-[#FAF9F7] to-white py-20 lg:py-28 border-b border-[#E2E6EA]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10 lg:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E7DEC9]">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#9F7C47]">
              <span className="h-[1.5px] w-7 bg-[#C5A675]" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Parent Awareness Library'
                  : 'অভিভাবকদের জন্য সচেতনতা পোস্টার'}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#082B36] leading-[1.12]">
              {lang === 'en'
                ? 'Information Charts & Practice Guides'
                : 'চিকিৎসা তথ্যচিত্র ও সচেতনতা গাইড'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
            {lang === 'en'
              ? 'Edge-to-edge bilingual patient guides curated for quick sharing. Click any poster to inspect full size or download.'
              : 'বাংলা ও ইংরেজিতে সাজানো তথ্যচিত্র। যেকোনো পোস্টারে ক্লিক করে বড় করে দেখুন অথবা সরাসরি ডাউনলোড করুন।'}
          </p>
        </div>

        {/* Row 1: Featured widescreen banner (exact native ratio 1659x948) */}
        {wideBanner && renderPosterCard(wideBanner, 'aspect-[1659/948]')}

        {/* Row 2: Symmetrical 50/50 square guides (exact native ratio 1:1) */}
        {squarePosters.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
            {squarePosters.map((poster) => renderPosterCard(poster, 'aspect-square'))}
          </div>
        )}

        {/* Row 3: Clean 3-column portrait showcase (exact native ratio 1122x1402) */}
        {portraitPosters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {portraitPosters.map((poster) =>
              renderPosterCard(poster, 'aspect-[1122/1402]')
            )}
          </div>
        )}
      </div>

      {/* Full-screen lightbox viewer */}
      {activePoster && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Awareness poster full view"
          className="fixed inset-0 z-50 bg-[#082B36]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close poster viewer"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + AWARENESS_POSTERS.length) % AWARENESS_POSTERS.length
              );
            }}
            aria-label="Previous poster"
            className="absolute left-3 sm:left-6 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[78vh] w-auto bg-white p-2 rounded-2xl shadow-2xl">
              <SafeImage
                src={activePoster.src}
                alt={lang === 'en' ? activePoster.titleEn : activePoster.titleBn}
                className="max-h-[74vh] w-auto object-contain rounded-xl"
                containerClassName="w-80 h-80"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-white/90">
              <span>{lang === 'en' ? activePoster.titleEn : activePoster.titleBn}</span>
              <a
                href={activePoster.src}
                download={activePoster.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-[#0B3B3C] font-medium rounded-full hover:bg-[#FAF7F0] transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{lang === 'en' ? 'Download' : 'ডাউনলোড'}</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % AWARENESS_POSTERS.length);
            }}
            aria-label="Next poster"
            className="absolute right-3 sm:right-6 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
