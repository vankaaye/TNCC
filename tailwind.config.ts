import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0d1b2e",
        gold: "#f5c518",
        clubblue: "#1a3a6e",
        teal: "#00aacc",
        offwhite: "#f7f8fa",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.7s ease-out both",
        "fade-in": "fade-in 0.9s ease-out both",
      },
      boxShadow: {
        card: "0 10px 30px rgba(13, 27, 46, 0.10)",
        "card-hover": "0 18px 44px rgba(13, 27, 46, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
