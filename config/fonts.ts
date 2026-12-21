import localFont from "next/font/local";

// Bundled locally (same faces as the portfolio), so builds don't need to reach Google Fonts.
export const fontSans = localFont({
  src: "../app/fonts/BricolageGrotesque.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
});

export const fontMono = localFont({
  src: "../app/fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});
