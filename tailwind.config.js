/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emeraldBrand: {
          50: '#EEF7F2',
          100: '#D4EBDD',
          200: '#AAD6BC',
          300: '#76BC95',
          400: '#459D6E',
          500: '#1F7A4D',
          600: '#14623C',
          700: '#0F4D30',
          800: '#0B3B24',
          900: '#072718',
          950: '#04180F',
        },
        ivory: {
          50: '#FCFBF8',
          100: '#F7F4ED',
          200: '#EFEAE0',
          300: '#E2DAC9',
        },
        gold: {
          400: '#DCA54C',
          500: '#C88A2E',
          600: '#A66F1E',
        },
        ink: '#161C18',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(7, 39, 24, 0.08)',
        card: '0 16px 40px -14px rgba(7, 39, 24, 0.12)',
        elevated: '0 24px 60px -18px rgba(7, 39, 24, 0.22)',
      },
    },
  },
  plugins: [],
}
