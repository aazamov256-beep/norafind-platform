import React from 'react';
import {
  Scale,
  MessageSquare,
  HelpCircle,
  ShieldCheck,
  Building2,
  User,
  Globe,
  LogIn,
  LogOut,
  Download,
} from 'lucide-react';
import type { Language, UserAccount, UserRole } from '../types';
import { NorafindLogo } from './NorafindLogo';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  currency: 'USD' | 'UZS';
  setCurrency: (c: 'USD' | 'UZS') => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
  currentUser: UserAccount | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenInstall: () => void;
  compareCount: number;
  inquiriesCount: number;
  pendingAdminCount: number;
  onOpenCompare: () => void;
  onOpenMyInquiries: () => void;
  onReplayTour: () => void;
  t: Record<string, string>;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  currency,
  setCurrency,
  role,
  setRole,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenInstall,
  compareCount,
  inquiriesCount,
  pendingAdminCount,
  onOpenCompare,
  onOpenMyInquiries,
  onReplayTour,
  t,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => setRole('tourist')}
          className="text-left cursor-pointer hover:opacity-90 transition-opacity"
        >
          <NorafindLogo variant="full" />
        </button>

        {/* Center/Right Actions */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Tourist Quick Actions */}
          {role === 'tourist' && (
            <>
              <button
                onClick={onOpenCompare}
                data-tour="compare-btn"
                className="relative inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50/50 transition cursor-pointer"
              >
                <Scale className="h-4 w-4 text-teal-600" />
                <span className="hidden sm:inline">{t.navCompare}</span>
                {compareCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1.5 text-[11px] font-bold text-white">
                    {compareCount}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenMyInquiries}
                className="relative inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:border-teal-300 hover:bg-teal-50/50 transition cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-amber-500" />
                <span className="hidden sm:inline">{t.navMyInquiries}</span>
                {inquiriesCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1.5 text-[11px] font-bold text-white">
                    {inquiriesCount}
                  </span>
                )}
              </button>
            </>
          )}

          {/* Replay Onboarding Tour */}
          <button
            onClick={onReplayTour}
            title={t.navTourReplay}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
          >
            <HelpCircle className="h-4 w-4 text-teal-600" />
            <span className="hidden lg:inline">{t.navTourReplay}</span>
          </button>

          {/* Install App (PWA) */}
          <button
            onClick={onOpenInstall}
            title="Ilovani saqlab olish"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition cursor-pointer"
          >
            <Download className="h-4 w-4 text-emerald-700" />
            <span className="hidden xl:inline">
              {lang === 'ru' ? 'Скачать' : lang === 'en' ? 'Install' : 'Ilovani saqlash'}
            </span>
          </button>

          {/* Currency Switcher */}
          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5">
            {(['USD', 'UZS'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  currency === c
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {c === 'USD' ? '$ USD' : "so'm"}
              </button>
            ))}
          </div>

          {/* Language Switcher */}
          <div
            data-tour="lang-switcher"
            className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5"
          >
            <Globe className="ml-1.5 mr-1 hidden sm:block h-3.5 w-3.5 text-slate-400" />
            {(['uz', 'ru', 'en'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-lg px-2 py-1 text-xs font-bold uppercase transition cursor-pointer ${
                  lang === l
                    ? 'bg-white text-teal-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Role Switcher */}
          <div
            data-tour="role-switcher"
            className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5"
          >
            <button
              onClick={() => setRole('tourist')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                role === 'tourist'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.roleTourist}</span>
            </button>
            <button
              onClick={() => setRole('agency')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                role === 'agency'
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.roleAgency}</span>
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                role === 'admin'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.roleAdmin}</span>
              {pendingAdminCount > 0 && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {pendingAdminCount}
                </span>
              )}
            </button>
          </div>

          {/* Auth Button / User Pill */}
          {currentUser ? (
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-900">
              <span className="max-w-[110px] truncate">{currentUser.name}</span>
              <button
                onClick={onLogout}
                title={t.authLogoutBtn}
                className="rounded-lg p-0.5 text-emerald-700 hover:bg-emerald-200/70 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800 transition cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t.authLoginBtn}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
