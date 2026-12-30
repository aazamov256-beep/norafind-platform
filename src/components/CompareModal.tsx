import React from 'react';
import { CheckCircle2, Scale, Star, X, XCircle } from 'lucide-react';
import type { Agency, Language, Tour } from '../types';
import { formatPrice } from '../utils/helpers';

interface CompareModalProps {
  isOpen: boolean;
  tours: Tour[];
  agencies: Agency[];
  lang: Language;
  currency: 'USD' | 'UZS';
  onClose: () => void;
  onRemoveTour: (tourId: string) => void;
  onSelectTour: (tour: Tour) => void;
  t: Record<string, string>;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  tours,
  agencies,
  lang,
  currency,
  onClose,
  onRemoveTour,
  onSelectTour,
  t,
}) => {
  if (!isOpen) return null;

  const getAgency = (id: string) => agencies.find((a) => a.id === id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-5xl rounded-3xl bg-white p-5 sm:p-7 shadow-2xl animate-fadeIn">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Scale className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {t.compareTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {tours.length < 2 ? (
          <div className="py-12 text-center text-sm text-slate-500">{t.compareEmpty}</div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="w-40 p-3 text-xs font-bold uppercase tracking-wider text-slate-400 align-top">
                    &nbsp;
                  </th>
                  {tours.map((tour) => (
                    <th key={tour.id} className="p-3 align-top">
                      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                        <button
                          onClick={() => onRemoveTour(tour.id)}
                          className="absolute top-2 right-2 rounded-full bg-white p-1 text-slate-400 shadow-xs hover:text-rose-600 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <img
                          src={tour.imageUrl}
                          alt={tour.title[lang]}
                          className="h-28 w-full rounded-xl object-cover"
                        />
                        <div className="mt-2.5 font-display font-bold text-slate-900 line-clamp-2">
                          {tour.title[lang]}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {tour.departureCity} → {tour.destination}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-3 font-semibold text-slate-500">{t.perPerson}</td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3">
                      <span className="font-display text-xl sm:text-2xl font-extrabold text-teal-700">
                        {formatPrice(tour.priceUSD, currency)}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-500">{t.filterDuration}</td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3 font-medium text-slate-800">
                      {tour.durationDays} {lang === 'uz' ? 'kun' : lang === 'ru' ? 'дней' : 'days'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-500">{t.agencyLabel}</td>
                  {tours.map((tour) => {
                    const ag = getAgency(tour.agencyId);
                    return (
                      <td key={tour.id} className="p-3">
                        <div className="font-semibold text-slate-900">{ag?.name}</div>
                        <div className="mt-0.5 flex items-center gap-1 text-xs text-amber-600 font-bold">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span>{ag?.rating.toFixed(1)}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-500">{t.validUntilLabel}</td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3 text-slate-700">
                      {tour.validUntil}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-emerald-700 align-top">
                    {t.includedTitle}
                  </td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3 align-top">
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {tour.included[lang].map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-rose-600 align-top">
                    {t.excludedTitle}
                  </td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3 align-top">
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {tour.excluded[lang].map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3">&nbsp;</td>
                  {tours.map((tour) => (
                    <td key={tour.id} className="p-3">
                      <button
                        onClick={() => {
                          onClose();
                          onSelectTour(tour);
                        }}
                        className="w-full rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition cursor-pointer"
                      >
                        {t.sendInquiry}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
