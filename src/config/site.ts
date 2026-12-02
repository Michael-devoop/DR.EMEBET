/**
 * Single source of truth for clinic details.
 * Every value below is a PLACEHOLDER: replace before launch.
 */
export const siteConfig = {
  name: "Example Dental Clinic",
  description:
    "General, preventive and cosmetic dental care for adults and children.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-KE",
  contact: {
    phone: "+254 700 000 000",
    phoneHref: "tel:+254700000000",
    email: "hello@example.com",
    address: "Street name, Building, Nairobi",
  },
  openingHours: [
    { days: "Monday to Friday", hours: "8:00 am – 6:00 pm" },
    { days: "Saturday", hours: "9:00 am – 2:00 pm" },
    { days: "Sunday and public holidays", hours: "Closed" },
  ],
} as const;
