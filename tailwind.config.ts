import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#f5f7fa',
        surface: '#ffffff',
        raised: '#eceff4',
        ink: {
          primary: '#111827',
          secondary: '#4b5565',
          muted: '#6b7487',
        },
        brand: {
          DEFAULT: '#35509a',
          hover: '#2a407d',
          subtle: '#eef2fa',
          ink: '#2a407d',
        },
        status: {
          positive: '#16a34a',
          warning: '#b45309',
          negative: '#dc2626',
        },
      },
      transitionTimingFunction: {
        snappy: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
