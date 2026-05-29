/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alchemy: {
          orange: '#F58634',
          navy: '#324164',
          dark: '#181818',
          light: '#F7F7F7',
          white: '#FFFFFF',
          deep: '#222222',
        },
      },
      boxShadow: {
        glow: '0 20px 50px rgba(245, 134, 52, 0.18)',
        soft: '0 10px 35px rgba(17, 24, 39, 0.18)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Hanken Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        floatIn: 'floatIn 0.45s ease-out',
      },
    },
  },
  plugins: [],
}
