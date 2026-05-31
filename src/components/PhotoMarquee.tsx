import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import Reveal from './motion/Reveal';

const AUTO_ADVANCE_MS = 3600;
const RESUME_DELAY_MS = 4200;
const LOOP_RESET_MS = 620;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  return prefersReducedMotion;
}

export default function PhotoMarquee() {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden);
  const railRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const currentIndexRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const loopResetTimeoutRef = useRef<number | null>(null);
  const dragStateRef = useRef({ startX: 0, scrollLeft: 0 });
  const pressStateRef = useRef({ startX: 0, startY: 0, moved: false });
  const suppressPhotoOpenRef = useRef(false);
  const galleryItems = media.gallery;
  const loopedGallery = useMemo(() => [...galleryItems, ...galleryItems], [galleryItems]);
  const isLightboxOpen = activePhotoIndex !== null;
  const activePhoto = activePhotoIndex !== null ? galleryItems[activePhotoIndex] : null;

  const clearResumeTimer = useCallback(() => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  }, []);

  const scrollToIndex = useCallback(
    (targetIndex: number, behavior: ScrollBehavior = 'smooth') => {
      const rail = railRef.current;
      const targetItem = itemRefs.current[targetIndex];

      if (!rail || !targetItem) return;

      rail.scrollTo({
        left: Math.max(targetItem.offsetLeft - 16, 0),
        behavior: prefersReducedMotion ? 'auto' : behavior,
      });

      currentIndexRef.current = targetIndex;
    },
    [prefersReducedMotion]
  );

  const scheduleLoopReset = useCallback(
    (targetIndex: number) => {
      if (loopResetTimeoutRef.current) {
        window.clearTimeout(loopResetTimeoutRef.current);
      }

      loopResetTimeoutRef.current = window.setTimeout(() => {
        const normalizedIndex = targetIndex % galleryItems.length;
        scrollToIndex(normalizedIndex, 'auto');
      }, LOOP_RESET_MS);
    },
    [galleryItems.length, scrollToIndex]
  );

  const moveBy = useCallback(
    (direction: 1 | -1) => {
      if (!galleryItems.length) return;

      if (loopResetTimeoutRef.current) {
        window.clearTimeout(loopResetTimeoutRef.current);
      }

      let targetIndex = currentIndexRef.current + direction;

      if (targetIndex < 0) {
        scrollToIndex(galleryItems.length, 'auto');
        targetIndex = galleryItems.length - 1;
        window.requestAnimationFrame(() => scrollToIndex(targetIndex, 'smooth'));
        return;
      }

      if (targetIndex >= loopedGallery.length) {
        targetIndex = galleryItems.length;
      }

      scrollToIndex(targetIndex, 'smooth');

      if (targetIndex >= galleryItems.length) {
        scheduleLoopReset(targetIndex);
      }
    },
    [galleryItems.length, loopedGallery.length, scheduleLoopReset, scrollToIndex]
  );

  const pauseTemporarily = useCallback(() => {
    clearResumeTimer();
    setIsPaused(true);

    resumeTimeoutRef.current = window.setTimeout(() => {
      setIsPaused(false);
      resumeTimeoutRef.current = null;
    }, RESUME_DELAY_MS);
  }, [clearResumeTimer]);

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null);
    setIsPaused(false);

    window.requestAnimationFrame(() => {
      openerRef.current?.focus();
      openerRef.current = null;
    });
  }, []);

  const moveLightboxBy = useCallback(
    (direction: 1 | -1) => {
      setActivePhotoIndex((currentIndex) => {
        if (currentIndex === null || !galleryItems.length) return currentIndex;

        return (currentIndex + direction + galleryItems.length) % galleryItems.length;
      });
    },
    [galleryItems.length]
  );

  const updateClosestIndex = useCallback(() => {
    const rail = railRef.current;

    if (!rail) return;

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;

      const distance = Math.abs(item.offsetLeft - rail.scrollLeft);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    currentIndexRef.current = closestIndex;

    if (closestIndex >= galleryItems.length) {
      const normalizedIndex = closestIndex % galleryItems.length;
      currentIndexRef.current = normalizedIndex;
      scrollToIndex(normalizedIndex, 'auto');
    }
  }, [galleryItems.length, scrollToIndex]);

  const handleScroll = useCallback(() => {
    if (scrollTimeoutRef.current) {
      window.clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = window.setTimeout(updateClosestIndex, 180);
  }, [updateClosestIndex]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pressStateRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
    suppressPhotoOpenRef.current = false;

    if (event.pointerType !== 'mouse' || !railRef.current) return;

    clearResumeTimer();
    setIsPaused(true);
    setIsDragging(true);
    dragStateRef.current = {
      startX: event.clientX,
      scrollLeft: railRef.current.scrollLeft,
    };
    railRef.current.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const deltaX = Math.abs(event.clientX - pressStateRef.current.startX);
    const deltaY = Math.abs(event.clientY - pressStateRef.current.startY);

    if (deltaX > 8 || deltaY > 8) {
      pressStateRef.current.moved = true;

      if (deltaX > deltaY) {
        suppressPhotoOpenRef.current = true;
      }
    }

    if (!isDragging || event.pointerType !== 'mouse' || !railRef.current) return;

    const dragDeltaX = event.clientX - dragStateRef.current.startX;
    railRef.current.scrollLeft = dragStateRef.current.scrollLeft - dragDeltaX;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (pressStateRef.current.moved) {
      suppressPhotoOpenRef.current = true;
    }

    if (!isDragging || event.pointerType !== 'mouse' || !railRef.current) return;

    setIsDragging(false);
    railRef.current.releasePointerCapture(event.pointerId);
    pauseTemporarily();
  };

  const handlePhotoOpen = (index: number, opener: HTMLButtonElement) => {
    if (suppressPhotoOpenRef.current) {
      suppressPhotoOpenRef.current = false;
      return;
    }

    clearResumeTimer();
    openerRef.current = opener;
    setIsPaused(true);
    setActivePhotoIndex(index % galleryItems.length);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    pauseTemporarily();
    moveBy(event.key === 'ArrowRight' ? 1 : -1);
  };

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden);

    document.addEventListener('visibilitychange', updateVisibility);

    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || !isPageVisible || isLightboxOpen) return undefined;

    const intervalId = window.setInterval(() => moveBy(1), AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [isLightboxOpen, isPageVisible, isPaused, moveBy, prefersReducedMotion]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const handleLightboxKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        moveLightboxBy(event.key === 'ArrowRight' ? 1 : -1);
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hasAttribute('disabled'));

      if (!focusableElements.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleLightboxKeyDown);

    return () => document.removeEventListener('keydown', handleLightboxKeyDown);
  }, [closeLightbox, isLightboxOpen, moveLightboxBy]);

  useEffect(
    () => () => {
      clearResumeTimer();

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      if (loopResetTimeoutRef.current) {
        window.clearTimeout(loopResetTimeoutRef.current);
      }
    },
    [clearResumeTimer]
  );

  const renderItem = (item: (typeof media.gallery)[number], index: number) => (
    <figure
      key={`${item.label}-${index}`}
      ref={(element) => {
        itemRefs.current[index] = element;
      }}
      aria-hidden={index >= galleryItems.length}
      className={`image-card media-lift group relative h-[210px] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-lg bg-[#2C2C2A] sm:h-[245px] sm:w-[330px] lg:h-[280px] ${
        'featured' in item && item.featured ? 'lg:w-[460px]' : 'lg:w-[360px]'
      }`}
    >
      <button
        type="button"
        tabIndex={index >= galleryItems.length ? -1 : 0}
        aria-label={`${t.marquee.openPhotoLabel}: ${item.label}`}
        onClick={(event) => handlePhotoOpen(index, event.currentTarget)}
        className="block h-full w-full appearance-none border-0 bg-transparent p-0 text-left focus:outline-none"
      >
        <img
          src={item.src}
          alt={item.alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 bg-[#1A1A18]/82 px-4 py-3 text-center opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="text-sm font-bold text-white">{item.label}</span>
        </figcaption>
      </button>
    </figure>
  );

  return (
    <>
      <section id="gallery" className="overflow-hidden bg-[#1A1A18] py-20">
        <Reveal className="mx-auto mb-10 flex max-w-6xl flex-col gap-6 px-4 text-center sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#5BC8EE]">
              {t.marquee.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
              {t.marquee.title}
              <span className="text-[#5BC8EE]">{t.marquee.titleAccent}</span>
            </h2>
            <p className="mt-3 text-sm font-bold text-white/50">
              {t.marquee.dragHint}
            </p>
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              aria-label={t.marquee.previousLabel}
              onClick={() => {
                pauseTemporarily();
                moveBy(-1);
              }}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/8 text-white transition hover:border-[#5BC8EE]/70 hover:bg-white/14"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t.marquee.nextLabel}
              onClick={() => {
                pauseTemporarily();
                moveBy(1);
              }}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/8 text-white transition hover:border-[#5BC8EE]/70 hover:bg-white/14"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="marquee-container overflow-hidden">
          <div className="marquee-fade-mask">
            <div
              ref={railRef}
              role="region"
              aria-label={t.marquee.dragHint}
              tabIndex={0}
              onMouseEnter={() => {
                clearResumeTimer();
                setIsPaused(true);
              }}
              onMouseLeave={() => {
                if (!isDragging) setIsPaused(false);
              }}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              onKeyDown={handleKeyDown}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              className={`gallery-carousel-scroll flex gap-4 overflow-x-auto px-4 pb-3 sm:px-8 ${
                isDragging ? 'is-dragging' : ''
              }`}
            >
              {loopedGallery.map((item, index) => renderItem(item, index))}
            </div>
          </div>
        </div>
      </section>

      {activePhoto && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#05080C]/88 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.label}
            className="relative grid h-full max-h-[92vh] w-full max-w-6xl grid-rows-[auto_1fr_auto] gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="line-clamp-1 text-sm font-black text-white/78 sm:text-base">
                {activePhoto.label}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={t.marquee.closePhotoViewerLabel}
                onClick={closeLightbox}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/14 bg-white/10 text-white transition hover:border-[#5BC8EE]/70 hover:bg-white/16"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="relative min-h-0 overflow-hidden rounded-lg border border-white/10 bg-black/35">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                aria-label={t.marquee.previousPhotoLabel}
                onClick={() => moveLightboxBy(-1)}
                className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/14 bg-black/42 text-white backdrop-blur transition hover:border-[#5BC8EE]/70 hover:bg-black/58 sm:left-4 sm:h-12 sm:w-12"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label={t.marquee.nextPhotoLabel}
                onClick={() => moveLightboxBy(1)}
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/14 bg-black/42 text-white backdrop-blur transition hover:border-[#5BC8EE]/70 hover:bg-black/58 sm:right-4 sm:h-12 sm:w-12"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <p className="text-center text-xs font-bold text-white/56">
              {t.marquee.dragHint}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
