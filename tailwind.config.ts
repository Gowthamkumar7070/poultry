import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#0B5ED7',
        crimson: '#E53935',
        premiumGold: '#F7B731',
        ink: '#071229',
        soft: '#F5F7FB',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        premium: '0 24px 80px rgba(11, 94, 215, 0.18)',
        glow: '0 0 40px rgba(247, 183, 49, 0.35)',
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(135deg, #0B5ED7 0%, #073B8E 45%, #E53935 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F7B731 0%, #FFE08A 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(0, -18px, 0) rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        walk: {
          '0%': { transform: 'translateX(-14px) rotate(-4deg)' },
          '50%': { transform: 'translateX(14px) rotate(4deg)' },
          '100%': { transform: 'translateX(-14px) rotate(-4deg)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(247, 183, 49, 0)' },
          '50%': { boxShadow: '0 0 40px rgba(247, 183, 49, 0.35)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        walk: 'walk 1.1s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
