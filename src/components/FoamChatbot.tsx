import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import logo from '../assets/img/Logo-transparent.png';
import { useLanguage } from '../hooks/useLanguage';
import { site } from '../data/site';

type ChatTopicKey = 'safety' | 'grass' | 'travel' | 'setup' | 'weather' | 'booking';

export default function FoamChatbot() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState<ChatTopicKey>('safety');
  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const topics: Array<{
    key: ChatTopicKey;
    label: string;
    answer: string;
    cta?: {
      href: string;
      label: string;
    };
  }> = [
    {
      key: 'safety',
      label: t.chatbot.topics.safety.label,
      answer: t.chatbot.topics.safety.answer,
    },
    {
      key: 'grass',
      label: t.chatbot.topics.grass.label,
      answer: t.chatbot.topics.grass.answer,
    },
    {
      key: 'travel',
      label: t.chatbot.topics.travel.label,
      answer: t.chatbot.topics.travel.answer,
    },
    {
      key: 'setup',
      label: t.chatbot.topics.setup.label,
      answer: t.chatbot.topics.setup.answer,
      cta: {
        href: '#setup-requirements',
        label: t.chatbot.actions.setupRequirements,
      },
    },
    {
      key: 'weather',
      label: t.chatbot.topics.weather.label,
      answer: t.chatbot.topics.weather.answer,
    },
    {
      key: 'booking',
      label: t.chatbot.topics.booking.label,
      answer: t.chatbot.topics.booking.answer,
      cta: {
        href: '#book',
        label: t.chatbot.actions.requestQuote,
      },
    },
  ];

  const currentTopic = topics.find((topic) => topic.key === activeTopic) ?? topics[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose, isOpen]);

  return (
    <>
      {isOpen && (
        <aside
          id="foam-chatbot-panel"
          className="chatbot-panel fixed bottom-24 left-3 right-3 z-[70] overflow-hidden rounded-[28px] border border-white/70 bg-[#FAFAF7] shadow-[0_28px_90px_rgba(6,29,47,0.24)] sm:left-auto sm:right-6 sm:w-[410px]"
          aria-label={t.chatbot.panelLabel}
        >
          <div className="relative overflow-hidden bg-[#061d2f] px-5 pb-5 pt-5 text-white">
            <div className="chatbot-header-glow" aria-hidden="true" />
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/18"
              aria-label={t.chatbot.closeLabel}
            >
              <X size={19} />
            </button>

            <div className="relative z-10 flex items-center gap-4 pr-10">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white shadow-[0_16px_36px_rgba(0,0,0,0.18)]">
                <img
                  src={logo}
                  alt=""
                  className="chatbot-penguin h-14 w-14 object-contain"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[2.4px] text-[#5BC8EE]">
                  {t.chatbot.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-black leading-tight">
                  {t.chatbot.title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-white/72">
                  {t.chatbot.replyHint}
                </p>
              </div>
            </div>
          </div>

          <div className="max-h-[calc(100vh-210px)] overflow-y-auto p-4">
            <div className="mb-4 flex items-start gap-3">
              <div className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#5BC8EE]/18">
                <Sparkles size={17} className="text-[#007FA3]" />
              </div>
              <div className="rounded-[20px] rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-[#2C2C2A] shadow-[0_12px_34px_rgba(6,29,47,0.08)]">
                {t.chatbot.intro}
              </div>
            </div>

            <div className="mb-4 grid grid-cols-1 gap-2">
              {topics.map((topic) => {
                const isActive = topic.key === activeTopic;

                return (
                  <button
                    key={topic.key}
                    type="button"
                    onClick={() => setActiveTopic(topic.key)}
                    className={[
                      'group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-black transition-all duration-300',
                      isActive
                        ? 'border-[#5BC8EE] bg-[#EAF8FD] text-[#061d2f] shadow-[0_12px_30px_rgba(91,200,238,0.18)]'
                        : 'border-[#061d2f]/8 bg-white text-[#2C2C2A] hover:-translate-y-0.5 hover:border-[#5BC8EE]/60 hover:bg-white',
                    ].join(' ')}
                  >
                    <span>{topic.label}</span>
                    <ArrowRight
                      size={16}
                      className={[
                        'shrink-0 transition-transform duration-300 group-hover:translate-x-0.5',
                        isActive ? 'text-[#007FA3]' : 'text-[#888780]',
                      ].join(' ')}
                    />
                  </button>
                );
              })}
            </div>

            <div className="rounded-[24px] bg-[#061d2f] p-4 text-white shadow-[0_18px_46px_rgba(6,29,47,0.2)]">
              <p className="mb-2 text-xs font-black uppercase tracking-[2px] text-[#F4CF2F]">
                {currentTopic.label}
              </p>
              <p className="text-sm leading-relaxed text-white/78">
                {currentTopic.answer}
              </p>

              {currentTopic.cta && (
                <a
                  href={currentTopic.cta.href}
                  onClick={handleClose}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5BC8EE]/35 bg-[#5BC8EE]/12 px-4 py-3 text-sm font-black text-white transition hover:border-[#5BC8EE]/80 hover:bg-[#5BC8EE]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC8EE]"
                >
                  <ArrowRight size={16} />
                  {currentTopic.cta.label}
                </a>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={site.directContactHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/16 bg-white/8 px-3 py-3 text-sm font-black text-white transition hover:border-[#F4CF2F]/70 hover:bg-white/12"
                >
                  <Phone size={16} />
                  {t.chatbot.actions.call}
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/16 bg-white/8 px-3 py-3 text-sm font-black text-white transition hover:border-[#5BC8EE]/70 hover:bg-white/12"
                >
                  <MessageCircle size={16} />
                  {t.chatbot.actions.whatsapp}
                </a>
                <a
                  href="/#book"
                  onClick={handleClose}
                  className="brand-cta col-span-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-black"
                >
                  <CalendarCheck size={16} />
                  {t.chatbot.actions.quote}
                </a>
              </div>
            </div>
          </div>
        </aside>
      )}

      <button
        type="button"
        onClick={() => {
          if (isOpen) {
            handleClose();
            return;
          }

          setIsOpen(true);
        }}
        className="chatbot-launcher fixed bottom-5 right-4 z-[71] flex items-center gap-3 rounded-full bg-[#061d2f] py-2 pl-2 pr-5 text-white shadow-[0_18px_50px_rgba(6,29,47,0.32)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0b2b45] sm:right-6"
        aria-label={isOpen ? t.chatbot.closeLabel : t.chatbot.openLabel}
        aria-expanded={isOpen}
        aria-controls="foam-chatbot-panel"
      >
        <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-white">
          {isOpen ? (
            <X size={25} className="text-[#061d2f]" />
          ) : (
            <img
              src={logo}
              alt=""
              className="chatbot-penguin h-11 w-11 object-contain"
              aria-hidden="true"
            />
          )}
        </span>
        <span className="hidden text-sm font-black sm:inline">
          {isOpen ? t.chatbot.closeButton : t.chatbot.bubbleLabel}
        </span>
        {!isOpen && <Send size={17} className="hidden text-[#5BC8EE] sm:block" />}
      </button>
    </>
  );
}
