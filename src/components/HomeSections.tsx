import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  Send,
  ShieldCheck,
  Tag,
  Zap,
} from 'lucide-react';
import type { Language } from '../types';

interface HomeSectionsProps {
  lang: Language;
  onSelectDestination: (dest: string) => void;
  onSubmitConsultation: (data: { name: string; phone: string; comment: string }) => void;
}

const DEST_CARDS = [
  {
    dest: 'Istanbul',
    flag: '🇹🇷',
    label: { uz: 'Turkiya (Istanbul)', ru: 'Турция (Стамбул)', en: 'Turkey (Istanbul)' },
    gradient: 'from-rose-600 via-red-700 to-slate-900',
  },
  {
    dest: 'Dubay',
    flag: '🇦🇪',
    label: { uz: 'BAA (Dubay)', ru: 'ОАЭ (Дубай)', en: 'UAE (Dubai)' },
    gradient: 'from-amber-500 via-emerald-700 to-slate-900',
  },
  {
    dest: 'Sharm el-Sheikh',
    flag: '🇪🇬',
    label: { uz: 'Misr (Sharm el-Sheikh)', ru: 'Египет (Шарм-эль-Шейх)', en: 'Egypt (Sharm)' },
    gradient: 'from-amber-500 via-orange-600 to-slate-900',
  },
  {
    dest: 'Samarqand — Buxoro — Xiva',
    flag: '🇺🇿',
    label: { uz: "O'zbekiston (Ipak Yo'li)", ru: 'Узбекистан (Шёлковый путь)', en: 'Uzbekistan (Silk Road)' },
    gradient: 'from-teal-600 via-sky-700 to-slate-900',
  },
  {
    dest: 'Makka va Madina (Umra)',
    flag: '🇸🇦',
    label: { uz: 'Umra Ziyorati', ru: 'Паломничество Умра', en: 'Umrah Pilgrimage' },
    gradient: 'from-emerald-600 via-green-800 to-slate-950',
  },
  {
    dest: 'Amirsoy va Chimyon',
    flag: '🏔️',
    label: { uz: 'Amirsoy & Chimyon', ru: 'Амирсой и Чимган', en: 'Amirsoy & Chimgan' },
    gradient: 'from-sky-500 via-indigo-700 to-slate-900',
  },
];

const FAQS = [
  {
    q: {
      uz: 'Turpaket narxiga odatda nimalar kiradi?',
      ru: 'Что обычно включено в стоимость турпакета?',
      en: 'What is usually included in the tour price?',
    },
    a: {
      uz: 'Har bir tur sahifasida «Nima kiradi» va «Nima kirmaydi» bo‘limlari alohida ko‘rsatilgan. Odatda aviachipta, mehmonxona, ovqatlanish turi, transfer va sug‘urta kiradi.',
      ru: 'На странице каждого тура отдельно указаны разделы «Включено» и «Не включено». Обычно это перелет, отель, питание, трансфер и страховка.',
      en: 'Every tour clearly separates Included and Excluded items — typically flights, hotel, meal plan, airport transfers, and medical insurance.',
    },
  },
  {
    q: {
      uz: "So'rov yuborganimdan keyin nima bo'ladi?",
      ru: 'Что происходит после отправки заявки?',
      en: 'What happens after I send an inquiry?',
    },
    a: {
      uz: 'So‘rovingiz tanlangan litsenziyali turfirmaga boradi. Firma menejeri joylar mavjudligini tekshirib, sizga javob beradi — javobni «Mening so‘rovlarim» bo‘limida ko‘rasiz.',
      ru: 'Заявка поступает напрямую в выбранное агентство. Менеджер проверяет наличие мест и отвечает вам в разделе «Мои заявки».',
      en: 'Your inquiry goes directly to the selected licensed agency. Their manager checks availability and replies in "My Inquiries".',
    },
  },
  {
    q: {
      uz: 'Turfirmalarning ishonchliligini qanday tekshirasizlar?',
      ru: 'Как вы проверяете надежность агентств?',
      en: 'How do you verify travel agencies?',
    },
    a: {
      uz: 'Har bir turfirma ro‘yxatdan o‘tishda davlat litsenziyasini yuklaydi. Admin tekshirib tasdiqlagandan keyingina ularning turlari saytda chiqadi.',
      ru: 'Каждое агентство при регистрации загружает государственную лицензию. Туры публикуются только после проверки администратором.',
      en: 'Every agency submits their official tourism license. Their tours only go live after admin verification.',
    },
  },
  {
    q: {
      uz: 'Sharhlar haqiqiy ekaniga qanday ishonch bor?',
      ru: 'Почему можно доверять отзывам на сайте?',
      en: 'How do I know reviews are genuine?',
    },
    a: {
      uz: 'NORAFINDda sharhni faqat o‘sha turfirmaga haqiqatda so‘rov yuborgan turistlar yoza oladi.',
      ru: 'На NORAFIND оставить отзыв могут только туристы, реально отправившие заявку в данное агентство.',
      en: 'On NORAFIND, only tourists who have actually submitted an inquiry to an agency can leave a review.',
    },
  },
];

