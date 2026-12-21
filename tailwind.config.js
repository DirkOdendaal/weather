import { heroui } from "@heroui/theme"

// Keep in sync with config/palette.ts (this file is plain JS, loaded by Tailwind directly).
const palette = {
  night: "#111419",
  nightSoft: "#1c2028",
  paper: "#f7f6f2",
  paperSoft: "#ecebe5",
  amber: "#f5b942",
}

const amber = {
  50: "#fef8ec",
  100: "#fdf0d4",
  200: "#fbe2a9",
  300: "#f9d37e",
  400: "#f7c55f",
  500: palette.amber,
  600: "#e09a1a",
  700: "#b07612",
  800: "#7f540d",
  900: "#4e3308",
  DEFAULT: palette.amber,
  foreground: palette.night,
}

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  darkMode: "class",
  plugins: [heroui({
    layout: {
      dividerWeight: "1px",
      disabledOpacity: 0.45,
      fontSize: {
        tiny: "0.75rem",   // 12px
        small: "0.875rem", // 14px
        medium: "0.9375rem", // 15px
        large: "1.125rem", // 18px
      },
      lineHeight: {
        tiny: "1rem",
        small: "1.25rem",
        medium: "1.5rem",
        large: "1.75rem",
      },
      radius: {
        small: "6px",
        medium: "8px",
        large: "12px",
      },
      borderWidth: {
        small: "1px",
        medium: "1px",
        large: "2px",
      },
    },
    themes: {
      // Paper page, paper cards outlined in night with a hard night shadow.
      light: {
        colors: {
          background: { DEFAULT: palette.paperSoft },
          foreground: { DEFAULT: palette.night },
          content1: { DEFAULT: palette.paper, foreground: palette.night },
          content2: { DEFAULT: "#e3e1da", foreground: palette.night },
          content3: { DEFAULT: "#d6d4cc", foreground: palette.night },
          content4: { DEFAULT: "#c5c3bb", foreground: palette.night },
          divider: { DEFAULT: "rgba(17, 20, 25, 0.15)" },
          focus: { DEFAULT: palette.amber },
          default: {
            50: palette.paper,
            100: palette.paperSoft,
            200: "#dedcd4",
            300: "#c5c3bb",
            400: "#a09e97",
            500: "#7b7a75",
            600: "#5a5a57",
            700: "#3b3d3f",
            800: "#25282d",
            900: palette.night,
            DEFAULT: "#dedcd4",
            foreground: palette.night,
          },
          primary: amber,
        },
      },
      // Night page, softer night cards with a hard amber shadow.
      dark: {
        colors: {
          background: { DEFAULT: palette.night },
          foreground: { DEFAULT: palette.paper },
          content1: { DEFAULT: palette.nightSoft, foreground: palette.paper },
          content2: { DEFAULT: "#262b34", foreground: palette.paper },
          content3: { DEFAULT: "#313743", foreground: palette.paper },
          content4: { DEFAULT: "#3d4452", foreground: palette.paper },
          divider: { DEFAULT: "rgba(247, 246, 242, 0.15)" },
          focus: { DEFAULT: palette.amber },
          default: {
            50: palette.nightSoft,
            100: "#262b34",
            200: "#313743",
            300: "#3d4452",
            400: "#5b6270",
            500: "#7d838f",
            600: "#a3a8b0",
            700: "#c8cbcf",
            800: "#e3e3e0",
            900: palette.paper,
            DEFAULT: "#313743",
            foreground: palette.paper,
          },
          primary: amber,
        },
      },
    },
  })],
}

module.exports = config;