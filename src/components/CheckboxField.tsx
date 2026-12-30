import type { ComponentProps } from "react";
import './CheckboxField.css'

type CheckboxFieldProps = ComponentProps<'input'> & {
  id: string;
  label: string;
  error?: string;
};

export function CheckboxField({ id, label, error, ...rest }: CheckboxFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="checkbox">
      <label className="checkbox__label" htmlFor={id}>
        <input
          type="checkbox"
          className={error ? 'checkbox__input checkbox__input_error' : 'checkbox__input'}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
       {label}
      </label>
      {error && (
        <p className="checkbox__text-error" id={errorId} role="alert">{error}</p>
      )}
    </div>
  );
}
