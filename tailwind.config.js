/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B3D91',
          dark: '#082C6B',
          light: '#1450BE',
        },
        accent: {
          DEFAULT: '#F4B400',
          dark: '#D99A00',
          light: '#FFCB3D',
        },
        surface: {
          DEFAULT: '#F8F9FA',
          dark: '#0B1220',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#131B2E',
        },
        ink: {
          DEFAULT: '#0F172A',
          dark: '#E7ECF7',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(11, 61, 145, 0.12)',
        softer: '0 4px 16px -4px rgba(11, 61, 145, 0.08)',
        gold: '0 8px 24px -6px rgba(244, 180, 0, 0.35)',
        'soft-dark': '0 8px 30px -8px rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: 0.6 },
          '80%,100%': { transform: 'scale(1.6)', opacity: 0 },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
          '100%': { transform: 'translateY(420px) rotate(540deg)', opacity: 0 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        float: 'float 5s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.2,0.6,0.4,1) infinite',
        confetti: 'confetti 1.6s ease-in forwards',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [],
}
