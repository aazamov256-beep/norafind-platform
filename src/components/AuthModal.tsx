import React, { useState } from 'react';
import { ArrowLeft, Building2, CheckCircle2, Eye, EyeOff, Lock, Mail, RefreshCw, User, X } from 'lucide-react';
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

async function sendOtpEmail(toEmail: string, toName: string, otpCode: string): Promise<'sent' | 'demo'> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_f13icij';
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_mf91lw9';
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'f-sypex41Cbv0x-L4';

  if (!serviceId || !templateId || !publicKey) {
    return 'demo';
  }

  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          to_email: toEmail,
          to_name: toName,
          otp_code: otpCode,
          app_name: 'NORAFIND',
        },
      }),
    });
    return res.ok ? 'sent' : 'demo';
  } catch {
    return 'demo';
  }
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

  // Email OTP state
  const [otpStep, setOtpStep] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpMode, setOtpMode] = useState<'sent' | 'demo'>('demo');
  const [sendingOtp, setSendingOtp] = useState(false);

  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const generateAndSendOtp = async (cleanEmail: string) => {
    setSendingOtp(true);
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    const result = await sendOtpEmail(cleanEmail, name.trim() || 'Foydalanuvchi', code);
    setOtpMode(result);
    setSendingOtp(false);
    setOtpStep(true);
    setOtpInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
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

    // Register Step 1 validation -> send OTP
    if (!otpStep) {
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
      await generateAndSendOtp(cleanEmail);
      return;
    }

    // Register Step 2: Verify OTP
    if (otpInput.trim() !== generatedOtp) {
      setError(t.authOtpInvalid);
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
    setOtpStep(false);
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
            {otpStep ? <CheckCircle2 className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>
          <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900">
            {otpStep
              ? t.authOtpTitle
              : mode === 'login'
              ? t.authTitleLogin
              : t.authTitleRegister}
          </h2>
        </div>

        {/* Mode Switcher */}
        {!otpStep && (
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
        )}

        {/* Role Selector (for Register Step 1) */}
        {mode === 'register' && !otpStep && (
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
          {otpStep ? (
            <div className="space-y-3">
              <p className="text-center text-xs text-slate-600">
                {t.authOtpSentTo}{' '}
                <span className="font-bold text-slate-900">{email.trim().toLowerCase()}</span>
              </p>

              {otpMode === 'demo' && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-center text-xs text-amber-900">
                  {t.authOtpDemoHint}{' '}
                  <span className="font-mono text-sm font-extrabold tracking-widest text-emerald-800">
                    {generatedOtp}
                  </span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {t.authOtpLabel} *
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-center font-mono text-lg font-extrabold tracking-[0.35em] focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setOtpStep(false);
                    setError(null);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {t.authOtpBack}
                </button>
                <button
                  type="button"
                  disabled={sendingOtp}
                  onClick={() => generateAndSendOtp(email.trim().toLowerCase())}
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${sendingOtp ? 'animate-spin' : ''}`} />
                  {t.authOtpResend}
                </button>
              </div>
            </div>
          ) : (
            <>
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
                      placeholder={
                        accountRole === 'agency' ? 'Silk Road Travel' : 'Azizbek Rahimov'
                      }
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
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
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

              {/* Confirm Password with Eye Toggle */}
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
                      aria-label={
                        showConfirmPassword ? t.authHidePassword : t.authShowPassword
                      }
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
            </>
          )}

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={sendingOtp}
            className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 hover:from-emerald-700 hover:to-teal-800 disabled:opacity-60 transition cursor-pointer"
          >
            {otpStep
              ? t.authOtpVerifyBtn
              : mode === 'login'
              ? t.authLoginBtn
              : t.authRegisterBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
