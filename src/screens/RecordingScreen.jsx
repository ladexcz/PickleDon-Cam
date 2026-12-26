import { useEffect, useRef, useState } from 'react';
import { config } from '../config.js';
import { formatTime } from '../lib/formatTime.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { StopIcon } from '../components/Icons.jsx';
import RoundButton from '../components/RoundButton.jsx';
import Screen from '../components/Screen.jsx';

// Measured from the start time, so slow or paused timers never cause drift.
const secondsSince = (startedAt) =>
  Math.min(config.timeLimitSeconds, Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));

export default function RecordingScreen({ startedAt, onStop }) {
  const [elapsed, setElapsed] = useState(() => secondsSince(startedAt));
  const [confirming, setConfirming] = useState(false);
  const latestOnStop = useRef(onStop);

  useEffect(() => {
    latestOnStop.current = onStop;
  });

  useEffect(() => {
    const id = setInterval(() => {
      const seconds = secondsSince(startedAt);
      setElapsed(seconds);
      if (seconds >= config.timeLimitSeconds) {
        clearInterval(id);
        latestOnStop.current();
      }
    }, 250);
    return () => clearInterval(id);
  }, [startedAt]);

  const time = formatTime(elapsed);

  return (
    <Screen dark note={`Stops automatically at ${formatTime(config.timeLimitSeconds)}`}>
      <div className="flex flex-col items-center">
        <p className="flex items-center gap-4 text-3xl font-semibold">
          <span className="size-8 animate-rec rounded-full bg-rec" aria-hidden="true" />
          Recording
        </p>
        {/* Fixed-width characters stop the timer from shifting every second. */}
        <p
          role="timer"
          aria-label={`Elapsed time ${time}`}
          className="flex font-display text-[min(36cqw,29cqh)] leading-[0.95] font-extrabold"
        >
          {[...time].map((character, index) => (
            <span
              key={index}
              aria-hidden="true"
              className={`text-center ${character === ':' ? 'w-[0.26em]' : 'w-[0.5em]'}`}
            >
              {character}
            </span>
          ))}
        </p>
      </div>

      <RoundButton variant="cream" onClick={() => setConfirming(true)}>
        <StopIcon className="mb-1 size-10 text-alert" />
        <span>Stop</span>
        <span>Recording</span>
      </RoundButton>

      {confirming && (
        <ConfirmDialog
          title="Stop recording?"
          message="We'll email the footage recorded so far."
          cancelLabel="Keep recording"
          confirmLabel="Stop recording"
          confirmIcon={<StopIcon className="size-8 text-alert" />}
          onCancel={() => setConfirming(false)}
          onConfirm={onStop}
        />
      )}
    </Screen>
  );
}
