import type { ContactField } from "@/features/contact/schema";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<ContactField, string>>;
  /** Echoed back so the form keeps what the visitor typed. */
  values: Partial<Record<ContactField, string>>;
};
