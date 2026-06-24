import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#1A1A2E",
        surface: "#22223B",
        "surface-2": "#2A2A45",
        border: "rgba(255,255,255,0.08)",
        "border-light": "rgba(255,255,255,0.14)",
        ink: "#E8EAF6",
        muted: "#9FA8C7",
        faint: "#5C6490",
        accent: "#7C83FD",
        "accent-2": "#34D399",
        gold: "#F2B84B",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 0%, rgba(124,131,253,0.18), transparent 45%), radial-gradient(circle at 85% 15%, rgba(52,211,153,0.10), transparent 40%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.4)",
        glow: "0 0 0 1px rgba(124,131,253,0.4), 0 0 24px rgba(124,131,253,0.25)",
      },
      animation: {
        blink: "blink 1.1s steps(2, start) infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        blink: { "0%, 50%": { opacity: "1" }, "50.01%, 100%": { opacity: "0" } },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
