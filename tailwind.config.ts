import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        corvant: {
          bg: "#06090f",
          surface: "#0b111c",
          panel: "#111a2a",
          elevated: "#162236",
          border: "#1e2e47",
          muted: "#7c91ab",
          text: "#e6edf6",
          cyan: "#22d3ee",
          teal: "#14b8a6",
          amber: "#f59e0b",
          rose: "#f43f5e",
        },
        system: {
          skeletal: "#e2ddd0",
          muscular: "#c45c5c",
          nervous: "#e6c656",
          cardiovascular: "#dc4a4a",
          respiratory: "#6ba4d4",
          digestive: "#c98b5b",
          urinary: "#a8708c",
          endocrine: "#8b72be",
          lymphatic: "#59a87a",
          reproductive: "#b86b8f",
          integumentary: "#c9a581",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "cyan-glow": "0 0 24px -6px rgba(34, 211, 238, 0.35)",
        "teal-glow": "0 0 24px -6px rgba(20, 184, 166, 0.3)",
      },
      backdropBlur: {
        panel: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
