import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",

        beige: "#F5F0E8",
        cream: "#FAF7F2",

        "warm-100": "#EDE8DF",
        "warm-200": "#D9CFC0",
        "warm-300": "#C4B49A",

        "brown-400": "#8B7355",
        "brown-600": "#5C3D1E",
        "brown-800": "#2C1A0E",

        sage: "#4A6741",
        "sage-dark": "#2D4A27",

        gold: "#B8860B",
        "red-soft": "#C0392B",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;