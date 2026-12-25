/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        serif: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#EFE8D8',
        card: '#FBF8F1',
        ink: {
          50: '#F7F4EC',
          100: '#E8E2D5',
          200: '#D6CFC0',
          300: '#B7B9B7',
          400: '#929BA4',
          500: '#6D7680',
          600: '#536579',
          700: '#3E5873',
          800: '#284663',
          900: '#1B3754',
          950: '#122C4A',
        },
        teal: {
          50: '#F1F4F6',
          100: '#DEE7ED',
          200: '#C5D5E0',
          300: '#A5BDCC',
          400: '#819FB5',
          500: '#6688A1',
          600: '#50738E',
          700: '#3E5873',
          800: '#304B66',
          900: '#243B54',
        },
        accent: '#8E671E',
        'accent-deep': '#6A4A13',
      },
      maxWidth: {
        site: '70rem',
      },
      borderRadius: {
        card: '14px',
        sm2: '10px',
        btn: '8px',
      },
      boxShadow: {
        card: '0 4px 18px rgba(46,43,34,0.08)',
        'card-hover': '0 14px 32px rgba(46,43,34,0.14)',
      },
    },
  },
  plugins: [],
};
