import React from 'react';
import { CheckCircle2, Clock, MessageSquare, Star, X } from 'lucide-react';
import type { Agency, Inquiry, Language, Tour } from '../types';
import { formatShortDate } from '../utils/helpers';

interface MyInquiriesModalProps {
  isOpen: boolean;
  inquiries: Inquiry[];
  tours: Tour[];
  agencies: Agency[];
  lang: Language;
  onClose: () => void;
  onOpenAgencyForReview: (agency: Agency) => void;
  t: Record<string, string>;
}

export const MyInquiriesModal: React.FC<MyInquiriesModalProps> = ({
  isOpen,
  inquiries,
  tours,
  agencies,
  lang,
  onClose,
  onOpenAgencyForReview,
  t,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-2xl rounded-3xl bg-white p-5 sm:p-7 shadow-2xl animate-fadeIn">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {t.navMyInquiries}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 max-h-[65vh] overflow-y-auto">
          {inquiries.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">{t.noInquiriesYet}</div>
          ) : (
            inquiries.map((inq) => {
              const tour = tours.find((tr) => tr.id === inq.tourId);
              const agency = agencies.find((ag) => ag.id === inq.agencyId);

              return (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-slate-200 p-4 space-y-3 bg-slate-50/40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-display font-bold text-slate-900">
                        {tour ? tour.title[lang] : 'Tour'}
                      </div>
                      <div className="text-xs text-slate-500">
                        {agency?.name} · {inq.travelersCount} pax · {formatShortDate(inq.createdAt)}
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        inq.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : inq.status === 'replied'
                          ? 'bg-teal-100 text-teal-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {inq.status === 'pending' ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {inq.status === 'confirmed'
                        ? t.statusConfirmed
                        : inq.status === 'replied'
                        ? t.statusReplied
                        : t.statusPending}
                    </span>
                  </div>

                  {inq.message && (
                    <p className="text-xs text-slate-600 bg-white rounded-xl p-2.5 border border-slate-100">
                      “{inq.message}”
                    </p>
                  )}

                  {inq.agencyReply && (
                    <div className="rounded-xl bg-teal-50 border border-teal-200/70 p-3 text-xs text-teal-900">
                      <span className="font-bold">{t.agencyReplyLabel}: </span>
                      {inq.agencyReply}
                    </div>
                  )}

                  {agency && (
                    <div className="flex justify-end">
                      <button
                        onClick={() => {
                          onClose();
                          onOpenAgencyForReview(agency);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 transition cursor-pointer"
                      >
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                        {t.writeReview}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
