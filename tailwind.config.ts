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
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          navy: "#13293D",
          "navy-light": "#1D3B57",
          charcoal: "#2B2D42",
          ember: "#D4652F",
          "ember-light": "#E8885A",
          amber: "#E8A838",
          "amber-dark": "#C9861E",
          gold: "#E8A838",
          teal: "#2A8C8C",
          "teal-light": "#4AB5B5",
          "teal-dark": "#1F6D6D",
          ice: "#D6F0F0",
          red: "#B9402F",
          "red-dark": "#943224",
          green: "#2F7D5B",
          warm: "#FAF8F5",
          cream: "#F5F0EB",
          "warm-dark": "#E8E0D8",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-down": "slideDown 0.3s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
