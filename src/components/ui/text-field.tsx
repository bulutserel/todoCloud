import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

import { controlClassName } from "@/components/ui/control-styles";

type SharedProps = {
  label: string;
  error?: string;
};

type TextFieldProps = SharedProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type TextAreaProps = SharedProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: "textarea";
  };

type Props = TextFieldProps | TextAreaProps;

export function TextField(props: Props) {
  const generatedId = useId();
  const { label, error, as = "input", id, ...rest } = props;
  const fieldId = id ?? generatedId;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <label className="flex w-full flex-col gap-1.5" htmlFor={fieldId}>
      <span className="text-sm font-medium text-text">{label}</span>
      {as === "textarea" ? (
        <textarea
          id={fieldId}
          className={`${controlClassName} min-h-24 resize-y`}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={fieldId}
          className={controlClassName}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error ? (
        <span id={errorId} className="text-sm text-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}
