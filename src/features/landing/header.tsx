/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "./content";
import { useHeaderState } from "./hooks";
import { ArrowUpRightIcon, PinIcon } from "./icons";
import { ActionLink, cx } from "./ui";
import styles from "./header.module.css";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const scrolled = useHeaderState(headerRef);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  const resolveHref = (href: string) =>
    href.startsWith("#") && !onHome ? `/${href}` : href;
  const isCurrent = (href: string) =>
    href === "/"
      ? onHome
      : !href.startsWith("#") &&
        (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header
      ref={headerRef}
      className={cx(styles.header, scrolled && styles.scrolled)}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Dr. Emebet Special Dental Clinic — home">
          <img
            className={styles.logoImg}
            src="https://res.cloudinary.com/dkceowz64/image/upload/f_auto,q_auto/v1796193623/dremebet/img/emebet/brand-logo.png"
            alt=""
            width={414}
            height={368}
          />
        </Link>

        <div className={styles.actions}>
          <a
            href={resolveHref("#locations")}
            className={styles.iconBtn}
            aria-label="Our addresses"
          >
            <PinIcon />
          </a>
          <ActionLink
            href={resolveHref("#contact")}
            className={styles.desktopCta}
            icon={<ArrowUpRightIcon />}
          >
            Book a visit
          </ActionLink>
        </div>

        <nav
          id="site-nav"
          className={cx(styles.nav, open && styles.navOpen)}
          aria-label="Main"
        >
          <ul className={styles.navList}>
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={resolveHref(item.href)}
                  className={cx(styles.navLink, isCurrent(item.href) && styles.navLinkActive)}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
