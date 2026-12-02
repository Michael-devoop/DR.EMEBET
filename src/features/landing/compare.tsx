"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type CSSProperties } from "react";
import { useSplitReveal } from "./hooks";
import { PagerNextIcon, PagerPrevIcon } from "./icons";
import { Reveal, SectionLabel, cx } from "./ui";
import styles from "./compare.module.css";

export function Compare() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section className={styles.compare} id="results">
      <div className={styles.grid}>
        <Reveal className={cx("paper", styles.card)}>
          <SectionLabel index="04">Before/After</SectionLabel>
          <h2 ref={titleRef} className={styles.title}>
            Years of judgment, measured in outcomes
          </h2>
          <p className={styles.text}>
            Every restoration begins with diagnosis, planning and a healthy foundation. Drag to compare the change.
          </p>
          <img
            className={styles.teeth}
            src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193627/dremebet/img/teeths.png"
            alt=""
            width={912}
            height={213}
            loading="lazy"
          />
        </Reveal>

        <Reveal delay={0.15} className={styles.ba}>
          <div
            className={cx(styles.baInner, dragging && styles.dragging)}
            style={{ "--pos": `${pos}%` } as CSSProperties}
          >
            <img
              className={styles.img}
              src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193613/dremebet/img/after.png"
              alt="Smile after treatment"
              width={918}
              height={700}
              loading="lazy"
            />
            <img
              className={cx(styles.img, styles.before)}
              src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193615/dremebet/img/before.png"
              alt="Smile before treatment"
              width={916}
              height={701}
              loading="lazy"
            />
            <span className={cx(styles.tag, styles.tagBefore)}>Before</span>
            <span className={cx(styles.tag, styles.tagAfter)}>After</span>
            <span className={styles.line} aria-hidden="true">
              <span className={styles.handle}>
                <PagerPrevIcon />
                <PagerNextIcon />
              </span>
            </span>
            <input
              className={styles.range}
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={pos}
              aria-label="Compare before and after"
              onChange={(event) => setPos(Number(event.target.value))}
              onPointerDown={() => setDragging(true)}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
