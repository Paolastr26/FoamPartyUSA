import { useLanguage } from '../context/LanguageContext';
import { Award, Heart, Shield } from 'lucide-react';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';
import Stagger from './motion/Stagger';

export default function Protocols() {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Award,
      title: t.protocols.card1.title,
      body: t.protocols.card1.body,
      tags: t.protocols.card1.tags,
      accentColor: '#5BC8EE',
      number: '01',
    },
    {
      icon: Heart,
      title: t.protocols.card2.title,
      body: t.protocols.card2.body,
      tags: t.protocols.card2.tags,
      accentColor: '#F4CF2F',
      number: '02',
    },
    {
      icon: Shield,
      title: t.protocols.card3.title,
      body: t.protocols.card3.body,
      tags: t.protocols.card3.tags,
      accentColor: '#F06A16',
      number: '03',
    },
  ];

  return (
    <section id="protocols" className="py-24" style={{ background: '#FAFAF7' }}>
      <Container>
        <SectionHeader
          eyebrow={t.protocols.eyebrow}
          title={t.protocols.title}
          accent={t.protocols.titleAccent}
          className="mb-5"
        />
        <p className="mx-auto mb-16 max-w-3xl text-center text-base leading-relaxed text-[#5F5D57]">
          {t.protocols.subtitle}
        </p>

        <Stagger className="grid gap-8 md:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="protocol-card protocol-card-dark group relative cursor-pointer overflow-hidden rounded-lg border border-white/[0.08] p-8"
              >
                <div
                  className="absolute right-4 top-4 select-none text-[116px] font-black leading-none transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  style={{ color: card.accentColor, opacity: 0.1 }}
                >
                  {card.number}
                </div>

                <div
                  className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] shadow-[0_16px_36px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:-translate-y-1"
                  style={{ color: card.accentColor }}
                >
                  <Icon
                    size={32}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <h3 className="mb-4 text-2xl font-black text-white">
                  {card.title}
                </h3>

                <p className="text-sm leading-[1.7] text-white/[0.72]">
                  {card.body}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.12] bg-white/[0.07] px-3 py-1 text-[11px] font-black uppercase tracking-[1.4px] text-white/[0.74]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
