// A labelled input. Extra props (required, minLength...) go straight to the input.
export function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input className="input" {...props} />
    </label>
  );
}

export function Select({ label, options, placeholder, ...props }) {
  return (
    <label className="block">
      {label && <span className="label">{label}</span>}
      <select className="input" aria-label={label || placeholder} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const { value, text } = typeof option === 'string' ? { value: option, text: option } : option;
          return <option key={value} value={value}>{text}</option>;
        })}
      </select>
    </label>
  );
}
