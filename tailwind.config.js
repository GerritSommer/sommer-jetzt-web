/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{gjs,gts,hbs,html,js,ts}'],
  theme: {
    extend: {
      strokeWidth: {
        3: '3px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
