import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#0A0E14",
          deep: "#060810",
          panel: "#10151F",
          line: "#1D2432",
        },
        bone: {
          DEFAULT: "#E8E6E1",
          dim: "#8A93A6",
        },
        flow: {
          migration: "#E8A94C",
          trade: "#4CC9E8",
          culture: "#9D7CE8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
