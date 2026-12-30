import React, { useState } from 'react';
import { Building2, Eye, EyeOff, Lock, Mail, User, X } from 'lucide-react';
import { UZBEKISTAN_CITIES } from '../data/mockData';
import type { UserAccount } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  users: UserAccount[];
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
  onRegisterSuccess: (data: {
    role: 'tourist' | 'agency';
    name: string;
    email: string;
    password: string;
    phone: string;
    city?: string;
    licenseNumber?: string;
    telegram?: string;
  }) => void;
  t: Record<string, string>;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  users,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
  t,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [accountRole, setAccountRole] = useState<'tourist' | 'agency'>('tourist');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Extra fields for Agency registration
  const [city, setCity] = useState(UZBEKISTAN_CITIES[0]);
  const [licenseNumber, setLicenseNumber] = useState('UZ-T-');
  const [telegram, setTelegram] = useState('@');

  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanEmail = email.trim().toLowerCase();

    if (mode === 'login') {
      const found = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password
      );
      if (!found) {
        setError(t.authInvalidCreds);
        return;
      }
      onLoginSuccess(found);
      onClose();
      return;
    }

    // Register validation
    if (password.length < 6) {
      setError(t.authPassShort);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.authPassMismatch);
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      setError(t.authEmailExists);
      return;
    }

    onRegisterSuccess({
      role: accountRole,
      name: name.trim(),
      email: cleanEmail,
      password,
      phone: phone.trim(),
      city: accountRole === 'agency' ? city : undefined,
      licenseNumber: accountRole === 'agency' ? licenseNumber.trim() : undefined,
      telegram: accountRole === 'agency' ? telegram.trim() : undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-md rounded-3xl border border-emerald-200/30 bg-white p-6 sm:p-7 shadow-2xl animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900">
            {mode === 'login' ? t.authTitleLogin : t.authTitleRegister}
          </h2>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'login' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.authLoginBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              mode === 'register' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.authRegisterBtn}
          </button>
        </div>

        {/* Role Selector (for Register) */}
        {mode === 'register' && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setAccountRole('tourist')}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                accountRole === 'tourist'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              {t.authAsTourist}
            </button>
            <button
              type="button"
              onClick={() => setAccountRole('agency')}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition cursor-pointer ${
                accountRole === 'agency'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              {t.authAsAgency}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {accountRole === 'agency' ? t.authAgencyName : t.yourName} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={accountRole === 'agency' ? 'Silk Road Travel' : 'Azizbek Rahimov'}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {accountRole === 'agency' && (
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.authCity}
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    >
                      {UZBEKISTAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.authLicenseNum} *
                    </label>
                    <input
                      type="text"
                      required
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className={accountRole === 'agency' ? 'grid grid-cols-2 gap-2.5' : ''}>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {t.yourPhone} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>
                {accountRole === 'agency' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Telegram
                    </label>
                    <input
                      type="text"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.authEmail} *
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full rounded-xl border border-slate-200 pl-10 pr-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Password with Eye Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {t.authPassword} *
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 pl-3.5 pr-11 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t.authHidePassword : t.authShowPassword}
                title={showPassword ? t.authHidePassword : t.authShowPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password with Eye Toggle (Register only) */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {t.authConfirmPassword} *
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 pl-3.5 pr-11 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? t.authHidePassword : t.authShowPassword}
                  title={showConfirmPassword ? t.authHidePassword : t.authShowPassword}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 hover:from-emerald-700 hover:to-teal-800 transition cursor-pointer"
          >
            {mode === 'login' ? t.authLoginBtn : t.authRegisterBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
