import "./Input.css";
import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

function Input({ label, className = "", id, name, ...props }: InputProps) {
  const inputId = id ?? (typeof name === "string" ? name : undefined);

  return (
    <div className="input-field">
      {label ? (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      ) : null}
      <input id={inputId} name={name} className={`input-input ${className}`.trim()} {...props} />
    </div>
  );
}

export default Input;
