/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a", // Royal Blue
        secondary: "#d4af37", // Gold
        neutral: {
             100: '#f5f5f5',
             200: '#e5e5e5',
        }
      },
    },
  },
  plugins: [],
}
