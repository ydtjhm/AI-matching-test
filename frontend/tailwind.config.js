/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          600: '#E11D48',
        },
        trust: {
          700: '#1D4ED8',
        },
      },
    },
  },
  plugins: [],
};





