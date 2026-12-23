/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pastel: {
          rose: '#F9C6D9',
          lilac: '#D9C6F2',
          butter: '#FFF3B0',
          baby: '#BFE3F5',
        },
      },
      fontFamily: {
        display: ['"Pacifico"', 'cursive'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
