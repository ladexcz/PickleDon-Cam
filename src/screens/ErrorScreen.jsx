import { useState } from 'react';
import Button from '../components/Button.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { AlertIcon } from '../components/Icons.jsx';
import Screen from '../components/Screen.jsx';

/** Pass confirmExit ({ title, message, ... }) when leaving would lose something. */
export default function ErrorScreen({ title, message, confirmExit, onRetry, onExit }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <Screen>
      <AlertIcon className="size-28 text-alert" />
      <div role="alert">
        <h1 className="font-display text-6xl leading-none font-extrabold text-alert">{title}</h1>
        <p className="mt-5 max-w-3xl text-2xl leading-snug">{message}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        <Button variant="outline" onClick={confirmExit ? () => setConfirming(true) : onExit}>
          Back to start
        </Button>
        <Button className="px-14" onClick={onRetry}>
          Try again
        </Button>
      </div>

      {confirming && (
        <ConfirmDialog {...confirmExit} onCancel={() => setConfirming(false)} onConfirm={onExit} />
      )}
    </Screen>
  );
}
