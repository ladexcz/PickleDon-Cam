import { config } from '../config.js';
import { useCountdown } from '../hooks/useCountdown.js';
import Button from '../components/Button.jsx';
import Screen from '../components/Screen.jsx';

export default function CountdownScreen({ onCancel, onDone }) {
  const left = useCountdown(config.countdownSeconds, onDone);
  const counting = left > 0;

  return (
    <Screen dark>
      <div className="disc bg-court font-display font-extrabold [--disc:min(50cqh,72cqw)]">
        {counting ? (
          <span role="timer" aria-live="assertive" className="text-[calc(var(--disc)*0.72)]">
            {left}
          </span>
        ) : (
          <span role="status" className="text-[calc(var(--disc)*0.15)]">
            Starting
            <br />
            camera...
          </span>
        )}
      </div>
      {/* Once the camera is starting it is too late to cancel. Stop is next. */}
      <Button variant="cream" className={counting ? 'px-14' : 'invisible'} onClick={onCancel}>
        Cancel
      </Button>
    </Screen>
  );
}
