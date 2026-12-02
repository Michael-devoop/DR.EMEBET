import { Instrument_Serif, Montserrat, Plaster } from "next/font/google";

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const plaster = Plaster({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plaster",
  display: "swap",
});
