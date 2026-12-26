const VARIANTS = {
  primary: 'bg-court text-white active:bg-deep',
  outline: 'border-2 border-tan bg-white text-brown active:bg-cream',
  cream: 'bg-cream text-brown active:bg-mist',
};

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`press inline-flex min-h-20 items-center justify-center gap-4 rounded-full px-10 text-2xl font-semibold compact:min-h-16 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
