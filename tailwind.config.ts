import type { Config } from "tailwindcss";

/**
 * Asialux — Yön A2 "Işık stüdyosu" tasarım tokenları.
 * Değerlerin kaynağı app/globals.css içindeki CSS değişkenleri; burada yalnız adlandırılır.
 * Kural ve gerekçeler: DESIGN.md.
 *
 * Renk:
 *   paper   sayfa zemini (beyaz)
 *   surface gri bant, footer, menü kapsülü
 *   ink     metin ve birincil düğme; ink-50…950 nötr gri skala (soğuk grafit)
 *   accent  logo camgöbeği — yalnız "nokta" (ok halkası, anahtar, odak halkası)
 *   light   sıcak ışık — yalnız gerçek bir armatürün ışık efektlerinde
 */
/** CSS değişkenleri "R G B" kanalları tutar; böylece `bg-ink/40` gibi opaklık ekleri çalışır. */
const c = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const ink = {
  50: c("--ink-50"),
  100: c("--ink-100"),
  200: c("--ink-200"),
  300: c("--ink-300"),
  400: c("--ink-400"),
  500: c("--ink-500"),
  600: c("--ink-600"),
  700: c("--ink-700"),
  800: c("--ink-800"),
  900: c("--ink-900"),
  950: c("--ink-950"),
  DEFAULT: c("--ink-950"),
};

const config: Config = {
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: c("--paper"),
        surface: c("--surface"),
        ink,
        muted: c("--ink-600"),
        line: {
          DEFAULT: c("--line"),
          soft: c("--line-soft"),
          strong: c("--line-strong"),
        },
        accent: {
          DEFAULT: c("--accent"),
          ink: c("--accent-ink"),
        },
        success: c("--success"),
        danger: c("--danger"),
        light: {
          DEFAULT: c("--light"),
          soft: c("--light-soft"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      fontSize: {
        /* clamp: [boyut, { satır yüksekliği, harf aralığı }] — DESIGN.md › Typography */
        display: ["clamp(2.75rem, 5.4vw, 5rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        headline: ["clamp(2rem, 3.6vw, 3.25rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "headline-sm": ["clamp(1.5rem, 2.4vw, 2.25rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        figure: ["clamp(3rem, 5.4vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
        "title-lg": ["1.375rem", { lineHeight: "1.25", letterSpacing: "-0.02em" }],
        fact: ["1.75rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        title: ["1.0625rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        article: ["1.125rem", { lineHeight: "1.75" }],
        ui: ["0.9375rem", { lineHeight: "1.45" }],
        "ui-sm": ["0.875rem", { lineHeight: "1.45" }],
        label: ["0.8125rem", { lineHeight: "1.4" }],
      },
      spacing: {
        gutter: "1.25rem",
        "gutter-md": "2.5rem",
        section: "5rem",
        "section-lg": "7rem",
        header: "4.75rem",
      },
      maxWidth: {
        page: "1440px",
        prose: "44ch",
      },
      borderRadius: {
        tile: "22px",
        card: "28px",
        frame: "32px",
      },
      boxShadow: {
        float: "0 24px 60px -24px rgba(15, 17, 21, 0.35)",
        chip: "0 6px 16px -8px rgba(15, 17, 21, 0.4)",
        menu: "0 18px 40px -20px rgba(15, 17, 21, 0.35)",
        dialog: "0 30px 80px -30px rgba(15, 17, 21, 0.6)",
        hairline: "0 1px 0 var(--line)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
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
