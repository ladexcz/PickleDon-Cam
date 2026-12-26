import { LOGO_SRC, useLogoImage } from '../lib/logoImage.js';

/** The logo image, a little taller than the name. Shows nothing if the file is missing. */
export function LogoImage({ ref }) {
  const { ready, needsCircle } = useLogoImage();
  if (!ready) return null;

  return (
    <span
      ref={ref}
      className={`flex shrink-0 items-center justify-center ${
        needsCircle ? 'size-[1.4em] rounded-full bg-cream' : ''
      }`}
    >
      <img
        src={LOGO_SRC}
        alt=""
        draggable="false"
        className={
          needsCircle ? 'max-h-[70%] max-w-[70%] object-contain' : 'h-[1.15em] w-auto max-w-none'
        }
      />
    </span>
  );
}

export function LogoName() {
  return (
    <span className="leading-none font-medium tracking-tight">
      <span className="text-cream">pickle</span>
      <span className="text-lime">don</span>
    </span>
  );
}

/** Set the size with a text size class. */
export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-[0.25em] ${className}`}>
      <LogoImage />
      <LogoName />
    </div>
  );
}
