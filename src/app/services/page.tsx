import type { Metadata } from "next";
import { ServicesPage } from "@/features/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sixteen specialist dental services in Addis Ababa, from implantology and prosthodontics to orthodontics, laser oral medicine and CBCT diagnostics.",
};

export default function ServicesRoute() {
  return <ServicesPage />;
}
