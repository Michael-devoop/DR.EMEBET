"use client";

import Link from "next/link";
import { useRef } from "react";
import { Fab } from "@/features/landing/fab";
import { Footer } from "@/features/landing/footer";
import { Header } from "@/features/landing/header";
import { useSplitReveal } from "@/features/landing/hooks";
import { ArrowUpRightIcon, PhoneIcon } from "@/features/landing/icons";
import {
  ActionLink,
  Cursor,
  Reveal,
  RevealH2,
  RevealLi,
  RevealP,
  SectionLabel,
} from "@/features/landing/ui";
import type { Service } from "./types";
import styles from "./service-detail-page.module.css";

export function ServiceDetailPage({
  service,
  related,
}: {
  service: Service;
  related: Service[];
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.crumb}>
            <div className={styles.crumbLinks}>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{service.groupLabel}</span>
            </div>
            <span className={styles.crumbNum}>No. {service.number}</span>
          </div>

          <h1 ref={titleRef} className={styles.title}>
            {service.title}
          </h1>

          <div className={styles.heroFoot}>
            <RevealP className={styles.lead} delay={0.1}>
              {service.summary}
            </RevealP>
            <Reveal className={styles.actions} delay={0.2}>
              <ActionLink href="/#contact" icon={<ArrowUpRightIcon />} size="lg">
                Book a visit
              </ActionLink>
              <a className={styles.call} href="tel:+251116181357">
                <PhoneIcon />
                Call the clinic
              </a>
            </Reveal>
          </div>
        </section>

        <Reveal className={styles.media} delay={0.1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={service.image} alt={service.imageAlt} />
          <div className={styles.mediaMeta}>
            <span>{service.groupLabel}</span>
            <span>
              {service.tags[0]} · {service.tags[1]}
            </span>
          </div>
        </Reveal>

        <section className={styles.overview}>
          <div className={styles.overviewSide}>
            <SectionLabel index="01">Overview</SectionLabel>
            <span className={styles.departmentNo}>{service.number}</span>
            <p>
              Department
              <strong>{service.groupLabel}</strong>
            </p>
          </div>

          <div className={styles.overviewBody}>
            {service.intro.map((paragraph, index) => (
              <RevealP key={paragraph} delay={index * 0.08}>
                {paragraph}
              </RevealP>
            ))}
          </div>
        </section>

        <section className={styles.treats}>
          <div className={styles.treatsHead}>
            <div>
              <SectionLabel index="02">What we treat</SectionLabel>
              <RevealH2 className={styles.sectionTitle}>
                Care that begins with
                <br />
                the right diagnosis.
              </RevealH2>
            </div>
            <RevealP className={styles.treatsLead} delay={0.1}>
              The department manages the following, with treatment selected
              after clinical assessment rather than from a fixed package.
            </RevealP>
          </div>

          <ul className={styles.treatList}>
            {service.treats.map((item, index) => (
              <RevealLi
                key={item}
                className={styles.treatItem}
                delay={(index % 4) * 0.05}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </RevealLi>
            ))}
          </ul>
        </section>

        <section className={styles.includes}>
          <div className={styles.includesText}>
            <SectionLabel index="03" light>
              What a visit may include
            </SectionLabel>
            <RevealH2 className={styles.includesTitle}>
              Diagnosis,
              <br />
              <em>then a plan.</em>
            </RevealH2>
            <p>
              Every course of care starts with an examination. Any scans,
              laboratory work or specialist input are explained before treatment
              begins, and all first visits are walk-ins.
            </p>
            <ActionLink href="/#contact" icon={<ArrowUpRightIcon />}>
              Ask about this service
            </ActionLink>
          </div>

          <ul className={styles.includeList}>
            {service.includes.map((item, index) => (
              <RevealLi key={item} delay={index * 0.08}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </RevealLi>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section className={styles.related}>
            <div className={styles.relatedHead}>
              <div>
                <SectionLabel index="04">Continue exploring</SectionLabel>
                <RevealH2 className={styles.sectionTitle}>
                  Related care.
                </RevealH2>
              </div>
              <Link className={styles.allServices} href="/services">
                All services
                <ArrowUpRightIcon />
              </Link>
            </div>

            <ul className={styles.cards}>
              {related.map((item, index) => (
                <RevealLi key={item.slug} delay={index * 0.07}>
                  <Link
                    className={styles.card}
                    href={`/services/${item.slug}`}
                    data-cursor="View"
                  >
                    <div className={styles.cardMedia}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.imageAlt} />
                    </div>
                    <div className={styles.cardTop}>
                      <span>{item.number}</span>
                      <ArrowUpRightIcon />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </Link>
                </RevealLi>
              ))}
            </ul>
          </section>
        )}

        <section className={styles.cta}>
          <Reveal className={styles.ctaCard}>
            <SectionLabel index="05">Book a visit</SectionLabel>
            <h2>
              Ready to take
              <br />
              the first step?
            </h2>
            <p>
              First visits are walk-ins at Menarol Building, 2nd floor, Addis
              Ababa. Call ahead if you would like guidance before arriving.
            </p>
            <div className={styles.ctaActions}>
              <ActionLink href="/#contact" icon={<ArrowUpRightIcon />} size="lg">
                Plan your visit
              </ActionLink>
              <a className={styles.call} href="tel:+251116181357">
                <PhoneIcon />
                +251 116 18 13 57
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
      <Fab />
      <Cursor />
    </>
  );
}
