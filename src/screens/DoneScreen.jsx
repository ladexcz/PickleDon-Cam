import { config } from '../config.js';
import { useCountdown } from '../hooks/useCountdown.js';
import Button from '../components/Button.jsx';
import { CheckIcon } from '../components/Icons.jsx';
import Screen from '../components/Screen.jsx';

export default function DoneScreen({ emails, onReset }) {
  const left = useCountdown(config.resetDelaySeconds, onReset);

  return (
    <Screen note={`This screen clears in ${left} ${left === 1 ? 'second' : 'seconds'}`}>
      <div className="disc bg-court text-white [--disc:min(12rem,22cqh)]">
        <CheckIcon className="size-3/5" />
      </div>
      <h1 className="font-display text-7xl leading-none font-extrabold">Game recorded!</h1>
      <div className="w-full text-3xl leading-snug">
        <p className="text-2xl text-brown-soft">We'll send your footage to:</p>
        {emails.map((email) => (
          <p key={email} className="font-semibold break-words">
            {email}
          </p>
        ))}
      </div>
      <Button className="px-14" onClick={onReset}>
        New recording
      </Button>
    </Screen>
  );
}
