/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'flow-wave-1': 'flowWave 2.5s linear infinite',
        'flow-wave-2': 'flowWave 3.2s linear infinite',
        'flow-wave-3': 'flowWave 3.7s linear infinite',
        'bubble-1': 'bubbleForward 8s linear infinite',
        'bubble-2': 'bubbleForward 7s linear 1s infinite',
        'bubble-3': 'bubbleForward 9s linear 2s infinite',
        'bubble-4': 'bubbleForward 6s linear 3s infinite',
        'bubble-5': 'bubbleForward 10s linear 4s infinite',
        'stripes': 'moveStripes 1s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '0% 0' },
        },
        flowWave: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        bubbleMove: {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(-10px) translateY(-1px)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
        bubbleForward: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' }
        },
        moveStripes: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '28px 0' },
        },
      },
    },
  },
  plugins: [],
};
