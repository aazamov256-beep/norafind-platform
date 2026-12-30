import React from 'react';
import { Download, Smartphone, Share, PlusSquare, CheckCircle2, X } from 'lucide-react';

interface InstallAppModalProps {
  isOpen: boolean;
  canPromptInstall: boolean;
  onTriggerInstall: () => void;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  canPromptInstall,
  onTriggerInstall,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md">
            <Smartphone className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900">
            NORAFIND ilovasini saqlab oling
          </h3>
          <p className="mt-1.5 text-xs text-slate-600">
            Telefon yoki kompyuter ekraniga 1 bosishda ilova sifatida o‘rnating — tez va qulay!
          </p>
        </div>

        {canPromptInstall ? (
          <button
            onClick={() => {
              onTriggerInstall();
              onClose();
            }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3 text-sm font-bold text-white shadow-lg hover:from-emerald-700 hover:to-teal-800 transition cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Hozir o‘rnatish</span>
          </button>
        ) : (
          <div className="mt-5 space-y-3 text-xs text-slate-700">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Android (Chrome)
              </div>
              <p>
                Yuqori o‘ng burchakdagi <strong>⋮</strong> menyuni bosing →{' '}
                <strong>“Ilovani o‘rnatish”</strong> yoki <strong>“Bosh ekranga qo‘shish”</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Share className="h-4 w-4 text-sky-600" />
                iPhone / iPad (Safari)
              </div>
              <p className="flex items-center gap-1 flex-wrap">
                Pastdagi <strong>Ulashish (Share)</strong> tugmasini bosing →{' '}
                <PlusSquare className="h-3.5 w-3.5 inline text-slate-600" />{' '}
                <strong>“Add to Home Screen”</strong>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
