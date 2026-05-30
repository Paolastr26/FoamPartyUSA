import { CloudSun, Droplets, Layers, MapPin, ShieldCheck, Users, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './motion/Reveal';
import Stagger from './motion/Stagger';
import Container from './ui/Container';

const requirementIcons = [Zap, Droplets, MapPin, Layers, ShieldCheck, Users];

export default function SetupRequirements() {
  const { t } = useLanguage();

  return (
    <section id="setup-requirements" className="bg-[#061D2F] py-16 text-white sm:py-20">
      <Container>
        <Reveal className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-3xl font-black sm:text-4xl">
            {t.setupRequirements.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/72">
            {t.setupRequirements.subtitle}
          </p>
        </Reveal>

        <Stagger className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3" step={55}>
          {t.setupRequirements.items.map((item, index) => {
            const Icon = requirementIcons[index] ?? ShieldCheck;

            return (
              <div
                key={item}
                className="flex min-h-[88px] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-4 shadow-[0_18px_42px_rgba(0,0,0,0.16)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#5BC8EE]/15 text-[#5BC8EE]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <p className="text-sm font-black leading-snug text-white/88">
                  {item}
                </p>
              </div>
            );
          })}
        </Stagger>

        <Reveal className="mx-auto mt-6 flex max-w-3xl items-start gap-3 rounded-lg border border-[#F4CF2F]/20 bg-[#F4CF2F]/10 p-4 text-left">
          <CloudSun size={20} className="mt-0.5 shrink-0 text-[#F4CF2F]" aria-hidden="true" />
          <p className="text-sm font-semibold leading-relaxed text-white/78">
            {t.setupRequirements.weatherNote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
