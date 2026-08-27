/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAFAF7',
        dark: '#1A1A18',
        teal: '#38C9B0',
        lavender: '#A78BFA',
        pink: '#F472B6',
        'pastel-mint': '#E1F7F2',
        'pastel-lavender': '#F0EEFF',
        'pastel-peach': '#FFF0E8',
        'text-dark': '#2C2C2A',
        'text-muted': '#888780',
      },
      fontFamily: {
        nunito: ['\'Nunito\'', 'sans-serif'],
        caveat: ['\'Caveat\'', 'cursive'],
      },
      animation: {
        'marquee-left': 'marqueeLeft 35s linear infinite',
        'marquee-right': 'marqueeRight 40s linear infinite',
        'blob-border': 'blobBorderColor 6s ease-in-out infinite',
        'blob-breathe': 'blobBreathe 4s ease-in-out infinite',
        'bubble-pop': 'bubblePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'float-up': 'floatUp 3s linear forwards',
      },
      keyframes: {
        blobBorderColor: {
          '0%, 100%': { borderColor: '#38C9B0' },
          '33%': { borderColor: '#A78BFA' },
          '66%': { borderColor: '#F472B6' },
        },
        blobBreathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        marqueeLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        bubblePop: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        floatUp: {
          '0%': { transform: 'translateY(100vh)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-20vh)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
