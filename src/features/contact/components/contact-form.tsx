"use client";

import { useActionState, useEffect, useRef } from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { FormField } from "@/components/ui/form-field";
import { submitEnquiry } from "@/features/contact/actions";
import type { ContactFormState } from "@/features/contact/types";
import { cn } from "@/lib/cn";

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
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="flex flex-col gap-5"
    >
      <FormField name="name" label="Full name" error={errors.name}>
        {(control) => (
          <input
            {...control}
            autoComplete="name"
            required
            defaultValue={values.name}
          />
        )}
      </FormField>
      <FormField name="phone" label="Phone number" error={errors.phone}>
        {(control) => (
          <input
            {...control}
            type="tel"
            autoComplete="tel"
            required
            defaultValue={values.phone}
          />
        )}
      </FormField>
      <FormField name="email" label="Email" error={errors.email} optional>
        {(control) => (
          <input
            {...control}
            type="email"
            autoComplete="email"
            defaultValue={values.email}
          />
        )}
      </FormField>
      <FormField name="message" label="How can we help?" error={errors.message}>
        {(control) => (
          <textarea
            {...control}
            rows={5}
            required
            defaultValue={values.message}
          />
        )}
      </FormField>

      <div hidden>
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className={buttonStyles("primary", "self-start")}
      >
        {isPending ? "Sending request…" : "Send request"}
      </button>

      {/* Always mounted so screen readers announce changes. */}
      <p
        role="status"
        className={cn(
          "font-semibold",
          state.status === "error" ? "text-danger" : "text-success",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
