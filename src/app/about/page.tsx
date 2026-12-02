import type { Metadata } from "next";
import { AboutPage } from "@/features/about/AboutPage";

export const metadata: Metadata = {
  title: "About us",
  description:
    "More than three decades of advanced dental and oral care in Addis Ababa — a multidisciplinary team, in-house digital laboratory and coordinated specialist care.",
};

export default function Page() {
  return <AboutPage />;
}
