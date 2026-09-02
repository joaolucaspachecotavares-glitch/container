import type { Config } from "tailwindcss";

/**
 * Tokens de marca da Box Living Studios.
 * As cores base ficam em src/app/globals.css como CSS custom properties
 * (:root) para ajuste rapido sem recompilar o Tailwind config.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          DEFAULT: "var(--color-olive)",
          dark: "var(--color-olive-dark)",
        },
        terracotta: "var(--color-terracotta)",
        cream: "var(--color-cream)",
        ink: {
          DEFAULT: "var(--color-ink)",
          soft: "var(--color-ink-soft)",
        },
        line: "var(--color-line)",
        surface: "var(--color-surface)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "0.875rem",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(32, 35, 29, 0.04), 0 12px 32px -12px rgba(32, 35, 29, 0.16)",
        "soft-lg": "0 2px 4px rgba(32, 35, 29, 0.05), 0 24px 60px -20px rgba(32, 35, 29, 0.22)",
      },
      maxWidth: {
        content: "76rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.4s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
