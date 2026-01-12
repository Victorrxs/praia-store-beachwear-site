/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        'bege-claro': '#e8ceaa',      // (232, 206, 170)
        'cinza-grafite': '#2c2c2d',   // (44, 44, 45)
        'verde-claro': '#eaf3ea',     // (234, 243, 234)
        'cinza-medio': '#595754',     // (89, 87, 84)
        'cinza-areia': '#a19d91',      // (161, 157, 145)
      }
    },
  },
  plugins: [],
}
