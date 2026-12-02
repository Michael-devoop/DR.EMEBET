"use client";

/* eslint-disable @next/next/no-img-element */

import { LOCATIONS } from "./content";
import { ArrowUpRightIcon } from "./icons";
import { Reveal, RevealLi } from "./ui";
import styles from "./locations.module.css";

export function Locations() {
  return (
    <section className={styles.locations} id="locations" aria-label="Our clinic">
      <ul className={styles.list}>
        {LOCATIONS.map((location) => (
          <RevealLi key={location.name} delay={location.delay}>
            <div className={styles.location}>
              <span className={styles.icon}>
                <img
                  src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193614/dremebet/img/akar-icons_location.png"
                  alt=""
                  width={29}
                  height={32}
                />
              </span>
              <span className={styles.body}>
                <strong className={styles.name}>{location.name}</strong>
                <span>{location.address}</span>
                <span>{location.hours}</span>
              </span>
            </div>
          </RevealLi>
        ))}
      </ul>

      <Reveal className={styles.map} delay={0.15}>
        <img
          className={styles.mapImg}
          src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796194265/dremebet/img/location-addis.png"
          alt="Map showing Dr. Emebet Special Dental Clinic at the Menarol Building in Addis Ababa"
          width={1024}
          height={768}
          loading="lazy"
        />
        <span
          className={`${styles.pin} ${styles.pinActive}`}
          style={LOCATIONS[0].pin}
          aria-hidden="true"
        />
        <a
          className={styles.route}
          href="https://www.google.com/maps/search/?api=1&query=9.028051,38.790934"
          target="_blank"
          rel="noreferrer"
        >
          Get directions
          <span className={styles.routeIcon}>
            <ArrowUpRightIcon />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
