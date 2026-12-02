"use server";

import { siteConfig } from "@/config/site";
import { deliverEnquiry } from "@/features/contact/deliver-enquiry";
import { contactSchema, type ContactField } from "@/features/contact/schema";
import type { ContactFormState } from "@/features/contact/types";

const fields: ContactField[] = ["name", "phone", "email", "message"];

/** A public endpoint: validate everything. Add rate limiting before launch. */
export async function submitEnquiry(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const values = Object.fromEntries(
    fields.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  ) as Record<ContactField, string>;

  const success: ContactFormState = {
    status: "success",
    message: "Thank you. We have your request and will contact you.",
    errors: {},
    values: {},
  };

  // Honeypot: people never see this field, simple bots fill it in.
  if (formData.get("website")) return success;

  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    const errors: ContactFormState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message;
    }
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      errors,
      values,
    };
  }

  try {
    await deliverEnquiry(parsed.data);
  } catch (error) {
    console.error("Enquiry delivery failed", error);
    return {
      status: "error",
      message: `We couldn't send your request. Please call ${siteConfig.contact.phone}.`,
      errors: {},
      values,
    };
  }

  return success;
}
