import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import logo from '../assets/img/Logo-transparent.png';
import titleLogo from '../assets/img/foamPartyTextLogo-transparent.png';
import { site } from '../data/site';
import Button from './ui/Button';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.21-1.69 4.83 4.83 0 0 1-1.69-3.21h-3v11.84a2.89 2.89 0 0 1-5.79 1.15c-.09-.27-.15-.55-.15-.84a2.88 2.88 0 0 1 2.88-2.88c.29 0 .57.04.84.11V8.2a6.38 6.38 0 0 0-6.36 6.35 6.38 6.38 0 0 0 6.35 6.36 6.38 6.38 0 0 0 6.36-6.35v-2.92A8.21 8.21 0 0 0 22 5.5a8.21 8.21 0 0 0-2.41 1.19z" />
  </svg>
);

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/#faq', label: t.nav.faq },
    { href: '/#gallery', label: t.nav.gallery },
    { href: '/#videos', label: t.nav.videos },
  ];

  useEffect(() => {
    if (!mobileOpen) return;

    const originalOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className="navbar-solid fixed left-0 right-0 top-0 z-50 py-3 transition-all duration-300"
      >
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <a
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="Foam Party Pittsburgh home"
          >
            <img
              src={logo}
              alt=""
              className="h-14 w-16 object-contain sm:h-16 sm:w-[72px]"
              aria-hidden="true"
            />
            <img
              src={titleLogo}
              alt="Foam Party PGH"
              className="hidden h-12 w-[190px] object-contain object-left sm:block lg:h-14 lg:w-[220px]"
            />
          </a>

          <a
            href="/"
            className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 sm:hidden"
            aria-label="Foam Party Pittsburgh home"
          >
            <img
              src={titleLogo}
              alt="Foam Party PGH"
              className="h-10 w-[170px] object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#2C2C2A] hover:text-[#007FA3] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right section */}
          <div className="hidden md:flex items-center gap-4">
            {/* Social Icons */}
            <div className="flex items-center gap-3 mr-4 border-r border-[#2C2C2A]/10 pr-4">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E1306C] transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#C13584]"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1877F2] transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#0B5FCC]"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111111] drop-shadow-[1px_1px_0_#25F4EE] transition-transform duration-300 hover:-translate-y-0.5"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>

            <a
              href={site.phoneHref}
              className="text-[#2C2C2A] font-bold hover:text-[#007FA3] transition-colors"
            >
              {site.phoneDisplay}
            </a>
            <Button href="/#book" size="sm">
              {t.nav.bookNow}
            </Button>
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-sm font-medium"
              aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Switch language to English'}
            >
              <span className={lang === 'en' ? 'text-[#007FA3]' : 'text-[#888780]'}>
                EN
              </span>
              <span className="text-[#888780] mx-1">|</span>
              <span className={lang === 'es' ? 'text-[#007FA3]' : 'text-[#888780]'}>
                ES
              </span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 animate-fade-in"
        >
          {/* Mobile Social Icons */}
          <div className="flex items-center gap-6 mb-4">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E1306C] transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#C13584]"
              aria-label="Instagram"
            >
              <Instagram size={28} />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1877F2] transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#0B5FCC]"
              aria-label="Facebook"
            >
              <Facebook size={28} />
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111111] drop-shadow-[1px_1px_0_#25F4EE] transition-transform duration-300 hover:-translate-y-0.5"
              aria-label="TikTok"
            >
              <TikTokIcon />
            </a>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-bold text-[#2C2C2A] hover:text-[#007FA3] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            onClick={() => setMobileOpen(false)}
            className="text-xl font-bold text-[#2C2C2A]"
          >
            {site.phoneDisplay}
          </a>
          <a
            href="/#book"
            onClick={() => setMobileOpen(false)}
            className="brand-cta px-8 py-3 rounded-full font-bold text-lg"
          >
            {t.nav.bookNow}
          </a>
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="text-lg font-medium"
            aria-label={lang === 'en' ? 'Switch language to Spanish' : 'Switch language to English'}
          >
            <span className={lang === 'en' ? 'text-[#007FA3]' : 'text-[#888780]'}>
              EN
            </span>
            <span className="text-[#888780] mx-2">|</span>
            <span className={lang === 'es' ? 'text-[#007FA3]' : 'text-[#888780]'}>
              ES
            </span>
          </button>
        </div>
      )}
    </>
  );
}
