export default function QuantityOption({
  label,
  value,
  onChange,
  price,
  description,
}) {
  return (
    <div className="option-card counter-card">
      <span className="option-copy">
        <span className="option-title">{label}</span>
        <span className="option-description">{price}</span>
        {description && (
          <span className="option-description">{description}</span>
        )}
      </span>
      <div className="stepper">
        <button
          type="button"
          aria-label={`${label} 줄이기`}
          disabled={value === 0}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <output aria-label={`${label} 수량`}>{value}</output>
        <button
          type="button"
          aria-label={`${label} 늘리기`}
          disabled={value === 99}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
