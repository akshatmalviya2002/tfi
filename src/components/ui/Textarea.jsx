import { useState } from 'react';
import './Textarea.css';

export default function Textarea({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  maxLength,
  showCount = false,
  required = false,
  rows = 6,
  id,
}) {
  const [focused, setFocused] = useState(false);
  const textareaId = id || `textarea-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={`textarea-wrapper ${focused ? 'textarea-wrapper--focused' : ''} ${error ? 'textarea-wrapper--error' : ''}`}>
      {label && (
        <label className="textarea-label" htmlFor={textareaId}>
          {label}
          {required && <span className="textarea-required">*</span>}
        </label>
      )}
      <div className="textarea-field-wrapper">
        <textarea
          id={textareaId}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="textarea-field"
          rows={rows}
          maxLength={maxLength}
          aria-invalid={!!error}
        />
      </div>
      <div className="textarea-footer">
        {error ? (
          <p className="textarea-error" role="alert">{error}</p>
        ) : hint ? (
          <p className="textarea-hint">{hint}</p>
        ) : <span />}
        {showCount && maxLength && (
          <span className="textarea-count">
            {value?.length || 0} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
}