import localFont from "next/font/local";

export const chillax = localFont({
  src: "../../public/Chillax_Complete/Fonts/TTF/Chillax-Variable.ttf",
  weight: "200 700",
  style: "normal",
  variable: "--font-chillax",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
