/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["index.html"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "16px",
    },
    extend: {
      colors: {
        primary: "#EA580C",
        secondary: "#64748B",
        dark: "#0F172A",
      },
      screens: {
        "2xl": "1320px",
      },
    },
  },
  plugins: [],
};
