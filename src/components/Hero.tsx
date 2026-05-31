import { ArrowRight, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import { site } from '../data/site';
import Reveal from './motion/Reveal';
import Button from './ui/Button';
import Container from './ui/Container';

export default function Hero() {
  const { t } = useLanguage();
  const trustItems = [
    { label: t.hero.trustSafe, color: '#5BC8EE' },
    { label: t.hero.trustSetup, color: '#F4CF2F' },
    { label: t.hero.trustEvents, color: '#F06A16' },
  ];

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden bg-[#061D2F] bg-cover bg-center"
      aria-labelledby="hero-title"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(6,29,47,0.64) 0%, rgba(6,29,47,0.44) 42%, rgba(6,29,47,0.34) 100%), url(${media.heroBackground})`,
        backgroundPosition: 'center top',
      }}
    >
      <Container className="relative z-10 py-20 pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <Reveal className="mb-6 inline-flex">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#5BC8EE] bg-[#061D2F]/60 px-4 py-2 text-sm font-black tracking-wide text-[#BDEEFF] shadow-[0_10px_30px_rgba(91,200,238,0.18)] backdrop-blur">
                <Sparkles size={16} className="text-[#F4CF2F]" fill="#F4CF2F" />
                {site.established} - {site.location}
              </span>
            </Reveal>

            <h1 id="hero-title" className="mb-6">
              <Reveal as="span" className="block" delay={80}>
                <span className="block text-5xl font-black leading-tight text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-[76px]">
                  {t.hero.welcome}
                </span>
              </Reveal>
              <Reveal as="span" className="mt-1 block" delay={170}>
                <span className="gradient-text block text-5xl font-black leading-tight sm:text-6xl lg:text-[76px]">
                  {t.hero.title}
                </span>
              </Reveal>
            </h1>

            <Reveal delay={260}>
              <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-white/[0.82] drop-shadow-[0_4px_18px_rgba(0,0,0,0.34)] lg:mx-0">
                {t.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={340}>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <Button href="#book" size="lg">
                  {t.hero.bookNow}
                  <ArrowRight size={20} />
                </Button>
                <Button
                  href={site.directContactHref}
                  variant="outline"
                  size="lg"
                  className="subscribe-contact-button"
                >
                  <Phone size={19} />
                  {t.hero.contactUs}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={430}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
                {trustItems.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-white/[0.82] drop-shadow-[0_3px_12px_rgba(0,0,0,0.32)]"
                  >
                    <span
                      className="h-2 w-2 rounded-full shadow-[0_0_18px_currentColor]"
                      style={{ backgroundColor: item.color, color: item.color }}
                    />
                    {item.label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={220} variant="scale-in" className="flex justify-center lg:justify-end">
            <div
              className="relative blob-animate-breathe"
              style={{
                width: 'clamp(290px, 78vw, 500px)',
                height: 'clamp(360px, 84vw, 620px)',
              }}
            >
              <svg
                viewBox="0 0 500 620"
                className="absolute inset-0 h-full w-full text-[#5BC8EE]"
                style={{ overflow: 'visible' }}
                aria-hidden="true"
              >
                <path
                  d="M255,40 C395,45 470,165 452,306 C438,445 348,590 218,566 C88,543 35,422 55,283 C74,150 120,36 255,40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="blob-animate-border"
                />
              </svg>

              <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <clipPath id="heroBlobClip" clipPathUnits="objectBoundingBox">
                    <path d="M0.51,0.065 C0.79,0.073 0.94,0.266 0.904,0.494 C0.876,0.718 0.696,0.952 0.436,0.913 C0.176,0.876 0.07,0.681 0.11,0.456 C0.148,0.242 0.24,0.058 0.51,0.065" />
                  </clipPath>
                </defs>
              </svg>

              <div
                className="absolute inset-3 overflow-hidden bg-[#E1F7F2]"
                style={{ clipPath: 'url(#heroBlobClip)' }}
              >
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={media.groupPhoto}
                >
                  <source src={media.heroVideo} type="video/mp4" />
                </video>
              </div>

              <div className="absolute bottom-6 left-2 rounded-lg bg-white/90 px-4 py-3 shadow-xl backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#007FA3]">
                  Real event clip
                </p>
                <p className="text-sm font-black text-[#2C2C2A]">
                  Foam + music + motion
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
