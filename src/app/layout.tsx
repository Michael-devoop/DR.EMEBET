import type { Metadata, Viewport } from "next";
import { instrumentSerif, montserrat, plaster } from "@/app/fonts";
import { HashScroll } from "@/components/layout/hash-scroll";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dr. Emebet Special Dental Clinic — Addis Ababa",
    template: "%s — Dr. Emebet Special Dental Clinic",
  },
  description:
    "Advanced dental and oral care in Addis Ababa for more than three decades — implantology, prosthodontics, orthodontics, laser oral medicine and in-house digital dentistry.",
  icons: { icon: "/favicon.ico" },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-base="/"
      className={`${montserrat.variable} ${plaster.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <HashScroll />
        {children}
      </body>
    </html>
  );
}
