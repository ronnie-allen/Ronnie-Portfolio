/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"Inter"', "sans-serif"],
        label: ['"Space Grotesk"', "sans-serif"],
      },
      colors: {
        obsidian: "#07090E",
        panel: "#0B0E16",
        cobalt: "#2447FF",
        electric: "#436BFF",
        mint: "#7AEAD6",
        ice: "#F8FAFC",
        mist: "#94A3B8",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
