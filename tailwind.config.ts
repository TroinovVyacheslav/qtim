import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

/** Повторяющиеся паттерны — короче разметка, те же утилиты Tailwind. */
export default {
  content: ['./app/**/*.{vue,ts,js}'],
  theme: {
    extend: {
      colors: {
        black: '#101010',
        dark: '#232323',
        gray: '#868686',
        light: '#F3F3F3',
        green: '#9EFFBF',
        purple: '#7941A7',
        lavender: '#E2BEFF',
        blue: '#1059C8',
      },
      fontFamily: {
        base: ['TT Commons', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '40px',
      },
    },
  },
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        '.btn-cta': {
          '@apply flex items-center px-6 py-3 bg-black text-white font-medium rounded-full no-underline hover:opacity-80 transition-opacity whitespace-nowrap':
            {},
        },
        '.btn-lang': {
          '@apply flex items-center justify-center w-9 h-9 rounded-full border-2 border-black/10': {},
        },
        '.footer-link': {
          '@apply border-b border-black hover:opacity-60 transition-opacity': {},
        },
        '.map-pin-btn': {
          '@apply flex h-9 w-9 items-center justify-center rounded-full bg-black transition-transform duration-200 hover:scale-110':
            {},
        },
      })
    }),
  ],
} satisfies Config