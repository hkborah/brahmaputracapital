export function PillGroup({
  label,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  options: readonly string[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            className="pill"
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-alert">{error}</p>}
    </fieldset>
  );
}

export function PillMultiGroup<T extends string>({
  label,
  options,
  values,
  onToggle,
  error,
}: {
  label: string;
  options: readonly T[];
  values: readonly T[];
  onToggle: (value: T) => void;
  error?: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={values.includes(option)}
            className="pill"
            onClick={() => onToggle(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-alert">{error}</p>}
    </fieldset>
  );
}
