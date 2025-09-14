/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#7ECFE1',
          yellow: '#FFE466',
          green: '#9ADF8F',
          pink: '#FFC6D9',
          coral: '#FF8A80',
          sky: '#BFE7F3',
        },
        ink: {
          base: '#334155',
          soft: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        bubble: '1.75rem',
      },
    },
  },
  plugins: [],
};
