import type { ComponentProps } from "react";
import './RadioGroup.css';

type RadioGroupProps = ComponentProps<'input'> & {
  legend: string;
  options: { value: string; label: string}[];
  error?: string;
};

export function RadioGroup({ legend, options, error, ...rest }: RadioGroupProps) {
  const errorId = `${rest.name}-error`;

  return (
    <fieldset className="radio-group">
      <legend className="radio-group__legend">{legend}</legend>
      {options.map((option) => (
        <label
          className={error ? "radio-group__label radio-group__label_error" : "radio-group__label"}
          key={option.value}
        >
          <input
            className="radio-group__input"
            type="radio"
            value={option.value}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            {...rest}
          />
          {option.label}
        </label>
      ))}
      {error && (
        <p className="radio-group__text-error" id={errorId} role="alert">{error}</p>
      )}
    </fieldset>
  );
}
