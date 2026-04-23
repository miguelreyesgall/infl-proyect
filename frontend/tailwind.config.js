/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#080C0E',
          elevated: '#0F1519',
          card: '#141B20',
          terminal: '#050A0D',
        },
        border: {
          DEFAULT: '#1E2A30',
          strong: '#2A3A42',
        },
        accent: {
          DEFAULT: '#00D37F',
          dim: 'rgba(0, 211, 127, 0.15)',
          glow: 'rgba(0, 211, 127, 0.3)',
        },
        text: {
          DEFAULT: '#E8EDF0',
          dim: '#7A8B94',
          muted: '#3D5260',
        },
        warning: '#F0A500',
        danger: '#E5484D',
        gold: '#D4A017',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 211, 127, 0.2)',
      },
      animation: {
        'pulse-dot': 'pulse-dot 1.4s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'grid': 'grid-drift 20s linear infinite',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { transform: 'scale(0.8)', opacity: 0.5 },
          '50%': { transform: 'scale(1.2)', opacity: 1 },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'grid-drift': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '40px 40px' },
        },
      },
    },
  },
  plugins: [],
}
