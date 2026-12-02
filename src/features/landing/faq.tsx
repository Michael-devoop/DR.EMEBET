"use client";

import { useRef, useState } from "react";
import { FAQ } from "./content";
import { useSplitReveal } from "./hooks";
import { ChevronIcon } from "./icons";
import { RevealP, SectionLabel } from "./ui";
import styles from "./faq.module.css";

export function Faq() {
  const [open, setOpen] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);

  return (
    <section className={styles.faq} id="faq">
      <div className={styles.intro}>
        <SectionLabel index="06">FAQ</SectionLabel>
        <h2 ref={titleRef} className={styles.title}>
          Everything you wanted to ask before your first visit
        </h2>
        <RevealP className={styles.text} delay={0.15}>
          Still unsure about something? Call us — a real person answers, and no
          question is too small.
        </RevealP>
      </div>

      <div className={styles.list}>
        {FAQ.map((item, index) => {
          const isOpen = open === index;
          const questionId = `faq-q${index + 1}`;
          const answerId = `faq-a${index + 1}`;

          return (
            <div
              key={item.question}
              className={styles.item}
              data-open={isOpen || undefined}
            >
              <h3>
                <button
                  type="button"
                  className={styles.question}
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <ChevronIcon />
                </button>
              </h3>
              <div
                className={styles.answer}
                id={answerId}
                role="region"
                aria-labelledby={questionId}
              >
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
