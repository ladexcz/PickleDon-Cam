import { useEffect, useRef, useState } from 'react';
import { config } from '../config.js';
import { formatTime } from '../lib/formatTime.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import RoundButton from '../components/RoundButton.jsx';
import Screen from '../components/Screen.jsx';

// Measured from the start time, so slow or paused timers never cause drift.
const secondsSince = (startedAt) =>
  Math.min(config.gameLimitSeconds, Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));

/** Lime ring that fills up as the game nears its time limit. */
function TimeRing({ progress }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-5 size-[calc(100%+2.5rem)] -rotate-90 fill-none text-lime"
    >
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="3" opacity="0.2" />
      {progress > 0 && (
        <circle
          data-ring
          cx="50"
          cy="50"
          r="48"
          pathLength="1"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={`${progress} 1`}
        />
      )}
    </svg>
  );
}

export default function GameScreen({ startedAt, onEnd }) {
  const [elapsed, setElapsed] = useState(() => secondsSince(startedAt));
  const [confirming, setConfirming] = useState(false);
  const latestOnEnd = useRef(onEnd);

  useEffect(() => {
    latestOnEnd.current = onEnd;
  });

  useEffect(() => {
    const id = setInterval(() => {
      const seconds = secondsSince(startedAt);
      setElapsed(seconds);
      if (seconds >= config.gameLimitSeconds) {
        clearInterval(id);
        latestOnEnd.current();
      }
    }, 250);
    return () => clearInterval(id);
  }, [startedAt]);

  const time = formatTime(elapsed);

  return (
    <Screen note={`Stops automatically at ${formatTime(config.gameLimitSeconds)}`}>
      <h1 className="rise flex items-center gap-4 text-3xl font-medium [--i:1]">
        <span className="size-6 animate-rec rounded-full bg-rec" aria-hidden="true" />
        {config.courtName} recording
      </h1>

      {/* Fixed-width characters stop the timer from shifting every second. */}
      <p
        role="timer"
        aria-label={`Elapsed time ${time}`}
        className="rise flex text-[min(31cqw,calc(38cqh-6.4rem))] leading-[0.95] font-medium [--i:2]"
      >
        {[...time].map((character, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={`text-center ${character === ':' ? 'w-[0.3em]' : 'w-[0.64em]'}`}
          >
            {character}
          </span>
        ))}
      </p>

      <div className="rise relative m-5 [--i:3]">
        <TimeRing progress={elapsed / config.gameLimitSeconds} />
        <RoundButton variant="end" onClick={() => setConfirming(true)}>
          End Game
        </RoundButton>
      </div>

      {confirming && (
        <ConfirmDialog
          title="End your game?"
          message="Recording will stop and we'll email your video."
          cancelLabel="Keep Playing"
          confirmLabel="End Game"
          onCancel={() => setConfirming(false)}
          onConfirm={onEnd}
        />
      )}
    </Screen>
  );
}
