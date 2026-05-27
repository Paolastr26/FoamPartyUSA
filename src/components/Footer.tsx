import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook } from 'lucide-react';
import penguinLogo from '../assets/img/Logo-transparent.png';
import titleLogo from '../assets/img/foamPartyTextLogo-transparent.png';
import { site } from '../data/site';

// TikTok icon as SVG since it's not in lucide-react
const TikTokIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.21-1.69 4.83 4.83 0 0 1-1.69-3.21h-3v11.84a2.89 2.89 0 0 1-5.79 1.15c-.09-.27-.15-.55-.15-.84a2.88 2.88 0 0 1 2.88-2.88c.29 0 .57.04.84.11V8.2a6.38 6.38 0 0 0-6.36 6.35 6.38 6.38 0 0 0 6.35 6.36 6.38 6.38 0 0 0 6.36-6.35v-2.92A8.21 8.21 0 0 0 22 5.5a8.21 8.21 0 0 0-2.41 1.19z" />
  </svg>
);

export default function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { href: '/#protocols', label: t.nav.protocols },
    { href: '/#gallery', label: t.nav.gallery },
    { href: '/#videos', label: t.nav.videos },
    { href: '/#book', label: t.nav.bookNow },
  ];

  return (
    <footer style={{ background: '#2C2C2A' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Left column - Logo + tagline */}
          <div>
            <a
              href="/"
              className="mb-4 inline-flex items-center gap-3"
              aria-label="Foam Party Pittsburgh home"
            >
              <img
                src={penguinLogo}
                alt=""
                className="h-14 w-16 object-contain drop-shadow-[0_10px_18px_rgba(91,200,238,0.22)]"
                aria-hidden="true"
              />
              <img
                src={titleLogo}
                alt="Foam Party PGH"
                className="h-11 w-[160px] object-contain object-left drop-shadow-[0_10px_18px_rgba(91,200,238,0.18)] sm:w-[190px]"
              />
            </a>
            <p className="text-[#888] text-sm">{t.footer.tagline}</p>
          </div>

          {/* Center column - Navigation + Social */}
          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#888] hover:text-[#5BC8EE] transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex justify-center gap-4">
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
                className="text-[#1877F2] transition-transform duration-300 hover:-translate-y-0.5 hover:text-[#6BAAF7]"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white drop-shadow-[1px_1px_0_#25F4EE] transition-transform duration-300 hover:-translate-y-0.5"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Right column - Contact */}
          <div className="text-right">
            <a
              href={site.phoneHref}
              className="text-white font-bold hover:text-[#5BC8EE] transition-colors block mb-2"
            >
              {site.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-[#888] hover:text-[#5BC8EE] transition-colors text-sm"
            >
              {site.email}
            </a>
            <p className="text-[#888] text-xs mt-4">{t.footer.copyright}</p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-[#888]/20 pt-6 text-center">
          <p className="text-[#888780] text-xs">
            <a href="/privacy" className="transition-colors hover:text-[#5BC8EE]">
              {t.footer.privacy}
            </a>
            <span> · </span>
            <span>{t.footer.terms}</span>
            <span> · </span>
            <span>{t.footer.status}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
