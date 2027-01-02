import React, { useState } from 'react';
import {
  Building2,
  ChevronRight,
  Coins,
  Download,
  Globe,
  HelpCircle,
  LogIn,
  LogOut,
  Menu,
  MessageSquare,
  Scale,
  Search,
  ShieldCheck,
  User,
  X,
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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuQuery, setMenuQuery] = useState('');

  const q = menuQuery.trim().toLowerCase();

  const roleItems = [
    {
      id: 'tourist' as const,
      label: t.roleTourist,
      icon: User,
      active: role === 'tourist',
      badge: 0,
    },
    {
      id: 'agency' as const,
      label: t.roleAgency,
      icon: Building2,
      active: role === 'agency',
      badge: 0,
    },
    {
      id: 'admin' as const,
      label: t.roleAdmin,
      icon: ShieldCheck,
      active: role === 'admin',
      badge: pendingAdminCount,
    },
  ].filter((item) => !q || item.label.toLowerCase().includes(q));

  const actionItems = [
    {
      id: 'compare',
      label: t.navCompare,
      icon: Scale,
      badge: compareCount,
      onClick: () => {
        setDrawerOpen(false);
        onOpenCompare();
      },
    },
    {
      id: 'inquiries',
      label: t.navMyInquiries,
      icon: MessageSquare,
      badge: inquiriesCount,
      onClick: () => {
        setDrawerOpen(false);
        onOpenMyInquiries();
      },
    },
    {
      id: 'guide',
      label: t.navTourReplay,
      icon: HelpCircle,
      badge: 0,
      onClick: () => {
        setDrawerOpen(false);
        onReplayTour();
      },
    },
    {
      id: 'install',
      label: lang === 'ru' ? 'Скачать приложение' : lang === 'en' ? 'Install App' : 'Ilovani saqlash',
      icon: Download,
      badge: 0,
      onClick: () => {
        setDrawerOpen(false);
        onOpenInstall();
      },
    },
  ].filter((item) => !q || item.label.toLowerCase().includes(q));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Brand */}
          <button
            onClick={() => setRole('tourist')}
            className="text-left cursor-pointer hover:opacity-90 transition-opacity shrink-0"
          >
            <NorafindLogo variant="full" />
          </button>

          {/* Right: ONLY Language + Login + 3-line Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher */}
            <div
              data-tour="lang-switcher"
              className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5"
            >
              <Globe className="ml-1.5 mr-0.5 hidden sm:block h-3.5 w-3.5 text-slate-400" />
              {(['uz', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-lg px-2 py-1 text-[11px] sm:text-xs font-bold uppercase transition cursor-pointer ${
                    lang === l
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Auth Button / User Pill */}
            {currentUser ? (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-900">
                <span className="max-w-[90px] sm:max-w-[120px] truncate">{currentUser.name}</span>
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

            {/* 3-line Hamburger Menu */}
            <button
              data-tour="role-switcher"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menu"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <Menu className="h-5 w-5" />
              {pendingAdminCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {pendingAdminCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Sidebar Drawer (inspired by clean Vercel sidebar) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs">
          <div
            className="flex-1"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="flex h-full w-80 max-w-[88vw] flex-col bg-white shadow-2xl border-l border-slate-200 animate-fadeIn">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 text-xs font-extrabold text-white">
                  {currentUser ? currentUser.name[0].toUpperCase() : 'N'}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-slate-900">
                    {currentUser ? currentUser.name : 'NORAFIND'}
                  </div>
                  <div className="truncate text-[11px] text-slate-500">
                    {currentUser ? currentUser.email : t.brandTagline}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Search Input inside Drawer (like "Topish") */}
            <div className="px-4 pt-3 pb-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={menuQuery}
                  onChange={(e) => setMenuQuery(e.target.value)}
                  placeholder={lang === 'ru' ? 'Поиск...' : lang === 'en' ? 'Find...' : 'Topish...'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Drawer Menu Items */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
              {/* Roles */}
              <div className="space-y-1">
                {roleItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setRole(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition cursor-pointer ${
                      item.active
                        ? 'bg-slate-100 font-bold text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon
                        className={`h-4 w-4 ${
                          item.active ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      {item.badge > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1">
                {actionItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.onClick}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <item.icon className="h-4 w-4 text-slate-400" />
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      {item.badge > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[10px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </span>
                  </button>
                ))}

                {/* Currency Switcher Row */}
                <div className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600">
                  <span className="flex items-center gap-3">
                    <Coins className="h-4 w-4 text-slate-400" />
                    <span>{lang === 'ru' ? 'Валюта' : lang === 'en' ? 'Currency' : 'Valyuta'}</span>
                  </span>
                  <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                    {(['USD', 'UZS'] as const).map((c) => (
                      <button
                        key={c}
                        onClick={() => setCurrency(c)}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition cursor-pointer ${
                          currency === c
                            ? 'bg-white text-emerald-700 shadow-xs'
                            : 'text-slate-500'
                        }`}
                      >
                        {c === 'USD' ? '$ USD' : "so'm"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
