import type { Metadata } from "next";
import { TechnologyPage } from "@/features/technology/TechnologyPage";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Inside the technology at Dr. Emebet Special Dental Clinic: CBCT imaging, intraoral scanning, digital planning, in-house zirconia milling and 3D printing for ED Aligners.",
};

export default function TechnologyRoute() {
  return <TechnologyPage />;
}
