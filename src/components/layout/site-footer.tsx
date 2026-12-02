import { Copyright } from "@/components/layout/copyright";
import { Container } from "@/components/ui/container";
import { OpeningHours } from "@/components/shared/opening-hours";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl">Visit us</h2>
          <address className="not-italic">{contact.address}</address>
          <a href={contact.phoneHref} className="underline">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="underline">
            {contact.email}
          </a>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="text-xl">Opening hours</h2>
          <OpeningHours />
        </div>
      </Container>
      <div className="border-t border-white/20">
        <Container className="py-6 text-sm">
          <Copyright />
        </Container>
      </div>
    </footer>
  );
}
