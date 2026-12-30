import React from 'react';
import { MapPin, Plane, DollarSign, Search, Sparkles, Snowflake } from 'lucide-react';
import { DESTINATIONS, UZBEKISTAN_CITIES } from '../data/mockData';
import { Snowfall } from './Snowfall';

interface HeroSearchProps {
  departureCity: string;
  setDepartureCity: (val: string) => void;
  destination: string;
  setDestination: (val: string) => void;
  maxBudget: string;
  setMaxBudget: (val: string) => void;
  stats: {
    agenciesCount: number;
    toursCount: number;
    reviewsCount: number;
  };
  onSearchClick: () => void;
  t: Record<string, string>;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  departureCity,
  setDepartureCity,
  destination,
  setDestination,
  maxBudget,
  setMaxBudget,
  stats,
  onSearchClick,
  t,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#071B2E] via-[#0B3B2E] to-[#114B36] text-white">
      {/* Festive New Year 2027 Snowfall & Warm Gold Glows */}
      <Snowfall />
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1.5 text-xs font-bold text-amber-200 backdrop-blur-xs shadow-sm">
            <Snowflake className="h-4 w-4 text-amber-300 animate-spin" style={{ animationDuration: '9s' }} />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
            {t.heroTitle}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl mx-auto">
            {t.heroSubtitle}
          </p>

          {/* Trust Stats */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-extrabold text-emerald-300">
                {stats.agenciesCount}
              </span>
              <span className="text-slate-200">{t.statAgencies}</span>
            </div>
            <div className="h-4 w-px bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-extrabold text-amber-300">
                {stats.toursCount}
              </span>
              <span className="text-slate-200">{t.statTours}</span>
            </div>
            <div className="h-4 w-px bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-extrabold text-sky-300">
                {stats.reviewsCount}
              </span>
              <span className="text-slate-200">{t.statReviews}</span>
            </div>
          </div>
        </div>

        {/* Unified Search Bar */}
        <div
          data-tour="search-panel"
          className="mx-auto mt-9 max-w-4xl rounded-2xl border border-amber-300/25 bg-white p-2.5 shadow-2xl shadow-slate-950/45"
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {/* Departure City */}
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
              <MapPin className="h-5 w-5 shrink-0 text-emerald-700" />
              <div className="w-full">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.searchFrom}
                </label>
                <select
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">{t.searchAllCities}</option>
                  {UZBEKISTAN_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Destination */}
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
              <Plane className="h-5 w-5 shrink-0 text-emerald-700" />
              <div className="w-full">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.searchTo}
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">{t.searchAllDest}</option>
                  {DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Max Budget */}
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/70">
              <DollarSign className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="w-full">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.searchBudget}
                </label>
                <select
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none cursor-pointer"
                >
                  <option value="">{t.searchAnyBudget}</option>
                  <option value="350">≤ $350</option>
                  <option value="650">≤ $650</option>
                  <option value="900">≤ $900</option>
                  <option value="2000">≤ $2,000</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={onSearchClick}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/25 hover:from-emerald-700 hover:to-teal-800 transition cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>{t.searchBtn}</span>
            </button>
          </div>
        </div>

        {/* Quick Destination Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-amber-300 font-medium">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          {[
            'Amirsoy va Chimyon',
            'Samarqand — Buxoro — Xiva',
            'Istanbul',
            'Dubay',
            'Makka va Madina (Umra)',
          ].map((quick) => (
            <button
              key={quick}
              onClick={() => {
                setDestination(destination === quick ? '' : quick);
                onSearchClick();
              }}
              className={`rounded-full px-3 py-1 font-medium transition cursor-pointer ${
                destination === quick
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-white/10 text-slate-100 hover:bg-white/20 border border-white/10'
              }`}
            >
              {quick}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
