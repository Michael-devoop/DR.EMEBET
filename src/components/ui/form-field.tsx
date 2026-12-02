import type { ReactNode } from "react";

type ControlProps = {
  id: string;
  name: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

type FormFieldProps = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: (control: ControlProps) => ReactNode;
};

/** Wires label, control and error message together for screen readers. */
export function FormField({
  name,
  label,
  error,
  optional = false,
  children,
}: FormFieldProps) {
  const errorId = `${name}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-semibold">
        {label}
        {optional ? (
          <span className="font-normal text-muted"> (optional)</span>
        ) : null}
      </label>
      {children({
        id: name,
        name,
        className:
          "min-h-11 w-full rounded-lg border border-field bg-white px-3 py-2 aria-invalid:border-danger",
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
