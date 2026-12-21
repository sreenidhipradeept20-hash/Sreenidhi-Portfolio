/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#18233f',
        slateink: '#52617c',
        skywash: '#eaf7ff',
        lavender: '#eeeaff',
        lilac: '#d9d1ff',
        line: '#e3e9f3',
        coral: '#ff8f73',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px -32px rgba(60, 78, 125, 0.35)',
        card: '0 18px 50px -30px rgba(45, 63, 110, 0.28)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 9s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease both',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(12px, 12px, 0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to: { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
