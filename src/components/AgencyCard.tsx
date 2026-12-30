import React from 'react';
import { BadgeCheck, MapPin, Phone, Star, ArrowUpRight, Compass } from 'lucide-react';
import type { Agency, Language } from '../types';

interface AgencyCardProps {
  agency: Agency;
  activeToursCount: number;
  lang: Language;
  onOpenAgency: (agency: Agency) => void;
  t: Record<string, string>;
}

export const AgencyCard: React.FC<AgencyCardProps> = ({
  agency,
  activeToursCount,
  lang,
  onOpenAgency,
  t,
}) => {
  return (
    <div
      onClick={() => onOpenAgency(agency)}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-xl hover:border-teal-200 transition-all duration-200 cursor-pointer"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${agency.accentColor} font-display text-lg font-extrabold text-white shadow-md`}
            >
              {agency.name
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')}
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-teal-700 transition">
                {agency.name}
              </h3>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-teal-600" />
                  {agency.city}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {t.verifiedLicense}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 border border-amber-200/60">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{agency.rating > 0 ? agency.rating.toFixed(1) : 'New'}</span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {agency.description[lang]}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
            <Compass className="h-3.5 w-3.5 text-teal-600" />
            {activeToursCount} {t.viewTours.toLowerCase()}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
            <Phone className="h-3.5 w-3.5 text-slate-500" />
            {agency.phone}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-bold text-teal-700">
        <span>
          {t.licenseNum}: {agency.licenseNumber}
        </span>
        <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
          {t.viewProfile}
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
};
