import { useLanguage } from '../context/LanguageContext';
import { Star } from 'lucide-react';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';
import Stagger from './motion/Stagger';

export default function Testimonials() {
  const { t } = useLanguage();

  const reviews = [
    {
      text: t.testimonials.review1.text,
      author: t.testimonials.review1.author,
      rotation: '-1deg',
      dots: ['#E1F7F2', '#5BC8EE', '#A78BFA'],
    },
    {
      text: t.testimonials.review2.text,
      author: t.testimonials.review2.author,
      rotation: '1.5deg',
      dots: ['#F0EEFF', '#A78BFA', '#F472B6'],
    },
    {
      text: t.testimonials.review3.text,
      author: t.testimonials.review3.author,
      rotation: '-0.5deg',
      dots: ['#FFF0E8', '#F472B6', '#5BC8EE'],
    },
  ];

  return (
    <section className="bg-[#FAFAF7] py-24">
      <Container>
        <SectionHeader
          title={t.testimonials.title}
          accent={t.testimonials.titleAccent}
          className="mb-16"
        />

        <Stagger className="grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="media-lift relative rounded-lg border border-[#E5E0D5] bg-[#FFFDF5] p-8"
              style={{
                transform: `rotate(${review.rotation})`,
                transition: 'transform 0.3s ease',
              }}
            >
              <div className="absolute right-4 top-4 flex gap-2" aria-hidden="true">
                {review.dots.map((color, dotIndex) => (
                  <div
                    key={dotIndex}
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="mb-4 flex gap-1" aria-label="5 star review">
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
                "{review.text}"
              </p>

              <p
                className="text-xl text-[#007FA3]"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                - {review.author}
              </p>
            </article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
