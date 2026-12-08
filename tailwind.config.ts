import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#FFFFFF",
        "surface-alt": "#F8FAFC",
        "surface-container": "#F1F5F9",
        "on-surface": "#1E2025",
        "on-surface-muted": "#595E6B",
        outline: "#E2E8F0",
        "outline-subtle": "#F1F5F9",
        charcoal: "#1E2025",
        "on-charcoal": "#FFFFFF",
        "charcoal-muted": "#94A3B8",
        primary: "#2563EB",
        "on-primary": "#FFFFFF",
        "tech-blue": "#4285F4",
        "aura-navy": "#1E3A8A",
        "on-aura-navy": "#FFFFFF",
        "coastal-cyan": "#009CDE",
        "coastal-cyan-soft": "#E5F2FF",
        "emerald-badge": "#34A853",
        "emerald-soft": "#ECFDF5",
        "emerald-ink": "#14532D",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        full: "9999px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        section: "80px",
      },
      fontFamily: {
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        headline: ["var(--font-newsreader)", "Georgia", "serif"],
        title: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        label: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-spline-mono)", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "52px",
          { lineHeight: "58px", letterSpacing: "-0.02em", fontWeight: "500" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.015em", fontWeight: "500" },
        ],
        "headline-lg": [
          "38px",
          { lineHeight: "44px", letterSpacing: "-0.015em", fontWeight: "500" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.01em", fontWeight: "500" },
        ],
        "headline-md": [
          "22px",
          { lineHeight: "30px", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        "title-md": [
          "18px",
          { lineHeight: "26px", letterSpacing: "-0.005em", fontWeight: "600" },
        ],
        "body-lg": [
          "17px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.04em", fontWeight: "600" },
        ],
        "mono-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.02em", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "240ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [forms],
};

export default config;
