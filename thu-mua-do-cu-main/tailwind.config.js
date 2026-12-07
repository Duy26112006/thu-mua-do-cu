/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        walnut:  '#1C1917',
        amber:   '#E4570F',
        gold:    '#F97316',
        cream:   '#FFFAF5',
        sand:    '#FFF0E3',
        charcoal:'#292524',
        muted:   '#57534E',
      },
      fontFamily: {
        display: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        body:    ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm:   '0 8px 32px rgba(28,25,23,0.10)',
        card:   '0 4px 24px rgba(28,25,23,0.07)',
        hover:  '0 16px 48px rgba(28,25,23,0.14)',
      },
      transitionDuration: {
        400: '400ms',
      }
    },
  },
  plugins: [],
}
