import { useRef } from 'react';
import { config } from '../config.js';
import { validateEmail } from '../lib/validateEmail.js';
import EmailField from '../components/EmailField.jsx';
import RoundButton from '../components/RoundButton.jsx';
import Screen from '../components/Screen.jsx';

/** problem: null, or { type: 'email' | 'camera', message } */
export default function StartScreen({ email, problem, starting, onEmailChange, onProblem, onStart }) {
  const inputRef = useRef(null);

  const submit = (event) => {
    event.preventDefault();
    if (starting) return;

    const message = validateEmail(email);
    if (message) {
      onProblem({ type: 'email', message });
      return;
    }
    inputRef.current.blur(); // closes the on-screen keyboard
    onStart();
  };

  let label = 'Start Game';
  if (starting) label = 'Starting...';
  else if (problem?.type === 'camera') label = 'Try Again';

  return (
    // The later start lets the panels part first, so the items are seen rising.
    <form onSubmit={submit} noValidate className="h-full [--rise-start:0.42s]">
      <Screen
        largeLogo
        note="This court is recorded. Your email is only used to send your video."
      >
        <h1 className="rise text-4xl font-medium [--i:1] compact:hidden">{config.courtName}</h1>
        <EmailField
          ref={inputRef}
          value={email}
          message={problem?.message}
          invalid={problem?.type === 'email'}
          onChange={onEmailChange}
        />
        <div className="rise [--i:3]">
          <RoundButton type="submit" variant="start" aria-busy={starting}>
            {label}
          </RoundButton>
        </div>
      </Screen>
    </form>
  );
}
