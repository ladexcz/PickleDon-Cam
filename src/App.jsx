import { useRef, useState } from 'react';
import { config } from './config.js';
import IdleGuard from './components/IdleGuard.jsx';
import { useVisibleViewport } from './hooks/useVisibleViewport.js';
import { sendFootage, startRecording, stopRecording } from './services/mockApi.js';
import CountdownScreen from './screens/CountdownScreen.jsx';
import DoneScreen from './screens/DoneScreen.jsx';
import ErrorScreen from './screens/ErrorScreen.jsx';
import RecordingScreen from './screens/RecordingScreen.jsx';
import SendingScreen from './screens/SendingScreen.jsx';
import StartScreen from './screens/StartScreen.jsx';

const NO_RECORDING = { recordingId: null, footageId: null };

export default function App() {
  // start | countdown | cameraError | recording | sending | sendError | done
  const [screen, setScreen] = useState('start');
  const [emails, setEmails] = useState(['']);
  const [emailErrors, setEmailErrors] = useState([]);
  const [startedAt, setStartedAt] = useState(null);
  const recording = useRef(NO_RECORDING);
  const busy = useRef(false); // blocks double taps and "stop" meeting the time limit

  useVisibleViewport();

  const recipients = emails.map((email) => email.trim());

  // Unsent footage (sendError) is never cleared on a timer.
  const hasEntries = emails.length > 1 || emails[0] !== '' || emailErrors.some(Boolean);
  const clearWhenIdle = (screen === 'start' && hasEntries) || screen === 'cameraError';

  const reset = () => {
    recording.current = NO_RECORDING;
    setEmails(['']);
    setEmailErrors([]);
    setStartedAt(null);
    setScreen('start');
  };

  const begin = async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const { recordingId } = await startRecording({
        court: config.courtName,
        emails: recipients,
        maxSeconds: config.timeLimitSeconds,
      });
      recording.current = { recordingId, footageId: null };
      setStartedAt(Date.now());
      setScreen('recording');
    } catch (error) {
      if (error.code === 'INVALID_EMAIL') {
        setEmailErrors(
          recipients.map((email) =>
            email === error.email ? "We can't send to this email. Check it and try again." : null,
          ),
        );
        setScreen('start');
      } else {
        setScreen('cameraError');
      }
    } finally {
      busy.current = false;
    }
  };

  // Also used by "Try again": a recording that already stopped is only re-sent.
  const finish = async () => {
    if (busy.current) return;
    busy.current = true;
    setScreen('sending');
    try {
      if (!recording.current.footageId) {
        const { footageId } = await stopRecording({ recordingId: recording.current.recordingId });
        recording.current = { ...recording.current, footageId };
      }
      await sendFootage({ footageId: recording.current.footageId, emails: recipients });
      setScreen('done');
    } catch {
      setScreen('sendError');
    } finally {
      busy.current = false;
    }
  };

  return (
    <main className="app-shell">
      {screen === 'start' && (
        <StartScreen
          emails={emails}
          errors={emailErrors}
          onEmailsChange={setEmails}
          onErrorsChange={setEmailErrors}
          onStart={() => setScreen('countdown')}
        />
      )}
      {screen === 'countdown' && (
        <CountdownScreen onCancel={() => setScreen('start')} onDone={begin} />
      )}
      {screen === 'cameraError' && (
        <ErrorScreen
          title="The camera is offline"
          message={`We can't reach the camera on ${config.courtName}, so nothing was recorded. Wait a moment and try again. If it keeps happening, please tell the front desk.`}
          onRetry={() => setScreen('countdown')}
          onExit={reset}
        />
      )}
      {screen === 'recording' && <RecordingScreen startedAt={startedAt} onStop={finish} />}
      {screen === 'sending' && <SendingScreen />}
      {screen === 'sendError' && (
        <ErrorScreen
          title="Your footage didn't send"
          message="Something went wrong while sending your game. Try again, and if it still doesn't send, please tell the front desk."
          confirmExit={{
            title: 'Leave without sending?',
            message: "Your footage won't be emailed to you.",
            cancelLabel: 'Stay here',
            confirmLabel: 'Leave',
          }}
          onRetry={finish}
          onExit={reset}
        />
      )}
      {screen === 'done' && <DoneScreen emails={recipients} onReset={reset} />}
      {clearWhenIdle && <IdleGuard key={screen} onClear={reset} />}
    </main>
  );
}
