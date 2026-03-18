import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        civic: {
          navy: "#10324a",
          teal: "#0f6a7c",
          sand: "#f4efe6",
          clay: "#d97a43",
          slate: "#39566e"
        }
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;

