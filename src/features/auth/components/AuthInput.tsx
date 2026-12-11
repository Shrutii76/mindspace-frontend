import type { ReactNode, InputHTMLAttributes } from "react";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  endAdornment?: ReactNode;
}

export default function AuthInput({
  label,
  icon,
  endAdornment,
  id,
  ...props
}: AuthInputProps) {
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>

      <div className="auth-input-wrapper">
        {icon && <span className="auth-input-icon">{icon}</span>}

        <input id={id} {...props} />

        {endAdornment && <span className="auth-input-end">{endAdornment}</span>}
      </div>
    </div>
  );
}
