"use client";

import { useRef, type CSSProperties, type RefObject } from "react";
import { ABOUT_TITLE, STATS } from "./content";
import { useCountUp, useInView, useSplitReveal } from "./hooks";
import { ArrowUpRightIcon } from "./icons";
import { ActionLink, SectionLabel, cx } from "./ui";
import styles from "./about.module.css";

function Stat({
  value,
  suffix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  label: string[];
  delay: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { threshold: 0.6 });
  const count = useCountUp(value, inView, suffix);

  return (
    <li
      ref={ref}
      className={cx("reveal", "paper", styles.stat)}
      data-visible={inView}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      <span className={styles.num}>{count}</span>
      <span className={styles.label}>
        {label[0]} <br />
        {label[1]}
      </span>
    </li>
  );
}

export function About({
  sectionRef,
  videoSlotRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
  videoSlotRef: RefObject<HTMLDivElement | null>;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section ref={sectionRef} className={styles.about} id="about">
      <div className={styles.grid}>
        <div>
          <SectionLabel index="01">About us</SectionLabel>
          <h2 ref={titleRef} className={styles.title}>
            {ABOUT_TITLE.before}
            <em>{ABOUT_TITLE.em}</em>
          </h2>

          <ul className={styles.stats}>
            {STATS.map((stat, index) => (
              <Stat
                key={stat.label[0]}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={index * 0.1}
              />
            ))}
          </ul>
        </div>

        <div className={styles.media}>
          <div ref={videoSlotRef} className={styles.video} aria-hidden="true" />
          <ActionLink
            href="/technology"
            icon={<ArrowUpRightIcon />}
            size="lg"
            className={styles.yt}
          >
            Explore our technology
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
