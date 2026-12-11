/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#0B1120',
          900: '#111827',
          800: '#172033',
          700: '#1E2D45',
          600: '#263449',
        },
        brand: {
          blue:    '#3B82F6',
          cyan:    '#22D3EE',
          green:   '#10B981',
          amber:   '#F59E0B',
          red:     '#EF4444',
        },
        surface: {
          primary:   '#F8FAFC',
          secondary: '#94A3B8',
          muted:     '#64748B',
          border:    '#263449',
        },
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      backgroundImage: {
        'blue-glow': 'radial-gradient(ellipse at top, #3B82F615, transparent)',
        'card-shine': 'linear-gradient(135deg, #ffffff08, transparent)',
      },
    },
  },
  plugins: [],
}
