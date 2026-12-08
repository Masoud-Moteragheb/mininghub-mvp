/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#14181F", soft: "#4A5260", muted: "#5B6370" },
        paper: { DEFAULT: "#F6F5F2", line: "#E4E0D8", tint: "#EAE6DE" },
        copper: { DEFAULT: "#B4572B", dark: "#8A3F1C", light: "#E9A47E", tint: "#F1E4DA" },
        water: { DEFAULT: "#0F766E", dark: "#0B5E57", tint: "#DCEDEA" },
        // Older pages use emerald; map it to the brand's water teal so every page matches.
        emerald: colors.teal,
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
