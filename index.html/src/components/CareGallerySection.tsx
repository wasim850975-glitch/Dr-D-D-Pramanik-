import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_PHOTOS, Language, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface CareGallerySectionProps {
  lang: Language;
}

export const CareGallerySection: React.FC<CareGallerySectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Display the 4 exact-square (960x960) candid ward photographs in a clean 2x2 luxury grid;
  // all 5 photos (including the portrait from About) remain browsable in the lightbox.
  const gridPhotos = GALLERY_PHOTOS.filter((p) => p.id !== 'ward-bond-1');

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  const openPhotoById = (id: string) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="gallery"
      className="bg-gradient-to-b from-white to-[#FAF9F7] py-20 lg:py-28 border-b border-[#E2E6EA]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
        {/* Refined rounded deep-teal editorial header */}
        <div className="rounded-3xl bg-[#0B3B3C] px-7 sm:px-11 lg:px-14 py-12 lg:py-16 border border-[#0B3B3C] shadow-[0_18px_48px_rgba(8,43,54,0.10)]">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#E6C78B] mb-3">
            <span className="h-[1.5px] w-7 bg-[#C5A675]" aria-hidden="true" />
            <span>{copy.galleryKicker}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white max-w-2xl leading-[1.15]">
            {copy.galleryBannerTitle}
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {copy.galleryBannerSub}
          </p>
        </div>

        {/* Seamless 2x2 luxury gallery grid for authentic 1:1 square ward photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
          {gridPhotos.map((photo, idx) => (
            <article
              key={photo.id}
              className="lux-card group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E7DEC9] shadow-[0_12px_34px_rgba(8,43,54,0.06)]"
            >
              <button
                type="button"
                onClick={() => openPhotoById(photo.id)}
                aria-label={`${lang === 'en' ? 'View photograph' : 'ছবি বড় করে দেখুন'}: ${
                  lang === 'en' ? photo.altEn : photo.altBn
                }`}
                className="relative block w-full aspect-square overflow-hidden bg-[#082B36]/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3B3C]"
              >
                <SafeImage
                  src={photo.src}
                  alt={lang === 'en' ? photo.altEn : photo.altBn}
                  className="w-full h-full object-cover object-top brightness-[1.02] contrast-[1.03] saturate-[0.97] transition-transform duration-500 lux-ease group-hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-[#082B36]/0 group-hover:bg-[#082B36]/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#082B36] bg-white/95 backdrop-blur-sm rounded-full shadow-md opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-250 lux-ease">
                    <Maximize2 className="w-3.5 h-3.5 text-[#0B3B3C]" strokeWidth={1.85} />
                    <span>{lang === 'en' ? 'View Photo' : 'বড় করে দেখুন'}</span>
                  </span>
                </div>
              </button>

              <div className="px-6 py-4 border-t border-[#F0ECE2] bg-white flex items-baseline gap-3">
                <span className="text-xs font-semibold tabular-nums text-[#9F7C47] shrink-0">
                  0{idx + 1}.
                </span>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === 'en' ? photo.captionEn : photo.captionBn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-screen lightbox viewer */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinical gallery viewer"
          className="fixed inset-0 z-50 bg-[#082B36]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image viewer"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
              );
            }}
            aria-label="Previous photograph"
            className="absolute left-3 sm:left-6 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-3xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[76vh] w-auto overflow-hidden bg-white p-2 rounded-2xl shadow-2xl">
              <SafeImage
                src={activePhoto.src}
                alt={lang === 'en' ? activePhoto.altEn : activePhoto.altBn}
                className="max-h-[72vh] w-auto object-contain rounded-xl"
                containerClassName="w-80 h-80"
              />
            </div>
            <p className="text-center text-sm text-white/90 max-w-xl leading-relaxed">
              <span className="text-[#E6C78B] font-semibold mr-2 tabular-nums">
                {activePhoto.figure}
              </span>
              {lang === 'en' ? activePhoto.captionEn : activePhoto.captionBn}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label="Next photograph"
            className="absolute right-3 sm:right-6 w-11 h-11 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
