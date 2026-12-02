/* eslint-disable @next/next/no-img-element */
"use client";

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
  cx,
} from "@/features/landing/ui";
import {
  CHAIN,
  CLOSING,
  ECOSYSTEM,
  HERO,
  IMAGING,
  MATERIALS,
  SYSTEMS,
  type TechSystem,
} from "./content";
import styles from "./technology-page.module.css";

function SystemArticle({
  system,
  reverse,
}: {
  system: TechSystem;
  reverse: boolean;
}) {
  return (
    <article className={cx(styles.system, reverse && styles.systemReverse)}>
      <Reveal className={styles.systemMediaWrap} from={reverse ? "right" : "left"}>
        <div className={styles.systemMedia} data-multiple={system.images.length > 1}>
          {system.images.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
      </Reveal>

      <Reveal className={styles.systemBody} delay={0.1}>
        <div className={styles.systemMeta}>
          <span className={styles.systemIndex}>{system.index}</span>
          <span className={styles.systemLabel}>{system.label}</span>
        </div>
        <h3 className={styles.systemTitle}>{system.title}</h3>
        <p className={styles.systemNote}>{system.note}</p>
        <p className={styles.systemText}>{system.text}</p>
        <ul className={styles.systemFacts}>
          {system.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </Reveal>
    </article>
  );
}

export function TechnologyPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroTop}>
            <SectionLabel index="01" animated={false}>
              {HERO.label}
            </SectionLabel>
            <p className={styles.heroAside}>{HERO.aside}</p>
          </div>

          <h1 ref={titleRef} className={styles.title}>
            Precision,
            <br />
            <em>built in-house.</em>
          </h1>

          <div className={styles.heroFoot}>
            <RevealP className={styles.lead} delay={0.1}>
              {HERO.lead}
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
        </section>

        <section className={styles.statsSection} aria-label="Technology in numbers">
          <ul className={styles.stats}>
            {HERO.facts.map((fact, index) => (
              <RevealLi
                key={fact.label}
                className={styles.stat}
                delay={index * 0.06}
              >
                <span className={styles.statValue}>{fact.value}</span>
                <span className={styles.statLabel}>{fact.label}</span>
              </RevealLi>
            ))}
          </ul>
        </section>

        <section className={styles.ecosystem} id="ecosystem">
          <div className={styles.ecosystemGrid}>
            <div>
              <SectionLabel index="02">{ECOSYSTEM.label}</SectionLabel>
              <RevealH2 className={styles.ecosystemTitle}>
                From the first scan
                <br />
                <em>to the final fit.</em>
              </RevealH2>
              <div className={styles.ecosystemBody}>
                {ECOSYSTEM.paragraphs.map((paragraph, index) => (
                  <RevealP key={paragraph} delay={index * 0.08}>
                    {paragraph}
                  </RevealP>
                ))}
              </div>
            </div>

            <Reveal className={styles.ecosystemMedia} delay={0.1}>
              <figure className={cx(styles.ecoShot, styles.ecoShotWide)}>
                <img
                  src="/img/photo_9_2026-12-02_10-08-29.jpg"
                  alt="Zfx Inhouse5x five-axis milling machine with milled dental restorations"
                />
              </figure>
              <figure className={styles.ecoShot}>
                <img
                  src="/img/photo_6_2026-12-02_10-08-29.jpg"
                  alt="NextDent 3D printer producing dental models"
                />
              </figure>
              <figure className={styles.ecoShot}>
                <img
                  src="/img/photo_3_2026-12-02_10-08-29.jpg"
                  alt="CBCT imaging system used for three-dimensional dental diagnosis"
                />
              </figure>
            </Reveal>
          </div>
        </section>

        <section className={styles.chain}>
          <div className={styles.chainHead}>
            <div>
              <SectionLabel index="03" light>
                The digital chain
              </SectionLabel>
              <RevealH2 className={styles.chainTitle}>
                Four stages.
                <br />
                <em>One record.</em>
              </RevealH2>
            </div>
            <RevealP className={styles.chainLead} delay={0.1}>
              By connecting imaging, scanning, planning, milling and printing,
              the clinic maintains control over the entire pathway from
              diagnosis to final restoration.
            </RevealP>
          </div>

          <ol className={styles.chainSteps}>
            {CHAIN.map((step, index) => (
              <RevealLi
                key={step.title}
                className={styles.chainStep}
                delay={index * 0.08}
              >
                <span className={styles.chainIndex}>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </RevealLi>
            ))}
          </ol>
        </section>

        <section className={styles.systems} id="systems">
          <div className={styles.systemsHead}>
            <div>
              <SectionLabel index="04">Inside the system</SectionLabel>
              <RevealH2 className={styles.systemsTitle}>
                Advanced tools.
                <br />
                <em>Clinical judgment.</em>
              </RevealH2>
            </div>
            <RevealP className={styles.systemsLead} delay={0.1}>
              The technology is not here to replace specialist experience. It
              gives our clinicians better information, more control and a
              shorter path from plan to result.
            </RevealP>
          </div>

          <div className={styles.systemList}>
            {SYSTEMS.map((system, index) => (
              <div key={system.id} className={styles.systemBlock}>
                <SystemArticle system={system} reverse={index % 2 === 1} />

                {system.id === "cbct" ? (
                  <div className={styles.imaging}>
                    <div className={styles.imagingHead}>
                      <span>What the imaging can show</span>
                      <span>Diagnostic examples</span>
                    </div>
                    <ul className={styles.imagingGrid}>
                      {IMAGING.map((image, imageIndex) => (
                        <RevealLi
                          key={image.src}
                          className={styles.imagingItem}
                          delay={imageIndex * 0.06}
                        >
                          <figure>
                            <div className={styles.imagingFrame}>
                              <img src={image.src} alt={image.alt} />
                            </div>
                            <figcaption>{image.label}</figcaption>
                          </figure>
                        </RevealLi>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className={styles.materials} id="materials">
          <div className={styles.materialsGrid}>
            <div className={styles.materialsIntro}>
              <SectionLabel index="05">{MATERIALS.label}</SectionLabel>
              <RevealH2 className={styles.materialsTitle}>
                Selected systems,
                <br />
                <em>not convenience.</em>
              </RevealH2>
              <RevealP className={styles.materialsText} delay={0.1}>
                {MATERIALS.text}
              </RevealP>
            </div>

            <ul className={styles.implantGrid}>
              {MATERIALS.implants.map((implant, index) => (
                <RevealLi
                  key={implant.name}
                  className={styles.implant}
                  delay={index * 0.08}
                >
                  <div className={styles.implantMedia}>
                    <img src={implant.src} alt={implant.alt} />
                  </div>
                  <h3>{implant.name}</h3>
                  <p>{implant.note}</p>
                </RevealLi>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.closing}>
          <Reveal className={styles.closingCard}>
            <SectionLabel index="06" light>
              Technology with purpose
            </SectionLabel>
            <blockquote className={styles.quote}>{CLOSING.quote}</blockquote>
            <div className={styles.closingFoot}>
              <div>
                <h2>{CLOSING.title}</h2>
                <p>{CLOSING.lead}</p>
              </div>
              <div className={styles.closingActions}>
                <ActionLink
                  href="/#contact"
                  icon={<ArrowUpRightIcon />}
                  size="lg"
                  className={styles.book}
                >
                  Book a visit
                </ActionLink>
                <a className={styles.closingCall} href="tel:+251116181357">
                  <PhoneIcon />
                  +251 116 18 13 57
                </a>
              </div>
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
