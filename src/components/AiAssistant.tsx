import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import type { Agency, Language, Tour } from '../types';
import { formatPrice, isTourExpired } from '../utils/helpers';

interface AiAssistantProps {
  tours: Tour[];
  agencies: Agency[];
  lang: Language;
  currency: 'USD' | 'UZS';
  onOpenTour: (tour: Tour) => void;
  onOpenInstall: () => void;
  onOpenAuth: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  suggestedTours?: Tour[];
  action?: 'install' | 'auth';
}

export const AiAssistant: React.FC<AiAssistantProps> = ({
  tours,
  agencies,
  lang,
  currency,
  onOpenTour,
  onOpenInstall,
  onOpenAuth,
}) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text:
        lang === 'ru'
          ? 'Привет! Я AI-помощник NORAFIND. Задайте любой вопрос о турах, агентствах, ценах, регистрации или установке на iPhone!'
          : lang === 'en'
          ? 'Hi! I am NORAFIND AI Assistant. Ask me anything about tours, agencies, prices, registration, or iPhone installation!'
          : "Salom! Men NORAFIND AI yordamchisiman. Saytdagi turlar, turfirmalar, narxlar, ro'yxatdan o'tish yoki iPhone'ga o'rnatish haqida istalgan savolingizni bering!",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const activeTours = tours.filter((tr) => {
    const ag = agencies.find((a) => a.id === tr.agencyId);
    return ag?.status === 'approved' && !isTourExpired(tr.validUntil);
  });

  const generateAnswer = (rawQuery: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = rawQuery.toLowerCase();

    // 1. iPhone / Install app
    if (
      q.includes('iphone') ||
      q.includes('ios') ||
      q.includes('o‘rnat') ||
      q.includes("o'rnat") ||
      q.includes('ilova') ||
      q.includes('saqlash') ||
      q.includes('скачать') ||
      q.includes('install') ||
      q.includes('android')
    ) {
      return {
        text:
          lang === 'ru'
            ? 'Чтобы установить NORAFIND на iPhone: откройте сайт в Safari → нажмите «Поделиться» внизу → выберите «На экран Домой». Нажмите кнопку ниже для подробной инструкции:'
            : lang === 'en'
            ? 'To install NORAFIND on iPhone: open the site in Safari → tap Share → choose "Add to Home Screen". Tap below for details:'
            : "iPhone'ga o'rnatish uchun saytni Safari'da oching → pastdagi Ulashish (Share) tugmasini bosing → «На экран Домой / Add to Home Screen» ni tanlang. Batafsil ko'rish uchun tugmani bosing:",
        action: 'install',
      };
    }

    // 2. Registration / Email OTP / Login
    if (
      q.includes("ro'yxat") ||
      q.includes('royxat') ||
      q.includes('parol') ||
      q.includes('email') ||
      q.includes('kod') ||
      q.includes('kirish') ||
      q.includes('регистр') ||
      q.includes('парол') ||
      q.includes('login') ||
      q.includes('register')
    ) {
      return {
        text:
          lang === 'ru'
            ? 'Нажмите «Войти» в правом верхнем углу → «Регистрация». Выберите Турист или Агентство, введите email и личный пароль (с глазиком для просмотра). На ваш email придёт 6-значный код подтверждения!'
            : lang === 'en'
            ? 'Click "Sign In" at the top right → "Register". Choose Tourist or Agency, enter your email and personal password, then verify the 6-digit code sent to your email.'
            : "Yuqoridagi «Kirish» tugmasini bosing → «Ro'yxatdan o'tish». Turist yoki Turfirma sifatida email va shaxsiy parol yarating (ko'zcha orqali tekshirish mumkin). Emailingizga 6 xonali tasdiqlash kodi boradi!",
        action: 'auth',
      };
    }

    // 3. Admin PIN / Admin panel
    if (q.includes('admin') || q.includes('pin') || q.includes('2026')) {
      return {
        text:
          "Admin paneliga o'tish uchun yuqori o'ngdagi 3 ta chiziqcha (≡) menyusini ochib «Admin panel» ni tanlang. Kirish uchun demo PIN: 2026. U yerda yangi firmalarni tasdiqlash, sharh va shikoyatlarni nazorat qilish mumkin.",
      };
    }

    // 4. Compare tours
    if (q.includes('taqqos') || q.includes('solishtir') || q.includes('сравн') || q.includes('compare')) {
      return {
        text:
          lang === 'ru'
            ? 'Нажмите кнопку «Сравнить» на 2–3 понравившихся турах, затем откройте сравнение в нижней панели или в меню (≡) — цены и условия покажутся в одной таблице!'
            : "Yoqqan 2–3 ta tur kartochkasidagi «Taqqoslash» tugmasini bosing. Pastda chiqqan panel orqali barcha narxlar va «Nima kiradi / Nima kirmaydi» ro'yxatini bitta jadvalda solishtirishingiz mumkin!",
      };
    }

    // 5. Reviews & Trust
    if (q.includes('sharh') || q.includes('otziv') || q.includes('отзыв') || q.includes('ishonch') || q.includes('litsenziya') || q.includes('лиценз')) {
      return {
        text:
          "NORAFINDda faqat davlat litsenziyasi Admin tomonidan tekshirilgan turfirmalar chiqadi. Sharhni esa faqat o'sha firmaga haqiqatda so'rov yuborgan turistlar yoza oladi — shuning uchun soxta sharhlar yo'q!",
      };
    }

    // 6. Specific destination or cheapest tours
    const destMatches = activeTours.filter(
      (tr) =>
        tr.destination.toLowerCase().includes(q) ||
        tr.title.uz.toLowerCase().includes(q) ||
        tr.title.ru.toLowerCase().includes(q) ||
        tr.title.en.toLowerCase().includes(q) ||
        tr.departureCity.toLowerCase().includes(q)
    );

    if (destMatches.length > 0) {
      return {
        text: `${destMatches.length} ta mos tur topildi. Mana eng yaxshilari (bosib batafsil ko'ring):`,
        suggestedTours: destMatches.slice(0, 3),
      };
    }

    if (
      q.includes('arzon') ||
      q.includes('narx') ||
      q.includes('qancha') ||
      q.includes('дешев') ||
      q.includes('цен') ||
      q.includes('cheap') ||
      q.includes('price') ||
      q.includes('tur')
    ) {
      const sorted = [...activeTours].sort((a, b) => a.priceUSD - b.priceUSD).slice(0, 3);
      return {
        text: `Hozir saytda ${activeTours.length} ta faol tur mavjud. Eng hamyonbop turlar (${formatPrice(
          sorted[0]?.priceUSD || 195,
          currency
        )} dan boshlanadi):`,
        suggestedTours: sorted,
      };
    }

    // 7. Agencies list
    if (q.includes('firma') || q.includes('agent') || q.includes('агент') || q.includes('оператор')) {
      const approved = agencies.filter((a) => a.status === 'approved');
      return {
        text: `Platformada ${approved.length} ta tasdiqlangan O'zbekiston turfirmasi mavjud: ${approved
          .map((a) => `${a.name} (${a.city})`)
          .join(', ')}.`,
      };
    }

    // Fallback comprehensive help
    return {
      text:
        lang === 'ru'
          ? `На NORAFIND сейчас ${activeTours.length} актуальных туров и ${
              agencies.filter((a) => a.status === 'approved').length
            } проверенных агентств Узбекистана. Спросите меня про: Дубай, Стамбул, Умру, Амирсой, самые дешёвые туры, регистрацию или установку на iPhone!`
          : `NORAFINDda hozir ${activeTours.length} ta faol tur va ${
              agencies.filter((a) => a.status === 'approved').length
            } ta tasdiqlangan turfirma bor. Mendan «Eng arzon turlar», «Istanbul», «Dubay», «Umra», «Taqqoslash», «Ro'yxatdan o'tish» yoki «iPhonega o'rnatish» haqida so'rashingiz mumkin!`,
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text: query,
    };

    const reply = generateAnswer(query);
    const botMsg: ChatMessage = {
      id: 'b-' + (Date.now() + 1),
      sender: 'bot',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput('');
  };

  const quickChips =
    lang === 'ru'
      ? ['Дешёвые туры', 'Стамбул', 'Умра', 'Как установить на iPhone?']
      : lang === 'en'
      ? ['Cheapest tours', 'Dubai', 'Umrah', 'Install on iPhone']
      : ['Eng arzon turlar', 'Istanbul', 'Amirsoy', "iPhone'ga o'rnatish"];

  return (
    <>
      {/* Floating AI Trigger Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="NORAFIND AI Yordamchi"
        className="fixed right-4 bottom-20 md:bottom-5 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0B3B2E] to-emerald-600 px-4 py-3 text-xs font-extrabold text-white shadow-2xl shadow-emerald-900/35 border border-amber-300/40 hover:scale-105 transition cursor-pointer"
      >
        <Sparkles className="h-4 w-4 text-amber-300" />
        <span>AI Yordamchi</span>
      </button>

      {/* AI Chat Panel */}
      {open && (
        <div className="fixed right-3 sm:right-5 bottom-36 md:bottom-20 z-50 flex w-[92vw] max-w-sm flex-col overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-2xl animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#071B2E] to-[#114B36] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-extrabold">NORAFIND AI</div>
                <div className="text-[10px] text-emerald-200">
                  {lang === 'ru'
                    ? 'Помощник по сайту 24/7'
                    : lang === 'en'
                    ? '24/7 Site Assistant'
                    : "Sayt bo'yicha 24/7 yordamchi"}
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-72 overflow-y-auto bg-slate-50 p-3.5 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-emerald-700 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-xs'
                  }`}
                >
                  {m.text}
                </div>

                {/* Suggested Tour Cards */}
                {m.suggestedTours && m.suggestedTours.length > 0 && (
                  <div className="mt-2 w-[90%] space-y-1.5">
                    {m.suggestedTours.map((tr) => (
                      <button
                        key={tr.id}
                        onClick={() => {
                          setOpen(false);
                          onOpenTour(tr);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-white p-2 text-left text-xs hover:bg-emerald-50 transition cursor-pointer shadow-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 truncate">{tr.title[lang]}</div>
                          <div className="text-[10px] text-slate-500">
                            {tr.departureCity} → {tr.destination}
                          </div>
                        </div>
                        <span className="font-display font-extrabold text-emerald-700 shrink-0">
                          {formatPrice(tr.priceUSD, currency)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {m.action === 'install' && (
                  <button
                    onClick={() => {
                      setOpen(false);
                      onOpenInstall();
                    }}
                    className="mt-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-[11px] font-bold text-slate-950 hover:bg-amber-300 cursor-pointer"
                  >
                    Ilovani o‘rnatish yo‘riqnomasi →
                  </button>
                )}

                {m.action === 'auth' && (
                  <button
                    onClick={() => {
                      setOpen(false);
                      onOpenAuth();
                    }}
                    className="mt-1.5 rounded-xl bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800 cursor-pointer"
                  >
                    Kirish / Ro‘yxatdan o‘tish →
                  </button>
                )}
              </div>
            ))}
            <div ref={scrollRef} />
          </div>

          {/* Quick Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleSend(chip)}
                className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'ru'
                  ? 'Задайте вопрос...'
                  : lang === 'en'
                  ? 'Ask a question...'
                  : 'Savolingizni yozing...'
              }
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:border-emerald-600 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
