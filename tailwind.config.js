/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F7F3EB',
          50: '#FCFBF8',
          100: '#F7F3EB',
          200: '#EFE9DC',
          300: '#E5DCCB',
        },
        jute: {
          DEFAULT: '#C5A77D',
          light: '#D7C09E',
          dark: '#A38559',
        },
        forest: {
          DEFAULT: '#183D30',
          deep: '#102A21',
          light: '#245443',
        },
        terracotta: {
          DEFAULT: '#A84D32',
          light: '#C46346',
          dark: '#853923',
        },
        charcoal: {
          DEFAULT: '#24231F',
          muted: '#5A574F',
          soft: '#858075',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        luxury: '0.14em',
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(36, 35, 31, 0.14)',
        garment: '0 32px 64px -20px rgba(36, 35, 31, 0.28)',
      },
    },
  },
  plugins: [],
};
