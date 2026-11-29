export default function Qty({ value = 1, onChange, label, min = 1, max = 999 }) {
  return (
    <div className="qty" role="group" aria-label={label ? `Quantity for ${label}` : 'Quantity'}>
      <button
        type="button"
        className="qty__btn"
        onClick={() => onChange?.(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="qty__val" aria-live="polite">{value}</span>
      <button
        type="button"
        className="qty__btn"
        onClick={() => onChange?.(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

