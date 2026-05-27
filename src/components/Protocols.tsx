import { useLanguage } from '../context/LanguageContext';
import { Shield, Wrench, PartyPopper } from 'lucide-react';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';
import Stagger from './motion/Stagger';

export default function Protocols() {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Shield,
      title: t.protocols.card1.title,
      body: t.protocols.card1.body,
      accentColor: '#5BC8EE',
      number: '01',
    },
    {
      icon: Wrench,
      title: t.protocols.card2.title,
      body: t.protocols.card2.body,
      accentColor: '#F4CF2F',
      number: '02',
    },
    {
      icon: PartyPopper,
      title: t.protocols.card3.title,
      body: t.protocols.card3.body,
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
          className="mb-16"
        />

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
              </div>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
