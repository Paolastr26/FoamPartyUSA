import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Shield, Wrench, PartyPopper } from 'lucide-react';

export default function Protocols() {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Shield,
      title: t.protocols.card1.title,
      body: t.protocols.card1.body,
      bgColor: '#E1F7F2',
      accentColor: '#38C9B0',
      number: '01',
    },
    {
      icon: Wrench,
      title: t.protocols.card2.title,
      body: t.protocols.card2.body,
      bgColor: '#F0EEFF',
      accentColor: '#A78BFA',
      number: '02',
    },
    {
      icon: PartyPopper,
      title: t.protocols.card3.title,
      body: t.protocols.card3.body,
      bgColor: '#FFF0E8',
      accentColor: '#F472B6',
      number: '03',
    },
  ];

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="protocols" className="py-24" style={{ background: '#FAFAF7' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#A78BFA] text-xs tracking-[3px] font-semibold uppercase mb-4">
            {t.protocols.eyebrow}
          </p>
          <h2 className="text-[#2C2C2A] font-black text-4xl">
            {t.protocols.title}
            <span className="text-[#38C9B0]">{t.protocols.titleAccent}</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const isHovered = hoveredCard === index;

            return (
              <div
                key={index}
                className="protocol-card relative p-8 rounded-[20px] overflow-hidden cursor-pointer group"
                style={{ backgroundColor: card.bgColor }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background number */}
                <div
                  className="absolute top-4 right-4 text-[120px] font-black leading-none select-none"
                  style={{ color: card.accentColor, opacity: 0.06 }}
                >
                  {card.number}
                </div>

                {/* Bubble pop animation */}
                {isHovered && (
                  <div
                    className="absolute top-4 right-4 w-5 h-5 rounded-full bubble-pop"
                    style={{ backgroundColor: card.accentColor, opacity: 0.8 }}
                  />
                )}

                {/* Icon */}
                <div className="mb-4">
                  <Icon size={32} style={{ color: card.accentColor }} />
                </div>

                {/* Title */}
                <h3 className="text-[#2C2C2A] font-black text-2xl mb-4">
                  {card.title}
                </h3>

                {/* Body */}
                <p className="text-[#888780] text-sm leading-[1.7]">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
