import React from 'react';
import { SlidersHorizontal, RotateCcw, Building2, Compass } from 'lucide-react';

interface FilterSidebarProps {
  viewMode: 'tours' | 'agencies';
  setViewMode: (m: 'tours' | 'agencies') => void;
  category: string;
  setCategory: (c: string) => void;
  durationFilter: string;
  setDurationFilter: (d: string) => void;
  sortBy: string;
  setSortBy: (s: string) => void;
  onReset: () => void;
  t: Record<string, string>;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  viewMode,
  setViewMode,
  category,
  setCategory,
  durationFilter,
  setDurationFilter,
  sortBy,
  setSortBy,
  onReset,
  t,
}) => {
  const categories = [
    { id: 'all', label: t.catAll },
    { id: 'city', label: t.catCity },
    { id: 'beach', label: t.catBeach },
    { id: 'pilgrimage', label: t.catPilgrimage },
    { id: 'domestic', label: t.catDomestic },
    { id: 'mountains', label: t.catMountains },
  ];

  const durations = [
    { id: 'any', label: t.durAny },
    { id: 'short', label: t.durShort },
    { id: 'medium', label: t.durMedium },
    { id: 'long', label: t.durLong },
  ];

  return (
    <aside
      data-tour="filters-panel"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-6"
    >
      {/* View Mode Toggle: Tours vs Agencies */}
      <div>
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            onClick={() => setViewMode('tours')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              viewMode === 'tours'
                ? 'bg-white text-teal-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{t.viewTours}</span>
          </button>
          <button
            onClick={() => setViewMode('agencies')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              viewMode === 'agencies'
                ? 'bg-white text-teal-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>{t.viewAgencies}</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
          <SlidersHorizontal className="h-4 w-4 text-teal-600" />
          <span>{t.filtersTitle}</span>
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-teal-600 transition cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.filtersReset}</span>
        </button>
      </div>

      {/* Category (for Tours) */}
      {viewMode === 'tours' && (
        <>
          <div>
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.filterCategory}
            </h4>
            <div className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition cursor-pointer ${
                    category === cat.id
                      ? 'bg-teal-50 text-teal-700 font-semibold border border-teal-200/70'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.label}</span>
                  {category === cat.id && (
                    <span className="h-2 w-2 rounded-full bg-teal-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.filterDuration}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {durations.map((dur) => (
                <button
                  key={dur.id}
                  onClick={() => setDurationFilter(dur.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    durationFilter === dur.id
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.filterSort}
            </h4>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none cursor-pointer"
            >
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="rating">{t.sortRating}</option>
            </select>
          </div>
        </>
      )}

      {viewMode === 'agencies' && (
        <div className="rounded-xl bg-teal-50/70 p-3.5 text-xs leading-relaxed text-teal-800 border border-teal-100">
          {t.verifiedReviewsNote}
        </div>
      )}
    </aside>
  );
};
