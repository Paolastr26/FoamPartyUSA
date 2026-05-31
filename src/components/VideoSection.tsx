import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { experienceVideos } from '../data/media';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

const featuredIndex = experienceVideos.findIndex((video) => video.featured);
const initialVideoIndex = featuredIndex >= 0 ? featuredIndex : 0;

export default function VideoSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const featuredVideoRef = useRef<HTMLVideoElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const railPauseTimerRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(initialVideoIndex);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isRailPaused, setIsRailPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const activeVideo = experienceVideos[activeIndex];
  type VideoCopyKey = keyof typeof t.video.items;
  const getVideoCopy = (key: string) => t.video.items[key as VideoCopyKey];
  const activeCopy = getVideoCopy(activeVideo.titleKey);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    const updateMotionPreference = () => setPrefersReducedMotion(motionQuery.matches);
    const updateDesktopState = () => setIsDesktop(desktopQuery.matches);

    updateMotionPreference();
    updateDesktopState();

    motionQuery.addEventListener('change', updateMotionPreference);
    desktopQuery.addEventListener('change', updateDesktopState);

    return () => {
      motionQuery.removeEventListener('change', updateMotionPreference);
      desktopQuery.removeEventListener('change', updateDesktopState);
    };
  }, []);

  useEffect(() => {
    const node = sectionRef.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.32 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = featuredVideoRef.current;

    if (!video) return;

    if (!isSectionVisible || document.hidden) {
      video.pause();
      return;
    }

    if (!prefersReducedMotion) {
      video.play().catch(() => undefined);
    }
  }, [activeIndex, isSectionVisible, prefersReducedMotion]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      const video = featuredVideoRef.current;

      if (!video) return;

      if (document.hidden) {
        video.pause();
      } else if (isSectionVisible && !prefersReducedMotion) {
        video.play().catch(() => undefined);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isSectionVisible, prefersReducedMotion]);

  useEffect(() => {
    if (!isSectionVisible || !isDesktop || prefersReducedMotion || isRailPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      const rail = railRef.current;

      if (!rail) return;

      const maxScroll = rail.scrollWidth - rail.clientWidth;

      if (maxScroll <= 0) return;

      if (rail.scrollLeft >= maxScroll - 12) {
        rail.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        rail.scrollBy({ left: 220, behavior: 'smooth' });
      }
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, [isDesktop, isRailPaused, isSectionVisible, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (railPauseTimerRef.current) {
        window.clearTimeout(railPauseTimerRef.current);
      }
    };
  }, []);

  const pauseRailBriefly = () => {
    setIsRailPaused(true);

    if (railPauseTimerRef.current) {
      window.clearTimeout(railPauseTimerRef.current);
    }

    railPauseTimerRef.current = window.setTimeout(() => {
      setIsRailPaused(false);
    }, 3200);
  };

  const selectVideo = (index: number) => {
    if (suppressClickRef.current) return;

    featuredVideoRef.current?.pause();
    setActiveIndex(index);
    pauseRailBriefly();
  };

  const scrollRail = (direction: 'previous' | 'next') => {
    const rail = railRef.current;

    if (!rail) return;

    pauseRailBriefly();
    rail.scrollBy({
      left: direction === 'previous' ? -320 : 320,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleRailMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !railRef.current) return;

    isDraggingRef.current = true;
    suppressClickRef.current = false;
    dragStartXRef.current = event.pageX;
    dragStartScrollRef.current = railRef.current.scrollLeft;
    setIsDragging(true);
    setIsRailPaused(true);
  };

  const handleRailMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;

    if (!isDraggingRef.current || !rail) return;

    const distance = event.pageX - dragStartXRef.current;

    if (Math.abs(distance) > 4) {
      suppressClickRef.current = true;
      event.preventDefault();
    }

    rail.scrollLeft = dragStartScrollRef.current - distance;
  };

  const finishRailDrag = () => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    setIsDragging(false);

    window.setTimeout(() => {
      suppressClickRef.current = false;
      setIsRailPaused(false);
    }, 140);
  };

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#07131D] py-16 text-white sm:py-20"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-black sm:text-5xl">
            {t.video.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/68">
            {t.video.subtitle}
          </p>
        </Reveal>

        <Reveal
          variant="scale-in"
          className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-lg border border-white/10 bg-black/[0.42] shadow-[0_28px_80px_rgba(0,0,0,0.28)]"
        >
          <div className="relative aspect-[4/5] min-h-[360px] overflow-hidden bg-black sm:aspect-[16/10] lg:aspect-[16/9]">
            <img
              src={activeVideo.poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/45" />
            <video
              key={activeVideo.id}
              ref={(node) => {
                featuredVideoRef.current = node;
              }}
              className="relative z-10 h-full w-full object-contain"
              muted
              loop
              controls
              playsInline
              preload="metadata"
              poster={activeVideo.poster}
            >
              <source src={activeVideo.src} type="video/mp4" />
            </video>
          </div>
          <div className="grid gap-2 border-t border-white/10 bg-white/[0.04] p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
            <div>
              <h3 className="text-xl font-black text-white sm:text-2xl">
                {activeCopy.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-white/64">
                {activeCopy.description}
              </p>
            </div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#5BC8EE]">
              {t.video.guide}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollRail('previous')}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white transition hover:border-[#5BC8EE]/60 hover:bg-white/[0.14]"
            aria-label={t.video.previousLabel}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollRail('next')}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white transition hover:border-[#5BC8EE]/60 hover:bg-white/[0.14]"
            aria-label={t.video.nextLabel}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div
          ref={railRef}
          className={`mt-4 flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
          onMouseDown={handleRailMouseDown}
          onMouseMove={handleRailMouseMove}
          onMouseUp={finishRailDrag}
          onMouseLeave={() => {
            finishRailDrag();
            setIsRailPaused(false);
          }}
          onMouseEnter={() => setIsRailPaused(true)}
          onFocus={() => setIsRailPaused(true)}
          onBlur={() => setIsRailPaused(false)}
        >
          {experienceVideos.map((video, index) => {
            const copy = getVideoCopy(video.titleKey);
            const isActive = index === activeIndex;

            return (
              <button
                key={video.id}
                type="button"
                onClick={() => selectVideo(index)}
                className={`group relative min-w-[78%] snap-start overflow-hidden rounded-lg border bg-white/[0.055] text-left transition duration-300 sm:min-w-[42%] lg:min-w-[270px] xl:min-w-[300px] ${
                  isActive
                    ? 'border-[#5BC8EE]/80 shadow-[0_18px_46px_rgba(91,200,238,0.18)]'
                    : 'border-white/10 hover:border-[#F4CF2F]/60 hover:bg-white/[0.075]'
                }`}
                aria-label={`${t.video.playLabel}: ${copy.title}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={video.poster}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/66 via-black/10 to-transparent" />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/18 text-white backdrop-blur transition duration-300 group-hover:scale-105 group-hover:bg-[#5BC8EE]/80">
                    <Play size={15} fill="currentColor" />
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="truncate text-sm font-black text-white">
                    {copy.title}
                  </h3>
                  <p className="mt-1 truncate text-xs leading-relaxed text-white/58">
                    {copy.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
