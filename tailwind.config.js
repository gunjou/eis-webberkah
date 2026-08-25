/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      colors: {
        "custom-gelap": "#2C2129",
        "custom-merah": "#7C161B",
        "custom-merah-terang": "#A91D24",
        "custom-cerah": "#B77171",
      },

      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },

  plugins: [],
};
