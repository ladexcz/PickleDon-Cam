const VARIANTS = { start: 'round-start', end: 'round-end', new: 'round-new' };

/** The big round button. Styles and size are in index.css (.round). */
export default function RoundButton({ variant, children, ...props }) {
  return (
    <button type="button" className={`round press ${VARIANTS[variant]}`} {...props}>
      {/* One word per line */}
      {children.split(' ').map((word) => (
        <span key={word}>{word}</span>
      ))}
    </button>
  );
}
