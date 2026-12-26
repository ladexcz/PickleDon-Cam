const VARIANTS = {
  green: 'bg-court text-white active:bg-deep',
  cream: 'bg-cream text-brown active:bg-mist',
};

/** The big round button with the lime ring. Its size is set by .disc in index.css. */
export default function RoundButton({ variant = 'green', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`disc press flex-col font-display font-extrabold ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
