import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import { Volume2, VolumeX } from 'lucide-react';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

export default function VideoSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<HTMLVideoElement[]>([]);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const node = sectionRef.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        videoRefs.current.forEach((video) => {
          if (!video) return;

          if (entry.isIntersecting) {
            video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const clips = [
    { src: media.foamFieldVideo, label: t.video.clipFoam },
    { src: media.streetFoamVideo, label: t.video.clipStreet },
    { src: media.crowdVideo, label: t.video.clipCrowd },
  ];

  const toggleMute = () => {
    const featuredVideo = videoRefs.current[0];

    if (featuredVideo) {
      featuredVideo.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#11110F] py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="text-center lg:text-left">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-[#5BC8EE]">
              {t.video.eyebrow}
            </p>
            <h2 className="text-4xl font-black text-white sm:text-5xl">
              {t.video.title}
              <span className="text-[#A78BFA]">{t.video.titleAccent}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/62 lg:mx-0">
              {t.video.subtitle}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-[1.08fr_0.92fr]">
            <Reveal variant="scale-in" className="video-card media-lift relative overflow-hidden rounded-lg bg-[#2C2C2A]">
              <video
                ref={(node) => {
                  if (node) videoRefs.current[0] = node;
                }}
                className="aspect-[9/16] h-full min-h-[520px] w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src={media.glowVideo} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#5BC8EE]">
                  {t.video.glowEyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-black text-white">
                  {t.video.glowTitle}
                </h3>
              </div>
              <button
                onClick={toggleMute}
                className="absolute right-4 top-4 rounded-full bg-white/18 p-3 text-white backdrop-blur transition-colors hover:bg-white/28"
                aria-label="Toggle featured video sound"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </Reveal>

            <div className="grid gap-4">
              {clips.map((clip, index) => (
                <Reveal
                  key={clip.label}
                  delay={120 + index * 90}
                  className="video-card media-lift relative min-h-[164px] overflow-hidden rounded-lg bg-[#2C2C2A]"
                >
                  <video
                    ref={(node) => {
                      if (node) videoRefs.current[index + 1] = node;
                    }}
                    className="h-full min-h-[164px] w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  >
                    <source src={clip.src} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-black/0" />
                  <p className="absolute bottom-4 left-4 text-sm font-black uppercase tracking-[2px] text-white">
                    {clip.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
