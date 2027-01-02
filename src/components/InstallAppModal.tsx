import React, { useState } from 'react';
import {
  Download,
  Smartphone,
  Share,
  PlusSquare,
  CheckCircle2,
  X,
  Copy,
  AlertTriangle,
} from 'lucide-react';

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
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInAppBrowser = /Telegram|Instagram|FBAN|FBAV|Line|WhatsApp/i.test(ua);
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl animate-fadeIn">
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
            Telefon yoki kompyuter ekraniga ilova sifatida o‘rnating — tez va qulay!
          </p>
        </div>

        {isStandalone ? (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="mx-auto mb-1.5 h-6 w-6 text-emerald-600" />
            Ilova allaqachon qurilmangizga o‘rnatilgan!
          </div>
        ) : canPromptInstall ? (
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
            {isIOS && isInAppBrowser && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 space-y-2 text-amber-950">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>iPhone’da Safari brauzeri kerak!</span>
                </div>
                <p className="leading-relaxed">
                  Hozir saytni Telegram/Instagram ichida ochgansiz. iPhone’ga o‘rnatish uchun havolani
                  nusxalab <strong>Safari</strong>da oching:
                </p>
                <button
                  onClick={handleCopyLink}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 font-bold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? 'Havola nusxalandi!' : 'Havolani nusxalash (Safari uchun)'}</span>
                </button>
              </div>
            )}

            <div
              className={`rounded-2xl border p-3.5 space-y-2 ${
                isIOS ? 'border-emerald-300 bg-emerald-50/60' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Share className="h-4 w-4 text-sky-600" />
                iPhone / iPad (Safari orqali)
              </div>
              <ol className="list-decimal list-inside space-y-1 text-slate-700">
                <li>
                  Saytni <strong>Safari</strong>da oching (Chrome yoki Telegram emas).
                </li>
                <li>
                  Pastdagi <strong>Ulashish</strong> (kvadrat + tepaga strelka{' '}
                  <Share className="inline h-3.5 w-3.5 text-sky-600" />) tugmasini bosing.
                </li>
                <li>
                  Pastga surib <PlusSquare className="inline h-3.5 w-3.5 text-slate-700" />{' '}
                  <strong>“На экран «Домой»” / “Add to Home Screen”</strong> ni tanlang va{' '}
                  <strong>Добавить / Add</strong> ni bosing.
                </li>
              </ol>
            </div>

            {!isIOS && (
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
            )}
          </div>
        )}
      </div>
    </div>
  );
};
