import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./store/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: "#0B0D10",
          panel: "#11151B",
          panel2: "#151A22",
          card: "#171C24",
          border: "#252B34",
          pink: "#FE2C55",
          cyan: "#25F4EE",
          green: "#00D084",
          muted: "#A4ADBA"
        }
      },
      boxShadow: {
        glass: "0 18px 60px rgba(0, 0, 0, 0.36)",
        glowPink: "0 0 0 1px rgba(254, 44, 85, 0.45), 0 0 32px rgba(254, 44, 85, 0.18)",
        glowCyan: "0 0 0 1px rgba(37, 244, 238, 0.4), 0 0 28px rgba(37, 244, 238, 0.14)"
      },
      fontFamily: {
        sans: ["TikTok Sans", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
