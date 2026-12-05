/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        hero: {
          bg: '#F4F4F6',
          text: '#111111',
        },
        dark: {
          bg: '#0E1015',
          card: '#181B22',
          border: '#2A2E39',
          muted: '#9CA3AF',
        },
        door: {
          blue: '#2563EB',
          charcoal: '#141414',
          mustard: '#D99B26',
          steel: '#4B5563',
          gold: '#EAB308',
        },
      },
    },
  },
  plugins: [],
};
