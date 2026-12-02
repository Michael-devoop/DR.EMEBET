import type { Metadata } from "next";
import { OpeningHours } from "@/components/shared/opening-hours";
import { PageHeader } from "@/components/shared/page-header";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/features/contact/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request an appointment, call us or find the clinic.",
};

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHeader
        title="Request an appointment"
        description="Send us your details. Your visit is booked once we confirm a time with you."
      />
      <Container className="grid gap-12 py-12 lg:grid-cols-[3fr_2fr]">
        <ContactForm />
        <div className="flex flex-col gap-8">
          <section aria-labelledby="contact-details">
            <h2 id="contact-details" className="text-2xl">
              Contact details
            </h2>
            <address className="mt-3 flex flex-col gap-1 not-italic">
              <span>{contact.address}</span>
              <a href={contact.phoneHref} className="underline">
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="underline">
                {contact.email}
              </a>
            </address>
          </section>
          <section aria-labelledby="contact-hours">
            <h2 id="contact-hours" className="mb-3 text-2xl">
              Opening hours
            </h2>
            <OpeningHours />
          </section>
        </div>
      </Container>
    </>
  );
}
