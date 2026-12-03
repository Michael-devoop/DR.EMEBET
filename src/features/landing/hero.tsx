/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, type RefObject } from "react";
import { HERO } from "./content";
import { useSplitReveal } from "./hooks";
import { ScrollDownIcon } from "./icons";
import { Reveal } from "./ui";
import styles from "./hero.module.css";

export function Hero({ videoSlotRef }: { videoSlotRef: RefObject<HTMLDivElement | null> }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section className={styles.hero} id="home">
      <div className={styles.grid}>
        <span className={`${styles.logo} ${styles.logoGap}`} aria-hidden="true">
          Dr. Emebet
        </span>

        <Reveal className={`${styles.card} ${styles.cardLight} paper`}>
          <span className={`${styles.logo} ${styles.logoDark}`} aria-hidden="true">
            Dr. Emebet
          </span>
          <h1 ref={titleRef} className={styles.title}>
            <span className="srOnly">{HERO.hiddenTitle} </span>
            {HERO.title.map((line) => (
              <span
                key={line.text}
                className={
                  line.strong ? `${styles.titleLine} ${styles.titleLineStrong}` : styles.titleLine
                }
              >
                {line.text}
                {line.strong && (
                  <>
                    <em>{HERO.heroEm}</em>
                    <span className={styles.tail}>{HERO.heroTail}</span>
                  </>
                )}
              </span>
            ))}
          </h1>

          <a href="#about" className={styles.scroll} aria-label="Scroll down">
            <ScrollDownIcon />
          </a>

          <img
            className={styles.tooth}
            src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193628/dremebet/img/tooth-hero.png"
            alt=""
            width={921}
            height={610}
            aria-hidden="true"
          />
        </Reveal>

        <span className={styles.logoMobile} aria-hidden="true">
          Dr. Emebet
        </span>

        <Reveal
          delay={0.15}
          data-hero-card
          className={`${styles.card} ${styles.cardDark} inkSurface`}
        >
          <span className={`${styles.logo} ${styles.logoLight}`} aria-hidden="true">
            Dr. Emebet
          </span>
          <div className={styles.top}>
            <p className={styles.lead}>{HERO.lead}</p>
            <div ref={videoSlotRef} className={styles.video} aria-hidden="true" />
          </div>
          <p className={styles.text}>{HERO.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
