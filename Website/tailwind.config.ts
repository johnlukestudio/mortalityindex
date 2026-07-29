import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#07090d',
          raised: '#0d1117',
          elev: '#141922',
          border: '#1e2631',
        },
        ink: {
          primary: '#e7edf5',
          secondary: '#9aa6b8',
          muted: '#5b6778',
        },
        metric: {
          deaths: '#ff5a3c',
          deathsDim: '#7a2a1d',
          news: '#4aa3ff',
          newsDim: '#1f4e82',
          philanthropy: '#3ccf7a',
          philanthropyDim: '#1a5e37',
          government: '#b57bff',
          governmentDim: '#583a82',
          gap: '#f7c948',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255,255,255,0.03), 0 8px 24px -12px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
};
export default config;
