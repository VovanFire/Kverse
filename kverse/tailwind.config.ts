import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        abyss: '#09090F',
        surface: '#0D0D14',
        line: 'rgba(255,255,255,0.08)',
        neon: {
          violet: '#8B5CF6',
          blue: '#38BDF8',
          pink: '#F472B6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'neon-gradient':
          'linear-gradient(120deg, #8B5CF6 0%, #F472B6 50%, #38BDF8 100%)',
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(139,92,246,0.55)',
        'glow-pink': '0 0 40px -8px rgba(244,114,182,0.55)',
        'glow-blue': '0 0 40px -8px rgba(56,189,248,0.55)',
      },
      dropShadow: {
        neon: '0 0 12px rgba(139,92,246,0.8)',
      },
      backdropBlur: {
        xs: '2px',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
} satisfies Config;
