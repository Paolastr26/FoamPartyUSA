import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#FAFAF7' }}>
      {/* Background bubble pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2338C9B0' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='20'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 pt-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Left content */}
          <div className="w-full lg:w-[55%] text-center lg:text-left">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#A78BFA] text-[#A78BFA] text-sm font-semibold tracking-wide">
                {t.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="mb-6">
              <span className="block text-[#2C2C2A] font-black text-5xl sm:text-6xl lg:text-[80px] leading-tight">
                {t.hero.welcome}
              </span>
              <span className="block gradient-text font-black text-5xl sm:text-6xl lg:text-[80px] leading-tight mt-1">
                {t.hero.title}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#888780] text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {t.hero.subtitle}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#book"
                className="btn-teal bg-[#38C9B0] text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg"
              >
                {t.hero.bookNow}
              </a>
              <a
                href="#contact"
                className="btn-outline border-2 border-[#38C9B0] text-[#38C9B0] px-8 py-4 rounded-full font-bold text-lg"
              >
                {t.hero.contactUs}
              </a>
            </div>
          </div>

          {/* Right content - Blob with video */}
          <div className="w-full lg:w-[45%] flex items-center justify-center">
            <div
              className="relative blob-animate-breathe"
              style={{
                width: 'clamp(280px, 80vw, 500px)',
                height: 'clamp(280px, 80vw, 500px)',
              }}
            >
              {/* Animated blob border */}
              <svg
                viewBox="0 0 500 500"
                className="absolute inset-0 w-full h-full blob-animate-border"
                style={{ overflow: 'visible' }}
              >
                <path
                  d="M250,50 C380,50 450,150 450,250 C450,380 350,470 250,450 C150,430 80,380 50,250 C30,150 120,50 250,50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="blob-animate-border"
                />
              </svg>

              {/* Clip path for blob shape */}
              <svg className="absolute inset-0 w-full h-full">
                <defs>
                  <clipPath id="heroBlobClip">
                    <path d="M250,50 C380,50 450,150 450,250 C450,380 350,470 250,450 C150,430 80,380 50,250 C30,150 120,50 250,50" />
                  </clipPath>
                </defs>
              </svg>

              {/* Video inside blob */}
              {/* CLIENT: replace /src/assets/hero-video.mp4 with actual video file */}
              <div
                className="absolute inset-0 rounded-[50%] overflow-hidden"
                style={{
                  clipPath: 'url(#heroBlobClip)',
                }}
              >
                {/* CLIENT: replace hero-video.mp4 with actual video file */}
                <div className="w-full h-full bg-gradient-to-br from-[#E1F7F2] via-[#F0EEFF] to-[#FFF0E8] flex items-center justify-center">
                  <video
                    className="absolute inset-0 w-full h-full object-cover opacity-0"
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={(e) => {
                      (e.target as HTMLVideoElement).style.opacity = '0';
                    }}
                  >
                    <source src="/src/assets/hero-video.mp4" type="video/mp4" />
                  </video>
                  {/* Placeholder gradient */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="text-5xl">🫧</div>
                    <span className="text-[#888780] text-sm font-medium">Video Placeholder</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
