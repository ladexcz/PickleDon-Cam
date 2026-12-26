import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

/** Render it to open it. The native dialog keeps focus inside. */
export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  confirmIcon,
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
      className="m-auto w-[min(44rem,calc(100vw-3rem))] rounded-[2rem] bg-cream p-10 text-center text-brown backdrop:bg-deep/85"
    >
      <h2 id="confirm-title" className="font-display text-6xl leading-none font-extrabold">
        {title}
      </h2>
      <p id="confirm-message" className="mt-4 text-2xl text-brown-soft">
        {message}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button className="flex-1 whitespace-nowrap" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button variant="outline" className="flex-1 whitespace-nowrap" onClick={onConfirm}>
          {confirmIcon}
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
