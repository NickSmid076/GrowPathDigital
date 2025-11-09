import type { Config } from "tailwindcss";
import { layout as layoutTokens } from "./src/lib/tokens";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gp: {
          navy: "#0C2340",
          emerald: "#00A86B",
          teal: "#00E0C6",
          soft: "#F9FAFB",
          slate: "#5A6473",
          lightgray: "#9AA5B1",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Helvetica Neue", "Arial", "sans-serif"],
        display: [
          "var(--font-space-grotesk)",
          "Space Grotesk",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      transitionTimingFunction: {
        gp: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        "gp-card": "0 48px 120px -72px rgba(12, 35, 64, 0.4)",
        "gp-soft": "0 60px 140px -80px rgba(12, 35, 64, 0.45)",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.5rem",
          xl: "3rem",
        },
        screens: {
          "2xl": `${layoutTokens.containerMax}px`,
        },
      },
    },
  },
  plugins: [],
};

export default config;
