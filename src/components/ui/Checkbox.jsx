import './Checkbox.css';

export default function Checkbox({ label, checked, onChange, id, disabled = false }) {
  const checkboxId = id || `checkbox-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <label className={`checkbox ${checked ? 'checkbox--checked' : ''} ${disabled ? 'checkbox--disabled' : ''}`} htmlFor={checkboxId}>
      <div className="checkbox__box">
        {checked && (
          <svg className="checkbox__icon" viewBox="0 0 12 12" fill="none">
            <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <input
        id={checkboxId}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        className="checkbox__input"
        aria-checked={checked}
      />
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  );
}