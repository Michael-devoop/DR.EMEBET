import type { Metadata } from "next";
import { ContactPage } from "@/features/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request an appointment, call the clinic, or find Dr. Emebet Special Dental Clinic in Addis Ababa.",
};

export default function ContactRoute() {
  return <ContactPage />;
}
