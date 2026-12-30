import React, { useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  Building2,
  CalendarPlus,
  CheckCircle2,
  Clock,
  MessageSquare,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DESTINATIONS, UZBEKISTAN_CITIES } from '../data/mockData';
import type { Agency, Inquiry, Language, Tour } from '../types';
import { addDaysToToday, formatShortDate, isTourExpired } from '../utils/helpers';

interface AgencyCabinetProps {
  agencies: Agency[];
  activeAgencyId: string;
  setActiveAgencyId: (id: string) => void;
  tours: Tour[];
  inquiries: Inquiry[];
  lang: Language;
  onAddTour: (tour: Omit<Tour, 'id' | 'createdAt'>) => void;
  onRenewTour: (tourId: string) => void;
  onDeleteTour: (tourId: string) => void;
  onReplyInquiry: (inquiryId: string, reply: string, confirm?: boolean) => void;
  onRegisterAgency: (data: {
    name: string;
    city: string;
    phone: string;
    telegram: string;
    licenseNumber: string;
    licenseFileName: string;
    descriptionUz: string;
  }) => void;
  t: Record<string, string>;
}

export const AgencyCabinet: React.FC<AgencyCabinetProps> = ({
  agencies,
  activeAgencyId,
  setActiveAgencyId,
  tours,
  inquiries,
  lang,
  onAddTour,
  onRenewTour,
  onDeleteTour,
  onReplyInquiry,
  onRegisterAgency,
  t,
}) => {
  const [tab, setTab] = useState<'tours' | 'inquiries'>('tours');
  const [showAddTour, setShowAddTour] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // New Tour form state
  const [titleUz, setTitleUz] = useState('');
  const [departureCity, setDepartureCity] = useState(UZBEKISTAN_CITIES[0]);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [category, setCategory] = useState<Tour['category']>('city');
  const [priceUSD, setPriceUSD] = useState(550);
  const [durationDays, setDurationDays] = useState(5);
  const [validUntil, setValidUntil] = useState(addDaysToToday(20));
  const [includedText, setIncludedText] = useState('Aviachipta, 4★ mehmonxona, Nonushta, Transfer');
  const [excludedText, setExcludedText] = useState('Tushlik va kechki ovqat, Shaxsiy xarajatlar');

  // Register Agency form state
  const [regName, setRegName] = useState('');
  const [regCity, setRegCity] = useState(UZBEKISTAN_CITIES[0]);
  const [regPhone, setRegPhone] = useState('+998 ');
  const [regTelegram, setRegTelegram] = useState('@');
  const [regLicenseNum, setRegLicenseNum] = useState('UZ-TOUR-');
  const [regLicenseFile, setRegLicenseFile] = useState('turfirma_litsenziya.pdf');
  const [regDesc, setRegDesc] = useState('');

  const activeAgency = agencies.find((a) => a.id === activeAgencyId) || agencies[0];
  const agencyTours = tours.filter((tr) => tr.agencyId === activeAgency.id);
  const agencyInquiries = inquiries.filter((inq) => inq.agencyId === activeAgency.id);

  const handleCreateTour = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleUz.trim()) return;
    const incArr = includedText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const excArr = excludedText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddTour({
      agencyId: activeAgency.id,
      title: { uz: titleUz.trim(), ru: titleUz.trim(), en: titleUz.trim() },
      departureCity,
      destination,
      category,
      priceUSD: Number(priceUSD),
      durationDays: Number(durationDays),
      validUntil,
      included: { uz: incArr, ru: incArr, en: incArr },
      excluded: { uz: excArr, ru: excArr, en: excArr },
      highlights: {
        uz: [destination, `${durationDays} kun`],
        ru: [destination, `${durationDays} дней`],
        en: [destination, `${durationDays} days`],
      },
      imageUrl:
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
      seatsLeft: 8,
    });
    setShowAddTour(false);
    setTitleUz('');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) return;
    onRegisterAgency({
      name: regName.trim(),
      city: regCity,
      phone: regPhone.trim(),
      telegram: regTelegram.trim(),
      licenseNumber: regLicenseNum.trim(),
      licenseFileName: regLicenseFile,
      descriptionUz: regDesc.trim() || `${regCity} shahridagi ishonchli turfirma.`,
    });
    setShowRegister(false);
    setRegName('');
    setRegDesc('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6 animate-fadeIn">
      {/* Top Bar: Switch Agency or Register New */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.agencySwitchLabel}
            </span>
            <select
              value={activeAgency.id}
              onChange={(e) => setActiveAgencyId(e.target.value)}
              className="font-display text-sm sm:text-base font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
            >
              {agencies.map((ag) => (
                <option key={ag.id} value={ag.id}>
                  {ag.name} ({ag.status.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowRegister(true)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {t.agencyRegisterNew}
          </button>
          <button
            onClick={() => setShowAddTour(true)}
            disabled={activeAgency.status !== 'approved'}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{t.addTourBtn}</span>
          </button>
        </div>
      </div>

      {/* Status Banner */}
      {activeAgency.status === 'pending' && (
        <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
          <Clock className="h-5 w-5 text-amber-600 shrink-0" />
          <span>{t.agencyPendingBanner}</span>
        </div>
      )}
      {activeAgency.status === 'rejected' && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-900">
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
          <span>{t.agencyRejectedBanner}</span>
        </div>
      )}
      {activeAgency.status === 'approved' && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm font-medium text-emerald-900">
          <BadgeCheck className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{t.agencyApprovedBanner}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setTab('tours')}
          className={`px-4 py-2.5 text-sm font-bold border-b-2 transition cursor-pointer ${
            tab === 'tours'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          {t.agencyToursTab} ({agencyTours.length})
        </button>
        <button
          onClick={() => setTab('inquiries')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold border-b-2 transition cursor-pointer ${
            tab === 'inquiries'
              ? 'border-teal-600 text-teal-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          <span>
            {t.agencyInquiriesTab} ({agencyInquiries.length})
          </span>
        </button>
      </div>

      {/* Tours List */}
      {tab === 'tours' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {agencyTours.map((tour) => {
            const expired = isTourExpired(tour.validUntil);
            return (
              <div
                key={tour.id}
                className={`rounded-2xl border bg-white p-4 shadow-xs flex flex-col justify-between ${
                  expired ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-500">
                      {tour.departureCity} → {tour.destination}
                    </span>
                    {expired ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        {t.expiredBadge}
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                        {tour.validUntil}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display font-bold text-slate-900">
                    {tour.title[lang]}
                  </h3>
                  <div className="mt-2 font-display text-xl font-extrabold text-teal-700">
                    ${tour.priceUSD}{' '}
                    <span className="text-xs font-medium text-slate-500">
                      / {tour.durationDays}d
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  {expired ? (
                    <button
                      onClick={() => onRenewTour(tour.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-white hover:bg-amber-600 transition cursor-pointer"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      {t.renewTourBtn}
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">
                      {tour.seatsLeft} {t.seatsLeft}
                    </span>
                  )}

                  <button
                    onClick={() => onDeleteTour(tour.id)}
                    className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inquiries List */}
      {tab === 'inquiries' && (
        <div className="space-y-4">
          {agencyInquiries.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              {t.noInquiriesYet}
            </div>
          ) : (
            agencyInquiries.map((inq) => {
              const tour = tours.find((tr) => tr.id === inq.tourId);
              return (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-display font-bold text-slate-900">
                        {inq.touristName} · <span className="text-teal-700">{inq.touristPhone}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {tour?.title[lang]} · {inq.travelersCount} pax · {inq.preferredDate} ·{' '}
                        {formatShortDate(inq.createdAt)}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                        inq.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : inq.status === 'replied'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inq.status === 'confirmed'
                        ? t.statusConfirmed
                        : inq.status === 'replied'
                        ? t.statusReplied
                        : t.statusPending}
                    </span>
                  </div>

                  {inq.message && (
                    <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                      “{inq.message}”
                    </p>
                  )}

                  {inq.agencyReply && (
                    <div className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900 border border-teal-100">
                      <span className="font-bold">{t.agencyReplyLabel}: </span>
                      {inq.agencyReply}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder={t.replyPlaceholder}
                      value={replyDrafts[inq.id] ?? ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))
                      }
                      className="flex-1 min-w-[220px] rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        const text = replyDrafts[inq.id]?.trim();
                        if (!text) return;
                        onReplyInquiry(inq.id, text, false);
                        setReplyDrafts((prev) => ({ ...prev, [inq.id]: '' }));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {t.sendReplyBtn}
                    </button>
                    {inq.status !== 'confirmed' && (
                      <button
                        onClick={() =>
                          onReplyInquiry(
                            inq.id,
                            inq.agencyReply || 'Bron tasdiqlandi! Siz bilan bog‘lanamiz.',
                            true
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.confirmBookingBtn}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Add Tour Modal */}
      {showAddTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-slate-900">{t.addTourBtn}</h3>
              <button
                onClick={() => setShowAddTour(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateTour} className="mt-4 space-y-3">
              <input
                type="text"
                required
                placeholder="Tur nomi (masalan: Istanbul 5 kun)"
                value={titleUz}
                onChange={(e) => setTitleUz(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {UZBEKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">USD ($)</label>
                  <input
                    type="number"
                    min={50}
                    value={priceUSD}
                    onChange={(e) => setPriceUSD(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Kun</label>
                  <input
                    type="number"
                    min={1}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Muddat</label>
                  <input
                    type="date"
                    value={validUntil}
                    onChange={(e) => setValidUntil(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-2 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  {t.filterCategory}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Tour['category'])}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="city">{t.catCity}</option>
                  <option value="beach">{t.catBeach}</option>
                  <option value="pilgrimage">{t.catPilgrimage}</option>
                  <option value="domestic">{t.catDomestic}</option>
                  <option value="mountains">{t.catMountains}</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-emerald-700 mb-1">
                  {t.includedTitle} (vergul bilan)
                </label>
                <input
                  type="text"
                  value={includedText}
                  onChange={(e) => setIncludedText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-rose-600 mb-1">
                  {t.excludedTitle} (vergul bilan)
                </label>
                <input
                  type="text"
                  value={excludedText}
                  onChange={(e) => setExcludedText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-teal-600 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition cursor-pointer"
              >
                {t.addTourBtn}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Register New Agency Modal */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {t.agencyRegisterNew}
              </h3>
              <button
                onClick={() => setShowRegister(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleRegisterSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                required
                placeholder="Turfirma nomi (masalan: Rishton Travel)"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {UZBEKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="+998 90 ..."
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Telegram (@...)"
                  value={regTelegram}
                  onChange={(e) => setRegTelegram(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Litsenziya raqami"
                  value={regLicenseNum}
                  onChange={(e) => setRegLicenseNum(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center justify-between rounded-xl border border-dashed border-teal-300 bg-teal-50/50 px-3.5 py-2.5 text-xs font-semibold text-teal-800 cursor-pointer">
                <span className="inline-flex items-center gap-2">
                  <Upload className="h-4 w-4 text-teal-600" />
                  {regLicenseFile}
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setRegLicenseFile(f.name);
                  }}
                />
                <span className="underline">PDF/JPG</span>
              </label>
              <textarea
                rows={2}
                placeholder="Firma haqida qisqacha tavsif"
                value={regDesc}
                onChange={(e) => setRegDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-teal-600 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition cursor-pointer"
              >
                {t.submitInquiry}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
