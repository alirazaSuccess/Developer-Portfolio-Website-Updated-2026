/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "350px",
        sm: "400px",
        md: "770px",
        lg: "1000px",
        xl: "1200px",
      },
    },
  },
  plugins: [],
};
