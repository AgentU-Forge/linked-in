/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#92400e',
          50: '#fdf8f0',
          100: '#faebd7',
          200: '#e8cba4',
          300: '#d4a574',
          400: '#b8804a',
          500: '#92400e',
          600: '#7c3510',
          700: '#652a0e',
          800: '#4e2009',
          900: '#3b1706',
        },
        secondary: {
          DEFAULT: '#a16207',
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#d4a017',
          500: '#a16207',
          600: '#854d0e',
          700: '#713f12',
          800: '#5c3310',
          900: '#422006',
        },
        accent: {
          DEFAULT: '#c2410c',
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#c2410c',
          600: '#9a3412',
          700: '#7c2d12',
          800: '#6c2710',
          900: '#431407',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.05)',
        'medium': '0 4px 25px rgba(0, 0, 0, 0.08)',
        'strong': '0 10px 40px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}