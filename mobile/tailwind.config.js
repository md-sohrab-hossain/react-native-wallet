/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Coffee Theme
        coffee: {
          primary: "#8B593E",
          bg: "#FFF8F3",
          text: "#4A3428",
          border: "#E5D3B7",
          textLight: "#9A8478",
          expense: "#E74C3C",
          income: "#2ECC71",
          card: "#FFFFFF",
        },
        // Forest Theme
        forest: {
          primary: "#2E7D32",
          bg: "#E8F5E9",
          text: "#1B5E20",
          border: "#C8E6C9",
          textLight: "#66BB6A",
          expense: "#C62828",
          income: "#388E3C",
          card: "#FFFFFF",
        },
        // Purple Theme
        purple: {
          primary: "#6A1B9A",
          bg: "#F3E5F5",
          text: "#4A148C",
          border: "#D1C4E9",
          textLight: "#BA68C8",
          expense: "#D32F2F",
          income: "#388E3C",
          card: "#FFFFFF",
        },
        // Ocean Theme
        ocean: {
          primary: "#0277BD",
          bg: "#E1F5FE",
          text: "#01579B",
          border: "#B3E5FC",
          textLight: "#4FC3F7",
          expense: "#EF5350",
          income: "#26A69A",
          card: "#FFFFFF",
        },
        // Common colors
        white: "#FFFFFF",
        shadow: "#000000",
      },
    },
  },
  plugins: [],
};
