import { useState, FormEvent, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, Calendar, Users, MapPin, Phone, Mail } from 'lucide-react';

// TODO: replace with client's EmailJS credentials
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  guests: string;
  address: string;
  date: string;
  time: string;
  waterAccess: string;
  powerGrid: string;
  terrain: string;
  details: string;
}

export default function BookingForm() {
  const { t, lang } = useLanguage();
  const [formState, setFormState] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    guests: '',
    address: '',
    date: '',
    time: '',
    waterAccess: '',
    powerGrid: '',
    terrain: '',
    details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const emailjs = await import('@emailjs/browser');

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_name: formState.fullName,
          from_name: formState.fullName,
          from_email: formState.email,
          phone: formState.phone,
          guests: formState.guests,
          address: formState.address,
          date: formState.date,
          time: formState.time,
          water_access: formState.waterAccess,
          power_grid: formState.powerGrid,
          terrain: formState.terrain,
          details: formState.details,
        },
        EMAILJS_PUBLIC_KEY
      );

      setShowConfirmation(true);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError(
        lang === 'en'
          ? 'Something went wrong. Please try again or call us directly.'
          : 'Algo salió mal. Por favor intenta de nuevo o llámanos directamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
    setFormState({
      fullName: '',
      email: '',
      phone: '',
      guests: '',
      address: '',
      date: '',
      time: '',
      waterAccess: '',
      powerGrid: '',
      terrain: '',
      details: '',
    });
  };

  // Generate bubbles for confirmation animation
  const [bubbles, setBubbles] = useState<{ id: number; size: number; left: string; delay: string; duration: string; color: string }[]>([]);

  useEffect(() => {
    if (showConfirmation) {
      const colors = ['#E1F7F2', '#F0EEFF', '#FFF0E8', '#B5D4F4', '#F4C0D1'];
      const newBubbles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: 20 + Math.random() * 60,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 2}s`,
        duration: `${3 + Math.random() * 3}s`,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setBubbles(newBubbles);
    } else {
      setBubbles([]);
    }
  }, [showConfirmation]);

  return (
    <>
      <section id="book" className="py-24 relative overflow-hidden" style={{ background: '#1A1A18' }}>
        {/* Decorative gradient orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#38C9B0]/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#A78BFA]/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#F472B6]/5 blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              <span className="gradient-text">{t.booking.title}</span>
            </h2>
            <p className="text-[#888780] text-lg max-w-2xl mx-auto">
              {t.booking.subtitle}
            </p>
          </div>

          {/* Form container */}
          <div
            className="rounded-[24px] overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <form onSubmit={handleSubmit} className="p-8 sm:p-10">
              {/* Contact Info Row */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Users size={16} className="text-[#38C9B0]" />
                    {t.booking.fullName}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formState.fullName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#38C9B0] focus:outline-none focus:ring-1 focus:ring-[#38C9B0]/50 transition-all"
                    placeholder={t.booking.fullName}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Mail size={16} className="text-[#A78BFA]" />
                    {t.booking.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#A78BFA] focus:outline-none focus:ring-1 focus:ring-[#A78BFA]/50 transition-all"
                    placeholder={t.booking.email}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Phone size={16} className="text-[#F472B6]" />
                    {t.booking.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#F472B6] focus:outline-none focus:ring-1 focus:ring-[#F472B6]/50 transition-all"
                    placeholder={t.booking.phone}
                  />
                </div>
              </div>

              {/* Event Details Row */}
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Users size={16} className="text-[#38C9B0]" />
                    {t.booking.guests}
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formState.guests}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#38C9B0] focus:outline-none focus:ring-1 focus:ring-[#38C9B0]/50 transition-all"
                    placeholder={t.booking.guests}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Calendar size={16} className="text-[#A78BFA]" />
                    {t.booking.date}
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formState.date}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#A78BFA] focus:outline-none focus:ring-1 focus:ring-[#A78BFA]/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Calendar size={16} className="text-[#F472B6]" />
                    {t.booking.time}
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formState.time}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#F472B6] focus:outline-none focus:ring-1 focus:ring-[#F472B6]/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white text-sm font-medium">
                    <Users size={16} className="text-[#38C9B0]" />
                    {t.booking.guests}
                  </label>
                  <select
                    name="terrain"
                    value={formState.terrain}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#38C9B0] focus:outline-none focus:ring-1 focus:ring-[#38C9B0]/50 transition-all"
                  >
                    <option value="" className="bg-[#1A1A18]">{t.booking.terrain}</option>
                    <option value="yard" className="bg-[#1A1A18]">{t.booking.yard}</option>
                    <option value="pavement" className="bg-[#1A1A18]">{t.booking.pavement}</option>
                    <option value="indoor" className="bg-[#1A1A18]">{t.booking.indoor}</option>
                    <option value="mix" className="bg-[#1A1A18]">{t.booking.mix}</option>
                  </select>
                </div>
              </div>

              {/* Address Row */}
              <div className="mb-8">
                <label className="flex items-center gap-2 text-white text-sm font-medium mb-2">
                  <MapPin size={16} className="text-[#F472B6]" />
                  {t.booking.address}
                </label>
                <input
                  type="text"
                  name="address"
                  value={formState.address}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#F472B6] focus:outline-none focus:ring-1 focus:ring-[#F472B6]/50 transition-all"
                  placeholder={t.booking.address}
                />
              </div>

              {/* Utilities Row */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">
                    {t.booking.waterAccess}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="waterAccess"
                        value="yes"
                        checked={formState.waterAccess === 'yes'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#38C9B0]"
                      />
                      <span className="text-white/70">{t.booking.yes}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="waterAccess"
                        value="no"
                        checked={formState.waterAccess === 'no'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#38C9B0]"
                      />
                      <span className="text-white/70">{t.booking.no}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="waterAccess"
                        value="unknown"
                        checked={formState.waterAccess === 'unknown'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#38C9B0]"
                      />
                      <span className="text-white/70">{t.booking.unknown}</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">
                    {t.booking.powerGrid}
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="powerGrid"
                        value="yes"
                        checked={formState.powerGrid === 'yes'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#A78BFA]"
                      />
                      <span className="text-white/70">{t.booking.yes}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="powerGrid"
                        value="no"
                        checked={formState.powerGrid === 'no'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#A78BFA]"
                      />
                      <span className="text-white/70">{t.booking.no}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="powerGrid"
                        value="unknown"
                        checked={formState.powerGrid === 'unknown'}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#A78BFA]"
                      />
                      <span className="text-white/70">{t.booking.unknown}</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="mb-8">
                <label className="text-white text-sm font-medium mb-2 block">
                  {t.booking.additionalDetails}
                </label>
                <textarea
                  name="details"
                  value={formState.details}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#38C9B0] focus:outline-none focus:ring-1 focus:ring-[#38C9B0]/50 transition-all resize-none"
                  placeholder={t.booking.additionalDetails}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-bold text-lg text-white disabled:opacity-50 flex items-center justify-center gap-3 transition-all hover:shadow-lg hover:shadow-[#38C9B0]/20"
                style={{
                  background: 'linear-gradient(90deg, #38C9B0, #A78BFA)',
                }}
              >
                <Send size={20} />
                {isSubmitting ? t.booking.submitting : t.booking.submit}
              </button>

              {/* Error message */}
              {error && (
                <p className="text-[#EF4444] text-center mt-4 text-sm font-medium">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Confirmation Overlay */}
      {showConfirmation && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{
            background: '#FAFAF7',
            zIndex: 9999,
          }}
        >
          {/* Floating bubbles */}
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

          <div className="relative text-center max-w-md mx-auto animate-fade-in">
            {/* Bubble emoji */}
            <div className="text-[80px] mb-4">🫧</div>

            {/* Confirmation text */}
            <h3 className="text-3xl font-black gradient-text mb-4">
              {t.confirmation.title}
            </h3>

            {/* Animated checkmark */}
            <svg
              className="mx-auto mb-6"
              width="100"
              height="100"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#38C9B0"
                strokeWidth="3"
                className="draw-circle"
              />
              <path
                d="M30 50 L45 65 L70 35"
                fill="none"
                stroke="#38C9B0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw-check"
              />
            </svg>

            {/* Card */}
            <div
              className="rounded-2xl p-8 text-left mb-4"
              style={{ background: 'white', boxShadow: '0 4px 30px rgba(0,0,0,0.1)' }}
            >
              <p className="text-[#2C2C2A] font-bold text-lg mb-2">
                {formState.fullName}
              </p>
              <p className="text-[#888780] mb-4">{formState.date}</p>
              <p className="text-[#888780]">{t.confirmation.message}</p>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded-full font-bold text-white"
                style={{
                  background: 'linear-gradient(90deg, #38C9B0, #A78BFA)',
                }}
              >
                {t.confirmation.share}
              </a>
              <button
                onClick={closeConfirmation}
                className="text-[#888780] underline hover:text-[#38C9B0] transition-colors"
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
