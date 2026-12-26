const VARIANTS = {
  lime: 'bg-lime text-on-lime',
  outline: 'border-2 border-cream/60 text-cream active:bg-green-soft',
};

export default function Button({ variant = 'lime', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`press inline-flex min-h-20 min-w-56 items-center justify-center rounded-full px-10 text-2xl font-medium ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
