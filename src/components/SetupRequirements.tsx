import { useState } from 'react';
import { CloudSun, Droplets, Layers, MapPin, ShieldCheck, Users, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Reveal from './motion/Reveal';
import Stagger from './motion/Stagger';
import Container from './ui/Container';

const requirementIcons = [Zap, Droplets, MapPin, Layers, ShieldCheck, Users];

export default function SetupRequirements() {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="setup-requirements" className="bg-[#FAFAF7] py-12 sm:py-16">
      <Container>
        <Reveal className="mx-auto max-w-6xl rounded-lg bg-[#061D2F] p-5 text-white shadow-[0_24px_70px_rgba(6,29,47,0.22)] sm:p-8">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-black sm:text-4xl">
                {t.setupRequirements.title}
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/72 lg:mx-0">
                {t.setupRequirements.subtitle}
              </p>

              <button
                type="button"
                className="mt-5 rounded-full border border-white/12 bg-white/8 px-5 py-3 text-sm font-black text-white transition hover:border-[#5BC8EE]/70 hover:bg-white/12 sm:hidden"
                aria-expanded={isExpanded}
                aria-controls="setup-requirements-content"
                onClick={() => setIsExpanded((current) => !current)}
              >
                {isExpanded
                  ? t.setupRequirements.hideLabel
                  : t.setupRequirements.viewLabel}
              </button>
            </div>

            <div id="setup-requirements-content" className="space-y-4">
              <Stagger
                className={`${isExpanded ? 'grid' : 'hidden'} gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3`}
                step={55}
              >
                {t.setupRequirements.items.map((item, index) => {
                  const Icon = requirementIcons[index] ?? ShieldCheck;

                  return (
                    <div
                      key={item}
                      className="flex min-h-[78px] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-3.5"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#5BC8EE]/15 text-[#5BC8EE]">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <p className="text-sm font-black leading-snug text-white/88">
                        {item}
                      </p>
                    </div>
                  );
                })}
              </Stagger>

              <div className={`${isExpanded ? 'flex' : 'hidden'} items-start gap-3 rounded-lg border border-[#F4CF2F]/20 bg-[#F4CF2F]/10 p-4 text-left sm:flex`}>
                <CloudSun size={20} className="mt-0.5 shrink-0 text-[#F4CF2F]" aria-hidden="true" />
                <p className="text-sm font-semibold leading-relaxed text-white/78">
                  {t.setupRequirements.weatherNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
