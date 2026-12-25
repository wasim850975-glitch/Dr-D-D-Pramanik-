import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS, Language, UI_COPY } from '../data/content';

interface ParentFaqSectionProps {
  lang: Language;
}

export const ParentFaqSection: React.FC<ParentFaqSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-[#FAF9F7] py-20 lg:py-24 border-b border-[#E2E6EA]">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center space-y-2.5 pb-12">
          <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
            {copy.faqKicker}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F172A]">
            {copy.faqTitle}
          </h2>
        </div>

        <div className="border-t border-[#E2E6EA] divide-y divide-[#E2E6EA] bg-white px-6 sm:px-8 border-b">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors duration-200 hover:bg-[#FCFBF8] -mx-6 sm:-mx-8 px-6 sm:px-8">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="group w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B3B3C]"
                >
                  <span className="font-editorial text-xl sm:text-[22px] font-semibold text-[#0F172A] group-hover:text-[#0B3B3C] transition-colors leading-snug">
                    {lang === 'en' ? item.questionEn : item.questionBn}
                  </span>
                  <span className="text-[#9F7C47] group-hover:text-[#0B3B3C] transition-all duration-200 group-hover:scale-110 shrink-0">
                    {isOpen ? (
                      <Minus className="w-5 h-5" strokeWidth={1.75} />
                    ) : (
                      <Plus className="w-5 h-5" strokeWidth={1.75} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-sm sm:text-base text-[#475569] leading-[1.75]">
                    {lang === 'en' ? item.answerEn : item.answerBn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
