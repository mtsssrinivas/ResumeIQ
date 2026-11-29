/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          light: '#FAFAFA',
          subtle: '#F4F4F5',
        },
        brand: {
          accent: '#EA580C',      // Restrained orange
          accentHover: '#C2410C',
          accentLight: '#FFF7ED',
          accentBorder: '#FED7AA',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
