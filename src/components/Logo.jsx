export default function Logo({ onGreen = false }) {
  return (
    <span className="font-display text-6xl leading-none font-extrabold italic compact:text-4xl">
      <span className={onGreen ? 'text-cream' : 'text-court'}>pickle</span>
      <span className={onGreen ? 'text-lime' : 'text-brown-logo'}>don</span>
    </span>
  );
}
