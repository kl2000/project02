/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      // custom widths / screens
      maxWidth: {
        design: '1405px',
      },
      screens: {
        '3xl': '1920px',
      },

      fontFamily: {
        sans: ['Roboto', 'system-ui', '-apple-system', '"Segoe UI"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        gloock: ['Gloock', 'serif'],
      },

      colors: {
        brand: {
          darkBlue: '#102141',
          black: '#000000',
          gray: '#666666',
        },
      },
    },
  },
  plugins: [],
};
