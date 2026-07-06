/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0E14",
          800: "#111725",
          700: "#161D2E",
          600: "#1E273B",
        },
        surface: {
          DEFAULT: "#141B2A",
          soft: "#1A2233",
          line: "#26314A",
        },
        accent: {
          DEFAULT: "#6D5EF6",
          soft: "#8B7CFF",
          dim: "#4B3FD1",
        },
        economy: {
          DEFAULT: "#28C08A",
          soft: "#4FD6A6",
        },
        content: {
          DEFAULT: "#E7ECF5",
          muted: "#A6B0C3",
          faint: "#7B8AA3",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(109,94,246,0.25), 0 20px 60px -20px rgba(109,94,246,0.45)",
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "grid-faint":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
