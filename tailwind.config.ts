import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0908",
        elevated: "#171512",
        ember: "#E8491D",
        "ember-dim": "#7A2A12",
        ash: "#8A8580",
        "ash-dim": "#4A4642",
        bone: "#F2EEE9",
        signal: "#5EC9C0",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 50% 0%, rgba(232,73,29,0.08), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;