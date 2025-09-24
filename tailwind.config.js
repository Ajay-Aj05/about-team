/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    backgroundImage:{
      "bubble-image":"url('./image/bubbles.jpg')",
    },
    extend: {},
  },
  plugins: [],
}