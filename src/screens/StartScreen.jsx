import { useRef } from 'react';
import { validateEmails } from '../lib/emails.js';
import Clock from '../components/Clock.jsx';
import EmailField from '../components/EmailField.jsx';
import { ClockIcon } from '../components/Icons.jsx';
import RoundButton from '../components/RoundButton.jsx';
import Screen from '../components/Screen.jsx';

export default function StartScreen({ emails, errors, onEmailsChange, onErrorsChange, onStart }) {
  const inputRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    const found = validateEmails(emails);
    onErrorsChange(found);

    if (found.some(Boolean)) {
      inputRef.current.focus();
    } else {
      inputRef.current.blur(); // closes the on-screen keyboard
      onStart();
    }
  };

  return (
    <form onSubmit={submit} noValidate className="h-full">
      <Screen
        note="Your email is only used to send your footage."
        corner={
          <p className="flex items-center gap-2 text-2xl font-semibold text-brown-soft">
            <ClockIcon className="size-7" />
            <Clock />
          </p>
        }
      >
        <EmailField
          ref={inputRef}
          value={emails[0]}
          error={errors[0]}
          onChange={(value) => {
            onEmailsChange([value]);
            onErrorsChange([]);
          }}
        />
        <RoundButton type="submit">
          <span>Start</span>
          <span>Recording</span>
        </RoundButton>
      </Screen>
    </form>
  );
}
