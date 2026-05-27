import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import Reveal from './motion/Reveal';

export default function PhotoMarquee() {
  const { t } = useLanguage();

  const row1 = [...media.gallery, ...media.gallery];
  const row2 = [...media.gallery, ...media.gallery].reverse();

  const renderItem = (item: (typeof media.gallery)[number], index: number, row: string) => (
    <figure
      key={`${row}-${item.label}-${index}`}
      className={`image-card media-lift group relative h-[220px] shrink-0 overflow-hidden rounded-lg bg-[#2C2C2A] ${
        'featured' in item && item.featured ? 'w-[420px]' : 'w-[300px]'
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
      <Reveal className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[3px] text-[#5BC8EE]">
          {t.marquee.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">
          {t.marquee.title}
          <span className="text-[#5BC8EE]">{t.marquee.titleAccent}</span>
        </h2>
      </Reveal>

      <div className="marquee-container overflow-hidden">
        <div className="marquee-fade-mask mb-4">
          <div className="flex marquee-left gap-4">
            {row1.map((item, index) => renderItem(item, index, 'row1'))}
          </div>
        </div>

        <div className="marquee-fade-mask">
          <div className="flex marquee-right gap-4">
            {row2.map((item, index) => renderItem(item, index, 'row2'))}
          </div>
        </div>
      </div>
    </section>
  );
}
