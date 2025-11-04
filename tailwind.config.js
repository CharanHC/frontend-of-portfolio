/** @type {import('tailwindcss').Config} */
export default {
  // 🌙 Only dark mode UI, no toggling
  darkMode: 'class',

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // Indigo 500 – main accent
        secondary: '#14b8a6', // Teal 500 – complement
        surface: '#1e293b', // Slate 800
        background: '#0f172a', // Slate 900
        text: '#e2e8f0', // Slate 300
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #6366f1, #14b8a6)',
        'gradient-card': 'linear-gradient(to bottom right, rgba(99,102,241,0.1), rgba(20,184,166,0.1))',
      },
      boxShadow: {
        glow: '0 0 15px rgba(99,102,241,0.4)',
        soft: '0 4px 30px rgba(0,0,0,0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out both',
        'float': 'float 3s ease-in-out infinite',
      },
    },
  },

  plugins: [],
};
