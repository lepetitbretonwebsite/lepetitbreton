import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F6F1E7",
        beige: "#E9DDC8",
        "beige-dark": "#D6C7AC",
        navy: "#1E2A44",
        chocolate: "#3B2F2F",
        butter: "#D6A84F",
        "butter-light": "#E4BE6E",
        rustic: "#8B2E2E",
        charcoal: "#1C1C1C",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
      },
      backgroundImage: {
        "linen-texture":
          "radial-gradient(circle at 20% 10%, rgba(214,168,79,0.06) 0, transparent 40%), radial-gradient(circle at 80% 80%, rgba(139,46,46,0.05) 0, transparent 40%)",
        "paper":
          "repeating-linear-gradient(0deg, rgba(60,40,20,0.018) 0px, rgba(60,40,20,0.018) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(60,40,20,0.015) 0px, rgba(60,40,20,0.015) 1px, transparent 1px, transparent 3px)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        warm: "0 20px 60px -20px rgba(59,47,47,0.35)",
        card: "0 10px 30px -15px rgba(30,42,68,0.25)",
      },
      animation: {
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "slow-zoom": "slowZoom 18s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
