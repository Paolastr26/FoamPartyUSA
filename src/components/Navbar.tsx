import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Instagram, Facebook } from 'lucide-react';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.21-1.69 4.83 4.83 0 0 1-1.69-3.21h-3v11.84a2.89 2.89 0 0 1-5.79 1.15c-.09-.27-.15-.55-.15-.84a2.88 2.88 0 0 1 2.88-2.88c.29 0 .57.04.84.11V8.2a6.38 6.38 0 0 0-6.36 6.35 6.38 6.38 0 0 0 6.35 6.36 6.38 6.38 0 0 0 6.36-6.35v-2.92A8.21 8.21 0 0 0 22 5.5a8.21 8.21 0 0 0-2.41 1.19z" />
  </svg>
);

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#protocols', label: t.nav.protocols },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#videos', label: t.nav.videos },
    { href: '#book', label: t.nav.bookNow },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'navbar-scrolled py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="shrink-0">
            <img
              src="/src/assets/logo.svg"
              alt="Foam Party Pittsburgh"
              className="h-12 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#2C2C2A] hover:text-[#38C9B0] transition-colors font-medium"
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
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2C2C2A] hover:text-[#E1306C] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2C2C2A] hover:text-[#1877F2] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2C2C2A] hover:text-[#000] transition-colors"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>

            <a
              href="tel:4125553626"
              className="text-[#2C2C2A] font-bold hover:text-[#38C9B0] transition-colors"
            >
              {t.nav.phone}
            </a>
            <a
              href="#book"
              className="bg-[#38C9B0] text-white px-6 py-2 rounded-full font-bold hover:bg-[#2fb39c] transition-colors shadow-sm"
            >
              {t.nav.bookNow}
            </a>
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-sm font-medium"
            >
              <span className={lang === 'en' ? 'text-[#38C9B0]' : 'text-[#888780]'}>
                EN
              </span>
              <span className="text-[#888780] mx-1">|</span>
              <span className={lang === 'es' ? 'text-[#38C9B0]' : 'text-[#888780]'}>
                ES
              </span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8">
          {/* Mobile Social Icons */}
          <div className="flex items-center gap-6 mb-4">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2C2C2A] hover:text-[#E1306C] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={28} />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2C2C2A] hover:text-[#1877F2] transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={28} />
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2C2C2A] hover:text-[#000] transition-colors"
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
              className="text-2xl font-bold text-[#2C2C2A] hover:text-[#38C9B0] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:4125553626"
            className="text-xl font-bold text-[#2C2C2A]"
          >
            {t.nav.phone}
          </a>
          <a
            href="#book"
            onClick={() => setMobileOpen(false)}
            className="bg-[#38C9B0] text-white px-8 py-3 rounded-full font-bold text-lg"
          >
            {t.nav.bookNow}
          </a>
          <button
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
            className="text-lg font-medium"
          >
            <span className={lang === 'en' ? 'text-[#38C9B0]' : 'text-[#888780]'}>
              EN
            </span>
            <span className="text-[#888780] mx-2">|</span>
            <span className={lang === 'es' ? 'text-[#38C9B0]' : 'text-[#888780]'}>
              ES
            </span>
          </button>
        </div>
      )}
    </>
  );
}
