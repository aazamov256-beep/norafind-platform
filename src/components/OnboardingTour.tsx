import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, X } from 'lucide-react';

interface OnboardingTourProps {
  isOpen: boolean;
  onClose: () => void;
  t: Record<string, string>;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ isOpen, onClose, t }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isOpen) setStep(0);
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = [
    {
      title: t.tourStep1Title,
      desc: t.tourStep1Desc,
      badge: '1 / 5',
    },
    {
      title: t.tourStep2Title,
      desc: t.tourStep2Desc,
      badge: '2 / 5',
    },
    {
      title: t.tourStep3Title,
      desc: t.tourStep3Desc,
      badge: '3 / 5',
    },
    {
      title: t.tourStep4Title,
      desc: t.tourStep4Desc,
      badge: '4 / 5',
    },
    {
      title: t.tourStep5Title,
      desc: t.tourStep5Desc,
      badge: '5 / 5',
    },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md rounded-3xl border border-teal-200/40 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
            <Compass className="h-4 w-4 text-teal-600" />
            <span>NORAFIND · {current.badge}</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 className="mt-4 font-display text-xl font-extrabold text-slate-900">
          {current.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{current.desc}</p>

        {/* Progress Dots */}
        <div className="mt-5 flex items-center gap-1.5">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === step ? 'w-7 bg-teal-600' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            {t.tourSkip}
          </button>

          <button
            onClick={() => {
              if (isLast) onClose();
              else setStep((s) => s + 1);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-teal-600/20 hover:bg-teal-700 transition cursor-pointer"
          >
            <span>{isLast ? t.tourFinish : t.tourNext}</span>
            {!isLast && <ArrowRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
