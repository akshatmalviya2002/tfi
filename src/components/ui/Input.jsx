import { useState } from 'react';
import './Input.css';

export default function Input({
  label,
  error,
  hint,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  id,
  className = '',
  autoComplete,
  maxLength,
}) {
  const [focused, setFocused] = useState(false);
  const inputId = id || `input-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div
      className={`input-wrapper ${focused ? 'input-wrapper--focused' : ''} ${error ? 'input-wrapper--error' : ''} ${value ? 'input-wrapper--has-value' : ''} ${className}`}
    >
      {label && (
        <label className="input-label" htmlFor={inputId}>
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <div className="input-field-wrapper">
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          placeholder={placeholder}
          disabled={disabled}
          className="input-field"
          autoComplete={autoComplete}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        />
      </div>
      {hint && !error && (
        <p className="input-hint" id={`${inputId}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="input-error" id={`${inputId}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}