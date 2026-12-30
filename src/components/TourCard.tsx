import React from 'react';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Scale,
  Star,
  XCircle,
} from 'lucide-react';
import type { Agency, Language, Tour } from '../types';
import { daysUntil, formatPrice } from '../utils/helpers';

interface TourCardProps {
  tour: Tour;
  agency: Agency;
  lang: Language;
  currency: 'USD' | 'UZS';
  isCompared: boolean;
  isFavorite: boolean;
  onToggleCompare: (tourId: string) => void;
  onToggleFavorite: (tourId: string) => void;
  onOpenTour: (tour: Tour) => void;
  onOpenAgency: (agency: Agency) => void;
  t: Record<string, string>;
}

export const TourCard: React.FC<TourCardProps> = ({
  tour,
  agency,
  lang,
  currency,
  isCompared,
  isFavorite,
  onToggleCompare,
  onToggleFavorite,
  onOpenTour,
  onOpenAgency,
  t,
}) => {
  const remainingDays = daysUntil(tour.validUntil);
  const includedList = tour.included[lang];
  const excludedList = tour.excluded[lang];
  const isNewYearSpecial =
    tour.category === 'mountains' ||
    tour.title.uz.toLowerCase().includes('yangi yil') ||
    tour.title.en.toLowerCase().includes('new year');

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-xs hover:shadow-xl transition-all duration-200 ${
        isNewYearSpecial
          ? 'border-amber-300/80 ring-1 ring-amber-200/50 hover:border-amber-400'
          : 'border-slate-200/80 hover:border-teal-200'
      }`}
    >
      {/* Image Header */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-200">
        <img
          src={tour.imageUrl}
          alt={tour.title[lang]}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/15 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-xs backdrop-blur-xs">
            <MapPin className="h-3 w-3 text-teal-600" />
            {tour.departureCity} → {tour.destination}
          </span>

          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs ${
                remainingDays <= 5
                  ? 'bg-amber-500 text-white'
                  : 'bg-emerald-600/95 text-white'
              }`}
            >
              <Calendar className="h-3 w-3" />
              {remainingDays} {t.daysLeft}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(tour.id);
              }}
              aria-label="Favorite"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-xs hover:scale-110 transition cursor-pointer"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Bottom Price Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>
                {tour.durationDays} {lang === 'uz' ? 'kun' : lang === 'ru' ? 'дн.' : 'days'}
              </span>
              <span>·</span>
              <span>
                {tour.seatsLeft} {t.seatsLeft}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="font-display text-xl sm:text-2xl font-extrabold leading-none">
              {formatPrice(tour.priceUSD, currency)}
            </div>
            <div className="text-[10px] font-medium text-slate-200">{t.perPerson}</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Agency Pill */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => onOpenAgency(agency)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 hover:underline cursor-pointer"
          >
            <BadgeCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="truncate">{agency.name}</span>
          </button>

          <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{agency.rating > 0 ? agency.rating.toFixed(1) : 'New'}</span>
          </div>
        </div>

        <h3
          onClick={() => onOpenTour(tour)}
          className="mt-2 font-display text-base sm:text-lg font-bold text-slate-900 line-clamp-2 hover:text-teal-700 transition cursor-pointer"
        >
          {tour.title[lang]}
        </h3>

        {/* Standardized Included / Excluded Preview */}
        <div className="mt-3.5 space-y-2 rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs">
          <div>
            <span className="font-bold text-emerald-700 uppercase tracking-wider text-[10px]">
              {t.includedShort}:
            </span>
            <ul className="mt-1 space-y-1">
              {includedList.slice(0, 2).map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-1 border-t border-slate-200/70">
            <span className="font-bold text-rose-600 uppercase tracking-wider text-[10px]">
              {t.excludedShort}:
            </span>
            <ul className="mt-1 space-y-1">
              {excludedList.slice(0, 1).map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-slate-500">
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400 mt-0.5" />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            onClick={() => onToggleCompare(tour.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
              isCompared
                ? 'border-teal-600 bg-teal-50 text-teal-700'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            <span>{isCompared ? t.compareAdded : t.compareAdd}</span>
          </button>

          <button
            onClick={() => onOpenTour(tour)}
            className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition cursor-pointer"
          >
            {t.viewDetails}
          </button>
        </div>
      </div>
    </article>
  );
};
