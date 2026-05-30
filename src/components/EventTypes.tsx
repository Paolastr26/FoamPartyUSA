import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

const mobileFeaturedIndexes = new Set([0, 1, 2, 4, 5, 13]);

export default function EventTypes() {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="event-types" className="bg-[#FAFAF7] py-12 sm:py-20">
      <Container>
        <Reveal className="mx-auto mb-7 max-w-3xl text-center sm:mb-8">
          <h2 className="text-3xl font-black text-[#2C2C2A] sm:text-4xl">
            {t.eventTypes.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5F5D57]">
            {t.eventTypes.subtitle}
          </p>
        </Reveal>

        <Reveal>
          <div
            id="event-types-list"
            className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3"
          >
            {t.eventTypes.items.map((eventType, index) => {
              const isFeatured = eventType === 'Glow Foam Party';
              const isVisibleOnMobile = isExpanded || mobileFeaturedIndexes.has(index);

              return (
                <span
                  key={eventType}
                  className={[
                    'min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-sm font-black leading-snug shadow-sm transition-colors',
                    isVisibleOnMobile ? 'inline-flex' : 'hidden sm:inline-flex',
                    isFeatured
                      ? 'border-[#5BC8EE] bg-[#061D2F] text-white shadow-[0_16px_34px_rgba(6,29,47,0.16)]'
                      : 'border-[#061D2F]/10 bg-white text-[#2C2C2A] hover:border-[#5BC8EE]/60 hover:text-[#007FA3]',
                  ].join(' ')}
                >
                  <Sparkles
                    size={15}
                    className={isFeatured ? 'text-[#F4CF2F]' : 'text-[#5BC8EE]'}
                    aria-hidden="true"
                  />
                  {eventType}
                </span>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-6 text-center sm:hidden">
          <button
            type="button"
            className="rounded-full border border-[#061D2F]/12 bg-white px-5 py-3 text-sm font-black text-[#061D2F] shadow-sm transition hover:border-[#5BC8EE]/60 hover:text-[#007FA3]"
            aria-expanded={isExpanded}
            aria-controls="event-types-list"
            onClick={() => setIsExpanded((current) => !current)}
          >
            {isExpanded ? t.eventTypes.showLessLabel : t.eventTypes.viewAllLabel}
          </button>
        </div>
      </Container>
    </section>
  );
}
