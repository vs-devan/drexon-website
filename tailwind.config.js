/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F8F8F6',
        card: '#FFFFFF',
        text: '#1A1A1A',
        gold: '#C8A96E',
        muted: '#6B6B6B',
        darkbg: '#111820',
      },
      fontFamily: {
        hero: ['Monument Extended', 'sans-serif'],
        display: ['Founders Grotesk', 'sans-serif'],
        body: ['Söhne', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        logo: ['Orbitron', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
}
