/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CONTACT,
  FOOTER_CLINIC,
  FOOTER_LEGAL,
  FOOTER_SERVICES,
  SOCIALS,
} from "./content";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./ui";
import styles from "./footer.module.css";

export function Footer() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const resolveHref = (href: string) =>
    href.startsWith("#") && !onHome ? `/${href}` : href;

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link href="/" className={styles.logo} aria-label="Dr. Emebet — home">
          <img
            src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193623/dremebet/img/emebet/brand-logo.png"
            alt=""
            width={414}
            height={368}
          />
        </Link>
        <ul className={styles.socials}>
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                className={styles.social}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.label === "WhatsApp" ? (
                  <WhatsAppIcon />
                ) : social.label === "Call" ? (
                  <PhoneIcon />
                ) : social.label === "Email" ? (
                  <MailIcon />
                ) : (
                  <PinIcon />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.cols}>
        <nav className={styles.col} aria-label="Clinic">
          <h2 className={styles.heading}>Clinic</h2>
          <ul>
            {FOOTER_CLINIC.map((item) => (
              <li key={item.label}>
                <a href={resolveHref(item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-label="Services">
          <h2 className={styles.heading}>Services</h2>
          <ul>
            {FOOTER_SERVICES.map((service) => (
              <li key={service}>
                <Link href="/services">{service}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.col} aria-label="Legal">
          <h2 className={styles.heading}>Legal</h2>
          <ul>
            {FOOTER_LEGAL.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`${styles.col} ${styles.contacts}`}>
          <h2 className={styles.heading}>Contacts</h2>
          <ul>
            <li>
              Phone: <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </li>
            <li>
              Second line:{" "}
              <a href={CONTACT.emergencyHref}>{CONTACT.emergency}</a>
            </li>
            <li>
              <a className={styles.mail} href={CONTACT.emailHref}>
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className={styles.copy}>
        © 2026 Dr. Emebet Special Dental Clinic. All rights reserved.
      </p>

      <Reveal className={styles.mark}>
        <span className={styles.word} aria-hidden="true">
          Dr. Emebet
        </span>
      </Reveal>
    </footer>
  );
}
