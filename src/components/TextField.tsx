import type { ComponentProps } from "react";
import './TextField.css';

type TextFieldProps = ComponentProps<'input'> & {
  id: string;
  label: string;
  error?: string;
};

export function TextField({ id, label, error, ...rest }: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="text-field">
      <label className="text-field__label" htmlFor={id}>{label}</label>
      <input
        className={error ? 'text-field__input text-field__input_error' : 'text-field__input'}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      />
      {error && (
        <p className="text-field__text-error" id={errorId} role="alert">{error}</p>
      )}
    </div>
  );
}
