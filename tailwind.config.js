// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        forest: {
          50: '#f2f7f4',
          100: '#e1ede6',
          700: '#235339',
          800: '#1c422f',
          900: '#143223', // Primary Medical Green
        },
        sage: {
          100: '#f0f4f1',
          300: '#b8ccbe',
          500: '#7a9e85', // Secondary Natural Accent
        },
        ivory: {
          50: '#fdfbf7',  // Primary Warm Background
          100: '#f7f3eb',
          200: '#ede5d6',
        },
        gold: {
          400: '#d4af37',
          500: '#c59b27', // Muted Luxury Gold Accent
        },
        charcoal: {
          800: '#2c302e', // Primary Text Color
          900: '#1a1d1c',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        clinic: '0 4px 20px -2px rgba(28, 66, 47, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        hover: '0 10px 30px -4px rgba(28, 66, 47, 0.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
};