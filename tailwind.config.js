/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "blue-950": "hsl(240, 38%, 20%)",
        "gray-400": "hsl(240, 18%, 77%)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      fontSize: {
        body: "32px",
      },
    },
  },
  plugins: [],
};
