import type { ComponentProps } from "react";

import { Field, controlClass } from "./Field";

type Props = ComponentProps<"textarea"> & {
  name: string;
  label: string;
  error?: string;
  optionalLabel?: string;
};

export function Textarea({ label, error, optionalLabel, className = "", id, name, required, ...rest }: Props) {
  const textareaId = id ?? name;
  return (
    <Field id={textareaId} label={label} required={required} optionalLabel={optionalLabel} error={error}>
      <textarea
        id={textareaId}
        name={name}
        rows={5}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${textareaId}-error` : undefined}
        className={`${controlClass} resize-y ${className}`}
        {...rest}
      />
    </Field>
  );
}
