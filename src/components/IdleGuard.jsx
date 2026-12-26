import { useEffect, useState } from 'react';
import { config } from '../config.js';
import { useCountdown } from '../hooks/useCountdown.js';
import ConfirmDialog from './ConfirmDialog.jsx';

const ACTIVITY = ['pointerdown', 'keydown', 'input'];

function StillThere({ onStay, onClear }) {
  const left = useCountdown(config.idleWarningSeconds, onClear);

  return (
    <ConfirmDialog
      title="Still there?"
      message={`To protect your privacy, we'll clear this screen in ${left} ${left === 1 ? 'second' : 'seconds'}.`}
      cancelLabel="I'm still here"
      confirmLabel="Clear now"
      onCancel={onStay}
      onConfirm={onClear}
    />
  );
}

/** While rendered, asks "Still there?" after a quiet spell, then calls onClear. */
export default function IdleGuard({ onClear }) {
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    if (warning) return undefined;
    let id;
    const restart = () => {
      clearTimeout(id);
      id = setTimeout(() => setWarning(true), config.idleSeconds * 1000);
    };
    restart();
    ACTIVITY.forEach((name) => window.addEventListener(name, restart));
    return () => {
      clearTimeout(id);
      ACTIVITY.forEach((name) => window.removeEventListener(name, restart));
    };
  }, [warning]);

  return warning ? <StillThere onStay={() => setWarning(false)} onClear={onClear} /> : null;
}
