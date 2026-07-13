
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
          bellefair: ["Bellefair", "serif"],
          roboto: ["var(--font-roboto)", "sans-serif"],

      },
      
      borderRadius: {
        btn: '5px',
      },
      maxWidth: {
        /** Figma desktop frame width */
        page: '90rem', // 1440px
        /** Inner content area at 1440px with 80px side gutters */
        inner: '80rem', // 1280px — named "inner" to avoid conflict with Tailwind content-* utilities
        /** Figma column widths — Custom Made Suits about section */
        'col-media': '34.75rem', // 556px
        'col-text': '43.75rem', // 700px
      },
      spacing: {
        /** Horizontal page gutters (1440px frame → 1280px content) */
        'page-gutter': '1rem', // 16px — mobile
        'page-gutter-sm': '1.5rem', // 24px — sm
        'page-gutter-lg': '5rem', // 80px — lg+ desktop
        /** Vertical spacing between major sections */
        'section-y-sm': '4rem', // 64px — mobile
        'section-y': '5rem', // 80px — md
        'section-y-lg': '5rem', // 96px — lg+
      },
      aspectRatio: {
        'about-portrait': '556 / 725',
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
  safelist: [
    'max-w-page',
    'max-w-inner',
    'max-w-col-media',
    'max-w-col-text',
    'px-page-gutter',
    'sm:px-page-gutter-sm',
    'lg:px-page-gutter-lg',
    'py-section-y-sm',
    'md:py-section-y',
    'lg:py-section-y-lg',
    'aspect-about-portrait',
  ],
}
export default config
