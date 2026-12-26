import { useEffect, useRef } from 'react';
import { LogoImage, LogoName } from './Logo.jsx';

const PANEL_EASE = 'cubic-bezier(.76,0,.18,1)';
const LOGO_EASE = 'cubic-bezier(.16,1,.3,1)';
const LIME_LEAD = 100;
const TIMING = { close: 700, logo: 500, name: 700, hold: 400, open: 1000 };
const GIVE_UP_AFTER = 5000;

/**
 * Covers the app with two panels, shows the logo, then opens again.
 * onClosed: panels are shut, safe to swap screens. onOpening: panels start to part.
 * onDone: always called once, even if an animation fails.
 */
export default function LogoTransition({ onClosed, onOpening, onDone }) {
  const root = useRef(null);
  const image = useRef(null);
  const handlers = useRef(null);

  useEffect(() => {
    handlers.current = { onClosed, onOpening, onDone };
  });

  useEffect(() => {
    const find = (name) => root.current.querySelector(`[data-part="${name}"]`);
    const animations = [];
    let stopped = false;
    let watchdog;
    let holdTimer;

    const play = (element, keyframes, duration, easing, delay = 0) => {
      const animation = element.animate(keyframes, { duration, easing, delay, fill: 'both' });
      animations.push(animation);
      return animation.finished;
    };

    const slide = (side, from, to, { mainDelay, limeDelay }) => {
      const x = (value) => `translateX(${side === 'left' ? -value : value}%)`;
      const frames = [{ transform: x(from) }, { transform: x(to) }];
      const duration = (from ? TIMING.close : TIMING.open) - LIME_LEAD;
      return [
        play(find(`${side}-lime`), frames, duration, PANEL_EASE, limeDelay),
        play(find(`${side}-main`), frames, duration, PANEL_EASE, mainDelay),
      ];
    };

    const finish = () => {
      if (stopped) return;
      stopped = true;
      clearTimeout(watchdog);
      handlers.current.onDone();
    };

    const run = async () => {
      const lockup = find('lockup');
      const name = find('name');

      const closing = { mainDelay: LIME_LEAD, limeDelay: 0 };
      await Promise.all([...slide('left', 101, 0, closing), ...slide('right', 101, 0, closing)]);
      if (stopped) return;
      handlers.current.onClosed();

      const settle = [
        { transform: 'scale(1.7)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1 },
      ];
      if (image.current) {
        // Start with the image alone in the center and the name hidden behind it.
        const offset = (lockup.offsetWidth - image.current.offsetWidth) / 2;
        const center = `translateX(${offset}px)`;
        lockup.style.transform = center;
        name.style.transform = 'translateX(-101%)';
        lockup.style.visibility = 'visible';
        await play(image.current, settle, TIMING.logo, LOGO_EASE);
        await Promise.all([
          play(lockup, [{ transform: center }, { transform: 'none' }], TIMING.name, LOGO_EASE),
          play(
            name,
            [{ transform: 'translateX(-101%)' }, { transform: 'none' }],
            TIMING.name,
            LOGO_EASE,
          ),
        ]);
      } else {
        lockup.style.visibility = 'visible';
        await play(lockup, settle, TIMING.logo + TIMING.name, LOGO_EASE);
      }

      await new Promise((resolve) => {
        holdTimer = setTimeout(resolve, TIMING.hold);
      });
      if (stopped) return;
      handlers.current.onOpening();

      const opening = { mainDelay: 0, limeDelay: LIME_LEAD };
      await Promise.all([
        play(lockup, [{ opacity: 1 }, { opacity: 0 }], 300, 'ease-out'),
        ...slide('left', 0, 101, opening),
        ...slide('right', 0, 101, opening),
      ]);
      finish();
    };

    watchdog = setTimeout(finish, GIVE_UP_AFTER);
    run().catch(finish);

    return () => {
      stopped = true;
      clearTimeout(watchdog);
      clearTimeout(holdTimer);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-50 overflow-hidden">
      <div data-part="left-lime" className="panel left-0 bg-lime" />
      <div data-part="right-lime" className="panel right-0 bg-lime" />
      <div data-part="left-main" className="panel left-0 bg-green" />
      <div data-part="right-main" className="panel right-0 bg-panel-brown" />
      <div className="absolute inset-0 flex items-center justify-center text-[clamp(4rem,9vw,7rem)]">
        <div data-part="lockup" className="invisible flex items-center gap-[0.25em]">
          <LogoImage ref={image} />
          {/* The mask moves with the logo, so the name appears from behind it. */}
          <span className="flex py-[0.3em] [clip-path:inset(0)]">
            <span data-part="name" className="flex">
              <LogoName />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
