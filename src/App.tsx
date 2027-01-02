import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Heart,
  Lock,
  MessageSquare,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AgencyCabinet } from './components/AgencyCabinet';
import { AgencyCard } from './components/AgencyCard';
import { AgencyProfileModal } from './components/AgencyProfileModal';
import { AdminPanel } from './components/AdminPanel';
import { AiAssistant } from './components/AiAssistant';
import { AuthModal } from './components/AuthModal';
import { CompareModal } from './components/CompareModal';
import { FilterSidebar } from './components/FilterSidebar';
import { HeroSearch } from './components/HeroSearch';
import { HomeSections } from './components/HomeSections';
import { InstallAppModal } from './components/InstallAppModal';
import { MyInquiriesModal } from './components/MyInquiriesModal';
import { Navbar } from './components/Navbar';
import { NewYearGarland } from './components/NewYearGarland';
import { NorafindLogo } from './components/NorafindLogo';
import { OnboardingTour } from './components/OnboardingTour';
import { TourCard } from './components/TourCard';
import { TourDetailModal } from './components/TourDetailModal';
import {
  INITIAL_AGENCIES,
  INITIAL_AUDIT_LOGS,
  INITIAL_COMPLAINTS,
  INITIAL_INQUIRIES,
  INITIAL_REVIEWS,
  INITIAL_TOURS,
} from './data/mockData';
import { TRANSLATIONS } from './i18n/translations';
import type {
  Agency,
  AuditLogEntry,
  Complaint,
  Inquiry,
  Language,
  Review,
  Tour,
  UserAccount,
  UserRole,
} from './types';
import { addDaysToToday, isTourExpired } from './utils/helpers';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  // Persisted language & currency
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('norafind_lang');
    return saved === 'uz' || saved === 'ru' || saved === 'en' ? saved : 'uz';
  });
  const [currency, setCurrency] = useState<'USD' | 'UZS'>(() => {
    const saved = localStorage.getItem('norafind_currency');
    return saved === 'UZS' ? 'UZS' : 'USD';
  });

  useEffect(() => {
    localStorage.setItem('norafind_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('norafind_currency', currency);
  }, [currency]);

  const t = TRANSLATIONS[lang];

  // Role, Admin Auth & Onboarding Tour
  const [role, setRole] = useState<UserRole>('tourist');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return !localStorage.getItem('norafind_tour_seen');
  });

  const handleCloseOnboarding = () => {
    localStorage.setItem('norafind_tour_seen', '1');
    setShowOnboarding(false);
  };

  // Auth & Users (persisted in localStorage)
  const [users, setUsers] = useState<UserAccount[]>(() =>
    loadStored('norafind_users_v2', [])
  );
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadStored('norafind_session_v2', null)
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('norafind_users_v2', JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem('norafind_session_v2', JSON.stringify(currentUser));
  }, [currentUser]);

  // Core Domain State (persisted in localStorage)
  const [agencies, setAgencies] = useState<Agency[]>(() =>
    loadStored('norafind_agencies_v2', INITIAL_AGENCIES)
  );
  const [tours, setTours] = useState<Tour[]>(() =>
    loadStored('norafind_tours_v2', INITIAL_TOURS)
  );
  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    loadStored('norafind_inquiries_v2', INITIAL_INQUIRIES)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    loadStored('norafind_reviews_v2', INITIAL_REVIEWS)
  );
  const [complaints, setComplaints] = useState<Complaint[]>(() =>
    loadStored('norafind_complaints_v2', INITIAL_COMPLAINTS)
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    loadStored('norafind_logs_v2', INITIAL_AUDIT_LOGS)
  );

  useEffect(() => {
    localStorage.setItem('norafind_agencies_v2', JSON.stringify(agencies));
  }, [agencies]);
  useEffect(() => {
    localStorage.setItem('norafind_tours_v2', JSON.stringify(tours));
  }, [tours]);
  useEffect(() => {
    localStorage.setItem('norafind_inquiries_v2', JSON.stringify(inquiries));
  }, [inquiries]);
  useEffect(() => {
    localStorage.setItem('norafind_reviews_v2', JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    localStorage.setItem('norafind_complaints_v2', JSON.stringify(complaints));
  }, [complaints]);
  useEffect(() => {
    localStorage.setItem('norafind_logs_v2', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const handleResetDemoData = () => {
    setAgencies(INITIAL_AGENCIES);
    setTours(INITIAL_TOURS);
    setInquiries(INITIAL_INQUIRIES);
    setReviews(INITIAL_REVIEWS);
    setComplaints(INITIAL_COMPLAINTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    showToast('Demo ma’lumotlar tiklandi');
  };

  const [activeAgencyId, setActiveAgencyId] = useState<string>('ag-1');

  // Search & Filter State
  const [viewMode, setViewMode] = useState<'tours' | 'agencies'>('tours');
  const [departureCity, setDepartureCity] = useState('');
  const [destination, setDestination] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [category, setCategory] = useState('all');
  const [durationFilter, setDurationFilter] = useState('any');
  const [sortBy, setSortBy] = useState('price-asc');

  // Compare, Favorites, PWA Install & Modals
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadStored('norafind_favorites_v2', [])
  );
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<Event & {
    prompt: () => Promise<void>;
  } | null>(null);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedAgency, setSelectedAgency] = useState<Agency | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('norafind_favorites_v2', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as Event & { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleToggleFavorite = (tourId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const resultsRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const addAuditLog = (actor: string, action: AuditLogEntry['action'], target: string) => {
    setAuditLogs((prev) => [
      {
        id: 'log-' + Date.now(),
        actor,
        action,
        target,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  // Approved agencies & non-expired tours from approved agencies
  const approvedAgencies = useMemo(
    () => agencies.filter((a) => a.status === 'approved'),
    [agencies]
  );

  const publicTours = useMemo(() => {
    const approvedIds = new Set(approvedAgencies.map((a) => a.id));
    return tours.filter((tr) => approvedIds.has(tr.agencyId) && !isTourExpired(tr.validUntil));
  }, [tours, approvedAgencies]);

  const filteredTours = useMemo(() => {
    const list = publicTours.filter((tr) => {
      if (departureCity && tr.departureCity !== departureCity) return false;
      if (destination && tr.destination !== destination) return false;
      if (maxBudget && tr.priceUSD > Number(maxBudget)) return false;
      if (category !== 'all' && tr.category !== category) return false;
      if (durationFilter === 'short' && tr.durationDays > 4) return false;
      if (durationFilter === 'medium' && (tr.durationDays < 5 || tr.durationDays > 7)) return false;
      if (durationFilter === 'long' && tr.durationDays < 8) return false;
      if (onlyFavorites && !favoriteIds.includes(tr.id)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
      if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
      const agA = agencies.find((ag) => ag.id === a.agencyId)?.rating ?? 0;
      const agB = agencies.find((ag) => ag.id === b.agencyId)?.rating ?? 0;
      return agB - agA;
    });
  }, [publicTours, departureCity, destination, maxBudget, category, durationFilter, sortBy, agencies, onlyFavorites, favoriteIds]);

  const filteredAgencies = useMemo(() => {
    return approvedAgencies.filter((ag) => {
      if (departureCity && ag.city !== departureCity) return false;
      return true;
    });
  }, [approvedAgencies, departureCity]);

  const handleResetFilters = () => {
    setDepartureCity('');
    setDestination('');
    setMaxBudget('');
    setCategory('all');
    setDurationFilter('any');
    setSortBy('price-asc');
  };

  const handleToggleCompare = (tourId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(tourId)) return prev.filter((id) => id !== tourId);
      if (prev.length >= 3) {
        showToast(t.compareMaxWarn);
        return prev;
      }
      return [...prev, tourId];
    });
  };

  const handleSubmitInquiry = (data: {
    tourId: string;
    agencyId: string;
    touristName: string;
    touristPhone: string;
    travelersCount: number;
    preferredDate: string;
    message: string;
  }) => {
    const newInq: Inquiry = {
      id: 'inq-' + Date.now(),
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setInquiries((prev) => [newInq, ...prev]);
    const tour = tours.find((tr) => tr.id === data.tourId);
    addAuditLog(
      data.touristName,
      { uz: "Yangi so'rov yuborildi", ru: 'Отправлена заявка', en: 'New inquiry sent' },
      tour?.title[lang] || data.tourId
    );
  };

  const handleAddReview = (data: {
    agencyId: string;
    tourId: string;
    inquiryId: string;
    authorName: string;
    rating: number;
    comment: string;
  }) => {
    const newRev: Review = {
      id: 'rev-' + Date.now(),
      ...data,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'published',
    };
    setReviews((prev) => [newRev, ...prev]);
    // Update agency rating
    setAgencies((prev) =>
      prev.map((ag) => {
        if (ag.id !== data.agencyId) return ag;
        const count = ag.reviewCount + 1;
        const nextRating = (ag.rating * ag.reviewCount + data.rating) / count;
        return { ...ag, reviewCount: count, rating: Number(nextRating.toFixed(1)) };
      })
    );
    showToast('Rahmat! Sharhingiz joylandi.');
  };

  const handleAddComplaint = (data: {
    agencyId: string;
    authorName: string;
    reason: string;
    details: string;
  }) => {
    setComplaints((prev) => [
      {
        id: 'cmp-' + Date.now(),
        ...data,
        status: 'open',
        createdAt: new Date().toISOString().split('T')[0],
      },
      ...prev,
    ]);
    const ag = agencies.find((a) => a.id === data.agencyId);
    addAuditLog(
      data.authorName,
      { uz: 'Shikoyat yuborildi', ru: 'Подана жалоба', en: 'Complaint submitted' },
      ag?.name || data.agencyId
    );
  };

  // Agency Actions
  const handleAddTour = (tourData: Omit<Tour, 'id' | 'createdAt'>) => {
    const newTour: Tour = {
      ...tourData,
      id: 'tour-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTours((prev) => [newTour, ...prev]);
    const ag = agencies.find((a) => a.id === tourData.agencyId);
    addAuditLog(
      ag?.name || 'Agency',
      { uz: "Yangi tur qo'shildi", ru: 'Добавлен новый тур', en: 'New tour added' },
      tourData.title[lang]
    );
  };

  const handleRenewTour = (tourId: string) => {
    const nextDate = addDaysToToday(14);
    setTours((prev) =>
      prev.map((tr) => (tr.id === tourId ? { ...tr, validUntil: nextDate, seatsLeft: 8 } : tr))
    );
    const tour = tours.find((tr) => tr.id === tourId);
    addAuditLog(
      'Agency',
      { uz: 'Tur muddati uzaytirildi', ru: 'Тур продлен', en: 'Tour validity extended' },
      tour?.title[lang] || tourId
    );
  };

  const handleDeleteTour = (tourId: string) => {
    setTours((prev) => prev.filter((tr) => tr.id !== tourId));
  };

  const handleReplyInquiry = (inquiryId: string, reply: string, confirm?: boolean) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === inquiryId
          ? {
              ...inq,
              agencyReply: reply,
              status: confirm ? 'confirmed' : 'replied',
              repliedAt: new Date().toISOString(),
            }
          : inq
      )
    );
  };

  const handleRegisterAgency = (data: {
    name: string;
    city: string;
    phone: string;
    telegram: string;
    licenseNumber: string;
    licenseFileName: string;
    descriptionUz: string;
  }) => {
    const newId = 'ag-' + Date.now();
    const newAg: Agency = {
      id: newId,
      name: data.name,
      city: data.city,
      description: {
        uz: data.descriptionUz,
        ru: data.descriptionUz,
        en: data.descriptionUz,
      },
      licenseNumber: data.licenseNumber,
      licenseIssuedAt: new Date().toISOString().split('T')[0],
      licenseFileName: data.licenseFileName,
      status: 'pending',
      rating: 0,
      reviewCount: 0,
      foundedYear: 2026,
      phone: data.phone,
      telegram: data.telegram,
      accentColor: 'from-teal-600 to-cyan-600',
    };
    setAgencies((prev) => [newAg, ...prev]);
    setActiveAgencyId(newId);
    addAuditLog(
      data.name,
      { uz: "Yangi firma ro'yxatdan o'tdi", ru: 'Зарегистрировано агентство', en: 'New agency registered' },
      data.name
    );
  };

  // Admin Actions
  const handleUpdateAgencyStatus = (agencyId: string, status: 'approved' | 'rejected') => {
    setAgencies((prev) => prev.map((a) => (a.id === agencyId ? { ...a, status } : a)));
    const ag = agencies.find((a) => a.id === agencyId);
    addAuditLog(
      'Admin',
      status === 'approved'
        ? { uz: 'Turfirma tasdiqlandi', ru: 'Агентство одобрено', en: 'Agency approved' }
        : { uz: 'Turfirma rad etildi', ru: 'Агентство отклонено', en: 'Agency rejected' },
      ag?.name || agencyId
    );
  };

  const handleUpdateReviewStatus = (reviewId: string, status: 'published' | 'hidden') => {
    setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status } : r)));
    addAuditLog(
      'Admin',
      status === 'published'
        ? { uz: 'Sharh tiklandi', ru: 'Отзыв восстановлен', en: 'Review restored' }
        : { uz: 'Sharh yashirildi', ru: 'Отзыв скрыт', en: 'Review hidden' },
      reviewId
    );
  };

  const handleResolveComplaint = (complaintId: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status: 'resolved' } : c))
    );
    addAuditLog(
      'Admin',
      { uz: 'Shikoyat hal qilindi', ru: 'Жалоба решена', en: 'Complaint resolved' },
      complaintId
    );
  };

  const pendingAdminCount =
    agencies.filter((a) => a.status === 'pending').length +
    reviews.filter((r) => r.status === 'flagged').length +
    complaints.filter((c) => c.status === 'open').length;

  const comparedTours = useMemo(
    () => publicTours.filter((tr) => compareIds.includes(tr.id)),
    [publicTours, compareIds]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NewYearGarland lang={lang} />
      <Navbar
        lang={lang}
        setLang={setLang}
        currency={currency}
        setCurrency={setCurrency}
        role={role}
        setRole={setRole}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          setRole('tourist');
          showToast(t.authLogoutBtn);
        }}
        onOpenInstall={() => setInstallModalOpen(true)}
        compareCount={compareIds.length}
        inquiriesCount={inquiries.length}
        pendingAdminCount={pendingAdminCount}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenMyInquiries={() => setInquiriesOpen(true)}
        onReplayTour={() => setShowOnboarding(true)}
        t={t}
      />

      {/* Main Content by Role */}
      <main className="flex-1">
        {role === 'tourist' && (
          <>
            <HeroSearch
              departureCity={departureCity}
              setDepartureCity={setDepartureCity}
              destination={destination}
              setDestination={setDestination}
              maxBudget={maxBudget}
              setMaxBudget={setMaxBudget}
              stats={{
                agenciesCount: approvedAgencies.length,
                toursCount: publicTours.length,
                reviewsCount: reviews.filter((r) => r.status === 'published').length,
              }}
              onSearchClick={() =>
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              t={t}
            />

            <section
              ref={resultsRef}
              className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                {/* Left Filters */}
                <div className="lg:col-span-1 lg:sticky lg:top-20">
                  <FilterSidebar
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    category={category}
                    setCategory={setCategory}
                    durationFilter={durationFilter}
                    setDurationFilter={setDurationFilter}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    onReset={handleResetFilters}
                    t={t}
                  />
                </div>

                {/* Right Results */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-sm sm:text-base font-bold text-slate-800">
                      {viewMode === 'tours' ? filteredTours.length : filteredAgencies.length}{' '}
                      {t.resultsFound}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {viewMode === 'tours' && (
                        <button
                          onClick={() => setOnlyFavorites((prev) => !prev)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border transition cursor-pointer ${
                            onlyFavorites
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              onlyFavorites ? 'fill-white text-white' : 'text-rose-500'
                            }`}
                          />
                          <span>
                            {lang === 'ru' ? 'Избранное' : lang === 'en' ? 'Favorites' : 'Sevimlilar'} (
                            {favoriteIds.length})
                          </span>
                        </button>
                      )}
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/60">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>{t.expiredHiddenNote}</span>
                      </div>
                    </div>
                  </div>

                  {viewMode === 'tours' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                      {filteredTours.map((tour) => {
                        const ag = agencies.find((a) => a.id === tour.agencyId)!;
                        return (
                          <TourCard
                            key={tour.id}
                            tour={tour}
                            agency={ag}
                            lang={lang}
                            currency={currency}
                            isCompared={compareIds.includes(tour.id)}
                            isFavorite={favoriteIds.includes(tour.id)}
                            onToggleCompare={handleToggleCompare}
                            onToggleFavorite={handleToggleFavorite}
                            onOpenTour={setSelectedTour}
                            onOpenAgency={setSelectedAgency}
                            t={t}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {filteredAgencies.map((ag) => (
                        <AgencyCard
                          key={ag.id}
                          agency={ag}
                          activeToursCount={
                            publicTours.filter((tr) => tr.agencyId === ag.id).length
                          }
                          lang={lang}
                          onOpenAgency={setSelectedAgency}
                          t={t}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            <HomeSections
              lang={lang}
              onSelectDestination={(dest) => {
                setDestination(dest);
                setViewMode('tours');
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onSubmitConsultation={(data) => {
                addAuditLog(
                  data.name,
                  {
                    uz: 'Bepul maslahat so‘rovi',
                    ru: 'Запрос на консультацию',
                    en: 'Consultation request',
                  },
                  data.phone
                );
              }}
            />
          </>
        )}

        {role === 'agency' && (
          <AgencyCabinet
            agencies={agencies}
            activeAgencyId={activeAgencyId}
            setActiveAgencyId={setActiveAgencyId}
            tours={tours}
            inquiries={inquiries}
            lang={lang}
            onAddTour={handleAddTour}
            onRenewTour={handleRenewTour}
            onDeleteTour={handleDeleteTour}
            onReplyInquiry={handleReplyInquiry}
            onRegisterAgency={handleRegisterAgency}
            t={t}
          />
        )}

        {role === 'admin' && !adminUnlocked && (
          <div className="mx-auto max-w-md px-4 py-16 animate-fadeIn">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-emerald-400">
                <Lock className="h-6 w-6" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                {t.adminTitle}
              </h2>
              <p className="text-xs text-slate-500">
                Demo PIN: <span className="font-mono font-bold text-slate-800">2026</span>
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminPinInput.trim() === '2026') {
                    setAdminUnlocked(true);
                    setAdminPinError(false);
                    setAdminPinInput('');
                  } else {
                    setAdminPinError(true);
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="password"
                  value={adminPinInput}
                  onChange={(e) => setAdminPinInput(e.target.value)}
                  placeholder="PIN (2026)"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-bold tracking-widest focus:border-teal-500 focus:outline-none"
                />
                {adminPinError && (
                  <p className="text-xs font-semibold text-rose-600">PIN noto‘g‘ri (2026)</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white hover:bg-teal-700 transition cursor-pointer"
                >
                  Kirish
                </button>
              </form>
            </div>
          </div>
        )}

        {role === 'admin' && adminUnlocked && (
          <AdminPanel
            agencies={agencies}
            inquiries={inquiries}
            tours={tours}
            reviews={reviews}
            complaints={complaints}
            auditLogs={auditLogs}
            lang={lang}
            onUpdateAgencyStatus={handleUpdateAgencyStatus}
            onUpdateReviewStatus={handleUpdateReviewStatus}
            onResolveComplaint={handleResolveComplaint}
            t={t}
          />
        )}
      </main>

      {/* Floating Compare Bar */}
      {role === 'tourist' && compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 w-[92%] max-w-xl rounded-2xl border border-teal-500/30 bg-slate-900/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md animate-fadeIn">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Scale className="h-5 w-5 text-teal-400 shrink-0" />
              <span className="text-xs sm:text-sm font-bold">
                {compareIds.length} / 3 {t.compareAdded}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCompareIds([])}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                {t.compareClear}
              </button>
              <button
                onClick={() => setCompareOpen(true)}
                className="rounded-xl bg-teal-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-teal-400 transition cursor-pointer"
              >
                {t.compareOpen}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl animate-fadeIn">
          <span>{toastMsg}</span>
          <button onClick={() => setToastMsg(null)} className="text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Modals */}
      <TourDetailModal
        tour={selectedTour}
        agency={selectedTour ? agencies.find((a) => a.id === selectedTour.agencyId) || null : null}
        lang={lang}
        currency={currency}
        onClose={() => setSelectedTour(null)}
        onOpenAgency={setSelectedAgency}
        onSubmitInquiry={handleSubmitInquiry}
        t={t}
      />

      <AgencyProfileModal
        agency={selectedAgency}
        tours={
          selectedAgency
            ? publicTours.filter((tr) => tr.agencyId === selectedAgency.id)
            : []
        }
        reviews={reviews}
        userInquiriesForAgency={
          selectedAgency
            ? inquiries.filter((i) => i.agencyId === selectedAgency.id)
            : []
        }
        lang={lang}
        onClose={() => setSelectedAgency(null)}
        onSelectTour={setSelectedTour}
        onAddReview={handleAddReview}
        onAddComplaint={handleAddComplaint}
        t={t}
      />

      <CompareModal
        isOpen={compareOpen}
        tours={comparedTours}
        agencies={agencies}
        lang={lang}
        currency={currency}
        onClose={() => setCompareOpen(false)}
        onRemoveTour={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onSelectTour={setSelectedTour}
        t={t}
      />

      <MyInquiriesModal
        isOpen={inquiriesOpen}
        inquiries={inquiries}
        tours={tours}
        agencies={agencies}
        lang={lang}
        onClose={() => setInquiriesOpen(false)}
        onOpenAgencyForReview={setSelectedAgency}
        t={t}
      />

      <OnboardingTour
        isOpen={showOnboarding}
        onClose={handleCloseOnboarding}
        t={t}
      />

      <AuthModal
        isOpen={authModalOpen}
        users={users}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'agency' && user.agencyId) {
            setActiveAgencyId(user.agencyId);
            setRole('agency');
          } else {
            setRole('tourist');
          }
          showToast(`Xush kelibsiz, ${user.name}!`);
        }}
        onRegisterSuccess={(data) => {
          let newAgencyId: string | undefined;
          if (data.role === 'agency') {
            newAgencyId = 'ag-' + Date.now();
            const newAg: Agency = {
              id: newAgencyId,
              name: data.name,
              city: data.city || 'Toshkent',
              description: {
                uz: `${data.city || "O'zbekiston"} shahridagi litsenziyali turfirma.`,
                ru: `Лицензированное турагентство в г. ${data.city || 'Узбекистан'}.`,
                en: `Licensed travel agency in ${data.city || 'Uzbekistan'}.`,
              },
              licenseNumber: data.licenseNumber || 'UZ-T-NEW',
              licenseIssuedAt: new Date().toISOString().split('T')[0],
              licenseFileName: 'uploaded_license.pdf',
              status: 'pending',
              rating: 0,
              reviewCount: 0,
              foundedYear: 2026,
              phone: data.phone,
              telegram: data.telegram || '@norafind',
              accentColor: 'from-emerald-600 to-teal-700',
            };
            setAgencies((prev) => [newAg, ...prev]);
            setActiveAgencyId(newAgencyId);
            setRole('agency');
            addAuditLog(
              data.name,
              {
                uz: "Yangi turfirma ro'yxatdan o'tdi",
                ru: 'Зарегистрировано новое агентство',
                en: 'New agency registered',
              },
              data.email
            );
          } else {
            setRole('tourist');
          }

          const newUser: UserAccount = {
            id: 'usr-' + Date.now(),
            role: data.role,
            name: data.name,
            email: data.email,
            password: data.password,
            phone: data.phone,
            agencyId: newAgencyId,
            createdAt: new Date().toISOString(),
          };
          setUsers((prev) => [newUser, ...prev]);
          setCurrentUser(newUser);
          showToast(`Hisobingiz yaratildi, ${data.name}!`);
        }}
        t={t}
      />

      <InstallAppModal
        isOpen={installModalOpen}
        canPromptInstall={Boolean(deferredInstallPrompt)}
        onTriggerInstall={() => {
          if (deferredInstallPrompt) {
            deferredInstallPrompt.prompt();
            setDeferredInstallPrompt(null);
          }
        }}
        onClose={() => setInstallModalOpen(false)}
      />

      <AiAssistant
        tours={tours}
        agencies={agencies}
        lang={lang}
        currency={currency}
        onOpenTour={setSelectedTour}
        onOpenInstall={() => setInstallModalOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {/* Rich Dark Footer */}
      <footer className="bg-[#071B2E] text-slate-300 pt-10 pb-24 md:pb-8 px-4 border-t border-emerald-900/50">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-block rounded-2xl bg-white px-3 py-1.5">
                <NorafindLogo variant="full" />
              </div>
              <p className="text-xs text-slate-400 max-w-sm">{t.brandTagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['UZCARD', 'HUMO', 'VISA', 'Mastercard', 'Naqd'].map((pay) => (
                <span
                  key={pay}
                  className="rounded-xl bg-white/10 border border-white/10 px-3 py-1.5 text-[11px] font-bold text-white"
                >
                  {pay}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
            <span>© 2026–2027 NORAFIND · {t.brandTagline}</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setInstallModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-500 transition cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Ilovani saqlab olish</span>
              </button>
              <button
                onClick={handleResetDemoData}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 px-3 py-1.5 font-semibold text-slate-300 hover:bg-white/10 transition cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Demo</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      {role === 'tourist' && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md px-2 py-1.5 shadow-2xl">
          <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-bold">
            <button
              onClick={() => {
                setOnlyFavorites(false);
                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-emerald-700 cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>{t.searchBtn}</span>
            </button>
            <button
              onClick={() => setCompareOpen(true)}
              className="relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-slate-600 cursor-pointer"
            >
              <Scale className="h-4 w-4" />
              <span>
                {t.navCompare} {compareIds.length > 0 ? `(${compareIds.length})` : ''}
              </span>
            </button>
            <button
              onClick={() => {
                setOnlyFavorites((prev) => !prev);
                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 cursor-pointer ${
                onlyFavorites ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>
                {lang === 'ru' ? 'Избранное' : lang === 'en' ? 'Favorites' : 'Sevimlilar'} (
                {favoriteIds.length})
              </span>
            </button>
            <button
              onClick={() => setInquiriesOpen(true)}
              className="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-slate-600 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>
                {t.navMyInquiries.split(' ')[0]} ({inquiries.length})
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;
