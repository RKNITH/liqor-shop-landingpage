/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4A337',
          light:   '#E8BB5A',
          pale:    '#F0C96A',
          dark:    '#8B6914',
          deep:    '#BF8E2C',
        },
        burgundy: {
          DEFAULT: '#7A1020',
          light:   '#9B1E30',
          dark:    '#3D0810',
        },
        ink: {
          DEFAULT: '#0A0A0F',
          mid:     '#18120A',
          light:   '#1E1810',
        },
        cream: {
          DEFAULT: '#EDE8DE',
          dim:     '#C8C2B4',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Cormorant Garamond', 'Garamond', 'serif'],
        body:  ['Jost', 'sans-serif'],
      },
      animation: {
        'float':     'float 7s ease-in-out infinite',
        'shimmer':   'shimmerMove 2.8s linear infinite',
        'pulse-gold':'pulseGold 2.2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-18px)' },
        },
        shimmerMove: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(212,163,55,0.4)' },
          '70%':     { boxShadow: '0 0 0 10px rgba(212,163,55,0)' },
        },
      },
    },
  },
  plugins: [],
}
