import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import type { Language } from '../types';

interface NewYearGarlandProps {
  lang: Language;
}

const LIGHTS = [
  'bg-amber-300 shadow-amber-300/70',
  'bg-emerald-400 shadow-emerald-400/70',
  'bg-rose-400 shadow-rose-400/70',
  'bg-sky-300 shadow-sky-300/70',
  'bg-amber-200 shadow-amber-200/70',
  'bg-teal-300 shadow-teal-300/70',
];

export const NewYearGarland: React.FC<NewYearGarlandProps> = ({ lang }) => {
  const [dismissed, setDismissed] = useState(false);

  const text =
    lang === 'ru'
      ? 'С Новым 2027 Годом! Зимние туры и праздничные скидки по всему Узбекистану и за рубеж'
      : lang === 'en'
      ? 'Happy New Year 2027! Festive winter escapes & holiday deals across Uzbekistan and beyond'
      : "Yangi 2027-yil muborak! O'zbekiston va xorij bo'ylab bayramona qishki turlar bir joyda";

  if (dismissed) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#092236] via-[#0F3D2E] to-[#092236] text-white border-b border-amber-400/25">
      {/* Twinkling fairy lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex items-center justify-around px-2 pt-1 opacity-90"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            style={{ animationDelay: `${(i % 6) * 0.35}s` }}
            className={`h-1.5 w-1.5 rounded-full shadow-sm animate-pulse ${
              LIGHTS[i % LIGHTS.length]
            }`}
          />
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-8 py-1.5 text-center text-[11px] sm:text-xs font-semibold text-amber-100">
        <span aria-hidden="true">🎄</span>
        <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
        <span className="truncate">{text}</span>
        <span aria-hidden="true">✨</span>
      </div>

      <button
        onClick={() => setDismissed(true)}
        aria-label="Close festive banner"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1 text-amber-200/70 hover:bg-white/10 hover:text-white transition cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
