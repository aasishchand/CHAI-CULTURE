/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deepBrown: '#3E2723',
        warmCream: '#FFF8E7',
        mutedGold: '#D4AF37',
        softBeige: '#F5E6D3',
        charcoal: '#424242',
        lightGold: '#F4E4C1',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        hero: ['3rem', { lineHeight: '1.2' }],
        title: ['2.5rem', { lineHeight: '1.3' }],
        subtitle: ['1.5rem', { lineHeight: '1.5' }],
        body: ['1rem', { lineHeight: '1.7' }],
        small: ['0.875rem', { lineHeight: '1.6' }],
      },
      boxShadow: {
        card: '0 18px 45px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}

