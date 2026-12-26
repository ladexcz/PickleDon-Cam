import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

/** Full-screen question. Render it to open it. The native dialog keeps focus inside. */
export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="fixed inset-0 h-dvh max-h-none w-screen max-w-none bg-green/95 text-cream outline-none backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col items-center justify-center p-8 text-center">
        <h2 id="confirm-title" className="text-6xl font-medium">
          {title}
        </h2>
        <p id="confirm-message" className="mt-5 text-2xl text-mist">
          {message}
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <Button onClick={onCancel}>{cancelLabel}</Button>
          <Button variant="outline" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
