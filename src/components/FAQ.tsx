import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
    { q: t.faq.q6, a: t.faq.a6 },
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24" style={{ background: '#F0EEFF' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[#2C2C2A] font-black text-4xl">
            {t.faq.title}
            <span className="text-[#A78BFA]">{t.faq.titleAccent}</span>
            {t.faq.titleEnd}
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-0">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index} className="border-b border-[#D3CFFF] last:border-b-0">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full text-left py-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-[#2C2C2A] font-bold text-base">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#A78BFA] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`accordion-content ${isOpen ? 'open' : ''}`}
                  style={{
                    maxHeight: isOpen ? '500px' : '0',
                  }}
                >
                  <div
                    className="pb-6 pl-4 border-l-[3px] border-[#38C9B0] ml-1"
                  >
                    <p className="text-[#888780] text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
