import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './motion/Reveal';
import Stagger from './motion/Stagger';
import Container from './ui/Container';

export default function EventTypes() {
  const { t } = useLanguage();

  return (
    <section id="event-types" className="bg-[#FAFAF7] py-16 sm:py-20">
      <Container>
        <Reveal className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-3xl font-black text-[#2C2C2A] sm:text-4xl">
            {t.eventTypes.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5F5D57]">
            {t.eventTypes.subtitle}
          </p>
        </Reveal>

        <Stagger
          className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3"
          step={35}
        >
          {t.eventTypes.items.map((eventType) => {
            const isFeatured = eventType === 'Glow Foam Party';

            return (
              <span
                key={eventType}
                className={[
                  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-sm font-black leading-snug shadow-sm transition-colors',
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
        </Stagger>
      </Container>
    </section>
  );
}
