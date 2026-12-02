"use client";

import { useState } from "react";
import {
  ChatIcon,
  CloseIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./icons";
import styles from "./fab.module.css";

const MESSENGERS = [
  {
    label: "Call us",
    href: "tel:+251911404917",
    className: styles.telegram,
    icon: <PhoneIcon />,
    external: false,
  },
  {
    label: "Email us",
    href: "mailto:info@dremebetclinic.com",
    className: styles.viber,
    icon: <MailIcon />,
    external: false,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/251911404917",
    className: styles.whatsapp,
    icon: <WhatsAppIcon />,
    external: true,
  },
];

export function Fab() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.fab} data-open={open || undefined}>
      <ul className={styles.menu} id="fab-menu">
        {MESSENGERS.map((item) => (
          <li key={item.label}>
            <a
              className={`${styles.item} ${item.className}`}
              href={item.href}
              aria-label={item.label}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {item.icon}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`${styles.btn} ${styles.chat}`}
        type="button"
        aria-expanded={open}
        aria-controls="fab-menu"
        aria-label="Message us"
        onClick={() => setOpen((value) => !value)}
      >
        <ChatIcon className={styles.iconOpen} />
        <CloseIcon className={styles.iconClose} />
      </button>
      <a
        className={`${styles.btn} ${styles.phone}`}
        href="tel:+251116181357"
        aria-label="Call the clinic"
      >
        <PhoneIcon />
      </a>
    </div>
  );
}
