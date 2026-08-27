import { useState, FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function EmailSubscribe() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section
      className="py-24"
      style={{
        background: 'linear-gradient(135deg, #1A1A18, #2C2C2A)',
      }}
    >
      <div className="max-w-[560px] mx-auto px-4 sm:px-6 text-center">
        {/* Emoji */}
        <div className="text-4xl mb-6">{t.subscribe.emoji}</div>

        {/* Title */}
        <h3 className="text-white font-bold text-2xl mb-4">
          {t.subscribe.title}
        </h3>

        {/* Subtitle */}
        <p className="text-[#888] mb-8">{t.subscribe.subtitle}</p>

        {/* Form */}
        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.subscribe.placeholder}
              required
              className="flex-1 px-6 py-4 rounded-full border-2 border-[#38C9B0] bg-[#1A1A18] text-white placeholder:text-[#888] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#38C9B0] text-white px-8 py-4 rounded-full font-bold hover:bg-[#2fb39c] transition-colors"
            >
              {t.subscribe.button}
            </button>
          </form>
        ) : (
          <div className="text-[#38C9B0] font-bold text-xl py-4">
            {t.subscribe.success}
          </div>
        )}

        {/* Disclaimer */}
        <p className="text-[#888780] text-xs mt-6">{t.subscribe.disclaimer}</p>
      </div>
    </section>
  );
}
