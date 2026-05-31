import { Star } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { customerReviews } from '../data/reviews';
import { site } from '../data/site';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';
import Stagger from './motion/Stagger';

export default function Testimonials() {
  const { t } = useLanguage();
  const accentDots = [
    ['#E1F7F2', '#5BC8EE', '#A78BFA'],
    ['#F0EEFF', '#A78BFA', '#F472B6'],
    ['#FFF0E8', '#F472B6', '#5BC8EE'],
  ];
  const rotations = ['-1deg', '1.5deg', '-0.5deg'];

  return (
    <section className="bg-[#FAFAF7] py-24">
      <Container>
        <SectionHeader
          title={t.testimonials.title}
          accent={t.testimonials.titleAccent}
          className="mb-16"
        />

        {customerReviews.length > 0 && (
          <Stagger className="grid gap-8 md:grid-cols-3">
            {customerReviews.map((review, index) => {
              const dots = accentDots[index % accentDots.length];
              const rotation = rotations[index % rotations.length];

              return (
                <article
                  key={review.id}
                  className="media-lift relative rounded-lg border border-[#E5E0D5] bg-[#FFFDF5] p-8"
                  style={{
                    transform: `rotate(${rotation})`,
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <div className="absolute right-4 top-4 flex gap-2" aria-hidden="true">
                    {dots.map((color, dotIndex) => (
                      <div
                        key={dotIndex}
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>

                  <div className="mb-4 flex gap-1" aria-label={t.testimonials.starLabel}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill="#F472B6"
                        strokeWidth={0}
                        className="text-[#F472B6]"
                      />
                    ))}
                  </div>

                  <p className="mb-6 text-[15px] italic leading-[1.8] text-[#2C2C2A]">
                    "{review.excerpt}"
                  </p>

                  <div className="flex items-end justify-between gap-4">
                    <p
                      className="text-xl text-[#007FA3]"
                      style={{ fontFamily: "'Caveat', cursive" }}
                    >
                      - {review.firstName}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-[1.8px] text-[#888780]">
                      {t.testimonials.googleSource}
                    </p>
                  </div>
                </article>
              );
            })}
          </Stagger>
        )}

        <div className={customerReviews.length > 0 ? 'mt-12 text-center' : 'text-center'}>
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-outline inline-flex rounded-full px-7 py-3 text-sm font-black uppercase tracking-[1.6px] transition"
          >
            {t.testimonials.googleCta}
          </a>
        </div>
      </Container>
    </section>
  );
}
