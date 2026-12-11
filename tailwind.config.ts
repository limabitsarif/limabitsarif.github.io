import type { Config } from 'tailwindcss';

/**
 * Tailwind hanya memetakan CSS variable dari src/styles/tokens.css.
 * Jangan hardcode hex di komponen — selalu lewat token ini.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: 'var(--lb-ink)', soft: 'var(--lb-ink-soft)' },
        purple: {
          DEFAULT: 'var(--lb-purple)',
          deep: 'var(--lb-purple-deep)',
          soft: 'var(--lb-purple-soft)',
        },
        lime: { DEFAULT: 'var(--lb-lime)', deep: 'var(--lb-lime-deep)' },
        surface: { DEFAULT: 'var(--lb-surface)', alt: 'var(--lb-surface-alt)' },
        card: 'var(--lb-card)',
        muted: {
          DEFAULT: 'var(--lb-muted)',
          dark: 'var(--lb-muted-dark)',
          soft: 'var(--lb-muted-soft)',
        },
        border: { DEFAULT: 'var(--lb-border)', dark: 'var(--lb-border-dark)' },
        glow: 'var(--lb-glow)',
        star: 'var(--lb-star)',
      },
      fontFamily: {
        display: 'var(--lb-font-display)',
        body: 'var(--lb-font-body)',
      },
      borderRadius: {
        sm: 'var(--lb-radius-sm)',
        md: 'var(--lb-radius-md)',
        lg: 'var(--lb-radius-lg)',
        xl: 'var(--lb-radius-xl)',
        pill: 'var(--lb-radius-pill)',
      },
      boxShadow: {
        sm: 'var(--lb-shadow-sm)',
        md: 'var(--lb-shadow-md)',
        lg: 'var(--lb-shadow-lg)',
      },
      maxWidth: { container: 'var(--lb-container)' },
      transitionTimingFunction: { brand: 'var(--lb-ease)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 7s var(--lb-ease) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
