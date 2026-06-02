import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          // ── Dark theme (Hero / Navbar) ─────────────────────────────────
          black: "#0a0a0a",
          white: "#fafafa",
          gray: {
            50: "#f5f5f5",
            100: "#e8e8e8",
            200: "#d4d4d4",
            300: "#b0b0b0",
            400: "#888888",
            500: "#606060",
            600: "#404040",
            700: "#2a2a2a",
            800: "#1a1a1a",
            900: "#0f0f0f",
          },
          accent: "#c8a96e", // gold — usado solo en Hero/Navbar

          // ── Bikecraft brand blues (extraídos del logo oficial) ─────────
          "blue-deep":  "#1A4FAF", // textos destacados, elementos primarios
          "blue":       "#2E7DD1", // color principal de marca, botones, CTAs
          "blue-sky":   "#5AAEE8", // acentos, hovers, detalles secundarios
          "blue-light": "#90CBF4", // fondos suaves, separadores, highlights

          // ── Texto general ──────────────────────────────────────────────
          "ink": "#1A1A1A", // texto corrido y títulos sobre blanco
        },
      },
      backgroundImage: {
        // Gradiente del logo: oscuro → claro — para botones CTA y separadores
        "brand-gradient": "linear-gradient(135deg, #1A4FAF 0%, #2E7DD1 50%, #5AAEE8 100%)",
        "brand-gradient-h": "linear-gradient(90deg, #1A4FAF 0%, #2E7DD1 60%, #5AAEE8 100%)",
      },
      letterSpacing: {
        widest: "0.25em",
        "ultra-wide": "0.4em",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      height: {
        screen: "100dvh",
        "90vh": "90vh",
        "80vh": "80vh",
        "70vh": "70vh",
      },
    },
  },
  plugins: [],
};

export default config;
