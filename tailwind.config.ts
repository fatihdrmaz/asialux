import type { Config } from "tailwindcss";

/**
 * Asialux — "Mekân hikâyesi" görsel dünyası.
 * Açık zemin (kâğıt + taş tonları), mürekkep metin, tek vurgu: logo camgöbeği (#019EE2).
 * Vurgu yalnızca odak halkası, seçim, aktif gezinme çizgisi ve fotoğraf üstü armatür noktalarında.
 *
 * `primary` ve `dark` eski sayfalarla uyum için korunur ama artık nötr taş / mürekkep
 * skalasına bağlıdır (eski #1d4ed8 mavisi kaldırıldı).
 */
const stone = {
  50: "#f7f4f0",
  100: "#efeae3",
  200: "#e3dcd2",
  300: "#cfc6b9",
  400: "#a99e90",
  500: "#867b6e",
  600: "#6b6157",
  700: "#544c44",
  800: "#3a352f",
  900: "#272320",
  950: "#1c1a18",
};

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#faf8f5",
        ink: "#1c1a18",
        stone,
        accent: {
          DEFAULT: "#019ee2",
          ink: "#00709f",
          wash: "#e5f4fb",
        },
        primary: {
          50: stone[50],
          100: stone[100],
          200: stone[200],
          300: stone[300],
          400: stone[400],
          500: stone[700],
          600: stone[950],
          700: stone[800],
          800: stone[900],
          900: stone[950],
        },
        dark: {
          50: stone[50],
          100: stone[100],
          200: stone[200],
          300: stone[300],
          400: stone[400],
          500: stone[500],
          600: stone[600],
          700: stone[700],
          800: stone[800],
          900: stone[900],
          950: stone[950],
        },
      },
      spacing: {
        section: "5rem",
        "section-lg": "8rem",
      },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.875rem, 3vw, 2.75rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        page: "88rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "hotspot-pulse": {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "70%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) both",
        "hotspot-pulse": "hotspot-pulse 2.6s cubic-bezier(0.16, 1, 0.3, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
