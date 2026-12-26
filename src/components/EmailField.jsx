import { AlertIcon } from './Icons.jsx';

export default function EmailField({ value, error, onChange, ref }) {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      {/* Autofill is off so one player never sees another player's email. */}
      <input
        ref={ref}
        type="email"
        inputMode="email"
        enterKeyHint="go"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Your email"
        placeholder="Enter your email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'email-error' : undefined}
        className={`h-16 w-105 max-w-full rounded-full border-3 bg-white px-6 text-center text-2xl font-semibold text-brown placeholder:font-medium placeholder:text-brown-soft focus:outline-none ${
          error ? 'border-alert' : 'border-tan focus:border-court'
        }`}
      />
      {error && (
        <p
          id="email-error"
          role="alert"
          className="flex items-center gap-2 text-xl leading-tight font-semibold text-alert"
        >
          <AlertIcon className="size-6" />
          {error}
        </p>
      )}
    </div>
  );
}
