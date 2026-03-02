import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["var(--font-bebas)", "cursive"],
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        bg: "#0d0f0e",
        surface: "#141714",
        border: "#2a2e2a",
        gold: "#c9a84c",
        "gold-light": "#d4b05a",
        green: "#3ddc84",
        red: "#ff4d4d",
        blue: "#4d9fff",
        muted: "#7a8c7b",
        "text-primary": "#e8ede9",
        "bs10": "#e8a020",
        "bs20": "#4db34d",
        "bs50": "#d44040",
      },
      animation: {
        "fade-down": "fadeDown 0.6s ease",
        "fade-up": "fadeUp 0.7s ease",
        "pop-in": "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        shake: "shake 0.3s ease",
      },
      keyframes: {
        fadeDown: {
          from: { opacity: "0", transform: "translateY(-20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        popIn: {
          from: { opacity: "0", transform: "scale(0.9)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-6px)" },
          "75%": { transform: "translateX(6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
