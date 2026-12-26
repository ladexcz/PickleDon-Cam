import Clock from './Clock.jsx';
import Logo from './Logo.jsx';

/** The layout every screen shares: clock in the corner, logo, a column, a note. */
export default function Screen({ largeLogo = false, note, children }) {
  return (
    <div className="safe-area relative flex h-full flex-col items-center text-center">
      <p className="safe-corner absolute text-2xl text-mist">
        <Clock />
      </p>

      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-[min(1.75rem,2.9cqh)] compact:gap-3">
        {/* Hidden while the keyboard is open, to leave room for the button. */}
        <div className="rise compact:hidden">
          <Logo className={largeLogo ? 'text-7xl' : 'text-5xl'} />
        </div>
        {children}
      </div>

      <p className="rise min-h-7 shrink-0 text-xl text-mist [--i:4] compact:hidden">{note}</p>
    </div>
  );
}
