import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Phone,
  MapPin,
  Copy,
  Check,
  Printer,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { EXPERTISE_ITEMS, Language, PRACTICE_CONTACT } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface SavedAppointment {
  id: string;
  refCode: string;
  createdAt: string;
  location: 'berhampore' | 'kolkata';
  date: string;
  slot: 'morning' | 'afternoon' | 'evening';
  childName: string;
  childAge: string;
  parentName: string;
  phone: string;
  conditionId: string;
  notes: string;
}

interface OnlineAppointmentSectionProps {
  lang: Language;
  preselectedConditionId: string;
  preselectedLocation: 'berhampore' | 'kolkata';
  selectionNonce: number;
}

const STORAGE_KEY = 'ddp_saved_appointments_v1';

const getTomorrowIso = (): string => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const generateRefCode = (): string => {
  const year = String(new Date().getFullYear()).slice(-2);
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DDP-${year}${rand}`;
};

const SLOT_OPTIONS: Array<{
  id: 'morning' | 'afternoon' | 'evening';
  labelEn: string;
  timeEn: string;
  labelBn: string;
  timeBn: string;
}> = [
  {
    id: 'morning',
    labelEn: 'Morning',
    timeEn: '9:00 AM – 12:30 PM',
    labelBn: 'সকাল',
    timeBn: 'সকাল ৯:০০ – ১২:৩০',
  },
  {
    id: 'afternoon',
    labelEn: 'Afternoon',
    timeEn: '1:00 PM – 4:00 PM',
    labelBn: 'দুপুর',
    timeBn: 'দুপুর ১:০০ – ৪:০০',
  },
  {
    id: 'evening',
    labelEn: 'Evening',
    timeEn: '4:30 PM – 8:00 PM',
    labelBn: 'সন্ধ্যা',
    timeBn: 'বিকাল ৪:৩০ – ৮:০০',
  },
];

export const OnlineAppointmentSection: React.FC<OnlineAppointmentSectionProps> = ({
  lang,
  preselectedConditionId,
  preselectedLocation,
  selectionNonce,
}) => {
  const minDate = useMemo(() => getTomorrowIso(), []);

  const [location, setLocation] = useState<'berhampore' | 'kolkata'>(preselectedLocation);
  const [date, setDate] = useState<string>(minDate);
  const [slot, setSlot] = useState<'morning' | 'afternoon' | 'evening'>('evening');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [conditionId, setConditionId] = useState(preselectedConditionId);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestBooking, setLatestBooking] = useState<SavedAppointment | null>(null);
  const [savedList, setSavedList] = useState<SavedAppointment[]>([]);
  const [copiedRef, setCopiedRef] = useState(false);

  // Sync external pre-selections (e.g., clicking a condition guide or chamber card)
  useEffect(() => {
    setConditionId(preselectedConditionId);
    setLocation(preselectedLocation);
    if (selectionNonce > 0) {
      setLatestBooking(null);
    }
  }, [preselectedConditionId, preselectedLocation, selectionNonce]);

  // Load saved bookings from localStorage safely
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedList(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const persistList = (next: SavedAppointment[]) => {
    setSavedList(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const getConditionLabel = (id: string) => {
    const match = EXPERTISE_ITEMS.find((item) => item.id === id);
    if (!match) {
      return lang === 'en'
        ? 'General Pediatric Surgical Consultation'
        : 'সাধারণ শিশু শল্যচিকিৎসা পরামর্শ';
    }
    return lang === 'en' ? `${match.titleEn}` : `${match.titleBn}`;
  };

  const getLocationLabel = (loc: 'berhampore' | 'kolkata') => {
    if (loc === 'berhampore') {
      return lang === 'en'
        ? 'Berhampore — Plasma Diagnostic, Laldighi'
        : 'বহরমপুর — প্লাজমা ডায়াগনস্টিক, লালদিঘি';
    }
    return lang === 'en'
      ? 'Kolkata — Consultation Inquiry'
      : 'কলকাতা — পরামর্শের অনুসন্ধান';
  };

  const getSlotLabel = (slotId: 'morning' | 'afternoon' | 'evening') => {
    const opt = SLOT_OPTIONS.find((s) => s.id === slotId) ?? SLOT_OPTIONS[2];
    return lang === 'en'
      ? `${opt.labelEn} (${opt.timeEn})`
      : `${opt.labelBn} (${opt.timeBn})`;
  };

  const formatDisplayDate = (iso: string) => {
    if (!iso) return '';
    const parsed = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return iso;
    return parsed.toLocaleDateString(lang === 'en' ? 'en-IN' : 'bn-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const digitsOnly = phone.replace(/\D/g, '');

    if (!parentName.trim()) {
      nextErrors.parentName =
        lang === 'en'
          ? 'Please enter the parent or guardian name.'
          : 'অনুগ্রহ করে অভিভাবকের নাম লিখুন।';
    }
    if (digitsOnly.length < 10) {
      nextErrors.phone =
        lang === 'en'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।';
    }
    if (!childAge.trim()) {
      nextErrors.childAge =
        lang === 'en' ? 'Please enter the child’s age.' : 'অনুগ্রহ করে শিশুর বয়স লিখুন।';
    }
    if (!date) {
      nextErrors.date =
        lang === 'en' ? 'Please choose a preferred date.' : 'পছন্দের তারিখ নির্বাচন করুন।';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record: SavedAppointment = {
      id: `${Date.now()}`,
      refCode: generateRefCode(),
      createdAt: new Date().toISOString(),
      location,
      date,
      slot,
      childName: childName.trim() || (lang === 'en' ? 'Not specified' : 'উল্লেখ করা হয়নি'),
      childAge: childAge.trim(),
      parentName: parentName.trim(),
      phone: digitsOnly.slice(-10),
      conditionId,
      notes: notes.trim(),
    };

    const updated = [record, ...savedList].slice(0, 6);
    persistList(updated);
    setLatestBooking(record);
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedList.filter((item) => item.id !== id);
    persistList(updated);
    if (latestBooking?.id === id) setLatestBooking(null);
  };

  const buildWhatsappHref = (booking: SavedAppointment) => {
    const condObj = EXPERTISE_ITEMS.find((item) => item.id === booking.conditionId);
    const condText = condObj
      ? `${condObj.titleEn} (${condObj.titleBn})`
      : 'General Pediatric Surgical Consultation';
    const slotObj = SLOT_OPTIONS.find((s) => s.id === booking.slot) ?? SLOT_OPTIONS[2];
    const locText =
      booking.location === 'berhampore'
        ? 'Berhampore — Plasma Diagnostic, Laldighi'
        : 'Kolkata — Consultation Inquiry';

    const message = [
      `Hello Dr. D D Pramanik's Clinic Desk,`,
      ``,
      `Online Appointment Request`,
      `Ref ID: ${booking.refCode}`,
      `Chamber: ${locText}`,
      `Preferred Date: ${booking.date}`,
      `Preferred Time: ${slotObj.labelEn} (${slotObj.timeEn})`,
      `Child Name: ${booking.childName}`,
      `Child Age: ${booking.childAge}`,
      `Parent Name: ${booking.parentName}`,
      `Phone: ${booking.phone}`,
      `Concern: ${condText}`,
      booking.notes ? `Notes: ${booking.notes}` : '',
      ``,
      `Please confirm the final sitting time and serial number.`,
    ]
      .filter(Boolean)
      .join('\n');

    return `${PRACTICE_CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`;
  };

  const handleCopyRef = async (refCode: string) => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Silent fallback
    }
  };

  return (
    <section
      id="appointment"
      className="bg-white py-20 lg:py-28 border-b border-[#E2E6EA] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 pb-12 border-b border-[#E2E6EA]">
          <p className="text-xs font-medium tracking-[0.06em] text-[#9F7C47]">
            {lang === 'en' ? 'Online Appointment' : 'অনলাইন অ্যাপয়েন্টমেন্ট'}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0F172A] leading-[1.15]">
            {lang === 'en'
              ? 'Schedule a Consultation Online'
              : 'সহজেই অনলাইনে অ্যাপয়েন্টমেন্ট বুক করুন'}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            {lang === 'en'
              ? 'Choose your preferred chamber, date, and time window below to generate an instant appointment slip and send it directly to our clinic desk via WhatsApp or phone.'
              : 'চেম্বার, পছন্দের তারিখ ও সময় বেছে নিয়ে তাৎক্ষণিক অ্যাপয়েন্টমেন্ট স্লিপ তৈরি করুন এবং সরাসরি হোয়াটসঅ্যাপ বা ফোনের মাধ্যমে নিশ্চিত করুন।'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-start">
          {/* Left: Interactive Booking Form OR Instant Confirmation Slip */}
          <div className="lg:col-span-8">
            {latestBooking ? (
              <div className="border border-[#0B3B3C]/25 bg-[#FAF9F7] p-7 sm:p-10 space-y-7">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E2E6EA]">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0B3B3C] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <div className="space-y-1">
                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                        {lang === 'en'
                          ? 'Appointment Slip Prepared'
                          : 'অ্যাপয়েন্টমেন্ট স্লিপ প্রস্তুত'}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {lang === 'en'
                          ? 'Send this slip on WhatsApp or call the clinic desk to confirm your exact serial number and sitting time.'
                          : 'সঠিক সিরিয়াল নম্বর ও সময় নিশ্চিত করতে নিচের হোয়াটসঅ্যাপ বা কল বোতামে ক্লিক করে স্লিপটি পাঠিয়ে দিন।'}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 sm:text-right">
                    <p className="text-[11px] font-medium tracking-[0.04em] text-[#64748B]">
                      {lang === 'en' ? 'Reference ID' : 'রেফারেন্স আইডি'}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyRef(latestBooking.refCode)}
                      className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#0B3B3C] tabular-nums hover:underline cursor-pointer"
                    >
                      <span>{latestBooking.refCode}</span>
                      {copiedRef ? (
                        <Check className="w-3.5 h-3.5 text-[#156C47]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60" />
                      )}
                    </button>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                  <div className="space-y-1">
                    <dt className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Chamber' : 'চেম্বার'}
                    </dt>
                    <dd className="font-medium text-[#0F172A]">
                      {getLocationLabel(latestBooking.location)}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Preferred Date & Time' : 'পছন্দের তারিখ ও সময়'}
                    </dt>
                    <dd className="font-medium text-[#0F172A] tabular-nums">
                      {formatDisplayDate(latestBooking.date)} ·{' '}
                      {getSlotLabel(latestBooking.slot)}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Patient (Child)' : 'শিশুর নাম ও বয়স'}
                    </dt>
                    <dd className="font-medium text-[#0F172A]">
                      {latestBooking.childName} ({latestBooking.childAge})
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Parent / Contact' : 'অভিভাবক ও ফোন নম্বর'}
                    </dt>
                    <dd className="font-medium text-[#0F172A] tabular-nums">
                      {latestBooking.parentName} · {latestBooking.phone}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 space-y-1 pt-2 border-t border-[#E2E6EA]">
                    <dt className="text-xs text-[#64748B]">
                      {lang === 'en' ? 'Specialty / Concern' : 'সমস্যার ধরন'}
                    </dt>
                    <dd className="font-medium text-[#0B3B3C]">
                      {getConditionLabel(latestBooking.conditionId)}
                    </dd>
                    {latestBooking.notes && (
                      <p className="text-xs text-[#475569] pt-1 leading-relaxed">
                        {latestBooking.notes}
                      </p>
                    )}
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#E2E6EA] flex flex-wrap items-center gap-3 print:hidden">
                  <a
                    href={buildWhatsappHref(latestBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#156C47] hover:bg-[#105739] transition-colors rounded-sm"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {lang === 'en' ? 'Confirm via WhatsApp' : 'হোয়াটসঅ্যাপে নিশ্চিত করুন'}
                    </span>
                  </a>

                  <a
                    href={PRACTICE_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{PRACTICE_CONTACT.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#0F172A] border border-[#CBD5E1] bg-white hover:border-[#0B3B3C] transition-colors rounded-sm cursor-pointer"
                  >
                    <Printer className="w-4 h-4" strokeWidth={1.75} />
                    <span>{lang === 'en' ? 'Print Slip' : 'প্রিন্ট করুন'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLatestBooking(null);
                      setChildName('');
                      setNotes('');
                    }}
                    className="px-4 py-3 text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Book Another' : 'নতুন বুকিং'}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#E2E6EA] bg-[#FAF9F7] p-6 sm:p-9 space-y-8"
              >
                {/* Step 01: Chamber */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold tracking-[0.04em] text-[#0B3B3C] flex items-center gap-2">
                    <span className="tabular-nums text-[#9F7C47]">01.</span>
                    <span>
                      {lang === 'en' ? 'Select Chamber Location' : 'চেম্বার নির্বাচন করুন'}
                    </span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setLocation('berhampore')}
                      className={`p-4 text-left border rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] ${
                        location === 'berhampore'
                          ? 'bg-white border-[#0B3B3C] ring-1 ring-[#0B3B3C]'
                          : 'bg-white/70 border-[#CBD5E1] hover:border-[#0B3B3C]/60'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {lang === 'en' ? 'Berhampore Chamber' : 'বহরমপুর চেম্বার'}
                      </p>
                      <p className="text-xs text-[#475569] mt-1">
                        {lang === 'en'
                          ? 'Plasma Diagnostic, Laldighi'
                          : 'প্লাজমা ডায়াগনস্টিক, লালদিঘি'}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLocation('kolkata')}
                      className={`p-4 text-left border rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] ${
                        location === 'kolkata'
                          ? 'bg-white border-[#0B3B3C] ring-1 ring-[#0B3B3C]'
                          : 'bg-white/70 border-[#CBD5E1] hover:border-[#0B3B3C]/60'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {lang === 'en' ? 'Kolkata Inquiry' : 'কলকাতা পরামর্শ'}
                      </p>
                      <p className="text-xs text-[#475569] mt-1">
                        {lang === 'en'
                          ? 'R. G. Kar Medical College area'
                          : 'আর. জি. কর মেডিক্যাল কলেজ অঞ্চল'}
                      </p>
                    </button>
                  </div>
                </div>

                {/* Step 02: Date & Preferred Time Window */}
                <div className="space-y-4 pt-6 border-t border-[#E2E6EA]">
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#0B3B3C] flex items-center gap-2">
                    <span className="tabular-nums text-[#9F7C47]">02.</span>
                    <span>
                      {lang === 'en'
                        ? 'Preferred Date & Time Window'
                        : 'পছন্দের তারিখ ও সময়'}
                    </span>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="bookingDate"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#475569] mb-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#0B3B3C]" />
                        <span>{lang === 'en' ? 'Preferred Date *' : 'তারিখ *'}</span>
                      </label>
                      <input
                        id="bookingDate"
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm tabular-nums"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.date}</p>
                      )}
                    </div>

                    <div className="sm:col-span-7">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-[#475569] mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0B3B3C]" />
                        <span>
                          {lang === 'en' ? 'Preferred Time' : 'পছন্দের সময়'}
                        </span>
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {SLOT_OPTIONS.map((opt) => {
                          const active = slot === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSlot(opt.id)}
                              className={`px-2 py-2.5 text-center border rounded-sm transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#0B3B3C] text-white border-[#0B3B3C]'
                                  : 'bg-white text-[#334155] border-[#CBD5E1] hover:border-[#0B3B3C]'
                              }`}
                            >
                              <span className="block text-xs font-semibold">
                                {lang === 'en' ? opt.labelEn : opt.labelBn}
                              </span>
                              <span
                                className={`block text-[10px] mt-0.5 tabular-nums ${
                                  active ? 'text-white/80' : 'text-[#64748B]'
                                }`}
                              >
                                {lang === 'en'
                                  ? opt.timeEn.split(' – ')[0]
                                  : opt.timeBn.split(' – ')[0]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 03: Patient & Parent Details */}
                <div className="space-y-4 pt-6 border-t border-[#E2E6EA]">
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#0B3B3C] flex items-center gap-2">
                    <span className="tabular-nums text-[#9F7C47]">03.</span>
                    <span>
                      {lang === 'en' ? 'Patient & Parent Details' : 'শিশু ও অভিভাবকের তথ্য'}
                    </span>
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="bookingChildName"
                        className="block text-xs font-medium text-[#475569] mb-1.5"
                      >
                        {lang === 'en' ? 'Child’s Name (Optional)' : 'শিশুর নাম (ঐচ্ছিক)'}
                      </label>
                      <input
                        id="bookingChildName"
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g., Aarav Sen' : 'যেমন: আরভ সেন'}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="bookingChildAge"
                        className="block text-xs font-medium text-[#475569] mb-1.5"
                      >
                        {lang === 'en' ? 'Child’s Age *' : 'শিশুর বয়স *'}
                      </label>
                      <input
                        id="bookingChildAge"
                        type="text"
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        placeholder={
                          lang === 'en' ? 'e.g., 6 months / 5 years' : 'যেমন: ৬ মাস / ৫ বছর'
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                      />
                      {errors.childAge && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.childAge}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bookingParentName"
                        className="block text-xs font-medium text-[#475569] mb-1.5"
                      >
                        {lang === 'en' ? 'Parent / Guardian Name *' : 'অভিভাবকের নাম *'}
                      </label>
                      <input
                        id="bookingParentName"
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g., Ananya Roy' : 'যেমন: অনন্যা রায়'}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                      />
                      {errors.parentName && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.parentName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="bookingPhone"
                        className="block text-xs font-medium text-[#475569] mb-1.5"
                      >
                        {lang === 'en'
                          ? 'Mobile Number (10 digits) *'
                          : 'মোবাইল নম্বর (১০ সংখ্যা) *'}
                      </label>
                      <input
                        id="bookingPhone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g., 98300 00000' : 'যেমন: 98300 00000'}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="bookingCondition"
                      className="block text-xs font-medium text-[#475569] mb-1.5"
                    >
                      {lang === 'en' ? 'Specialty / Condition' : 'সমস্যার ধরন'}
                    </label>
                    <select
                      id="bookingCondition"
                      value={conditionId}
                      onChange={(e) => setConditionId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm"
                    >
                      <option value="general">
                        {lang === 'en'
                          ? 'General Pediatric Surgical Consultation'
                          : 'সাধারণ শিশু শল্যচিকিৎসা পরামর্শ'}
                      </option>
                      {EXPERTISE_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.index}.{' '}
                          {lang === 'en'
                            ? `${item.titleEn} — ${item.titleBn}`
                            : `${item.titleBn} (${item.titleEn})`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bookingNotes"
                      className="block text-xs font-medium text-[#475569] mb-1.5"
                    >
                      {lang === 'en'
                        ? 'Symptoms or Previous Reports (Optional)'
                        : 'লক্ষণ বা পূর্ববর্তী রিপোর্ট (ঐচ্ছিক)'}
                    </label>
                    <textarea
                      id="bookingNotes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'Mention duration of symptoms, ultrasound findings, or urgent concerns.'
                          : 'কতদিন ধরে সমস্যা হচ্ছে বা কোনো রিপোর্ট থাকলে সংক্ষেপে লিখুন।'
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#CBD5E1] focus:border-[#0B3B3C] focus:outline-none focus:ring-1 focus:ring-[#0B3B3C] rounded-sm resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B3C] focus-visible:ring-offset-2"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Generate Appointment Slip'
                        : 'অ্যাপয়েন্টমেন্ট স্লিপ তৈরি করুন'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-[#64748B]">
                    {lang === 'en'
                      ? 'Final serial & sitting time confirmed by clinic desk.'
                      : 'চূড়ান্ত সময় ও সিরিয়াল ক্লিনিক ডেস্ক থেকে নিশ্চিত করা হবে।'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Visit Preparation + Saved Requests on This Device */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E6EA] bg-white p-6 sm:p-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.05em] text-[#9F7C47]">
                {lang === 'en' ? 'Instant Assistance' : 'তাৎক্ষণিক সহায়তা'}
              </p>
              <a
                href={PRACTICE_CONTACT.phoneHref}
                className="block font-editorial text-3xl font-semibold text-[#0B3B3C] tabular-nums hover:underline underline-offset-4"
              >
                {PRACTICE_CONTACT.phoneDisplay}
              </a>
              <p className="text-sm text-[#475569] leading-relaxed">
                {lang === 'en'
                  ? 'Need urgent pediatric surgical guidance or prefer booking directly by voice? Call or WhatsApp the appointment desk.'
                  : 'জরুরি পরামর্শ অথবা সরাসরি ফোনে বুকিংয়ের জন্য কল বা হোয়াটসঅ্যাপ করুন।'}
              </p>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={PRACTICE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#0B3B3C] hover:bg-[#082D2E] transition-colors rounded-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Call Desk' : 'কল করুন'}</span>
                </a>
                <a
                  href={PRACTICE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#156C47] hover:bg-[#105739] transition-colors rounded-sm"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'WhatsApp' : 'হোয়াটসঅ্যাপ'}</span>
                </a>
              </div>
              <div className="pt-4 border-t border-[#E2E6EA] flex items-start gap-2 text-xs text-[#64748B] leading-relaxed">
                <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#0B3B3C] shrink-0" />
                <span>
                  {lang === 'en'
                    ? PRACTICE_CONTACT.berhamporeClinicEn
                    : PRACTICE_CONTACT.berhamporeClinicBn}
                </span>
              </div>
            </div>

            {savedList.length > 0 && (
              <div className="border border-[#E2E6EA] bg-[#FAF9F7] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#0F172A]">
                    {lang === 'en'
                      ? 'Saved Requests (This Device)'
                      : 'সংরক্ষিত অনুরোধ (এই ডিভাইসে)'}
                  </p>
                  <span className="text-xs text-[#64748B] tabular-nums">
                    {savedList.length}
                  </span>
                </div>

                <ul className="divide-y divide-[#E2E6EA]">
                  {savedList.map((item) => (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#0B3B3C] tabular-nums">
                          {item.refCode}
                        </span>
                        <div className="flex items-center gap-1">
                          <a
                            href={buildWhatsappHref(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Send saved booking on WhatsApp"
                            className="p-1.5 text-[#156C47] hover:bg-white rounded-sm transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteSaved(item.id)}
                            aria-label="Remove saved booking"
                            className="p-1.5 text-[#64748B] hover:text-red-700 hover:bg-white rounded-sm transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[#334155] font-medium">
                        {item.childName} ({item.childAge}) · {formatDisplayDate(item.date)}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {getConditionLabel(item.conditionId)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
