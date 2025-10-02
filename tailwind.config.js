import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        customgray: {
          DEFAULT: "#777777",
        },
        primary: {
          DEFAULT: "#FD88FF",
        },
        secondary: {
          DEFAULT: "rgba(255, 255, 255, 0.1)",
        },
        brand: {
          DEFAULT: "#E82438",
        },
        dark: {
          DEFAULT: "#1E1E1E",
        },
      },
      fontFamily: {
        cairo: ["var(--font-cairo)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        namdhinggo: ["var(--font-namdhinggo)"],
      },
    },
  },
  darkMode: "class",
  plugins: [heroui()],
};

module.exports = config;
