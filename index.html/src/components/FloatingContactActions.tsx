import React from 'react';
import { Phone } from 'lucide-react';
import { Language, PRACTICE_CONTACT } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingContactActionsProps {
  lang: Language;
}

export const FloatingContactActions: React.FC<FloatingContactActionsProps> = ({ lang }) => {
  const whatsappUrl = `${PRACTICE_CONTACT.whatsappHref}?text=${encodeURIComponent(
    lang === 'en'
      ? "Hello Dr. D D Pramanik's Clinic Desk, I would like to inquire about an appointment."
      : 'নমস্কার, আমি ডা. ডি ডি প্রামাণিকের অ্যাপয়েন্টমেন্ট সম্পর্কে জানতে চাই।'
  )}`;

  return (
    <div
      aria-label={lang === 'en' ? 'Quick contact actions' : 'দ্রুত যোগাযোগ'}
      className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-white/92 backdrop-blur-md border border-[#E7DEC9] shadow-[0_14px_38px_rgba(8,43,54,0.14)]"
    >
      {/* Direct Call */}
      <a
        href={PRACTICE_CONTACT.phoneHref}
        aria-label={
          lang === 'en'
            ? `Call ${PRACTICE_CONTACT.phoneDisplay}`
            : `কল করুন ${PRACTICE_CONTACT.phoneDisplay}`
        }
        className="group relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0B3B3C] hover:bg-[#082B36] text-white ring-1 ring-inset ring-[#C5A675]/35 hover:ring-[#C5A675]/75 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden sm:flex items-center gap-2 absolute right-[54px] px-3.5 py-2 text-xs font-medium text-[#082B36] bg-white/98 border border-[#E7DEC9] shadow-[0_8px_24px_rgba(8,43,54,0.10)] rounded-full whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 tabular-nums">
          <span className="text-[#9F7C47] font-semibold">
            {lang === 'en' ? 'Call' : 'কল'}
          </span>
          <span>{PRACTICE_CONTACT.phoneDisplay}</span>
        </span>
        <Phone className="w-[18px] h-[18px]" strokeWidth={1.8} />
      </a>

      <span className="w-5 h-px bg-[#E7DEC9]" aria-hidden="true" />

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'en' ? 'Chat on WhatsApp' : 'হোয়াটসঅ্যাপে যোগাযোগ করুন'}
        className="group relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0F5C40] hover:bg-[#0B4731] text-white ring-1 ring-inset ring-white/20 hover:ring-[#C5A675]/60 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C40] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden sm:flex items-center gap-2 absolute right-[54px] px-3.5 py-2 text-xs font-medium text-[#082B36] bg-white/98 border border-[#E7DEC9] shadow-[0_8px_24px_rgba(8,43,54,0.10)] rounded-full whitespace-nowrap opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          <span className="text-[#0F5C40] font-semibold">
            {lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}
          </span>
          <span className="text-[#64748B]">
            {lang === 'en' ? 'Clinic Desk' : 'ক্লিনিক ডেস্ক'}
          </span>
        </span>
        <WhatsAppIcon className="w-[19px] h-[19px]" />
      </a>
    </div>
  );
};
