"use client";

/* eslint-disable @next/next/no-img-element */

import type { Route } from "next";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SERVICES } from "./content";
import { useSplitReveal } from "./hooks";
import { RevealLi, SectionLabel, cx } from "./ui";
import styles from "./services.module.css";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const band = bandRef.current;
    const track = trackRef.current;
    if (!section || !pin || !band || !track) return;

    const doctors = document.getElementById("doctors");
    const headerHeight = () =>
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
      ) || 0;

    let distance = 0;
    let pinTop = 0;
    let current = 0;
    let covered = 0;
    let frame = 0;

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - band.clientWidth);

      const free = window.innerHeight - headerHeight() - pin.offsetHeight;
      pinTop =
        free >= 0
          ? headerHeight() + free / 2
          : window.innerHeight - pin.offsetHeight;
      pin.style.setProperty("--pin-top", `${pinTop}px`);

      const cover = doctors ? window.innerHeight : 0;
      const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
      section.style.height = `${pin.offsetHeight + distance + cover + padTop}px`;
      section.style.marginBottom = `${-cover}px`;
    };

    const update = () => {
      const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
      const pinStart = section.getBoundingClientRect().top + padTop;
      const target = clamp(pinTop - pinStart, 0, distance);

      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.5) current = target;
      track.style.transform = `translate3d(${-current}px, 0, 0)`;

      if (doctors) {
        const vh = window.innerHeight;
        const coverTarget = clamp(
          (vh - doctors.getBoundingClientRect().top) / vh,
          0,
          1,
        );
        covered += (coverTarget - covered) * 0.08;
        if (Math.abs(coverTarget - covered) < 0.001) covered = coverTarget;

        const c = covered * covered * (3 - 2 * covered);
        pin.style.transform = c ? `scale(${1 - c * 0.06})` : "";
        pin.style.opacity = c ? String(1 - c * 0.5) : "";
      }

      frame = requestAnimationFrame(update);
    };

    const enable = () => {
      section.dataset.pinned = "true";
      measure();
      if (!frame) frame = requestAnimationFrame(update);
    };

    const disable = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      current = 0;
      covered = 0;
      track.style.transform = "";
      pin.style.transform = "";
      pin.style.opacity = "";
      section.style.height = "";
      section.style.marginBottom = "";
      delete section.dataset.pinned;
    };

    enable();

    const onResize = () => {
      if (frame) measure();
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      disable();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.services} id="services">
      <div ref={pinRef} className={styles.pin}>
        <div className={styles.head}>
          <SectionLabel index="02">Services</SectionLabel>
          <h2 ref={titleRef} className={styles.title}>
            Advanced care across more than fifteen areas of specialization,
            coordinated under one roof
          </h2>
        </div>

        <div ref={bandRef} className={styles.band}>
          <ul ref={trackRef} className={styles.track}>
            {SERVICES.map((service) => {
              const card = (
                <Link href={service.href as Route} className={styles.cardLink}>
                  <article className={styles.service}>
                    <div className={styles.media}>
                      <img
                        className={styles.photo}
                        src={service.photo}
                        alt={service.photoAlt}
                        width={service.photoW}
                        height={service.photoH}
                        loading="lazy"
                      />
                      <span className={styles.icon}>
                        <img
                          src={service.icon}
                          alt=""
                          width={service.iconW}
                          height={service.iconH}
                          loading="lazy"
                        />
                      </span>
                    </div>
                    <h3 className={styles.name}>{service.title}</h3>
                    <p className={styles.text}>{service.text}</p>
                    <div className={styles.tags}>
                      {service.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Link>
              );

              if (!service.animateReveal) {
                return <li key={service.title}>{card}</li>;
              }

              return (
                <RevealLi
                  key={service.title}
                  delay={service.delay}
                  className={cx(styles.item)}
                >
                  {card}
                </RevealLi>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
