/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['Segoe UI', 'sans-serif']
      },
      boxShadow: {
        glow: '0 20px 60px rgba(34, 197, 94, 0.22)'
      }
    }
  },
  plugins: []
};
