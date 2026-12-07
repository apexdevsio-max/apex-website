import type { ComponentProps } from "react";

import { Field, controlClass } from "./Field";

type Props = ComponentProps<"select"> & {
  name: string;
  label: string;
  error?: string;
  optionalLabel?: string;
  options: { value: string; label: string }[];
  placeholder: string;
};

export function Select({ label, error, optionalLabel, options, placeholder, className = "", id, name, required, ...rest }: Props) {
  const selectId = id ?? name;
  return (
    <Field id={selectId} label={label} required={required} optionalLabel={optionalLabel} error={error}>
      <select
        id={selectId}
        name={name}
        defaultValue=""
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`${controlClass} ${className}`}
        {...rest}
      >
        <option value="" disabled={required}>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
