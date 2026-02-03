/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#FFFBF0",
          100: "#FFF3C4",
          200: "#FFE28A",
          300: "#FFD24D",
          400: "#F2B705", // الأصفر الأساسي
          500: "#D9A204",
        },
        ink: "#2A2A2A",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "soft-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        "float-y": "float-y 2.4s ease-in-out infinite",
        "soft-pulse": "soft-pulse 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
