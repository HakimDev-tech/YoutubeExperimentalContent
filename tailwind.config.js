/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#09090B",
        surface: "#18181B",
        line: "rgba(255,255,255,0.10)",
        web: "#06B6D4",
        automation: "#FF6D5A",
        ai: "#8B5CF6",
        product: "#10B981"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      boxShadow: {
        "glow-cyan": "0 0 32px rgba(6,182,212,0.18)",
        "glow-violet": "0 0 32px rgba(139,92,246,0.2)"
      }
    }
  },
  plugins: []
};
