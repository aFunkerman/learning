import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        }
      },
      backgroundImage: {
        glow: "radial-gradient(circle at top, rgba(56, 189, 248, 0.25), transparent 40%)"
      },
      boxShadow: {
        glass: "0 8px 40px rgba(14, 165, 233, 0.15)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
