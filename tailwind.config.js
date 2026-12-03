/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      // Same dark violet palette as the web app.
      colors: {
        background: '#0d0b14',
        card: '#17141f',
        muted: '#221f2b',
        border: '#2a2634',
        foreground: '#f5f3fa',
        'muted-foreground': '#a19cae',
        primary: { DEFAULT: '#8b5cf6', foreground: '#ffffff' },
        destructive: '#f43f5e',
      },
    },
  },
  plugins: [],
}
