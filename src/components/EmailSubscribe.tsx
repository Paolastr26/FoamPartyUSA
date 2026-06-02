import { FormEvent, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { hubspot } from '../data/hubspot';
import { submitHubSpotForm } from '../utils/hubspotForms';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

export default function EmailSubscribe() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [hasConsented, setHasConsented] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!hasConsented) {
      setError(t.subscribe.consentError);
      return;
    }

    if (email) {
      setIsSubmitting(true);

      try {
        await submitHubSpotForm({
          portalId: hubspot.portalId,
          formId: hubspot.promoFormId,
          pageName: 'Foam Party promo signup',
          fields: [{ name: 'email', value: email }],
          legalConsentOptions: {
            consent: {
              consentToProcess: true,
              text: t.subscribe.processingConsent,
              communications: [
                {
                  value: true,
                  subscriptionTypeId: Number(hubspot.promoSubscriptionTypeId),
                  text: t.subscribe.consentLabel,
                },
              ],
            },
          },
        });

        setIsSubscribed(true);
        setEmail('');
        setHasConsented(false);
      } catch (err) {
        console.error('HubSpot subscribe error:', err);
        setError(t.subscribe.error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section
      className="bg-[#151513] py-20"
      style={{
        backgroundImage:
          'linear-gradient(135deg, rgba(56,201,176,0.11), transparent 28%), linear-gradient(225deg, rgba(244,114,182,0.12), transparent 32%)',
      }}
    >
      <Container className="max-w-[620px] text-center">
        <Reveal>
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/8 text-[#5BC8EE]">
            <Sparkles size={24} />
          </div>

          <h3 className="mb-4 text-2xl font-black text-white sm:text-3xl">
            {t.subscribe.title}
          </h3>

          <p className="mb-8 text-[#A7A59E]">{t.subscribe.subtitle}</p>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 sm:flex-row">
                <label htmlFor="promo-email" className="sr-only">
                  {t.subscribe.emailLabel}
                </label>
                <input
                  id="promo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.subscribe.placeholder}
                  aria-describedby="promo-consent promo-error"
                  required
                  className="flex-1 rounded-full border-2 border-[#5BC8EE] bg-[#1A1A18] px-6 py-4 text-white placeholder:text-[#888] focus:outline-none focus:ring-2 focus:ring-[#F4CF2F]/70 focus:ring-offset-2 focus:ring-offset-[#151513]"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="brand-cta rounded-full px-8 py-4 font-bold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#F4CF2F]/70 focus:ring-offset-2 focus:ring-offset-[#151513]"
                >
                  {isSubmitting ? t.subscribe.submitting : t.subscribe.button}
                </button>
              </div>

              <label
                htmlFor="promo-consent-checkbox"
                className="mx-auto flex max-w-[560px] cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left text-xs leading-relaxed text-[#A7A59E]"
              >
                <input
                  id="promo-consent-checkbox"
                  type="checkbox"
                  checked={hasConsented}
                  onChange={(e) => {
                    setHasConsented(e.target.checked);
                    if (e.target.checked && error === t.subscribe.consentError) {
                      setError(null);
                    }
                  }}
                  onInvalid={(e) => {
                    e.preventDefault();
                    setError(t.subscribe.consentError);
                  }}
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-[#1A1A18] text-[#5BC8EE] focus:outline-none focus:ring-2 focus:ring-[#F4CF2F]/70 focus:ring-offset-2 focus:ring-offset-[#151513]"
                  aria-describedby="promo-consent promo-error"
                  aria-required="true"
                />
                <span id="promo-consent">{t.subscribe.consentLabel}</span>
              </label>
            </form>
          ) : (
            <div className="py-4 text-xl font-bold text-[#5BC8EE]">
              {t.subscribe.success}
            </div>
          )}

          {error && (
            <p id="promo-error" className="mt-4 text-sm font-bold text-[#F97316]">
              {error}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
