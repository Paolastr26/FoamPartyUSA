import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden);
  const railRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const currentIndexRef = useRef(0);
  const resumeTimeoutRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const loopResetTimeoutRef = useRef<number | null>(null);
  const dragStateRef = useRef({ startX: 0, scrollLeft: 0 });
  const galleryItems = media.gallery;
  const loopedGallery = useMemo(() => [...galleryItems, ...galleryItems], [galleryItems]);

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
    if (!isDragging || event.pointerType !== 'mouse' || !railRef.current) return;

    const deltaX = event.clientX - dragStateRef.current.startX;
    railRef.current.scrollLeft = dragStateRef.current.scrollLeft - deltaX;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || event.pointerType !== 'mouse' || !railRef.current) return;

    setIsDragging(false);
    railRef.current.releasePointerCapture(event.pointerId);
    pauseTemporarily();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
    if (prefersReducedMotion || isPaused || !isPageVisible) return undefined;

    const intervalId = window.setInterval(() => moveBy(1), AUTO_ADVANCE_MS);

    return () => window.clearInterval(intervalId);
  }, [isPageVisible, isPaused, moveBy, prefersReducedMotion]);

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
      <img
        src={item.src}
        alt={item.alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 bg-[#1A1A18]/82 px-4 py-3 text-center opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="text-sm font-bold text-white">{item.label}</span>
      </figcaption>
    </figure>
  );

  return (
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
  );
}
