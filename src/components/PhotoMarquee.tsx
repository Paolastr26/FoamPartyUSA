import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PhotoMarquee() {
  const { t } = useLanguage();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const eventNames = [
    t.marquee.event1,
    t.marquee.event2,
    t.marquee.event3,
    t.marquee.event4,
    t.marquee.event5,
    t.marquee.event6,
    t.marquee.event7,
    t.marquee.event8,
    t.marquee.event9,
    t.marquee.event10,
  ];

  // Placeholder gradients for photos
  const gradients = [
    'from-[#38C9B0] to-[#A78BFA]',
    'from-[#A78BFA] to-[#F472B6]',
    'from-[#F472B6] to-[#38C9B0]',
    'from-[#E1F7F2] to-[#F0EEFF]',
    'from-[#F0EEFF] to-[#FFF0E8]',
    'from-[#38C9B0] to-[#F472B6]',
    'from-[#A78BFA] to-[#38C9B0]',
    'from-[#F472B6] to-[#A78BFA]',
    'from-[#FFF0E8] to-[#E1F7F2]',
    'from-[#E1F7F2] to-[#F472B6]',
  ];

  // Create row1 (moves left) and row2 (moves right)
  // Each row contains all 10 photos duplicated for seamless loop
  const row1 = [...eventNames, ...eventNames];
  const row2 = [...eventNames, ...eventNames].reverse();

  return (
    <section id="gallery" className="py-20" style={{ background: '#1A1A18' }}>
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-[#38C9B0] text-xs tracking-[3px] font-semibold uppercase">
          {t.marquee.eyebrow}
        </p>
      </div>

      {/* Marquee Container */}
      <div className="marquee-container overflow-hidden">
        {/* Row 1 - moves left */}
        <div className="marquee-fade-mask mb-4">
          <div className="flex marquee-left" style={{ gap: '16px' }}>
            {row1.map((name, index) => {
              const actualIndex = index % 10;
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={`row1-${index}`}
                  className="relative shrink-0 w-[280px] h-[200px] rounded-[14px] overflow-hidden cursor-pointer group"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Photo placeholder */}
                  {/* CLIENT: replace with actual event photos from /src/assets/events/event01.jpg through event10.jpg */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${gradients[actualIndex]} flex items-center justify-center`}
                  >
                    <span className="text-white/30 text-lg font-bold">
                      {name}
                    </span>
                  </div>

                  {/* Hover label */}
                  {isHovered && (
                    <div className="absolute inset-x-0 bottom-0 bg-[#2C2C2A]/90 py-3 px-4 text-center transition-all">
                      <span className="text-white text-sm font-semibold">
                        {name}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Row 2 - moves right */}
        <div className="marquee-fade-mask">
          <div className="flex marquee-right" style={{ gap: '16px' }}>
            {row2.map((name, index) => {
              const actualIndex = (10 - (index % 10) - 1) % 10;
              const isHovered = hoveredIndex === index + 100;

              return (
                <div
                  key={`row2-${index}`}
                  className="relative shrink-0 w-[280px] h-[200px] rounded-[14px] overflow-hidden cursor-pointer group"
                  onMouseEnter={() => setHoveredIndex(index + 100)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Photo placeholder */}
                  {/* CLIENT: replace with actual event photos from /src/assets/events/event01.jpg through event10.jpg */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${gradients[actualIndex]} flex items-center justify-center`}
                  >
                    <span className="text-white/30 text-lg font-bold">
                      {name}
                    </span>
                  </div>

                  {/* Hover label */}
                  {isHovered && (
                    <div className="absolute inset-x-0 bottom-0 bg-[#2C2C2A]/90 py-3 px-4 text-center transition-all">
                      <span className="text-white text-sm font-semibold">
                        {name}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
