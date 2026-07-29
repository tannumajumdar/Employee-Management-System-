/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-scale-in': {
          from: { opacity: '0', transform: 'scale(0.93) translateY(8px)' },
          to:   { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'shrink-bar': {
          from: { width: '100%' },
          to:   { width: '0%' },
        },
        'fade-out-shrink': {
          from: { opacity: '1', transform: 'scale(1)',    maxHeight: '300px' },
          to:   { opacity: '0', transform: 'scale(0.95)', maxHeight: '0' },
        },
      },
      animation: {
        'slide-in-right': 'slide-in-right 0.32s cubic-bezier(0.34,1.56,0.64,1)',
        'slide-down':     'slide-down 0.25s ease',
        'fade-scale-in':  'fade-scale-in 0.28s cubic-bezier(0.34,1.2,0.64,1)',
        'shrink-bar':     'shrink-bar 3.5s linear forwards',
        'fade-out-shrink':'fade-out-shrink 0.28s ease forwards',
      },
    },
  },
  plugins: [],
}
