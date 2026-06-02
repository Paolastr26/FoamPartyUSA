import { useLanguage } from '../hooks/useLanguage';
import apcaLogo from '../assets/partners/apca-logo.png';
import drcLogo from '../assets/partners/drc-printing.jpeg';
import froggysFogLogo from '../assets/partners/froggys-fog-logo.png';
import nacaLogo from '../assets/partners/naca-mid-atlantic.png';
import Stagger from './motion/Stagger';
import Container from './ui/Container';
import SectionHeader from './ui/SectionHeader';

const partners = [
  {
    name: 'DRC Printing',
    logo: drcLogo,
    href: 'https://www.drcprint.com',
  },
  {
    name: 'APCA',
    logo: apcaLogo,
  },
  {
    name: 'NACA Mid Atlantic',
    logo: nacaLogo,
  },
  {
    name: "Froggy's Fog",
    logo: froggysFogLogo,
    alt: "Froggy's Fog",
    href: 'https://www.froggysfog.com/fluids/foam-fluid',
  },
];

export default function OurPartners() {
  const { t } = useLanguage();

  return (
    <section id="partners" className="bg-[#FAFAF7] py-20">
      <Container>
        <SectionHeader
          eyebrow={t.partners.eyebrow}
          title={t.partners.title}
          accent={t.partners.titleAccent}
          className="mb-12"
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => {
            const content = (
              <div className="partner-logo-card flex h-32 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111A22] p-6 shadow-[0_18px_48px_rgba(6,29,47,0.16)]">
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={partner.alt ?? `${partner.name} logo`}
                    className="max-h-20 max-w-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-center text-2xl font-black text-white">
                    {partner.name}
                  </span>
                )}
              </div>
            );

            return partner.href ? (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={partner.name}
              >
                {content}
              </a>
            ) : (
              <div key={partner.name}>{content}</div>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
