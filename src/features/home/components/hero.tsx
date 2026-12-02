import Link from "next/link";
import { OpeningHours } from "@/components/shared/opening-hours";
import { buttonStyles } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-tint">
      <Container className="grid items-center gap-10 py-16 lg:grid-cols-[3fr_2fr] lg:py-24">
        <div>
          <h1 id="hero-title" className="text-5xl sm:text-6xl">
            Dental care for the whole family
          </h1>
          <p className="mt-6 max-w-xl text-lg">{siteConfig.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={buttonStyles()}>
              Request an appointment
            </Link>
            <Link href="/services" className={buttonStyles("secondary")}>
              View services
            </Link>
          </div>
        </div>
        <div className="rounded-t-[4rem] rounded-b-2xl bg-white p-8">
          <h2 className="text-2xl">When we’re open</h2>
          <div className="mt-5">
            <OpeningHours />
          </div>
          <p className="mt-6 border-t border-line pt-5">
            Call{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="font-semibold underline"
            >
              {siteConfig.contact.phone}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
