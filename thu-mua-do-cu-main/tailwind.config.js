/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        walnut:  '#13283D',
        amber:   '#D9621C',
        gold:    '#F0923A',
        cream:   '#F8F6F2',
        sand:    '#EEE7DC',
        charcoal:'#1F2A37',
        muted:   '#5B6673',
      },
      fontFamily: {
        display: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        body:    ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm:   '0 8px 32px rgba(19,40,61,0.18)',
        card:   '0 4px 24px rgba(19,40,61,0.10)',
        hover:  '0 16px 48px rgba(19,40,61,0.22)',
      },
      transitionDuration: {
        400: '400ms',
      }
    },
  },
  plugins: [],
}
