import { config } from '../config.js';
import { useCountdown } from '../hooks/useCountdown.js';
import Button from '../components/Button.jsx';
import RoundButton from '../components/RoundButton.jsx';
import Screen from '../components/Screen.jsx';

function ReturnCountdown({ onDone }) {
  const left = useCountdown(config.returnDelaySeconds, onDone);
  return `Returning to start in ${left} ${left === 1 ? 'second' : 'seconds'}`;
}

export default function FinishedScreen({ email, sendFailed, onRetry, onNewGame }) {
  return (
    // The countdown waits while a failed video needs an answer, then starts again.
    <Screen note={sendFailed ? null : <ReturnCountdown onDone={onNewGame} />}>
      <h1 className="rise text-[min(5.5rem,11cqh)] leading-none font-medium [--i:1]">Good game!</h1>

      <div className="rise w-full text-2xl [--i:2]">
        {sendFailed ? (
          <p role="alert" className="text-alert">
            Sorry, we couldn't send your video to
          </p>
        ) : (
          <p className="text-mist">We're sending your video to</p>
        )}
        <p className="mt-1 text-3xl font-medium break-words">{email}</p>
        {sendFailed && (
          <Button className="mt-4 min-h-16" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>

      <div className="rise [--i:3]">
        <RoundButton variant="new" onClick={onNewGame}>
          New Game
        </RoundButton>
      </div>
    </Screen>
  );
}
