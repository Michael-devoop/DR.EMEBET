/* eslint-disable @next/next/no-img-element */
"use client";

import { LOGOS } from "./content";
import styles from "./marquee.module.css";

function Logo({ name, src }: { name: string; src: string }) {
  return (
    <li className={styles.logo}>
      <img className={styles.logoImg} src={src} alt={name} loading="lazy" />
    </li>
  );
}

export function Marquee() {
  return (
    <section className={styles.section} aria-label="Our partners">
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul className={styles.group} key={copy} aria-hidden={copy === 1}>
              {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, index) => (
                <Logo key={`${copy}-${logo.name}-${index}`} {...logo} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
