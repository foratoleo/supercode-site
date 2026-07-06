/** @type {import('tailwindcss').Config} */

// Cores definidas como triplos OKLCH (L C H) em variaveis CSS (ver global.css),
// consumidas aqui com <alpha-value> para manter os modificadores de opacidade do Tailwind.
const oklch = (v) => `oklch(var(${v}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        // Base grafite frio (painel de instrumento)
        ink: {
          DEFAULT: oklch("--c-ink"),
          800: oklch("--c-ink-800"),
          700: oklch("--c-ink-700"),
          600: oklch("--c-ink-600"),
        },
        surface: {
          DEFAULT: oklch("--c-surface"),
          soft: oklch("--c-surface-soft"),
          line: oklch("--c-line"),
        },
        // Laranja-sinal: marca, interativo, "voce no comando"
        accent: {
          DEFAULT: oklch("--c-accent"),
          soft: oklch("--c-accent-soft"),
          dim: oklch("--c-accent-dim"),
        },
        // Verde-fosforo: reservado a economia/dinheiro (semantico)
        economy: {
          DEFAULT: oklch("--c-economy"),
          soft: oklch("--c-economy-soft"),
        },
        content: {
          DEFAULT: oklch("--c-content"),
          muted: oklch("--c-content-muted"),
          faint: oklch("--c-content-faint"),
        },
        paper: oklch("--c-paper"),
      },
      fontFamily: {
        sans: [
          "Hanken Grotesk Variable",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "Archivo Variable",
          "Hanken Grotesk Variable",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "Spline Sans Mono Variable",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        content: "1220px",
      },
      borderRadius: {
        xl2: "0.875rem",
      },
      boxShadow: {
        // Glow ambar reservado a elementos "ao vivo"
        signal:
          "0 0 0 1px oklch(var(--c-accent) / 0.35), 0 18px 50px -22px oklch(var(--c-accent) / 0.55)",
        panel:
          "0 1px 0 0 oklch(var(--c-paper) / 0.05) inset, 0 30px 60px -40px oklch(0 0 0 / 0.85)",
        readout: "0 1px 0 0 oklch(var(--c-paper) / 0.04) inset",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      zIndex: {
        header: "50",
        overlay: "60",
        modal: "70",
      },
      transitionTimingFunction: {
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
