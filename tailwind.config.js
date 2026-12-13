/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        coral: '#fe793d',
        sky: '#95bddc',
        sage: '#aecba9',
        blush: '#ffc4d6',
        cream: '#fbf6f3',
        ink: '#2f3e46',
      },
      fontFamily: {
        sans: ['"Josefin Sans"', 'sans-serif'],
        display: ['"Yeseva One"', 'serif'],
      },
    },
  },
  plugins: [],
};
