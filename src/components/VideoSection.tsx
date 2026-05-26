import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Volume2, VolumeX } from 'lucide-react';

export default function VideoSection() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play().catch(() => {
                // Autoplay was prevented, user interaction required
              });
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
    >
      {/* CLIENT: replace main-video.mp4 with actual video file */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#1A1A18] via-[#2C2C2A] to-[#1A1A18]">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          onError={(e) => {
            (e.target as HTMLVideoElement).style.opacity = '0';
          }}
        >
          <source src="/src/assets/main-video.mp4" type="video/mp4" />
        </video>
        {/* Placeholder when video doesn't load */}
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#38C9B0]/20 via-[#A78BFA]/20 to-[#F472B6]/20">
          <div className="text-center">
            <div className="text-8xl mb-4">🫧</div>
            <p className="text-white/50 text-sm">Video Placeholder</p>
          </div>
        </div>
      </div>

      {/* Overlay text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2
          className="text-white font-black text-5xl sm:text-6xl lg:text-[64px] text-center px-4"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
        >
          {t.video.overlay}
        </h2>
      </div>

      {/* Mute toggle button */}
      <button
        onClick={toggleMute}
        className="absolute bottom-4 right-4 bg-white/50 backdrop-blur-sm p-3 rounded-full transition-colors hover:bg-white/70"
        aria-label="Toggle sound"
      >
        {isMuted ? (
          <VolumeX size={20} className="text-white" />
        ) : (
          <Volume2 size={20} className="text-white" />
        )}
      </button>
    </section>
  );
}
