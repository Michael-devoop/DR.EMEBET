"use client";

import { useRef } from "react";
import { Fab } from "@/features/landing/fab";
import { Footer } from "@/features/landing/footer";
import { Header } from "@/features/landing/header";
import { useCountUp, useInView, useSplitReveal } from "@/features/landing/hooks";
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
import {
  COMMUNITY,
  HERO,
  STATS,
  STORY,
  TECHNOLOGY,
  TECH_PARTNERS,
  VALUES,
  VISIT,
} from "./content";
import styles from "./about-page.module.css";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { threshold: 0.55 });
  const count = useCountUp(value, inView, suffix);

  return (
    <li ref={ref} className={styles.stat}>
      <span className={styles.statNum}>{count}</span>
      <span className={styles.statLabel}>{label}</span>
    </li>
  );
}

export function AboutPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <SectionLabel index="01" animated={false}>
              About us
            </SectionLabel>
            <p className={styles.heroAside}>Addis Ababa · Ethiopia</p>
          </div>

          <h1 ref={titleRef} className={styles.title}>
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
            <em>{HERO.em}</em>.
          </h1>

          <RevealP className={styles.lead} delay={0.1}>
            {HERO.lead}
          </RevealP>

          <ul className={styles.facts}>
            {HERO.facts.map((fact, index) => (
              <RevealLi key={fact.label} className={styles.fact} delay={0.15 + index * 0.08}>
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factLabel}>{fact.label}</span>
              </RevealLi>
            ))}
          </ul>
        </section>

        <section className={styles.story} id="story">
          <div className={styles.storyGrid}>
            <div className={styles.storyAside}>
              <SectionLabel index="02">{STORY.label}</SectionLabel>
            </div>
            <div>
              <RevealH2 className={styles.storyHeading}>{STORY.heading}</RevealH2>
              <div className={styles.storyBody}>
                {STORY.paragraphs.map((paragraph, index) => (
                  <RevealP key={paragraph} delay={index * 0.08}>
                    {paragraph}
                  </RevealP>
                ))}
              </div>
              <Reveal delay={0.1}>
                <blockquote className={styles.quote}>
                  <span aria-hidden="true">“</span>
                  {STORY.quote}
                </blockquote>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={styles.statsSection} id="numbers" aria-label="The clinic in numbers">
          <ul className={styles.stats}>
            {STATS.map((stat) => (
              <Stat key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </ul>
        </section>

        <section className={styles.values} id="values">
          <div className={styles.valuesHead}>
            <div>
              <SectionLabel index="03">What guides us</SectionLabel>
              <RevealH2 className={styles.valuesTitle}>
                Standards that do not <em>change.</em>
              </RevealH2>
            </div>
            <RevealP className={styles.valuesLead} delay={0.1}>
              The same principles have guided the clinic for more than three decades — through new
              materials, new technology and a growing team.
            </RevealP>
          </div>

          <ul className={styles.valueGrid}>
            {VALUES.map((value, index) => (
              <RevealLi key={value.title} className={styles.value} delay={index * 0.08}>
                <span className={styles.valueIndex} aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.text}</p>
              </RevealLi>
            ))}
          </ul>
        </section>

        <section className={styles.tech} id="technology">
          <div className={styles.techTop}>
            <div>
              <SectionLabel index="04" light>
                Technology
              </SectionLabel>
              <RevealH2 className={styles.techTitle}>
                Advanced diagnosis.
                <br />
                <em>Precision treatment.</em>
              </RevealH2>
            </div>
            <RevealP className={styles.techLead} delay={0.1}>
              A fully integrated ecosystem connects diagnosis, treatment planning, digital design,
              prosthetic manufacturing and restorative dentistry within one institution.
            </RevealP>
          </div>

          <ul className={styles.techList}>
            {TECHNOLOGY.map((item, index) => (
              <RevealLi key={item.name} className={styles.techItem} delay={index * 0.06}>
                <span className={styles.techIndex}>{item.index}</span>
                <div className={styles.techInfo}>
                  <div className={styles.techNameRow}>
                    <h3>{item.name}</h3>
                    <span>{item.note}</span>
                  </div>
                  <p>{item.text}</p>
                </div>
                <ul className={styles.techFacts}>
                  {item.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </RevealLi>
            ))}
          </ul>

          <Reveal className={styles.partners} delay={0.1}>
            <span className={styles.partnerLabel}>Technology partners</span>
            <ul>
              {TECH_PARTNERS.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className={styles.community} id="community">
          <div className={styles.communityGrid}>
            <div>
              <SectionLabel index="05">{COMMUNITY.label}</SectionLabel>
              <RevealH2 className={styles.communityTitle}>{COMMUNITY.heading}</RevealH2>
              <div className={styles.communityBody}>
                {COMMUNITY.paragraphs.map((paragraph, index) => (
                  <RevealP key={paragraph} delay={index * 0.08}>
                    {paragraph}
                  </RevealP>
                ))}
              </div>
              <Reveal delay={0.1}>
                <ActionLink
                  href="/#contact"
                  icon={<ArrowUpRightIcon />}
                  className={styles.communityCta}
                >
                  Become a partner
                </ActionLink>
              </Reveal>
            </div>

            <Reveal className={styles.communityCard} delay={0.1}>
              <span className={styles.communityStat}>{COMMUNITY.stat}</span>
              <p>{COMMUNITY.statLabel}</p>
              <div className={styles.communityLogos}>
                {COMMUNITY.partners.map((partner) => (
                  <span key={partner.name} className={styles.partnerLogo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={partner.src} alt={partner.name} />
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.visit} id="visit">
          <div className={styles.visitCard}>
            <div className={styles.visitHead}>
              <SectionLabel index="06" light>
                Visit us
              </SectionLabel>
              <h2 className={styles.visitTitle}>
                {VISIT.title[0]}
                <br />
                {VISIT.title[1]}
              </h2>
              <p className={styles.visitLead}>{VISIT.lead}</p>
              <div className={styles.visitActions}>
                <ActionLink
                  href="/#contact"
                  icon={<ArrowUpRightIcon />}
                  size="lg"
                  className={styles.book}
                >
                  Book a visit
                </ActionLink>
                <a className={styles.call} href="tel:+251116181357">
                  <PhoneIcon />
                  Call the clinic
                </a>
              </div>
            </div>
            <div className={styles.visitBody}>
              <dl className={styles.visitMeta}>
                <div>
                  <dt>Address</dt>
                  <dd>{VISIT.address}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>{VISIT.hours}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Fab />
      <Cursor />
    </>
  );
}
