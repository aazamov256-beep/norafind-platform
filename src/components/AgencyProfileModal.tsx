import React, { useState } from 'react';
import {
  BadgeCheck,
  FileCheck2,
  Flag,
  Lock,
  MapPin,
  MessageSquarePlus,
  Phone,
  Send,
  Star,
  X,
} from 'lucide-react';
import type { Agency, Inquiry, Language, Review, Tour } from '../types';

interface AgencyProfileModalProps {
  agency: Agency | null;
  tours: Tour[];
  reviews: Review[];
  userInquiriesForAgency: Inquiry[];
  lang: Language;
  onClose: () => void;
  onSelectTour: (tour: Tour) => void;
  onAddReview: (data: {
    agencyId: string;
    tourId: string;
    inquiryId: string;
    authorName: string;
    rating: number;
    comment: string;
  }) => void;
  onAddComplaint: (data: {
    agencyId: string;
    authorName: string;
    reason: string;
    details: string;
  }) => void;
  t: Record<string, string>;
}

export const AgencyProfileModal: React.FC<AgencyProfileModalProps> = ({
  agency,
  tours,
  reviews,
  userInquiriesForAgency,
  lang,
  onClose,
  onSelectTour,
  onAddReview,
  onAddComplaint,
  t,
}) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showComplaint, setShowComplaint] = useState(false);
  const [cmpReason, setCmpReason] = useState('');
  const [cmpDetails, setCmpDetails] = useState('');
  const [cmpAuthor, setCmpAuthor] = useState('');
  const [cmpSent, setCmpSent] = useState(false);

  if (!agency) return null;

  const canReview = userInquiriesForAgency.length > 0;
  const visibleReviews = reviews.filter(
    (r) => r.agencyId === agency.id && r.status === 'published'
  );

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canReview || !comment.trim()) return;
    const latestInq = userInquiriesForAgency[0];
    onAddReview({
      agencyId: agency.id,
      tourId: latestInq.tourId,
      inquiryId: latestInq.id,
      authorName: latestInq.touristName,
      rating,
      comment: comment.trim(),
    });
    setComment('');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cmpReason.trim() || !cmpDetails.trim()) return;
    onAddComplaint({
      agencyId: agency.id,
      authorName: cmpAuthor.trim() || 'Turist',
      reason: cmpReason.trim(),
      details: cmpDetails.trim(),
    });
    setCmpSent(true);
    setCmpReason('');
    setCmpDetails('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 backdrop-blur-xs overflow-y-auto">
      <div className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md hover:bg-white transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className={`bg-gradient-to-r ${agency.accentColor} p-6 sm:p-8 text-white`}>
          <div className="flex flex-wrap items-start justify-between gap-4 pr-10">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                <BadgeCheck className="h-4 w-4" />
                <span>{t.verifiedLicense}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold">
                {agency.name}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/90">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {agency.city}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {agency.phone}
                </span>
                <span>Telegram: {agency.telegram}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white/15 px-4 py-2.5 text-center backdrop-blur-md">
              <div className="flex items-center justify-center gap-1 font-display text-2xl font-extrabold">
                <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
                <span>{agency.rating > 0 ? agency.rating.toFixed(1) : 'New'}</span>
              </div>
              <div className="text-[11px] text-white/80">
                {visibleReviews.length} {t.reviewsTitle.toLowerCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7 max-h-[65vh] overflow-y-auto">
          {/* Description + License Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 space-y-3">
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {agency.description[lang]}
              </p>
              <button
                onClick={() => {
                  setShowComplaint(!showComplaint);
                  setCmpSent(false);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{t.reportAgency}</span>
              </button>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2">
              <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-emerald-800">
                <FileCheck2 className="h-4 w-4 text-emerald-600" />
                <span>{t.licenseInfo}</span>
              </div>
              <div className="text-sm font-bold text-slate-900">{agency.licenseNumber}</div>
              <div className="text-xs text-slate-600">
                {t.licenseDate}: {agency.licenseIssuedAt}
              </div>
              <div className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-mono text-slate-600 border border-emerald-200/70 truncate">
                {agency.licenseFileName}
              </div>
            </div>
          </div>

          {/* Complaint Form */}
          {showComplaint && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 animate-fadeIn">
              {cmpSent ? (
                <p className="text-sm font-semibold text-emerald-700">{t.reportSuccess}</p>
              ) : (
                <form onSubmit={handleComplaintSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder={t.yourName}
                      value={cmpAuthor}
                      onChange={(e) => setCmpAuthor(e.target.value)}
                      className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder={t.reportReason}
                      value={cmpReason}
                      onChange={(e) => setCmpReason(e.target.value)}
                      className="rounded-xl border border-rose-200 bg-white px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder={t.reportDetails}
                    value={cmpDetails}
                    onChange={(e) => setCmpDetails(e.target.value)}
                    className="w-full rounded-xl border border-rose-200 bg-white px-3 py-2 text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition cursor-pointer"
                  >
                    {t.reportSubmit}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Agency's Active Tours */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-3">
              {t.viewTours} ({tours.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tours.map((tour) => (
                <div
                  key={tour.id}
                  onClick={() => {
                    onClose();
                    onSelectTour(tour);
                  }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 hover:border-teal-400 hover:bg-teal-50/30 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={tour.imageUrl}
                      alt={tour.title[lang]}
                      className="h-14 w-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900 truncate">
                        {tour.title[lang]}
                      </div>
                      <div className="text-xs text-slate-500">
                        {tour.departureCity} → {tour.destination} · {tour.durationDays}d
                      </div>
                    </div>
                  </div>
                  <div className="font-display text-base font-extrabold text-teal-700 shrink-0">
                    ${tour.priceUSD}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Reviews */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                {t.reviewsTitle} ({visibleReviews.length})
              </h3>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                {t.verifiedReviewsNote}
              </span>
            </div>

            {/* Write Review Box */}
            {canReview ? (
              <form
                onSubmit={handleReviewSubmit}
                className="mb-4 rounded-2xl border border-teal-200 bg-teal-50/40 p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800">
                    <MessageSquarePlus className="h-4 w-4" />
                    {t.writeReview} ({userInquiriesForAgency[0].touristName})
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.yourMessage}
                    className="flex-1 rounded-xl border border-teal-200 bg-white px-3 py-2 text-sm focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white hover:bg-teal-700 transition cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {t.reviewSubmit}
                  </button>
                </div>
              </form>
            ) : (
              <div className="mb-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
                <Lock className="h-4 w-4 text-slate-400 shrink-0" />
                <span>{t.reviewLocked}</span>
              </div>
            )}

            <div className="space-y-3">
              {visibleReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{rev.authorName}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        <BadgeCheck className="h-3 w-3" />
                        Verified
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
