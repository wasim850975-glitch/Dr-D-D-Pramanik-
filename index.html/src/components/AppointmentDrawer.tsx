import React, { useState, useEffect } from 'react';
import { X, Phone, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  EXPERTISE_ITEMS,
  Language,
  PRACTICE_CONTACT,
  UI_COPY,
} from '../data/content';

interface AppointmentDrawerProps {
  isOpen: boolean;
  lang: Language;
  initialConditionId: string;
  initialLocation: 'berhampore' | 'kolkata';
  onClose: () => void;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  childAge?: string;
}

export const AppointmentDrawer: React.FC<AppointmentDrawerProps> = ({
  isOpen,
  lang,
  initialConditionId,
  initialLocation,
  onClose,
}) => {
  const copy = UI_COPY[lang].drawer;

  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [childAge, setChildAge] = useState('');
  const [location, setLocation] = useState<'berhampore' | 'kolkata'>(initialLocation);
  const [conditionId, setConditionId] = useState(initialConditionId);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLocation(initialLocation);
      setConditionId(initialConditionId);
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, initialLocation, initialConditionId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedConditionObj = EXPERTISE_ITEMS.find((item) => item.id === conditionId);
  const selectedConditionLabel = selectedConditionObj
    ? `${selectedConditionObj.titleEn} (${selectedConditionObj.titleBn})`
    : copy.conditionGeneral;

  const locationLabel =
    location === 'berhampore'
      ? 'Berhampore — Plasma Diagnostic, Laldighi'
      : 'Kolkata — Consultation Inquiry';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    const digitsOnly = phone.replace(/\D/g, '');

    if (!parentName.trim()) nextErrors.parentName = copy.errName;
    if (digitsOnly.length < 10) nextErrors.phone = copy.errPhone;
    if (!childAge.trim()) nextErrors.childAge = copy.errAge;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Dr. D D Pramanik's Clinic Desk,\n\nI would like to request an appointment.\n• Parent Name: ${parentName.trim()}\n• Contact: ${phone.trim()}\n• Child's Age: ${childAge.trim()}\n• Location: ${locationLabel}\n• Concern: ${selectedConditionLabel}${
      notes.trim() ? `\n• Notes: ${notes.trim()}` : ''
    }\n\nPlease confirm the available sitting date and time.`
  );

  const whatsappUrl = `${PRACTICE_CONTACT.whatsappHref}?text=${whatsappMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl border-l border-[#E2E6EA] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-[#E2E6EA] px-6 sm:px-8 py-5 flex items-start justify-between gap-4 z-10">
          <div className="space-y-1">
            <h2
              id="appointment-drawer-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A]"
            >
              {copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {copy.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 inline-flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-[#F2F6F6] rounded-sm shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-7 flex-1">
          {submitted ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3 pb-5 border-b border-[#E2E6EA]">
                <CheckCircle2 className="w-6 h-6 text-[#0B3B3C] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                    {copy.successTitle}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {copy.successBody}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#E2E6EA] border border-[#E2E6EA] bg-[#FAF9F7] px-5 text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#64748B] shrink-0">{copy.parentName}</dt>
                  <dd className="font-medium text-[#0F172A] text-right">{parentName}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#64748B] shrink-0">{copy.phone}</dt>
                  <dd className="font-medium text-[#0F172A] tabular-nums text-right">
                    {phone}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#64748B] shrink-0">{copy.childAge}</dt>
                  <dd className="font-medium text-[#0F172A] text-right">{childAge}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#64748B] shrink-0">{copy.location}</dt>
                  <dd className="font-medium text-[#0F172A] text-right">
                    {locationLabel}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#64748B] shrink-0">{copy.condition}</dt>
                  <dd className="font-medium text-[#0F172A] text-right">
                    {selectedConditionLabel}
                  </dd>
                </div>
              </dl>

              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#156C47] hover:bg-[#105739] transition-colors rounded-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{copy.sendWhatsapp}</span>
                </a>

                <a
                  href={PRACTICE_CONTACT.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#0B3B3C] border border-[#0B3B3C] hover:bg-[#F2F6F6] transition-colors rounded-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{copy.callNow}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNotes('');
                  }}
                  className="w-full py-2.5 text-xs font-medium text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                >
                  {copy.newRequest}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="parentName"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  {copy.parentName} *
                </label>
                <input
                  id="parentName"
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder={copy.parentPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                />
                {errors.parentName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.parentName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="parentPhone"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    {copy.phone} *
                  </label>
                  <input
                    id="parentPhone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm tabular-nums"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="childAge"
                    className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                  >
                    {copy.childAge} *
                  </label>
                  <input
                    id="childAge"
                    type="text"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder={copy.childAgePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                  />
                  {errors.childAge && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.childAge}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  {copy.location}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLocation('berhampore')}
                    className={`px-3.5 py-2.5 text-xs font-medium text-left border rounded-sm transition-colors cursor-pointer ${
                      location === 'berhampore'
                        ? 'border-[#0B3B3C] bg-[#F2F6F6] text-[#0B3B3C]'
                        : 'border-[#CBD5E1] text-[#475569] hover:border-[#0B3B3C]'
                    }`}
                  >
                    {copy.locationBerhampore}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocation('kolkata')}
                    className={`px-3.5 py-2.5 text-xs font-medium text-left border rounded-sm transition-colors cursor-pointer ${
                      location === 'kolkata'
                        ? 'border-[#0B3B3C] bg-[#F2F6F6] text-[#0B3B3C]'
                        : 'border-[#CBD5E1] text-[#475569] hover:border-[#0B3B3C]'
                    }`}
                  >
                    {copy.locationKolkata}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="conditionSelect"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  {copy.condition}
                </label>
                <select
                  id="conditionSelect"
                  value={conditionId}
                  onChange={(e) => setConditionId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                >
                  <option value="general">{copy.conditionGeneral}</option>
                  {EXPERTISE_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.index}. {lang === 'en' ? item.titleEn : item.titleBn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="clinicNotes"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  {copy.notes}
                </label>
                <textarea
                  id="clinicNotes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.notesPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C]"
              >
                {copy.submit}
              </button>

              <p className="text-xs text-[#64748B] text-center pt-1">
                {lang === 'en' ? 'Or call directly: ' : 'অথবা সরাসরি কল করুন: '}
                <a
                  href={PRACTICE_CONTACT.phoneHref}
                  className="font-semibold text-[#0B3B3C] tabular-nums hover:underline"
                >
                  {PRACTICE_CONTACT.phoneDisplay}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
