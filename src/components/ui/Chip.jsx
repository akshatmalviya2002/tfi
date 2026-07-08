import './Chip.css';

export default function Chip({ label, selected = false, onClick, disabled = false }) {
  return (
    <button
      type="button"
      className={`chip ${selected ? 'chip--selected' : ''} ${disabled ? 'chip--disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
    >
      {label}
    </button>
  );
}