/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ministry of Youth Empowerment color palette
        green: {
          DEFAULT: '#006B3F',
          dark: '#004d2d',
          light: '#008a51',
          50: '#e6f4ee',
          100: '#ccead0',
        },
        gold: {
          DEFAULT: '#F4C300',
          dark: '#c9a000',
          light: '#f7d033',
        },
        red: {
          DEFAULT: '#CE1126',
          dark: '#a50e1e',
          light: '#e01530',
        },
        zim: {
          green: '#006B3F',
          gold: '#F4C300',
          red: '#CE1126',
          black: '#000000',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        display: ['Georgia', 'Times New Roman', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'counter': 'counter 2s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(135deg, rgba(0,107,63,0.92) 0%, rgba(0,0,0,0.85) 100%)",
        'card-gradient': 'linear-gradient(135deg, #006B3F 0%, #004d2d 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F4C300 0%, #c9a000 100%)',
      },
    },
  },
  plugins: [],
}
