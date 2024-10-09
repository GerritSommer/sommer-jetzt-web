/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{gjs,gts,hbs,html,js,ts}'],
  theme: {
    extend: {
      strokeWidth: {
        3: '3px',
      },
      spacing: {
        '0.25em': '0.25em',
        '0.5em': '0.5em',
        '0.75em': '0.75em',
        '1em': '1em',
        '1.25em': '1.25em',
        '1.5em': '1.5em',
        '1.75em': '1.75em',
        '2em': '2em',
        '2.5em': '2.5em',
        '3em': '3em',
        '3.5em': '3.5em',
        '4em': '4em',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
