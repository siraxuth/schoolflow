/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#F8FAFC',
        amber: '#F59E0B',
        success: '#10B981',
        danger: '#EF4444',
        muted: '#64748B',
      },
      fontFamily: {
        sans: ['Inter'],
        display: ['Kanit'],
      },
    },
  },
  plugins: [],
}
