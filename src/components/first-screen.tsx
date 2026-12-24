import { CHOICES, URGENCIES } from "@/content/services";

/** The first screen of the form, on any page. It is a plain form, so it adds no script. The answers go along to the next screen. */
export function FirstScreen() {
  return (
    <form action="/inspection" method="get" className="request">
      <Options name="service" legend="What does your roof need?" options={CHOICES} required />
      <Options name="urgency" legend="How soon?" options={URGENCIES} required />
      <button type="submit" className="button">Continue to the address</button>
    </form>
  );
}

export function Options({ name, legend, options, required, value, onChoose, error }: { name: string; legend: string; options: Record<string, readonly [string, string]>; required?: boolean; value?: string; onChoose?: (value: string) => void; error?: string }) {
  return (
    <fieldset className="options" aria-describedby={error ? `${name}-error` : undefined} data-wrong={error ? true : undefined}>
      <legend>{legend}</legend>
      {error && <p id={`${name}-error`} className="wrong">{error}</p>}
      <div data-count={Object.keys(options).length}>
        {Object.entries(options).map(([key, [title, hint]]) => (
          <label key={key}>
            <input type="radio" name={name} value={key} required={required} {...(onChoose && { checked: value === key, onChange: () => onChoose(key) })} />
            <span><strong>{title}</strong><small>{hint}</small></span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
