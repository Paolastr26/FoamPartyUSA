import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { site } from '../data/site';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

export default function ContactCTA() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="contact-cta-section py-20">
      <Container className="max-w-[720px] text-center">
        <Reveal>
          <p className="mb-3 text-xs font-black uppercase tracking-[3px] text-[#5BC8EE]">
            {t.contactCta.eyebrow}
          </p>

          <h3 className="mx-auto mb-6 max-w-xl text-3xl font-black text-white sm:text-4xl">
            {t.contactCta.title}
          </h3>

          <a
            href={site.directContactHref}
            className="subscribe-contact-button inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-black transition-all duration-300 hover:-translate-y-0.5"
          >
            <MessageCircle size={19} />
            {t.contactCta.button}
          </a>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/[0.72]">
            {t.contactCta.note}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
