/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95' },
        indigo: { 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5' },
        fuchsia: { 400: '#e879f9', 500: '#d946ef' }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-purple': 'glowPurple 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-10px)' } },
        glowPurple: { '0%': { boxShadow: '0 0 5px rgba(139, 92, 246, 0.3)' }, '100%': { boxShadow: '0 0 20px rgba(139, 92, 246, 0.6)' } },
      },
    },
  },
  plugins: [],
}