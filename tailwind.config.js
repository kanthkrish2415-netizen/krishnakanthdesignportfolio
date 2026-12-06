/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        charcoal: '#2B2927',
        terracotta: '#B84A39',
        mustard: '#F6C343',
        clayCream: '#F4E9D8',
        clayBrown: '#8C6249',
      },
    },
  },
  plugins: [],
};
