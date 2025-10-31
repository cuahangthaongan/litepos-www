/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#1b8f5a", dark: "#136642" } }
    }
  },
  darkMode: "media",
  plugins: []
}
