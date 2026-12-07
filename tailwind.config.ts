import type { Config } from 'tailwindcss';
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        surface: token('surface'),
        subtle: token('subtle'),
        muted: token('muted'),
        border: token('border'),
        ink: token('ink'),
        accent: {
          DEFAULT: token('accent'),
          strong: token('accent-strong'),
          soft: token('accent-soft'),
          foreground: token('accent-foreground'),
        },
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'Arial', 'sans-serif'],
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%,-4%,0) scale(1.08)' },
          '66%': { transform: 'translate3d(-5%,5%,0) scale(0.95)' },
        },
        'sheet-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'pop-in': {
          from: {
            opacity: '0',
            transform: 'translate(-50%, -48%) scale(0.97)',
          },
          to: { opacity: '1', transform: 'translate(-50%, -50%) scale(1)' },
        },
        'border-spin': { to: { '--angle': '360deg' } },
        shimmer: { to: { backgroundPosition: '-200% 0' } },
      },
      animation: {
        aurora: 'aurora 24s ease-in-out infinite',
        'sheet-in': 'sheet-in 0.35s cubic-bezier(0.22,1,0.36,1)',
        'fade-in': 'fade-in 0.25s ease-out',
        'pop-in': 'pop-in 0.25s cubic-bezier(0.22,1,0.36,1)',
        'border-spin': 'border-spin 6s linear infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
