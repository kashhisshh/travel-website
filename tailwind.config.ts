import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#f7f1e6",
        night: "#efe5d4",
        ice: "#2b2419",
        frost: "#6f5f49",
        ember: "#b5522f",
        sun: "#d98a4f",
        pine: "#3c5347",
        sage: "#6e8b7e",
        sky: "#8fb8d6",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
