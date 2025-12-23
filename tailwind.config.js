/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // World Mode Colors - soft gradients, not black
        'world-bg': '#0f0f0f',
        'world-surface': '#1a1a1a',
        'world-accent': '#39ff14',
        'world-secondary': '#ff6b35',
        'world-text': '#ffffff',
        'world-muted': 'rgba(255, 255, 255, 0.6)',
        
        // Build Mode Colors - hard whites, visible structure
        'build-bg': '#fefefe',
        'build-surface': '#ffffff',
        'build-border': '#d1d5db',
        'build-text': '#111827',
        'build-muted': '#6b7280',
        'build-accent': '#3b82f6',
        'build-grid': '#e5e7eb',
      },
      fontFamily: {
        'world': ['Inter', 'system-ui', 'sans-serif'],
        'build': ['JetBrains Mono', 'Monaco', 'Cascadia Code', 'monospace'],
        'grotesk': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'grain': 'grain 12s steps(10) infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
        'float': 'float 8s ease-in-out infinite',
        'draw-line': 'drawLine 2s ease-out forwards',
        'fade-slide-up': 'fadeSlideUp 1s ease-out forwards',
        'scan': 'scan 0.4s linear forwards',
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px currentColor' },
          '100%': { boxShadow: '0 0 30px currentColor, 0 0 50px currentColor' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        drawLine: {
          'from': { width: '0%' },
          'to': { width: '100%' },
        },
        fadeSlideUp: {
          'from': { opacity: '0', transform: 'translateY(40px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        }
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}