/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // 配色與 App 一致
      colors: {
        page: '#0D0D1A',
        card: '#1A1A2E',
        raised: '#2A2A45',
        line: '#32324D',
        ink: { DEFAULT: '#FFFFFF', soft: '#D0D0E0', mute: '#9C9CB5' },
        primary: { DEFAULT: '#6D5AF0', hover: '#7C6AFA', light: '#B3A8FF' },
        ok: '#69F0AE',
        bad: '#FF8A80',
        danger: { DEFAULT: '#D32F2F', hover: '#E53935' },
        gold: '#FFD54F',
        hot: { DEFAULT: '#FF8A65', fill: '#D14418' },
        legend: '#CE93D8',
      },
      borderColor: { DEFAULT: '#32324D' },
    },
  },
  plugins: [],
}

