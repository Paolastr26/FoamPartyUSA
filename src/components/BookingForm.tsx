import { ChangeEvent, CSSProperties, FormEvent, useEffect, useState } from 'react';
import { Calendar, Mail, MapPin, Phone, Send, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { hubspot } from '../data/hubspot';
import { site } from '../data/site';
import { submitHubSpotForm } from '../utils/hubspotForms';
import Reveal from './motion/Reveal';
import Container from './ui/Container';

interface FormData {
  fullName: string;
  organizationName: string;
  mailingAddress: string;
  email: string;
  phone: string;
  guests: string;
  ageGroup: string;
  date: string;
  time: string;
  waterAccess: string;
  powerGrid: string;
  terrain: string;
  details: string;
}

const initialFormState: FormData = {
  fullName: '',
  organizationName: '',
  mailingAddress: '',
  email: '',
  phone: '',
  guests: '',
  ageGroup: '',
  date: '',
  time: '',
  waterAccess: '',
  powerGrid: '',
  terrain: '',
  details: '',
};

const fieldClass =
  'w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 transition-all focus:border-[#5BC8EE] focus:outline-none focus:ring-1 focus:ring-[#5BC8EE]/50';

export default function BookingForm() {
  const { t, lang } = useLanguage();
  const [formState, setFormState] = useState<FormData>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bubbles, setBubbles] = useState<
    { id: number; size: number; left: string; delay: string; duration: string; color: string }[]
  >([]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const [firstName, ...lastNameParts] = formState.fullName.trim().split(/\s+/);
  const lastName = lastNameParts.join(' ');

  const eventSummary = [
    `Organization Name: ${formState.organizationName || 'Not provided'}`,
    `Mailing Address: ${formState.mailingAddress}`,
    `Guests: ${formState.guests}`,
    `Age Group: ${formState.ageGroup || 'Not provided'}`,
    `Date: ${formState.date}`,
    `Time: ${formState.time}`,
    `Water Access: ${formState.waterAccess}`,
    `Power Outlet: ${formState.powerGrid}`,
    `Surface Type: ${formState.terrain}`,
    `Additional Details: ${formState.details || 'Not provided'}`,
  ].join('\n');

  const openMailFallback = () => {
    const subject = encodeURIComponent(`Foam party quote request from ${formState.fullName}`);
    const body = encodeURIComponent(
      [
        `Name: ${formState.fullName}`,
        `Email: ${formState.email}`,
        `Phone: ${formState.phone}`,
        eventSummary,
      ].join('\n')
    );

    window.location.href = `${site.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await submitHubSpotForm({
        portalId: hubspot.portalId,
        formId: hubspot.quoteFormId,
        pageName: 'Foam Party quote request',
        fields: [
          { name: 'firstname', value: firstName || formState.fullName },
          { name: 'lastname', value: lastName },
          { name: 'email', value: formState.email },
          { name: 'phone', value: formState.phone },
          { name: 'message', value: eventSummary },
        ],
      });

      setShowConfirmation(true);
    } catch (err) {
      console.error('Booking form error:', err);
      openMailFallback();
      setError(
        lang === 'en'
          ? 'We opened your email app as a backup because HubSpot did not accept the request.'
          : 'Abrimos tu app de correo como respaldo porque HubSpot no acepto la solicitud.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
    setFormState(initialFormState);
  };

  useEffect(() => {
    if (showConfirmation) {
      const colors = ['#E1F7F2', '#F0EEFF', '#FFF0E8', '#B5D4F4', '#F4C0D1'];
      const nextBubbles = Array.from({ length: 24 }, (_, i) => ({
        id: i,
        size: 20 + Math.random() * 56,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 2}s`,
        duration: `${3 + Math.random() * 3}s`,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      setBubbles(nextBubbles);
    } else {
      setBubbles([]);
    }
  }, [showConfirmation]);

  return (
    <>
      <section id="book" className="relative overflow-hidden bg-[#1A1A18] py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(120deg, rgba(91,200,238,0.16), transparent 32%), linear-gradient(240deg, rgba(244,207,47,0.12), transparent 34%)',
          }}
        />

        <Container className="relative z-10 max-w-4xl">
          <Reveal className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black text-white sm:text-5xl">
              <span className="gradient-text">{t.booking.title}</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#A7A59E]">
              {t.booking.subtitle}
            </p>
          </Reveal>

          <Reveal
            className="overflow-hidden rounded-lg"
            style={
              {
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.025))',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
              } as CSSProperties
            }
          >
            <form onSubmit={handleSubmit} className="p-8 sm:p-10">
              <div className="mb-8 grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Users size={16} className="text-[#5BC8EE]" />
                    {t.booking.fullName}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formState.fullName}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder={t.booking.fullName}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Users size={16} className="text-[#A78BFA]" />
                    {t.booking.organizationName}
                  </label>
                  <input
                    type="text"
                    name="organizationName"
                    value={formState.organizationName}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder={t.booking.organizationName}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <MapPin size={16} className="text-[#F472B6]" />
                    {t.booking.mailingAddress}
                  </label>
                  <input
                    type="text"
                    name="mailingAddress"
                    value={formState.mailingAddress}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder={t.booking.mailingAddress}
                  />
                </div>
              </div>

              <div className="mb-8 grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Mail size={16} className="text-[#5BC8EE]" />
                    {t.booking.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder={t.booking.email}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Phone size={16} className="text-[#A78BFA]" />
                    {t.booking.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder={t.booking.phone}
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Users size={16} className="text-[#F472B6]" />
                    {t.booking.guests}
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formState.guests}
                    onChange={handleChange}
                    required
                    min="1"
                    className={fieldClass}
                    placeholder={t.booking.guests}
                  />
                </div>
              </div>

              <div className="mb-8 grid gap-6 md:grid-cols-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Users size={16} className="text-[#5BC8EE]" />
                    {t.booking.ageGroup}
                  </label>
                  <input
                    type="text"
                    name="ageGroup"
                    value={formState.ageGroup}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                    placeholder={t.booking.ageGroup}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Calendar size={16} className="text-[#A78BFA]" />
                    {t.booking.date}
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formState.date}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <Calendar size={16} className="text-[#F472B6]" />
                    {t.booking.time}
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formState.time}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-white">
                    <MapPin size={16} className="text-[#5BC8EE]" />
                    {t.booking.terrain}
                  </label>
                  <select
                    name="terrain"
                    value={formState.terrain}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  >
                    <option value="" className="bg-[#1A1A18]">
                      {t.booking.terrain}
                    </option>
                    <option value="yard" className="bg-[#1A1A18]">
                      {t.booking.yard}
                    </option>
                    <option value="pavement" className="bg-[#1A1A18]">
                      {t.booking.pavement}
                    </option>
                    <option value="indoor" className="bg-[#1A1A18]">
                      {t.booking.indoor}
                    </option>
                    <option value="mix" className="bg-[#1A1A18]">
                      {t.booking.mix}
                    </option>
                  </select>
                </div>
              </div>

              <div className="mb-8 grid gap-6 md:grid-cols-2">
                {[
                  {
                    name: 'waterAccess' as const,
                    label: t.booking.waterAccess,
                    accent: '#5BC8EE',
                  },
                  {
                    name: 'powerGrid' as const,
                    label: t.booking.powerGrid,
                    accent: '#A78BFA',
                  },
                ].map((group) => (
                  <fieldset key={group.name} className="space-y-2">
                    <legend className="text-sm font-medium text-white">{group.label}</legend>
                    <div className="flex flex-wrap gap-4">
                      {[
                        { value: 'yes', label: t.booking.yes },
                        { value: 'no', label: t.booking.no },
                        { value: 'unknown', label: t.booking.unknown },
                      ].map((option, index) => (
                        <label
                          key={option.value}
                          className="flex cursor-pointer items-center gap-2"
                        >
                          <input
                            type="radio"
                            name={group.name}
                            value={option.value}
                            checked={formState[group.name] === option.value}
                            onChange={handleChange}
                            required={index === 0}
                            className="h-4 w-4"
                            style={{ accentColor: group.accent }}
                          />
                          <span className="text-white/70">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>

              <div className="mb-8">
                <label className="mb-2 block text-sm font-medium text-white">
                  {t.booking.additionalDetails}
                </label>
                <textarea
                  name="details"
                  value={formState.details}
                  onChange={handleChange}
                  rows={4}
                  className={`${fieldClass} resize-none`}
                  placeholder={t.booking.additionalDetails}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="brand-cta flex w-full items-center justify-center gap-3 rounded-full py-4 text-lg font-bold transition-all disabled:opacity-50"
              >
                <Send size={20} />
                {isSubmitting ? t.booking.submitting : t.booking.submit}
              </button>

              {error && (
                <p className="mt-4 text-center text-sm font-medium text-[#EF4444]">
                  {error}
                </p>
              )}
            </form>
          </Reveal>
        </Container>
      </section>

      {showConfirmation && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ background: '#FAFAF7', zIndex: 9999 }}
        >
          {bubbles.map((bubble) => (
            <div
              key={bubble.id}
              className="floating-bubble"
              style={{
                width: bubble.size,
                height: bubble.size,
                left: bubble.left,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
                backgroundColor: bubble.color,
              }}
            />
          ))}

          <div className="relative mx-auto max-w-md animate-fade-in text-center">
            <h3 className="gradient-text mb-4 text-3xl font-black">
              {t.confirmation.title}
            </h3>

            <svg className="mx-auto mb-6" width="100" height="100" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#5BC8EE"
                strokeWidth="3"
                className="draw-circle"
              />
              <path
                d="M30 50 L45 65 L70 35"
                fill="none"
                stroke="#5BC8EE"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw-check"
              />
            </svg>

            <div
              className="mb-4 rounded-lg bg-white p-8 text-left"
              style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.1)' }}
            >
              <p className="mb-2 text-lg font-bold text-[#2C2C2A]">
                {formState.fullName}
              </p>
              <p className="mb-4 text-[#888780]">{formState.date}</p>
              <p className="text-[#888780]">{t.confirmation.message}</p>
            </div>

            <div className="space-y-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-cta block w-full rounded-full py-3 font-bold"
              >
                {t.confirmation.share}
              </a>
              <button
                onClick={closeConfirmation}
                className="text-[#888780] underline transition-colors hover:text-[#007FA3]"
              >
                {t.confirmation.backToSite}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
