/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // V2 Architectural Gallery Palette
        obsidian: {
          DEFAULT: '#11100E',
          soft: '#181613',
        },
        espresso: {
          DEFAULT: '#1E1A16',
          light: '#2A241E',
          deep: '#14110E',
        },
        stone: {
          DEFAULT: '#D8CFC2',
          dark: '#38322B',
          muted: '#8E8477',
          light: '#EAE3D7',
        },
        ivory: {
          DEFAULT: '#F4EFE6',
          soft: '#FAF7F2',
          warm: '#EDE5D8',
        },
        bronze: {
          DEFAULT: '#B59461',
          light: '#D3B686',
          dark: '#8A6D40',
        },
        copper: {
          DEFAULT: '#C1633F',
          light: '#DA7B56',
          dark: '#96472A',
        },
        // Backward-compatible aliases for Admin Dashboard & utility views
        cream: {
          DEFAULT: '#F4EFE6',
          50: '#FAF7F2',
          100: '#F4EFE6',
          200: '#EAE3D7',
          300: '#DDD4C5',
        },
        jute: {
          DEFAULT: '#B59461',
          light: '#D3B686',
          dark: '#8A6D40',
        },
        forest: {
          DEFAULT: '#1E1A16',
          deep: '#11100E',
          light: '#2E2822',
        },
        terracotta: {
          DEFAULT: '#C1633F',
          light: '#DA7B56',
          dark: '#96472A',
        },
        charcoal: {
          DEFAULT: '#1A1815',
          muted: '#5D564E',
          soft: '#8E8477',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.24em',
        luxury: '0.16em',
      },
      boxShadow: {
        editorial: '0 28px 70px -18px rgba(17, 16, 14, 0.45)',
        garment: '0 36px 80px -20px rgba(0, 0, 0, 0.55)',
        bronze: '0 0 40px -10px rgba(181, 148, 97, 0.35)',
      },
    },
  },
  plugins: [],
};
