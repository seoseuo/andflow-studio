export default function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  price,
  type = "radio",
  className = "",
}) {
  return (
    <label className={`option-card choice-card ${className}`}>
      <input
        className="visually-hidden"
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span className="option-copy">
        <span className="option-title">{title}</span>
        {description && (
          <span className="option-description">{description}</span>
        )}
      </span>
      <span className="option-price">{price}</span>
    </label>
  );
}
