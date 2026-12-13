import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pulse: {
          primary: "#004AC6",
          "primary-container": "#2563EB",
          secondary: "#495C95",
          surface: "#FAF8FF",
          "surface-low": "#F3F3FE",
          "surface-mid": "#EDEDF9",
          ink: "#191B23",
          muted: "#737686",
          success: "#047857",
          warning: "#B45309",
          error: "#BA1A1A"
        }
      },
      fontFamily: {
        headline: ["Mulish", "sans-serif"],
        sans: ["Radio Canada Big", "sans-serif"],
        mono: ["Red Hat Mono", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
