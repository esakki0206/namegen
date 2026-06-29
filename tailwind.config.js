/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FAFFFE',
          'bg-alt': '#F0FDFA',
          surface: '#FFFFFF',
          border: '#E0F7F4',
          'border-strong': '#99F6E4',
        },
        teal: {
          primary: '#0D9488',
          dark: '#0F766E',
          light: '#14B8A6',
          pale: '#CCFBF1',
          deep: '#134E4A',
        },
        accent: {
          cyan: '#06B6D4',
          gold: '#F59E0B',
          'gold-light': '#FEF3C7',
          warm: '#F97316',
        },
        text: {
          primary: '#0F172A',
          secondary: '#334155',
          muted: '#64748B',
          placeholder: '#94A3B8',
        },
        /* ─── Dark Homepage Palette ─── */
        ink: {
          DEFAULT: '#0C1220',
          light: '#111A2E',
          lighter: '#16213A',
          surface: '#1A2744',
          muted: '#8B9CC0',
          subtle: '#4A5B80',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          light: '#FAFAF5',
          warm: '#F8F4EC',
        },
        forge: {
          teal: '#2DD4BF',
          cyan: '#22D3EE',
          gold: '#FBBF24',
          ember: '#FB923C',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        'hero-sm': ['clamp(3rem, 8vw, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'hero-lg': ['clamp(4.5rem, 12vw, 10rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        'section-title': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'stat-xl': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        'watermark': ['clamp(6rem, 15vw, 14rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(13,148,136,0.06)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.06), 0 16px 40px rgba(13,148,136,0.1)',
        'teal-glow': '0 0 20px rgba(13,148,136,0.25)',
        'button-glow': '0 4px 14px rgba(13,148,136,0.35)',
        'forge-glow': '0 0 60px rgba(45,212,191,0.15), 0 0 120px rgba(45,212,191,0.08)',
        'dark-card': '0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(45,212,191,0.08)',
        'dark-card-hover': '0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(45,212,191,0.15)',
        'inner-glow': 'inset 0 0 60px rgba(45,212,191,0.06)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        /* New homepage animations */
        grain: 'grain 0.5s steps(1) infinite',
        'orbit-slow': 'orbit 30s linear infinite',
        'orbit-reverse': 'orbit 25s linear infinite reverse',
        'shimmer-liquid': 'shimmer-liquid 3s ease-in-out infinite',
        'spark-rise': 'spark-rise 4s ease-out infinite',
        'morph-glow': 'morph-glow 8s ease-in-out infinite',
        'drift': 'drift 20s ease-in-out infinite',
        'drift-reverse': 'drift 24s ease-in-out infinite reverse',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        /* New homepage keyframes */
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2%, -2%)' },
          '20%': { transform: 'translate(3%, 1%)' },
          '30%': { transform: 'translate(-1%, 3%)' },
          '40%': { transform: 'translate(2%, -1%)' },
          '50%': { transform: 'translate(-3%, 2%)' },
          '60%': { transform: 'translate(1%, -3%)' },
          '70%': { transform: 'translate(-2%, 1%)' },
          '80%': { transform: 'translate(3%, -2%)' },
          '90%': { transform: 'translate(-1%, -1%)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(var(--orbit-radius, 120px)) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(var(--orbit-radius, 120px)) rotate(-360deg)' },
        },
        'shimmer-liquid': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'spark-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        'morph-glow': {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%', transform: 'scale(1)' },
          '25%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%', transform: 'scale(1.05)' },
          '50%': { borderRadius: '50% 60% 30% 60% / 30% 40% 70% 50%', transform: 'scale(0.95)' },
          '75%': { borderRadius: '40% 30% 60% 50% / 60% 70% 40% 30%', transform: 'scale(1.03)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(10px, -15px) rotate(2deg)' },
          '50%': { transform: 'translate(-5px, 10px) rotate(-1deg)' },
          '75%': { transform: 'translate(15px, 5px) rotate(1.5deg)' },
        },
      },
    },
  },
  plugins: [],
};
