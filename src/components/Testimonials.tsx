import { useLanguage } from '../context/LanguageContext';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const { t } = useLanguage();

  const reviews = [
    {
      text: t.testimonials.review1.text,
      author: t.testimonials.review1.author,
      rotation: '-1deg',
      dots: ['#E1F7F2', '#38C9B0', '#A78BFA'],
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
      dots: ['#FFF0E8', '#F472B6', '#38C9B0'],
    },
  ];

  return (
    <section className="py-24" style={{ background: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[#2C2C2A] font-black text-4xl">
            {t.testimonials.title}
            <span className="text-[#38C9B0]">{t.testimonials.titleAccent}</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="relative p-8 rounded-[24px] border border-[#E5E0D5]"
              style={{
                background: '#FFFDF5',
                transform: `rotate(${review.rotation})`,
                transition: 'transform 0.3s ease',
              }}
            >
              {/* Decorative dots */}
              <div className="absolute top-4 right-4 flex gap-2">
                {review.dots.map((color, dotIndex) => (
                  <div
                    key={dotIndex}
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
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

              {/* Review text */}
              <p className="text-[#2C2C2A] text-[15px] italic leading-[1.8] mb-6">
                "{review.text}"
              </p>

              {/* Author */}
              <p
                className="text-[#38C9B0] text-xl"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                — {review.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
