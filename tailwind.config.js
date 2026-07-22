/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0466c8',
          secondary: '#0353a4',
          accent: '#023e7d',
          dark: '#001233',
          gray: '#33415c',
          lightGray: '#5c677d',
          bg: '#F8FAFC',
          tint: '#F4F8FD',
          border: '#E2E8F0',
          blueGlow: 'rgba(4, 102, 200, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'modern': '0 20px 80px -15px rgba(4, 102, 200, 0.08)',
        'modern-lg': '0 30px 100px -20px rgba(4, 102, 200, 0.14)',
        'glass': '0 8px 32px 0 rgba(4, 102, 200, 0.06)',
        'hover-glow': '0 15px 50px -10px rgba(4, 102, 200, 0.25)',
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-fast': 'marquee 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        }
      }
    },
  },
  plugins: [],
}
