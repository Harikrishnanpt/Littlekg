/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "primary": "#FF9800",
        "primary-light": "#FFF3E0",
        "primary-dark": "#E65100",
        "secondary": "#FB8C00",
        "accent": "#FFB74D",
        "on-primary": "#ffffff",
        "background": "#FFFBF8",
        "surface": "#ffffff",
        "on-surface": "#231f1a",
        "surface-variant": "#FFF8F0",
        "outline-variant": "#FFE0B2",
      },
      "borderRadius": {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      "fontFamily": {
        "headline": ["'Baloo 2'", "'Fredoka'", "sans-serif"],
        "body": ["Fredoka", "'Plus Jakarta Sans'", "sans-serif"],
        "label": ["Fredoka", "'Plus Jakarta Sans'", "sans-serif"],
        "display": ["'Fredoka One'", "'Baloo 2'", "cursive"],
        "melt": ["'Fredoka One'", "cursive"]
      },
      "animation": {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-natural': 'float-natural 8s ease-in-out infinite',
        'bounce-subtle': 'bounce-subtle 4s ease-in-out infinite',
        'swing': 'swing 5s ease-in-out infinite',
        'wave': 'wave 3s ease-in-out infinite',
      },
      "keyframes": {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        'float-natural': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(10px, -15px) rotate(2deg)' },
          '50%': { transform: 'translate(-5px, -25px) rotate(-1deg)' },
          '75%': { transform: 'translate(-12px, -10px) rotate(1deg)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-20px) scale(1.02)' },
        },
        swing: {
          '0%, 100%': { transform: 'rotate(-8deg) translateY(0)' },
          '50%': { transform: 'rotate(8deg) translateY(-5px)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '25%': { transform: 'rotate(-12deg) scale(1.02)' },
          '75%': { transform: 'rotate(12deg) scale(0.98)' },
        }
      }
    },
  },
  plugins: [],
}

