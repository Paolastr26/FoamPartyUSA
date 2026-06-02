import { MouseEvent, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { customerReviews } from '../data/reviews';
import Container from './ui/Container';
import Reveal from './motion/Reveal';

export default function Testimonials() {
  const { t } = useLanguage();
  const railRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const scrollReviews = (direction: 'previous' | 'next') => {
    const rail = railRef.current;

    if (!rail) return;

    rail.scrollBy({
      left: direction === 'previous' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !railRef.current) return;

    isDraggingRef.current = true;
    dragStartXRef.current = event.pageX;
    dragStartScrollRef.current = railRef.current.scrollLeft;
    setIsDragging(true);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;

    if (!isDraggingRef.current || !rail) return;

    event.preventDefault();
    rail.scrollLeft = dragStartScrollRef.current - (event.pageX - dragStartXRef.current);
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;

    isDraggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section className="bg-[#FAFAF7] py-20">
      <Container>
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl text-left">
            <h2 className="text-4xl font-black text-[#2C2C2A] sm:text-5xl">
              {t.testimonials.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5D5A52]">
              {t.testimonials.subtitle}
            </p>
          </Reveal>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollReviews('previous')}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#2C2C2A]/10 bg-white text-[#2C2C2A] shadow-sm transition hover:border-[#5BC8EE]/60 hover:text-[#007FA3]"
              aria-label={t.testimonials.previousLabel}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews('next')}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#2C2C2A]/10 bg-white text-[#2C2C2A] shadow-sm transition hover:border-[#5BC8EE]/60 hover:text-[#007FA3]"
              aria-label={t.testimonials.nextLabel}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className={`flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={finishDrag}
          onMouseLeave={finishDrag}
        >
          {customerReviews.map((review, index) => (
            <Reveal
              key={review.id}
              delay={index * 70}
              className="min-w-[86%] snap-start sm:min-w-[48%] lg:min-w-[31%]"
            >
              <article className="media-lift relative flex min-h-[270px] flex-col justify-between rounded-lg border border-[#E5E0D5] bg-[#FFFDF5] p-6 shadow-[0_18px_48px_rgba(6,29,47,0.08)]">
                <div>
                  <div
                    className="mb-4 flex items-center gap-1 text-[#F472B6]"
                    aria-label={t.testimonials.starLabel}
                  >
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <Star key={starIndex} size={16} fill="currentColor" strokeWidth={0} />
                    ))}
                    <span className="ml-2 text-xs font-black uppercase tracking-[1.5px] text-[#007FA3]">
                      {t.testimonials.fiveStars}
                    </span>
                  </div>

                  <p className="text-[15px] italic leading-[1.75] text-[#2C2C2A]">
                    "{review.excerpt}"
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <p
                    className="text-2xl text-[#007FA3]"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    - {review.firstName}
                  </p>
                  <p className="text-xs font-black uppercase tracking-[1.8px] text-[#888780]">
                    {t.testimonials.googleSource}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
