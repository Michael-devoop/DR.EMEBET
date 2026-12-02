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
import { getServiceGroups } from "./queries";
import styles from "./services-page.module.css";

const FACTS = [
  { value: "16", label: "specialist service areas" },
  { value: "70+", label: "clinicians and staff" },
  { value: "30+", label: "years of practice" },
  { value: "1,000+", label: "implant procedures" },
];

const PATHWAY = [
  {
    index: "01",
    title: "Diagnose",
    text: "A specialist examination, and CBCT or digital scans where they are clinically useful, establishes what is happening before treatment is chosen.",
  },
  {
    index: "02",
    title: "Plan",
    text: "Surgery, restorative work, orthodontics and laboratory production are coordinated so each stage supports the final result.",
  },
  {
    index: "03",
    title: "Treat",
    text: "Care is delivered by the relevant department, with review and maintenance built into the plan rather than added at the end.",
  },
];

export function ServicesPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const groups = getServiceGroups();
  useSplitReveal(titleRef);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <SectionLabel index="01" animated={false}>
              Services
            </SectionLabel>
            <p className={styles.heroAside}>Addis Ababa · 16 service areas</p>
          </div>

          <h1 ref={titleRef} className={styles.title}>
            Specialist care,
            <br />
            <em>planned as one.</em>
          </h1>

          <div className={styles.heroFoot}>
            <RevealP className={styles.lead} delay={0.1}>
              More than fifteen areas of specialization, coordinated under one
              roof — so complex treatment is planned by the teams who will carry
              it out, not in isolation.
            </RevealP>
            <Reveal className={styles.heroActions} delay={0.2}>
              <ActionLink href="/#contact" icon={<ArrowUpRightIcon />} size="lg">
                Book a visit
              </ActionLink>
              <a className={styles.call} href="tel:+251116181357">
                <PhoneIcon />
                Call the clinic
              </a>
            </Reveal>
          </div>

          <ul className={styles.facts}>
            {FACTS.map((fact, index) => (
              <RevealLi
                key={fact.label}
                className={styles.fact}
                delay={0.1 + index * 0.06}
              >
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factLabel}>{fact.label}</span>
              </RevealLi>
            ))}
          </ul>
        </section>

        <section className={styles.directory} id="directory">
          <div className={styles.directoryHead}>
            <div>
              <SectionLabel index="02">Clinical services</SectionLabel>
              <RevealH2 className={styles.directoryTitle}>
                Sixteen departments.
                <br />
                One standard of care.
              </RevealH2>
            </div>
            <RevealP className={styles.directoryLead} delay={0.1}>
              Select a service to see what the department treats, how care is
              planned and what a visit may include.
            </RevealP>
          </div>

          <div className={styles.groups}>
            {groups.map((group) => (
              <section key={group.id} className={styles.group}>
                <div className={styles.groupHead}>
                  <span className={styles.groupIndex}>{group.index}</span>
                  <div>
                    <p className={styles.groupLabel}>{group.label}</p>
                    <h3 className={styles.groupTitle}>{group.title}</h3>
                  </div>
                  <p className={styles.groupLead}>{group.lead}</p>
                </div>

                <ul className={styles.rows}>
                  {group.services.map((service, index) => (
                    <RevealLi
                      key={service.slug}
                      delay={index * 0.06}
                      className={styles.rowItem}
                    >
                      <Link
                        className={styles.row}
                        href={`/services/${service.slug}`}
                        data-cursor="View"
                      >
                        <span className={styles.rowNum}>{service.number}</span>
                        <div className={styles.rowMain}>
                          <h4>{service.title}</h4>
                          <p>{service.summary}</p>
                        </div>
                        <div className={styles.rowTags}>
                          {service.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <span className={styles.rowArrow}>
                          <ArrowUpRightIcon />
                        </span>
                      </Link>
                    </RevealLi>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className={styles.pathway}>
          <div className={styles.pathwayHead}>
            <SectionLabel index="03" light>
              How care is planned
            </SectionLabel>
            <RevealH2 className={styles.pathwayTitle}>
              One patient.
              <br />
              <em>One coordinated plan.</em>
            </RevealH2>
          </div>

          <ul className={styles.steps}>
            {PATHWAY.map((step, index) => (
              <RevealLi
                key={step.title}
                className={styles.step}
                delay={index * 0.08}
              >
                <span className={styles.stepIndex}>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </RevealLi>
            ))}
          </ul>

          <Reveal className={styles.pathwayFoot} delay={0.1}>
            <p>
              Not sure which department you need? Start with a general
              examination and our team will guide you to the right specialist.
            </p>
            <ActionLink href="/#contact" icon={<ArrowUpRightIcon />}>
              Ask the clinic
            </ActionLink>
          </Reveal>
        </section>

        <section className={styles.cta}>
          <Reveal className={styles.ctaCard}>
            <SectionLabel index="04">First visits</SectionLabel>
            <h2>Walk in. We will take it from there.</h2>
            <p>
              All first visits are walk-ins. Arrive a few minutes early to
              complete your patient information forms, or call ahead and our
              team will guide you.
            </p>
            <div className={styles.ctaActions}>
              <ActionLink href="/#contact" icon={<ArrowUpRightIcon />} size="lg">
                Book a visit
              </ActionLink>
              <a className={styles.ctaCall} href="tel:+251116181357">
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
