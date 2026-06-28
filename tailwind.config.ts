import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0D1B2A",
        "navy-mid": "#152336",
        blue: "#4FACFE",
        teal: "#00F2FE",
        "off-white": "#F8FAFB",
        muted: "rgba(248,250,251,0.55)",
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-blue-teal": "linear-gradient(135deg, #4FACFE, #00F2FE)",
        "gradient-blue-teal-90": "linear-gradient(90deg, #4FACFE, #00F2FE)",
      },
      animation: {
        rise: "rise var(--duration, 12s) linear infinite var(--delay, 0s)",
        bob: "bob 2s ease-in-out infinite",
        bounce_slow: "bounce 2s ease-in-out infinite",
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(110vh) scale(0.5)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "0.6" },
          "100%": { transform: "translateY(-20vh) scale(1)", opacity: "0" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
