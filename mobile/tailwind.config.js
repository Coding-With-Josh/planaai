const themeColors = require('./lib/theme/tailwindColors.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}', './lib/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: themeColors,
      fontFamily: {
        regular: ['regular'],
        medium: ['medium'],
        semibold: ['semibold'],
        bold: ['bold'],
        italic: ['italic'],
        'regular-italic': ['regular_italic'],
        'medium-italic': ['medium_italic'],
        'semibold-italic': ['semibold_italic'],
        'bold-italic': ['bold_italic'],
        'instrument-serif': ['instrument_serif'],
        'instrument-serif-italic': ['instrument_serif_italic'],
      },
    },
  },
  plugins: [],
};
