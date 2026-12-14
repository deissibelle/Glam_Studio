/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#003761',
          950: '#002743',
          900: '#003761',
          700: '#2A5E8E',
        },
        blue: {
          brand: '#477EEB',
          soft: '#EAF0FB',
        },
        cream: {
          DEFAULT: '#F4F7FC',
          100: '#F4F7FC',
          200: '#EDF2FA',
        },
        ink: {
          DEFAULT: '#121414',
          soft: '#4B5254',
        },
        gold: {
          DEFAULT: '#D6AE67',
          soft: '#E7D2A8',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(0, 55, 97, 0.08)',
        lifted: '0 16px 44px rgba(0, 55, 97, 0.14)',
      },
    },
  },
  plugins: [],
};
