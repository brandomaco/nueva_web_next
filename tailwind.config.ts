import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      transitionTimingFunction: {
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-strong": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      colors: {
        ink: "#0B0E1A",
        indigo: {
          DEFAULT: "#5E17EB",
          deep: "#3A0FA0",
          950: "#1A0A4F",
        },
        mint: {
          50: "#EAFFFA",
          200: "#AFF4E6",
          400: "#4DEBCB",
          DEFAULT: "#00FFD9",
          600: "#00B896",
        },
        magenta: "#FF1F6D",
        sand: "#FBFAF8",
        paper: "#F6F5F1",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.025em",
      },
      backgroundImage: {
        "grain": "url('/images/noise.svg')",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