export const HomeSections: React.FC<HomeSectionsProps> = ({
  lang,
  onSelectDestination,
  onSubmitConsultation,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [consultName, setConsultName] = useState('');
  const [consultPhone, setConsultPhone] = useState('+998 ');
  const [consultComment, setConsultComment] = useState('');
  const [consultSent, setConsultSent] = useState(false);

  const handleConsult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultName.trim() || !consultPhone.trim()) return;
    onSubmitConsultation({
      name: consultName.trim(),
      phone: consultPhone.trim(),
      comment: consultComment.trim(),
    });
    setConsultSent(true);
    setConsultName('');
    setConsultComment('');
  };

  return (
    <div className="space-y-16 py-12">
      {/* 1. Popular Destinations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              🌐 {lang === 'ru' ? 'Популярные направления' : lang === 'en' ? 'Popular Destinations' : "Ommabop yo'nalishlar"}
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              🎄 {lang === 'ru' ? 'Куда отправимся в 2027 году?' : lang === 'en' ? 'Where to next in 2027?' : '2027-yilda qayerga sayohat qilamiz?'}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {DEST_CARDS.map((card) => (
            <button
              key={card.dest}
              onClick={() => onSelectDestination(card.dest)}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-4 text-left text-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer min-h-[138px] flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{card.flag}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 group-hover:bg-amber-400 group-hover:text-slate-950 transition">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div>
                <div className="font-display text-sm font-bold leading-snug">
                  {card.label[lang]}
                </div>
                <div className="mt-0.5 text-[11px] text-white/75">
                  {lang === 'ru' ? 'Смотреть туры' : lang === 'en' ? 'View tours' : "Turlarni ko'rish"}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Why NORAFIND & 3 Steps */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Why NORAFIND */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              🎄 {lang === 'ru' ? 'Почему выбирают NORAFIND?' : lang === 'en' ? 'Why choose NORAFIND?' : 'Nega aynan NORAFIND?'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  color: 'from-emerald-500 to-teal-600',
                  title: lang === 'ru' ? 'Проверенные лицензии' : lang === 'en' ? 'Verified Licenses' : 'Tasdiqlangan litsenziya',
                  desc:
                    lang === 'ru'
                      ? 'Только официальные агентства Узбекистана с проверенной лицензией.'
                      : lang === 'en'
                      ? 'Only official Uzbekistan agencies with verified licenses.'
                      : "Faqat davlat litsenziyasi tekshirilgan O'zbekiston turfirmalari.",
                },
                {
                  icon: Tag,
                  color: 'from-amber-500 to-orange-500',
                  title: lang === 'ru' ? 'Прозрачный состав' : lang === 'en' ? 'Transparent Packages' : 'Shaffof tarkib',
                  desc:
                    lang === 'ru'
                      ? 'Чёткое разделение «Что включено» и «Что не включено» без скрытых доплат.'
                      : lang === 'en'
                      ? 'Clear Included & Excluded breakdown with zero hidden fees.'
                      : "Nima kirishi va nima kirmasligi barcha firmada bir xil tartibda.",
                },
                {
                  icon: Zap,
                  color: 'from-sky-500 to-blue-600',
                  title: lang === 'ru' ? 'Актуальные цены' : lang === 'en' ? 'Live Pricing' : 'Muddati o‘tmagan narxlar',
                  desc:
                    lang === 'ru'
                      ? 'Просроченные туры скрываются автоматически — вы видите только реальные цены.'
                      : lang === 'en'
                      ? 'Expired offers are hidden automatically so prices stay fresh.'
                      : "Muddati o'tgan turlar avtomatik yashiriladi — faqat jonli takliflar.",
                },
                {
                  icon: Headphones,
                  color: 'from-rose-500 to-pink-600',
                  title: lang === 'ru' ? 'Прямая связь' : lang === 'en' ? 'Direct Contact' : "To'g'ridan-to'g'ri aloqa",
                  desc:
                    lang === 'ru'
                      ? 'Отправляйте заявку прямо на сайте или переходите в Telegram агентства.'
                      : lang === 'en'
                      ? 'Send an inquiry directly or jump to the agency’s Telegram.'
                      : "Saytdan so'rov yuboring yoki firmaning Telegramiga o'ting.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-sm`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Simple Steps */}
          <div className="lg:col-span-5 rounded-3xl border border-emerald-200/70 bg-gradient-to-b from-emerald-50/70 to-white p-6 space-y-4">
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {lang === 'ru' ? 'Как это работает?' : lang === 'en' ? 'How it works' : 'Qanday ishlaydi?'}
            </h3>
            {[
              {
                num: '1',
                title: lang === 'ru' ? 'Выберите и сравните туры' : lang === 'en' ? 'Pick & compare tours' : 'Turni tanlang va solishtiring',
                desc:
                  lang === 'ru'
                    ? 'Сравните 2–3 предложения бок о бок по цене и условиям.'
                    : lang === 'en'
                    ? 'Compare 2–3 packages side by side in one table.'
                    : '2–3 ta turni narxi va tarkibi bo‘yicha yonma-yon solishtiring.',
              },
              {
                num: '2',
                title: lang === 'ru' ? 'Отправьте заявку' : lang === 'en' ? 'Send an inquiry' : "So'rov yuboring",
                desc:
                  lang === 'ru'
                    ? 'Укажите имя и телефон — заявка сразу попадёт в кабинет агентства.'
                    : lang === 'en'
                    ? 'Leave your name and phone — goes straight to the agency.'
                    : "Ism va raqamingizni qoldiring — 30 soniyada turfirmaga boradi.",
              },
              {
                num: '3',
                title: lang === 'ru' ? 'Получите ответ и оставьте отзыв' : lang === 'en' ? 'Get a reply & review' : 'Javob oling va sharh yozing',
                desc:
                  lang === 'ru'
                    ? 'Менеджер подтвердит места, а вы сможете оценить сервис.'
                    : lang === 'en'
                    ? 'Manager confirms seats and you can post a verified review.'
                    : "Menejer joylarni tasdiqlaydi, so'ng haqiqiy sharh yozishingiz mumkin.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 font-display text-sm font-extrabold text-slate-950">
                  {step.num}
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-slate-900">{step.title}</div>
                  <p className="mt-0.5 text-xs text-slate-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FAQ + Free Consultation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
              🎄 {lang === 'ru' ? 'Частые вопросы' : lang === 'en' ? 'Frequently asked questions' : "Tez-tez so'raladigan savollar"}
            </h2>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left font-display text-sm sm:text-base font-bold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span>{item.q[lang]}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-slate-100 pt-3">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Free Consultation Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#071B2E] via-[#0B3B2E] to-[#114B36] p-6 sm:p-7 text-white shadow-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-amber-300">
              <BadgeCheck className="h-3.5 w-3.5" />
              <span>NORAFIND</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold">
              {lang === 'ru'
                ? 'Бесплатная консультация'
                : lang === 'en'
                ? 'Get a free consultation'
                : 'Bepul maslahat olish'}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200/90">
              {lang === 'ru'
                ? 'Не знаете, что выбрать? Оставьте номер — подберём лучший тур.'
                : lang === 'en'
                ? 'Not sure where to go yet? Leave your number — we will help.'
                : "Qaysi turni tanlashni bilmayapsizmi? Raqamingizni qoldiring — mutaxassis mos turni topib beradi."}
            </p>

            {consultSent ? (
              <div className="mt-5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 p-4 text-sm text-emerald-100 space-y-2">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  <span>Qabul qilindi!</span>
                </div>
                <p className="text-xs">Tez orada siz bilan bog‘lanamiz.</p>
                <button
                  onClick={() => setConsultSent(false)}
                  className="text-xs font-bold underline text-amber-300 cursor-pointer"
                >
                  Yana yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleConsult} className="mt-5 space-y-3">
                <input
                  type="text"
                  required
                  placeholder={lang === 'ru' ? 'Ваше имя' : lang === 'en' ? 'Your name' : 'Ismingiz'}
                  value={consultName}
                  onChange={(e) => setConsultName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={consultPhone}
                  onChange={(e) => setConsultPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none"
                />
                <textarea
                  rows={2}
                  placeholder={
                    lang === 'ru'
                      ? 'Комментарий (сколько человек, даты...)'
                      : lang === 'en'
                      ? 'Comment (travelers, dates...)'
                      : 'Izoh (necha kishi, qaysi oy...)'
                  }
                  value={consultComment}
                  onChange={(e) => setConsultComment(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 py-3 text-sm font-extrabold text-slate-950 shadow-lg hover:from-amber-300 hover:to-orange-400 transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {lang === 'ru' ? 'Отправить запрос' : lang === 'en' ? 'Send request' : "So'rov yuborish"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
