import "server-only";
import type { ContactInput } from "@/features/contact/schema";

/**
 * TODO: send the enquiry to your email provider, CRM or database.
 * Until then production throws, so visitors are never told a message
 * was sent when it wasn't.
 */
export async function deliverEnquiry(enquiry: ContactInput) {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Enquiry delivery is not configured.");
  }

  // Development only. Don't log personal data in production.
  console.info("Enquiry received (not sent):", enquiry);
}
