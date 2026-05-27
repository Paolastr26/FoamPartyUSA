import { useLanguage } from '../context/LanguageContext';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

export default function PrivacyPolicy() {
  const { t } = useLanguage();

  return (
    <section id="privacy" className="bg-[#FAFAF7] pb-16 pt-32 sm:pb-20 sm:pt-36">
      <Container className="max-w-4xl">
        <Reveal>
          <div className="rounded-[28px] border border-[#061d2f]/10 bg-white p-6 shadow-[0_22px_70px_rgba(6,29,47,0.08)] sm:p-8">
            <p className="mb-3 text-xs font-black uppercase tracking-[3px] text-[#007FA3]">
              {t.privacy.eyebrow}
            </p>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-3xl font-black leading-tight text-[#061d2f] sm:text-4xl">
                {t.privacy.title}
              </h2>
              <p className="text-sm font-bold text-[#888780]">
                {t.privacy.updated}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.privacy.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#061d2f]/8 bg-[#FAFAF7] p-5"
                >
                  <h3 className="mb-2 text-base font-black text-[#061d2f]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2C2C2A]/76">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-6 rounded-2xl bg-[#061d2f] px-5 py-4 text-sm leading-relaxed text-white/78">
              {t.privacy.note}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
