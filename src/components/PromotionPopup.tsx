import { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const STORAGE_KEY = 'foam-party-end-summer-promo-seen';
const DEFAULT_DELAY_MS = 2600;
const REDUCED_MOTION_DELAY_MS = 600;

function hasSeenPromotion() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function markPromotionSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // If sessionStorage is blocked, the popup still behaves normally for this visit.
  }
}

export default function PromotionPopup() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(() => hasSeenPromotion());
  const dialogRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closePopup = useCallback(() => {
    markPromotionSeen();
    setIsOpen(false);
    setIsBannerVisible(true);

    window.requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    });
  }, []);

  useEffect(() => {
    if (hasSeenPromotion()) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? REDUCED_MOTION_DELAY_MS : DEFAULT_DELAY_MS;
    const timerId = window.setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setIsOpen(true);
    }, delay);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const originalOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePopup();
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closePopup, isOpen]);

  if (!isOpen) {
    if (!isBannerVisible) return null;

    return (
      <>
        <div className="h-[76px] sm:h-14" aria-hidden="true" />
        <aside
          className="fixed left-0 right-0 top-20 z-30 border-y border-white/10 bg-[#061d2f] text-white shadow-[0_10px_30px_rgba(6,29,47,0.2)] sm:top-[88px]"
          aria-label={t.promotion.title}
        >
          <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-14 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4CF2F] text-[#061d2f]">
                <Sparkles size={17} aria-hidden="true" />
              </span>
              <p className="min-w-0 leading-tight">
                <span className="block text-sm font-black sm:inline sm:text-base">
                  {t.promotion.title}
                </span>
                <span className="block text-xs font-bold text-[#BDEEFF] sm:ml-2 sm:inline sm:text-sm">
                  {t.promotion.bannerText}
                </span>
                <span className="hidden text-xs font-bold text-white/65 lg:ml-2 lg:inline">
                  {t.promotion.expiration}
                </span>
              </p>
            </div>

            <a
              href="/#book"
              className="shrink-0 rounded-full bg-[#F4CF2F] px-4 py-2 text-xs font-black text-[#061d2f] transition hover:bg-[#ffe36b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5BC8EE]/45 sm:px-5 sm:text-sm"
            >
              {t.promotion.bannerCta}
            </a>
          </div>
        </aside>
      </>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[9997] flex items-center justify-center bg-[#05080C]/78 px-4 py-6 backdrop-blur-sm animate-fade-in"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promotion-popup-title"
        aria-describedby="promotion-popup-description"
        className="relative w-full max-w-[520px] rounded-[24px] border border-white/16 bg-[#061d2f] p-5 text-white shadow-[0_28px_90px_rgba(6,29,47,0.38)] sm:rounded-[28px] sm:p-8"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-80"
          style={{
            background:
              'radial-gradient(circle at 18% 12%, rgba(91,200,238,0.28), transparent 32%), radial-gradient(circle at 82% 0%, rgba(244,207,47,0.22), transparent 30%), linear-gradient(145deg, rgba(255,255,255,0.08), transparent 42%)',
          }}
          aria-hidden="true"
        />

        <button
          ref={closeButtonRef}
          type="button"
          aria-label={t.promotion.closeLabel}
          onClick={closePopup}
          className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full border-2 border-white/70 bg-[#F4CF2F] text-[#061d2f] shadow-lg transition hover:bg-[#ffe36b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5BC8EE]/45 sm:right-4 sm:top-4"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="relative z-10 pt-10 sm:pt-0 sm:pr-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#5BC8EE]/36 bg-[#5BC8EE]/12 px-4 py-2 text-xs font-black uppercase tracking-[2.6px] text-[#BDEEFF]">
            <Sparkles size={15} className="text-[#F4CF2F]" aria-hidden="true" />
            {t.promotion.eyebrow}
          </p>

          <h2
            id="promotion-popup-title"
            className="max-w-[320px] text-3xl font-black leading-tight text-white sm:max-w-none sm:text-5xl"
          >
            {t.promotion.title}
          </h2>

          <p
            id="promotion-popup-description"
            className="mt-4 text-base font-extrabold leading-relaxed text-white/86 sm:text-lg"
          >
            {t.promotion.description}
          </p>

          <p className="mt-4 inline-flex rounded-full bg-[#F4CF2F] px-4 py-2 text-sm font-black text-[#061d2f]">
            {t.promotion.expiration}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#book"
              onClick={closePopup}
              className="brand-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-black transition-all duration-300 hover:-translate-y-0.5"
            >
              <CalendarCheck size={19} aria-hidden="true" />
              {t.promotion.cta}
            </a>

            <button
              type="button"
              onClick={closePopup}
              className="inline-flex items-center justify-center rounded-full border border-white/16 bg-white/8 px-6 py-4 text-base font-black text-white transition hover:border-[#5BC8EE]/60 hover:bg-white/12"
            >
              {t.promotion.dismiss}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
