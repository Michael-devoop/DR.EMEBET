"use client";

import { useRef } from "react";
import { Fab } from "@/features/landing/fab";
import { Footer } from "@/features/landing/footer";
import { Header } from "@/features/landing/header";
import { useSplitReveal } from "@/features/landing/hooks";
import { MailIcon, PhoneIcon, PinIcon } from "@/features/landing/icons";
import {
  ActionLink,
  Cursor,
  Reveal,
  RevealH2,
  RevealP,
  SectionLabel,
} from "@/features/landing/ui";
import { CONTACT } from "@/features/landing/content";
import { ContactForm } from "./components/contact-form";
import styles from "./contact-page.module.css";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Menarol+Building+Addis+Ababa";

const FACTS = [
  { value: "30+", label: "years of advanced dental care" },
  { value: "70+", label: "clinicians and support staff" },
  { value: "15+", label: "areas of clinical specialization" },
  { value: "1,000+", label: "implant procedures completed" },
];

export function ContactPage() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  useSplitReveal(titleRef);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <SectionLabel index="01" animated={false}>
              Contact
            </SectionLabel>
            <p className={styles.heroAside}>Addis Ababa · Ethiopia</p>
          </div>

          <h1 ref={titleRef} className={styles.title}>
            Let&apos;s plan{" "}
            <br />
            <em>your visit.</em>
          </h1>

          <div className={styles.heroFoot}>
            <RevealP className={styles.lead} delay={0.12}>
              Tell us what you need and the best way to reach you. Our team will
              call back to confirm a time, answer questions, and help you choose
              the right specialist.
            </RevealP>

            <Reveal className={styles.heroActions} delay={0.2}>
              <ActionLink
                href={CONTACT.phoneHref}
                icon={<PhoneIcon />}
                size="lg"
              >
                Call the clinic
              </ActionLink>
              <a className={styles.call} href={CONTACT.emailHref}>
                <MailIcon />
                {CONTACT.email}
              </a>
            </Reveal>
          </div>

          <ul className={styles.facts}>
            {FACTS.map((fact) => (
              <li key={fact.label} className={styles.fact}>
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factLabel}>{fact.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          className={styles.contact}
          id="request"
          aria-labelledby="request-title"
        >
          <div className={styles.contactGrid}>
            <Reveal className={styles.formCard}>
              <SectionLabel index="02" animated={false}>
                Appointment request
              </SectionLabel>
              <h2 id="request-title" className={styles.formTitle}>
                Tell us how we can help.
              </h2>
              <p className={styles.formLead}>
                Share a few details below. For urgent pain, swelling, or dental
                trauma, please call the emergency line instead of waiting for a
                reply.
              </p>
              <ContactForm />
            </Reveal>

            <Reveal className={styles.details} delay={0.08}>
              <div>
                <SectionLabel index="03" light animated={false}>
                  Clinic details
                </SectionLabel>
                <h2 className={styles.detailsTitle}>
                  Visit us <em>in Addis.</em>
                </h2>

                <ul className={styles.detailsList}>
                  <li className={styles.detail}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <PinIcon />
                    </span>
                    <div>
                      <p className={styles.detailLabel}>Address</p>
                      <p className={styles.detailValue}>
                        Menarol Building, 2nd floor
                        <br />
                        Addis Ababa, Ethiopia
                      </p>
                    </div>
                  </li>

                  <li className={styles.detail}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <div>
                      <p className={styles.detailLabel}>Reception</p>
                      <p className={styles.detailValue}>
                        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                      </p>
                    </div>
                  </li>

                  <li className={styles.detail}>
                    <span className={styles.detailIcon} aria-hidden="true">
                      <MailIcon />
                    </span>
                    <div>
                      <p className={styles.detailLabel}>Email</p>
                      <p className={styles.detailValue}>
                        <a href={CONTACT.emailHref}>{CONTACT.email}</a>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className={styles.detailsActions}>
                <ActionLink
                  href={MAPS_URL}
                  icon={<PinIcon />}
                  className={styles.detailsButton}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions
                </ActionLink>
                <a
                  className={styles.detailsCall}
                  href={CONTACT.emergencyHref}
                >
                  <PhoneIcon />
                  Emergency: {CONTACT.emergency}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.visit}>
          <div className={styles.visitHead}>
            <div>
              <SectionLabel index="04" animated={false}>
                Before you arrive
              </SectionLabel>
              <RevealH2 className={styles.visitTitle}>
                First visits are <em>walk-ins.</em>
              </RevealH2>
            </div>
            <RevealP className={styles.visitLead} delay={0.08}>
              Come in during clinic hours, or call ahead if you are travelling
              from outside Addis. For a specific specialist, procedure, or
              second opinion, we recommend calling first so we can plan enough
              time for you.
            </RevealP>
          </div>

          <div className={styles.visitGrid}>
            <Reveal className={styles.visitCard}>
              <span className={styles.visitIndex}>01 / Location</span>
              <h3>Menarol Building, 2nd floor</h3>
              <p>
                Our clinic is in the Menarol Building in Addis Ababa.{" "}
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  Open in Maps
                </a>
                .
              </p>
            </Reveal>

            <Reveal className={styles.visitCard} delay={0.06}>
              <span className={styles.visitIndex}>02 / Hours</span>
              <h3>Call to confirm today&apos;s hours.</h3>
              <p>
                First visits are walk-ins. Hours can change around holidays and
                specialist schedules, so a quick call is the safest way to plan
                your visit.
              </p>
            </Reveal>

            <Reveal className={styles.visitCard} delay={0.12}>
              <span className={styles.visitIndex}>03 / Emergency</span>
              <h3>Dental pain or trauma?</h3>
              <p>
                Call the emergency line on{" "}
                <a href={CONTACT.emergencyHref}>{CONTACT.emergency}</a>. If you
                have facial swelling, uncontrolled bleeding, or a knocked-out
                tooth, seek care immediately.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <Fab />
      <Cursor />
    </>
  );
}
