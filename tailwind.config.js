/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#151515',
          light: '#22211F',
          muted: '#2D2B28',
        },
        ivory: {
          DEFAULT: '#F5F1E9',
          light: '#FAF8F3',
          warm: '#EDE6D8',
        },
        gold: {
          DEFAULT: '#C7A66A',
          light: '#D9BE8C',
          dark: '#A48449',
        },
        beige: {
          DEFAULT: '#D8CCBA',
          dark: '#BFB09A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widestLuxury: '0.28em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
