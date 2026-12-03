"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowUpRightIcon } from "@/features/landing/icons";
import { ActionButton } from "@/features/landing/ui";
import { submitEnquiry } from "@/features/contact/actions";
import type { ContactFormState } from "@/features/contact/types";
import styles from "./contact-form.module.css";

const initialState: ContactFormState = {
  status: "idle",
  message: "",
  errors: {},
  values: {},
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitEnquiry,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const { errors, values } = state;

  // Move focus to the first invalid field after a failed submission.
  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} noValidate className={styles.form}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Full name</span>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <span id="name-error" className={styles.error}>
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span>Phone number</span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            defaultValue={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <span id="phone-error" className={styles.error}>
              {errors.phone}
            </span>
          ) : null}
        </label>
      </div>

      <label className={styles.field}>
        <span>Email (optional)</span>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <span id="email-error" className={styles.error}>
            {errors.email}
          </span>
        ) : null}
      </label>

      <label className={styles.field}>
        <span>How can we help?</span>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={values.message}
          placeholder="Tell us what you need, and whether you have a preferred day or time."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <span id="message-error" className={styles.error}>
            {errors.message}
          </span>
        ) : null}
      </label>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.footer}>
        <ActionButton
          type="submit"
          size="lg"
          icon={<ArrowUpRightIcon />}
          className={styles.submit}
          disabled={isPending}
        >
          {isPending ? "Sending request…" : "Send request"}
        </ActionButton>

        <p
          role="status"
          className={`${styles.status} ${
            state.status === "error" ? styles.statusError : styles.statusSuccess
          }`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
