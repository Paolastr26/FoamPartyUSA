import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';
import Reveal from './motion/Reveal';

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const faqs = [
    { q: t.faq.q1, a: t.faq.a1 },
    { q: t.faq.q2, a: t.faq.a2 },
    { q: t.faq.q3, a: t.faq.a3 },
    { q: t.faq.q4, a: t.faq.a4 },
    { q: t.faq.q5, a: t.faq.a5 },
  ];

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-24"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(91,200,238,0.18), transparent 30%), radial-gradient(circle at 88% 4%, rgba(244,207,47,0.18), transparent 28%), #F7FBFC',
      }}
    >
      <Container className="max-w-4xl">
        <Reveal className="rounded-[28px] border border-[#DCEFF5] bg-white/[0.78] p-4 shadow-[0_24px_70px_rgba(6,29,47,0.1)] backdrop-blur sm:p-8">
          <SectionHeader
            title={t.faq.title}
            accent={t.faq.titleAccent}
            titleEnd={t.faq.titleEnd}
            className="mb-8"
          />

          <div id="faq-list" className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const isVisibleOnMobile = showAllMobile || index < 3;

              return (
                <div
                  key={index}
                  className={`faq-card rounded-lg border bg-white shadow-[0_12px_34px_rgba(6,29,47,0.06)] ${
                    isVisibleOnMobile ? 'block' : 'hidden sm:block'
                  } ${isOpen ? 'border-[#5BC8EE]' : 'border-[#DCEFF5]'}`}
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC8EE] sm:px-5"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black transition-colors duration-300 ${
                          isOpen
                            ? 'bg-[#5BC8EE] text-[#061D2F]'
                            : 'bg-[#061D2F] text-white'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-black text-[#17232F]">
                        {faq.q}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#5BC8EE]/30 bg-[#EAF9FC] text-[#007FA3] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown size={19} />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mx-4 border-t border-[#DCEFF5] pb-5 pt-4 sm:mx-5">
                        <p className="max-w-3xl text-sm leading-relaxed text-[#5A5A55]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <button
              type="button"
              className="rounded-full border border-[#061D2F]/12 bg-white px-5 py-3 text-sm font-black text-[#061D2F] shadow-sm transition hover:border-[#5BC8EE]/60 hover:text-[#007FA3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC8EE]"
              aria-expanded={showAllMobile}
              aria-controls="faq-list"
              onClick={() => setShowAllMobile((current) => !current)}
            >
              {showAllMobile ? t.faq.showLessLabel : t.faq.seeMoreLabel}
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
