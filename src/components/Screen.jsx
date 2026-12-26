import { config } from '../config.js';
import Logo from './Logo.jsx';

/** The one layout every screen uses: logo, court name, then a centered column. */
export default function Screen({ dark = false, corner, note, children }) {
  return (
    <div
      className={`safe-area relative flex h-full flex-col items-center text-center ${
        dark ? 'bg-deep text-cream' : 'bg-cream text-brown'
      }`}
    >
      {corner && <div className="safe-corner absolute">{corner}</div>}

      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[min(2rem,3.4cqh)] compact:gap-4">
        {/* Hidden while the keyboard is open, to leave room for the button. */}
        <div className="flex flex-col items-center gap-3 compact:hidden">
          <Logo onGreen={dark} />
          <p className="text-4xl font-bold">{config.courtName}</p>
        </div>
        {children}
      </div>

      {note && (
        <p className={`shrink-0 text-xl compact:hidden ${dark ? 'text-mist' : 'text-brown-soft'}`}>
          {note}
        </p>
      )}
    </div>
  );
}
