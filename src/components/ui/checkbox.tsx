"use client";

import { useId, type InputHTMLAttributes } from "react";

type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange"
> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Accessible name when there is no visible labelled element. */
  label?: string;
  /** Id of a visible element that names this checkbox (preferred). */
  labelledBy?: string;
};

export function Checkbox({
  label,
  labelledBy,
  checked,
  onCheckedChange,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <label
      htmlFor={fieldId}
      className={`inline-flex cursor-pointer items-start pt-0.5 ${className}`}
    >
      <input
        {...props}
        id={fieldId}
        type="checkbox"
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : label}
        className={[
          "size-5 shrink-0 rounded border-border text-success",
          "accent-success",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        ].join(" ")}
      />
      {!labelledBy && label ? <span className="sr-only">{label}</span> : null}
    </label>
  );
}
