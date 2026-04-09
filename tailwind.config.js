/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        primary: "#1c5ed6",
        accent: "#e4553a",
        dark: "#2f2f2f"
      },
      fontFamily: {
        sans: ["PT Sans", "sans-serif"],
        serif: ["PT Serif", "serif"]
      }
    },
  },
  plugins: [],
}