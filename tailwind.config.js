/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './js/*.js',
    '!./js/reading-practice-database.js',
    '!./js/dictionary-data.js',
    '!./js/vfs_fonts.js',
    '!./js/pdfmake.min.js',
    '!./js/pdf-lib.min.js',
    '!./js/tesseract.min.js'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        '2xs': '0 1px 1px 0 rgb(0 0 0 / 0.04)',
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)'
      }
    }
  },
  plugins: []
};
