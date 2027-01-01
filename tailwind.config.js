/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      keyframes: {
        'molt-marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'molt-wiggle': {
          '0%, 100%': { transform: 'rotate(-2deg) scale(1)' },
          '50%': { transform: 'rotate(2.5deg) scale(1.04)' },
        },
        'molt-neck-tremor': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '25%': { transform: 'translateY(-1px) rotate(-0.8deg)' },
          '75%': { transform: 'translateY(1px) rotate(0.8deg)' },
        },
        'molt-pop': {
          '0%': { opacity: '0', transform: 'translateY(-4px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0px) scale(1)' },
        },
        'molt-drawer-in': {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0px)' },
        },
        'molt-nudge': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '15%': { transform: 'translate(-6px, 4px) rotate(-1deg)' },
          '30%': { transform: 'translate(6px, -4px) rotate(1deg)' },
          '45%': { transform: 'translate(-5px, -3px)' },
          '60%': { transform: 'translate(5px, 3px)' },
          '75%': { transform: 'translate(-3px, 2px)' },
        },
        'molt-holo': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'molt-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        'molt-marquee': 'molt-marquee 22s linear infinite',
        'molt-wiggle': 'molt-wiggle 0.35s ease-in-out infinite',
        'molt-neck-tremor': 'molt-neck-tremor 0.22s ease-in-out infinite',
        'molt-pop': 'molt-pop 0.18s cubic-bezier(0.22, 1, 0.36, 1) both',
        'molt-drawer-in': 'molt-drawer-in 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
        'molt-nudge': 'molt-nudge 0.45s cubic-bezier(.36,.07,.19,.97) both',
        'molt-holo': 'molt-holo 4s ease infinite',
        'molt-float': 'molt-float 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
