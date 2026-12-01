export default function CounterOption({ name, title, description }) {
  return <div className="option-card counter-card">
    <div className="option-copy"><span className="option-title">{title}</span><span className="option-description">{description}</span></div>
    <div className="stepper" aria-label={`${title} 수`}>
      <button type="button" data-counter={name} data-delta="-1" aria-label={`${title} 줄이기`}>−</button>
      <output id={`count-${name}`} aria-live="polite">0</output>
      <button type="button" data-counter={name} data-delta="1" aria-label={`${title} 늘리기`}>+</button>
    </div>
  </div>;
}
