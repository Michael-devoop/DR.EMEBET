"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef } from "react";
import { DOCTORS } from "./content";
import { useSplitReveal } from "./hooks";
import { PhoneIcon } from "./icons";
import { RevealLi, RevealP, SectionLabel } from "./ui";
import styles from "./doctors.module.css";

const TITLE = "Technology that plans the result before we begin.";
const TEXT =
  "CBCT imaging, intraoral scanning, CAD/CAM milling and 3D printing are connected inside one institution, so diagnosis, surgery, design and production stay in step.";

export function Doctors() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section className={styles.doctors} id="technology">
      <div className={styles.head}>
        <div>
          <SectionLabel index="03" light>
            Technology & centers
          </SectionLabel>
          <h2 ref={titleRef} className={styles.title}>
            {TITLE}
          </h2>
        </div>
        <RevealP className={styles.text} delay={0.15}>
          {TEXT}
        </RevealP>
      </div>

      <ul className={styles.grid}>
        {DOCTORS.map((doctor) => (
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
                href="#contact"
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
