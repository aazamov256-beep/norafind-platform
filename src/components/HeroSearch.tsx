import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Plane,
  DollarSign,
  Search,
  Sparkles,
  Snowflake,
  ShieldCheck,
  CheckCircle2,
  Headphones,
  Zap,
} from 'lucide-react';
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

function getTimeUntilNewYear() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0).getTime();
  const diff = Math.max(0, target - now.getTime());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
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
  const [countdown, setCountdown] = useState(getTimeUntilNewYear);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeUntilNewYear());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#071B2E] via-[#0B3B2E] to-[#114B36] text-white pb-14">
      <Snowfall />
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 right-0 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-9 pb-6 sm:px-6 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Headline & Stats */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1.5 text-xs font-bold text-amber-200 backdrop-blur-xs shadow-sm">
              <Snowflake
                className="h-4 w-4 text-amber-300 animate-spin"
                style={{ animationDuration: '9s' }}
              />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              {t.heroTitle}
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.heroSubtitle}
            </p>

            {/* Trust Stats */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 text-sm">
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

          {/* Right: Festive New Year Countdown Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-200">
                <span className="inline-flex items-center gap-1.5">
                  <span>🎄</span>
                  <span>Yangi 2027-yilgacha</span>
                </span>
                <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[10px] text-emerald-200 border border-emerald-400/30">
                  Live
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2.5 text-center">
                {[
                  { val: pad(countdown.days), label: 'Kun' },
                  { val: pad(countdown.hours), label: 'Soat' },
                  { val: pad(countdown.minutes), label: 'Daqiqa' },
                  { val: pad(countdown.seconds), label: 'Soniya' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/15 bg-slate-950/45 py-3 px-2"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-amber-300">
                      {item.val}
                    </div>
                    <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={onSearchClick}
                className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 hover:from-amber-300 hover:to-orange-400 transition cursor-pointer"
              >
                {t.viewTours} →
              </button>
            </div>
          </div>
        </div>

        {/* Unified Search Bar */}
        <div
          data-tour="search-panel"
          className="mx-auto mt-9 max-w-5xl rounded-2xl border border-amber-300/25 bg-white p-2.5 shadow-2xl shadow-slate-950/45"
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
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:from-amber-400 hover:to-orange-400 transition cursor-pointer"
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

        {/* Mini Trust Strip */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-emerald-100/90">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/10">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            Rasmiy litsenziya
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/10">
            <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
            Yashirin to‘lovlarsiz
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/10">
            <Zap className="h-3.5 w-3.5 text-sky-300" />
            Jonli narxlar
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/10">
            <Headphones className="h-3.5 w-3.5 text-rose-300" />
            24/7 aloqa
          </span>
        </div>
      </div>

      {/* Smooth Curved Wave Divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 sm:h-12 w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 32 C360 64 1080 0 1440 32 L1440 56 L0 56 Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  );
};
