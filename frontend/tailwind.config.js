/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        legal: {
          dark: "#0a0c10",
          navy: "#121826",
          gold: "#c5a059",
          goldLight: "#e5c17b",
          maroon: "#4a1c1c",
        }
      },
      fontFamily: {
        serif: ['Times New Roman', 'serif'],
      }
    },
  },
  plugins: [],
}