import React, { useState } from 'react';
import {
  Check,
  FileCheck2,
  History,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import type { Agency, AuditLogEntry, Complaint, Inquiry, Language, Review, Tour } from '../types';
import { formatShortDate, isToday } from '../utils/helpers';
import { ConfirmModal } from './ConfirmModal';

interface AdminPanelProps {
  agencies: Agency[];
  inquiries: Inquiry[];
  tours: Tour[];
  reviews: Review[];
  complaints: Complaint[];
  auditLogs: AuditLogEntry[];
  lang: Language;
  onUpdateAgencyStatus: (agencyId: string, status: 'approved' | 'rejected') => void;
  onUpdateReviewStatus: (reviewId: string, status: 'published' | 'hidden') => void;
  onResolveComplaint: (complaintId: string) => void;
  t: Record<string, string>;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  agencies,
  inquiries,
  tours,
  reviews,
  complaints,
  auditLogs,
  lang,
  onUpdateAgencyStatus,
  onUpdateReviewStatus,
  onResolveComplaint,
  t,
}) => {
  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    message: string;
    variant: 'primary' | 'danger';
    onConfirm: () => void;
  }>({
    isOpen: false,
    message: '',
    variant: 'primary',
    onConfirm: () => {},
  });

  const pendingAgencies = agencies.filter((a) => a.status === 'pending');
  const todayInquiries = inquiries.filter((i) => isToday(i.createdAt));
  const flaggedReviews = reviews.filter((r) => r.status !== 'published');
  const openComplaints = complaints.filter((c) => c.status === 'open');

  const askConfirm = (message: string, variant: 'primary' | 'danger', onConfirm: () => void) => {
    setConfirmState({ isOpen: true, message, variant, onConfirm });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-slate-900">{t.adminTitle}</h1>
            <p className="text-xs text-slate-500">{t.brandTagline}</p>
          </div>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
            {t.adminPendingAgencies}
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {pendingAgencies.length}
          </div>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            {t.adminTodayInquiries}
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {todayInquiries.length}
          </div>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
            {t.adminModeration}
          </div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            {flaggedReviews.length + openComplaints.length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Agencies */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-amber-500" />
            <span>
              {t.adminPendingAgencies} ({pendingAgencies.length})
            </span>
          </h2>

          {pendingAgencies.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">—</p>
          ) : (
            <div className="space-y-3">
              {pendingAgencies.map((ag) => (
                <div
                  key={ag.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display font-bold text-slate-900">{ag.name}</div>
                      <div className="text-xs text-slate-500">
                        {ag.city} · {ag.phone} · {ag.telegram}
                      </div>
                    </div>
                    <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 border border-slate-200">
                      {ag.licenseNumber}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600">
                    📄 {ag.licenseFileName} ({ag.licenseIssuedAt})
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        askConfirm(
                          `${ag.name} — ${t.approveBtn}?`,
                          'primary',
                          () => onUpdateAgencyStatus(ag.id, 'approved')
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {t.approveBtn}
                    </button>
                    <button
                      onClick={() =>
                        askConfirm(
                          `${ag.name} — ${t.rejectBtn}?`,
                          'danger',
                          () => onUpdateAgencyStatus(ag.id, 'rejected')
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      {t.rejectBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Reviews & Complaints Moderation */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-rose-500" />
            <span>{t.adminModeration}</span>
          </h2>

          <div className="space-y-3">
            {reviews
              .filter((r) => r.status === 'flagged' || r.status === 'hidden')
              .map((rev) => {
                const ag = agencies.find((a) => a.id === rev.agencyId);
                return (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">
                        {rev.authorName} → {ag?.name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">“{rev.comment}”</p>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() =>
                          askConfirm(`${t.publishBtn}?`, 'primary', () =>
                            onUpdateReviewStatus(rev.id, 'published')
                          )
                        }
                        className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 cursor-pointer"
                      >
                        {t.publishBtn}
                      </button>
                      {rev.status !== 'hidden' && (
                        <button
                          onClick={() =>
                            askConfirm(`${t.hideBtn}?`, 'danger', () =>
                              onUpdateReviewStatus(rev.id, 'hidden')
                            )
                          }
                          className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-900 cursor-pointer"
                        >
                          {t.hideBtn}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

            {openComplaints.map((cmp) => {
              const ag = agencies.find((a) => a.id === cmp.agencyId);
              return (
                <div
                  key={cmp.id}
                  className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-rose-800">
                      {cmp.reason} ({ag?.name})
                    </span>
                    <span className="text-slate-500">{cmp.authorName}</span>
                  </div>
                  <p className="text-xs text-slate-700">{cmp.details}</p>
                  <button
                    onClick={() =>
                      askConfirm(`${t.resolveBtn}?`, 'primary', () =>
                        onResolveComplaint(cmp.id)
                      )
                    }
                    className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    {t.resolveBtn}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Today's Inquiries + Audit History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-teal-600" />
            <span>
              {t.adminTodayInquiries} ({todayInquiries.length})
            </span>
          </h2>
          <div className="divide-y divide-slate-100">
            {todayInquiries.map((inq) => {
              const tour = tours.find((tr) => tr.id === inq.tourId);
              const ag = agencies.find((a) => a.id === inq.agencyId);
              return (
                <div key={inq.id} className="py-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">
                      {inq.touristName} → {ag?.name}
                    </div>
                    <div className="text-slate-500">{tour?.title[lang]}</div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                    {inq.status}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <History className="h-5 w-5 text-slate-600" />
            <span>{t.adminAuditLog}</span>
          </h2>
          <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
            {auditLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-slate-900">{log.actor}: </span>
                  <span className="text-slate-700">{log.action[lang]}</span>{' '}
                  <span className="font-semibold text-teal-700">({log.target})</span>
                </div>
                <span className="text-slate-400 shrink-0">{formatShortDate(log.timestamp)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ConfirmModal
        isOpen={confirmState.isOpen}
        title={t.confirmTitle}
        message={confirmState.message}
        confirmLabel={t.confirmProceed}
        cancelLabel={t.confirmCancel}
        variant={confirmState.variant}
        onConfirm={() => {
          confirmState.onConfirm();
          setConfirmState((prev) => ({ ...prev, isOpen: false }));
        }}
        onCancel={() => setConfirmState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};
