/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FAF8F5',
          100: '#F5EFEB',
          200: '#EBE2D8',
          300: '#DFD1C3',
          400: '#C8B59F',
          500: '#AD957D',
          DEFAULT: '#FAF8F5',
          parchment: '#F6F1EA',
          card: '#FFFFFF',
        },
        gold: {
          light: '#F5E5C9',
          metallic: '#D4AF37',
          antique: '#C5A059',
          deep: '#997328',
          border: 'rgba(197, 160, 89, 0.35)',
        },
        royal: {
          maroon: '#4A1525',
          deepMaroon: '#2F0B16',
          ruby: '#6B1F34',
        },
        blush: {
          soft: '#FDF4F2',
          peach: '#F7DDD4',
          rose: '#E8A598',
          petal: '#D98270',
        },
        emerald: {
          deep: '#153E35',
          light: '#24594D',
          soft: '#EAF3EF',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Montserrat', 'sans-serif'],
        devanagari: ['"Rozha One"', '"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        'gold-soft': '0 8px 30px -4px rgba(197, 160, 89, 0.25)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'card-elevated': '0 12px 36px -6px rgba(47, 11, 22, 0.08), 0 4px 12px -2px rgba(197, 160, 89, 0.15)',
        'gate-depth': '0 25px 60px -15px rgba(20, 6, 10, 0.7)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
};
