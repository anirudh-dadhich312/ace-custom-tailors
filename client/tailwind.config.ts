import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette (from Figma)
        gold: {
          DEFAULT: '#7d702b', // primary buttons / CTAs
          bright: '#b19e4e', // accents, eyebrow labels
          light: '#c9b876',
          dark:  '#5f551f',
          hero:  '#88793A', // Custom Made Suits — EXPERIENCE eyebrow
        },
        ink: '#000000', // bars, footer, dark sections, primary text
        cream: '#f6f1e7', // hero / wedding section warm background
        sand: '#ece3d2',
        // Custom Made Suits page — hero heading colors
        'brand-primary': '#88793A',   // EXPERIENCE eyebrow
        'brand-secondary': '#191612', // BESPOKE ELEGANCE headline
      },
      fontFamily: {
        sans: ['var(--font-roboto)', 'system-ui', 'sans-serif'],
        nav: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        prompt: ['var(--font-prompt)', 'system-ui', 'sans-serif'],
        bebas: ['var(--font-bebas)', 'Impact', 'sans-serif'],
      },
      borderRadius: {
        btn: '5px',
      },
      maxWidth: {
        site: '1440px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-in-out',
      },
    },
  },
  plugins: [],
}
export default config
