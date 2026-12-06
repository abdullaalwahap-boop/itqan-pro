/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './assets/js/app.js'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0b1020', 50: '#f7f8fb', 100: '#eceef4', 200: '#dfe2ec', 300: '#c3c8d8',
          400: '#8b93aa', 500: '#5b6480', 600: '#414a63', 700: '#2e3547', 800: '#1b2130',
          900: '#121826', 950: '#0b1020'
        }
      },
      fontFamily: { sans: ['Alexandria', 'Outfit', 'system-ui', 'sans-serif'] },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,.04), 0 14px 34px -16px rgba(16,24,40,.14)',
        lift: '0 28px 70px -30px rgba(16,24,40,.35)'
      }
    }
  },
  plugins: []
};
