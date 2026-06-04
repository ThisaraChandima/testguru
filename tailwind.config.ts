import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: "#3d0f08",
        brown2: "#5a1a10",
        gold: "#e09010",
        "gold-lt": "#f5c050",
        red: "#c91200",
        bg: "#ffffff",
        surface: "#f8f6f3",
        surface2: "#f2ede8",
        line: "rgba(0,0,0,0.07)",
        ink: "#1a0a06",
        body: "#4a3028",
        muted: "#9a7060",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        sinhala: ["var(--font-noto-sinhala)", "sans-serif"],
      },
      borderRadius: {
        sm: "14px",
        md: "20px",
        lg: "28px",
        xl: "36px",
      },
      boxShadow: {
        xs: "0 1px 3px rgba(61,15,8,.06), 0 1px 2px rgba(61,15,8,.04)",
        sm: "0 4px 16px rgba(61,15,8,.08), 0 1px 4px rgba(61,15,8,.04)",
        md: "0 12px 40px rgba(61,15,8,.12), 0 4px 12px rgba(61,15,8,.06)",
        lg: "0 24px 64px rgba(61,15,8,.14), 0 8px 20px rgba(61,15,8,.08)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "ease-out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
        "ease-in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      maxWidth: {
        container: "1240px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
