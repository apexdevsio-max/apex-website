import type { ComponentProps } from "react";

import { Field, controlClass } from "./Field";

type Props = ComponentProps<"input"> & {
  name: string;
  label: string;
  error?: string;
  optionalLabel?: string;
};

export function Input({ label, error, optionalLabel, className = "", id, name, required, ...rest }: Props) {
  const inputId = id ?? name;
  return (
    <Field id={inputId} label={label} required={required} optionalLabel={optionalLabel} error={error}>
      <input
        id={inputId}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`${controlClass} ${className}`}
        {...rest}
      />
    </Field>
  );
}
