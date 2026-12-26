export default function EmailField({ value, message, invalid, onChange, ref }) {
  return (
    <div className="rise flex w-full flex-col items-center gap-3 [--i:2] compact:gap-2">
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
        placeholder="Type your email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={message ? 'start-message' : undefined}
        className={`h-24 w-140 max-w-full rounded-[1.75rem] border-4 bg-cream px-6 text-center text-3xl text-on-cream placeholder:text-on-cream/70 focus:outline-none compact:h-18 ${
          invalid ? 'border-alert' : 'border-cream focus:border-lime'
        }`}
      />
      {message && (
        <p id="start-message" role="alert" className="text-[1.375rem] leading-tight text-alert">
          {message}
        </p>
      )}
    </div>
  );
}
