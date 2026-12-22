/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Shadcn semantic tokens mapped to existing IZURAN Warm Ivory palette
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        'muted-foreground': 'var(--color-muted-foreground)',
        card: 'var(--color-card)',
        'card-foreground': 'var(--color-card-foreground)',
        border: 'var(--color-border)',
        ring: 'var(--color-ring)',

        ivory: {
          DEFAULT: '#F4EFE6',
          soft: '#FAF7F2',
          warm: '#ECE4D6',
        },
        sand: {
          DEFAULT: '#D8C5A5',
          light: '#E8DAC2',
          dark: '#BFA67E',
        },
        espresso: {
          DEFAULT: '#241D18',
          muted: '#5E5248',
          soft: '#8A7D72',
        },
        bronze: {
          DEFAULT: '#B59461',
          light: '#CFAF7E',
          dark: '#8C6E41',
        },
        terracotta: {
          DEFAULT: '#C1633F',
          light: '#D67854',
          dark: '#99492B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        atelier: '0 24px 60px -18px rgba(36, 29, 24, 0.14)',
        soft: '0 12px 32px -12px rgba(36, 29, 24, 0.1)',
      },
    },
  },
  plugins: [],
};
