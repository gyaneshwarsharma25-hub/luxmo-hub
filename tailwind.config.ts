import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0B0A",
          800: "#14100C",
          700: "#1C1712",
        },
        paper: {
          DEFAULT: "#FAF8F3",
          dim: "#F1EEE6",
        },
        brass: {
          50: "#FDF6E9",
          100: "#FBEAC6",
          200: "#F3D287",
          300: "#EDBB56",
          400: "#E8A22C",
          500: "#DE8A17",
          600: "#B96C10",
          700: "#8F5410",
          800: "#5C3609",
        },
        volt: {
          50: "#E9F8EE",
          100: "#C7EED2",
          300: "#6BC98A",
          400: "#31A85D",
          500: "#1F8A4C",
          600: "#186E3D",
          700: "#12522D",
          900: "#0A2E19",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(222,138,23,0.08), transparent 60%)",
      },
      boxShadow: {
        brass: "0 8px 30px -8px rgba(222,138,23,0.45)",
        volt: "0 8px 30px -8px rgba(31,138,76,0.4)",
        panel: "0 1px 0 rgba(255,255,255,0.06) inset",
      },
      keyframes: {
        "flow-dash": {
          to: { strokeDashoffset: "-200" },
        },
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "flow-dash": "flow-dash 6s linear infinite",
        "rise-in": "rise-in 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
