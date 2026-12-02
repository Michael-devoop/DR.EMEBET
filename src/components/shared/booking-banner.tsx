import Link from "next/link";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function BookingBanner() {
  return (
    <section aria-labelledby="booking-banner-title" className="bg-tint">
      <Container className="flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="booking-banner-title" className="text-3xl">
            Ready to book a visit?
          </h2>
          <p className="mt-2">
            Send a request online or call {siteConfig.contact.phone}.
          </p>
        </div>
        <Link href="/contact" className={buttonStyles()}>
          Request an appointment
        </Link>
      </Container>
    </section>
  );
}
