"use client";

/* eslint-disable @next/next/no-img-element */

import { CalendarIcon } from "./icons";
import { ActionLink, Reveal, RevealH2, RevealP, SectionLabel } from "./ui";
import styles from "./cta.module.css";

export function Cta() {
  return (
    <section className={styles.cta} id="contact">
      <Reveal className={styles.sideLeft}>
        <img
          src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193629/dremebet/img/white-cta.png"
          alt=""
          width={474}
          height={925}
          loading="lazy"
        />
      </Reveal>
      <Reveal className={styles.sideRight}>
        <img
          src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193618/dremebet/img/black-cta.png"
          alt=""
          width={444}
          height={925}
          loading="lazy"
        />
      </Reveal>

      <div className={styles.inner}>
        <SectionLabel index="07" animated>
          Book a visit
        </SectionLabel>
        <RevealH2 className={styles.title} delay={0.1}>
          Ready for a <em>different</em> standard of care?
        </RevealH2>

        <Reveal className={styles.media} delay={0.15}>
          <img
            className={styles.photo}
            src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193620/dremebet/img/emebet/129F6667-B1F3-461D-96A3-15051791159D.jpg"
            alt="Specialists treating a patient at Dr. Emebet Dental Clinic"
            width={1123}
            height={723}
            loading="lazy"
          />
          <span className={styles.frame} aria-hidden="true" />
          <ActionLink
            href="/contact"
            size="lg"
            className={styles.button}
            icon={<CalendarIcon />}
          >
            Book a Consultation
          </ActionLink>
        </Reveal>

        <RevealP className={styles.text} delay={0.2}>
          Call us or visit the clinic. First visits are walk-ins, and our team will guide you from diagnosis to treatment plan.
        </RevealP>
      </div>
    </section>
  );
}
