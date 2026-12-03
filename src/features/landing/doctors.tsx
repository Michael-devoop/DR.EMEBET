"use client";

import { useRef } from "react";
import { CONTACT, DOCTORS } from "./content";
import { useSplitReveal } from "./hooks";
import { PhoneIcon } from "./icons";
import { RevealLi, SectionLabel } from "./ui";
import styles from "./doctors.module.css";

const TITLE = "Technology that plans the result before we begin.";

export function Doctors() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section className={styles.doctors} id="technology">
      <div className={styles.head}>
        <SectionLabel index="03" light>
          Technology & centers
        </SectionLabel>
        <h2 ref={titleRef} className={styles.title}>
          {TITLE}
        </h2>
      </div>

      <ul className={styles.grid}>
        {DOCTORS.slice(0, -1).map((doctor) => (
          <RevealLi
            key={doctor.name}
            delay={doctor.delay}
            className={styles.doctor}
          >
            <div className={styles.media}>
              <img
                className={styles.photo}
                src={doctor.photo}
                alt={doctor.name}
                width={533}
                height={533}
                loading="lazy"
              />
              {doctor.badge ? (
                <span className={styles.badge}>{doctor.badge}</span>
              ) : null}
              <a
                className={styles.call}
                href={CONTACT.phoneHref}
                aria-label={`Call ${doctor.name}`}
              >
                <PhoneIcon />
              </a>
              <h3 className={styles.name}>{doctor.name}</h3>
              <span className={styles.spec}>
                <img
                  src={doctor.icon}
                  alt=""
                  width={doctor.iconW}
                  height={doctor.iconH}
                  loading="lazy"
                />
              </span>
            </div>
            <ul className={styles.facts}>
              {doctor.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </RevealLi>
        ))}
      </ul>
    </section>
  );
}
