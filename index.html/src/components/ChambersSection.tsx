import React, { useState } from 'react';
import { MapPin, Phone, Copy, Check, ArrowRight } from 'lucide-react';
import { CLINIC_PHOTOS, Language, PRACTICE_CONTACT, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ChambersSectionProps {
  lang: Language;
  onBookLocation: (location: 'berhampore' | 'kolkata') => void;
}

export const ChambersSection: React.FC<ChambersSectionProps> = ({
  lang,
  onBookLocation,
}) => {
  const copy = UI_COPY[lang];
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PRACTICE_CONTACT.phoneRaw);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Fallback: leave silent if clipboard permission is blocked
    }
  };

  return (
    <section id="chambers" className="bg-white py-20 lg:py-28 border-b border-[#E2E6EA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl space-y-3 pb-12 border-b border-[#E2E6EA]">
          <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
            {copy.chambersKicker}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F172A] leading-[1.15]">
            {copy.chambersTitle}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            {copy.chambersSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-stretch">
          {/* Primary Berhampore Chamber with authentic clinic facade photograph */}
          <div className="lux-card group lg:col-span-7 rounded-2xl overflow-hidden border border-[#E7DEC9] shadow-[0_12px_34px_rgba(8,43,54,0.06)] bg-white flex flex-col">
            <div className="aspect-[680/510] sm:aspect-[16/9] w-full overflow-hidden bg-[#EAECEF] border-b border-[#F0ECE2]">
              <SafeImage
                src={CLINIC_PHOTOS.plasmaFacade}
                alt={
                  lang === 'en'
                    ? 'Plasma Diagnostic center at Laldighi, Berhampore showing Dr. Dibyarup Dutta Pramanik nameplate'
                    : 'লালদিঘি, বহরমপুরে প্লাজমা ডায়াগনস্টিক সেন্টারের সম্মুখভাগ'
                }
                className="w-full h-full object-cover object-center transition-transform duration-500 lux-ease group-hover:scale-[1.03]"
                containerClassName="w-full h-full"
              />
            </div>

            <div className="p-7 sm:p-9 flex flex-col justify-between gap-6 flex-1">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.05em] text-[#9F7C47]">
                  01. {copy.berhamporeTitle}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                  {copy.berhamporePlace}
                </h3>
                <p className="flex items-start gap-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#0B3B3C] mt-1 shrink-0" strokeWidth={1.75} />
                  <span>
                    {lang === 'en'
                      ? PRACTICE_CONTACT.berhamporeClinicEn
                      : PRACTICE_CONTACT.berhamporeClinicBn}
                  </span>
                </p>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {copy.berhamporeNote}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E6EA] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookLocation('berhampore')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={PRACTICE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0B3B3C] border border-[#CBD5E1] hover:border-[#0B3B3C] bg-white transition-colors rounded-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.75} />
                  <span>{PRACTICE_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Kolkata Academic Practice + Direct Appointment Desk */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="lux-card rounded-2xl border border-[#E7DEC9] shadow-[0_12px_34px_rgba(8,43,54,0.06)] bg-white p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.05em] text-[#9F7C47]">
                  02. {copy.kolkataTitle}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A] leading-tight">
                  {copy.kolkataPlace}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {copy.kolkataNote}
                </p>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {lang === 'en'
                    ? 'Assistant Professor, Department of Pediatric Surgery. Previously Assistant Professor at Institute of Child Health (ICH), Kolkata & NRS Medical College.'
                    : 'সহকারী অধ্যাপক, শিশু শল্যচিকিৎসা বিভাগ। পূর্বে ইনস্টিটিউট অব চাইল্ড হেলথ (ICH) কলকাতা এবং NRS মেডিক্যাল কলেজে কর্মরত।'}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E6EA]">
                <button
                  type="button"
                  onClick={() => onBookLocation('kolkata')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#0B3B3C] border border-[#0B3B3C] hover:bg-[#0B3B3C] hover:text-white transition-colors rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
                >
                  <span>
                    {lang === 'en' ? 'Kolkata Inquiry' : 'কলকাতা পরামর্শের অনুরোধ'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Direct Phone Desk */}
            <div className="rounded-2xl bg-[#0B3B3C] text-white p-7 sm:p-9 space-y-4 shadow-[0_14px_38px_rgba(8,43,54,0.12)]">
              <p className="text-xs font-medium tracking-[0.06em] text-[#E6D5B8]">
                {lang === 'en' ? 'Direct Appointment Desk' : 'সরাসরি অ্যাপয়েন্টমেন্ট ডেস্ক'}
              </p>
              <a
                href={PRACTICE_CONTACT.phoneHref}
                className="block font-editorial text-3xl sm:text-4xl font-semibold tabular-nums hover:underline underline-offset-4"
              >
                {PRACTICE_CONTACT.phoneDisplay}
              </a>
              <p className="text-sm text-white/80 leading-relaxed">
                {lang === 'en'
                  ? 'Call or message on WhatsApp to confirm sitting dates, serial numbers, or urgent surgical advice.'
                  : 'চেম্বারের দিন, সময়, সিরিয়াল অথবা জরুরি পরামর্শের জন্য সরাসরি ফোন বা হোয়াটসঅ্যাপ করুন।'}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white border border-white/30 hover:border-white transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{copy.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copy.copyPhone}</span>
                    </>
                  )}
                </button>

                <a
                  href={PRACTICE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#156C47] hover:bg-[#105739] transition-colors rounded-sm"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ করুন'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
