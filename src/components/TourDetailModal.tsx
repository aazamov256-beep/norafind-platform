import React, { useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Send,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import type { Agency, Language, Tour } from '../types';
import { daysUntil, formatPrice } from '../utils/helpers';

interface TourDetailModalProps {
  tour: Tour | null;
  agency: Agency | null;
  lang: Language;
  currency: 'USD' | 'UZS';
  onClose: () => void;
  onOpenAgency: (agency: Agency) => void;
  onSubmitInquiry: (data: {
    tourId: string;
    agencyId: string;
    touristName: string;
    touristPhone: string;
    travelersCount: number;
    preferredDate: string;
    message: string;
  }) => void;
  t: Record<string, string>;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({
  tour,
  agency,
  lang,
  currency,
  onClose,
  onOpenAgency,
  onSubmitInquiry,
  t,
}) => {
  const [touristName, setTouristName] = useState('');
  const [touristPhone, setTouristPhone] = useState('+998 ');
  const [travelersCount, setTravelersCount] = useState(2);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!tour || !agency) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!touristName.trim() || !touristPhone.trim()) return;
    onSubmitInquiry({
      tourId: tour.id,
      agencyId: agency.id,
      touristName: touristName.trim(),
      touristPhone: touristPhone.trim(),
      travelersCount,
      preferredDate: preferredDate || tour.validUntil,
      message: message.trim(),
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fadeIn">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Hero Banner */}
        <div className="relative h-56 sm:h-64 w-full">
          <img
            src={tour.imageUrl}
            alt={tour.title[lang]}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-200">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-xs">
                  <MapPin className="h-3.5 w-3.5" />
                  {tour.departureCity} → {tour.destination}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 backdrop-blur-xs">
                  <Clock className="h-3.5 w-3.5" />
                  {tour.durationDays} {lang === 'uz' ? 'kun' : lang === 'ru' ? 'дней' : 'days'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/80 px-2.5 py-1 text-white">
                  <Calendar className="h-3.5 w-3.5" />
                  {t.validUntilLabel}: {tour.validUntil} ({daysUntil(tour.validUntil)} {t.daysLeft})
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold">
                {tour.title[lang]}
              </h2>
            </div>

            <div className="rounded-2xl bg-white/15 px-4 py-2.5 text-right backdrop-blur-md border border-white/20">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-amber-300">
                {formatPrice(tour.priceUSD, currency)}
              </div>
              <div className="text-[11px] font-medium text-slate-200">{t.perPerson}</div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 p-5 sm:p-7 max-h-[65vh] overflow-y-auto">
          {/* Left: Standardized Details */}
          <div className="lg:col-span-3 space-y-5">
            {/* Agency bar */}
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 border border-slate-200/70">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t.agencyLabel}
                </span>
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <BadgeCheck className="h-4 w-4 text-emerald-600" />
                  <span>{agency.name}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenAgency(agency);
                }}
                className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700 hover:bg-teal-100 transition cursor-pointer"
              >
                {t.viewProfile}
              </button>
            </div>

            {/* Included vs Excluded */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-4">
                <h4 className="font-display text-sm font-bold text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {t.includedTitle}
                </h4>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700">
                  {tour.included[lang].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-200/70 bg-rose-50/40 p-4">
                <h4 className="font-display text-sm font-bold text-rose-800 flex items-center gap-1.5">
                  <XCircle className="h-4 w-4 text-rose-500" />
                  {t.excludedTitle}
                </h4>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700">
                  {tour.excluded[lang].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Highlights */}
            <div className="rounded-2xl border border-slate-200/70 bg-white p-4">
              <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-500" />
                {t.highlightsTitle}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {tour.highlights[lang].map((h, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-amber-50 border border-amber-200/60 px-3 py-1 text-xs font-semibold text-amber-800"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-teal-200 bg-gradient-to-b from-teal-50/60 to-white p-5 shadow-xs">
              <h3 className="font-display text-base font-bold text-slate-900">
                {t.inquiryFormTitle}
              </h3>

              {submitted ? (
                <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 space-y-3">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>OK!</span>
                  </div>
                  <p className="leading-relaxed">{t.inquirySentSuccess}</p>
                  {agency.telegram && (
                    <a
                      href={`https://t.me/${agency.telegram.replace('@', '')}?text=${encodeURIComponent(
                        `Assalomu alaykum! NORAFIND orqali "${tour.title[lang]}" turi bo'yicha so'rov yubordim (${travelersCount} kishi, tel: ${touristPhone}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-2.5 text-xs font-bold text-white hover:bg-sky-600 transition"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Telegram ({agency.telegram})</span>
                    </a>
                  )}
                  <button
                    onClick={onClose}
                    className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
                  >
                    {t.tourFinish}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.yourName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={touristName}
                      onChange={(e) => setTouristName(e.target.value)}
                      placeholder="Azizbek Rahimov"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.yourPhone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={touristPhone}
                      onChange={(e) => setTouristPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {t.travelersCount}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={travelersCount}
                        onChange={(e) => setTravelersCount(Number(e.target.value))}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {t.preferredDate}
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs focus:border-teal-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.yourMessage}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-teal-600/20 hover:bg-teal-700 transition cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{t.submitInquiry}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
