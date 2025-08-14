
import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#e11d48",
          foreground: "#ffffff"
        },
        dark: "#0b0b0f"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.15)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem"
      }
    },
  },
  plugins: [],
};
export default config;
