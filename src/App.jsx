import { useRef, useState } from 'react';
import { config } from './config.js';
import IdleGuard from './components/IdleGuard.jsx';
import LogoTransition from './components/LogoTransition.jsx';
import { useVisibleViewport } from './hooks/useVisibleViewport.js';
import { clearGame, loadGame, saveGame } from './lib/savedGame.js';
import { sendFootage, startRecording, stopRecording } from './services/mockApi.js';
import FinishedScreen from './screens/FinishedScreen.jsx';
import GameScreen from './screens/GameScreen.jsx';
import StartScreen from './screens/StartScreen.jsx';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [game, setGame] = useState(loadGame); // { recordingId, email, startedAt }
  const [screen, setScreen] = useState(game ? 'game' : 'start'); // start | game | finished
  const [email, setEmail] = useState(game?.email ?? '');
  const [problem, setProblem] = useState(null);
  const [starting, setStarting] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [transition, setTransition] = useState(null); // null | closing | closed | opening

  const running = useRef(game); // the game being recorded; null once it has ended
  const video = useRef(null); // the last finished game, shown on the Finished screen
  const busy = useRef(false); // blocks double taps while starting or in the transition

  useVisibleViewport();

  const startGame = async () => {
    if (busy.current) return;
    busy.current = true;
    setStarting(true);
    setProblem(null);
    const player = email.trim();
    try {
      const { recordingId } = await startRecording({
        court: config.courtName,
        emails: [player],
        maxSeconds: config.gameLimitSeconds,
      });
      const newGame = { recordingId, email: player, startedAt: Date.now() };
      saveGame(newGame);
      running.current = newGame;
      setGame(newGame);
      setScreen('game');
    } catch (error) {
      setProblem(
        error.code === 'INVALID_EMAIL'
          ? { type: 'email', message: "We can't send to this email. Please check it." }
          : {
              type: 'camera',
              message: 'The camera is offline right now. Try again, or ask the front desk.',
            },
      );
    } finally {
      busy.current = false;
      setStarting(false);
    }
  };

  // Runs in the background, so it may finish after the next player has started.
  // "Try Again" calls it too: a recording that already stopped is only re-sent.
  const sendVideo = async (finished) => {
    video.current = finished;
    setSendFailed(false);
    try {
      if (!finished.footageId) {
        const { footageId } = await stopRecording({ recordingId: finished.recordingId });
        finished.footageId = footageId;
        clearGame(finished.recordingId);
      }
      await sendFootage({ footageId: finished.footageId, emails: [finished.email] });
    } catch (error) {
      console.error('Video not sent', finished.recordingId, error);
      if (video.current === finished) setSendFailed(true);
    }
  };

  const endGame = () => {
    if (!running.current) return; // "End Game" and the time limit can meet
    const finished = { ...running.current };
    running.current = null;
    setScreen('finished');
    sendVideo(finished);
  };

  const showStart = () => {
    video.current = null;
    setGame(null);
    setEmail('');
    setProblem(null);
    setSendFailed(false);
    setScreen('start');
  };

  const newGame = () => {
    if (busy.current) return;
    if (prefersReducedMotion()) {
      showStart();
      return;
    }
    busy.current = true;
    setTransition('closing');
  };

  const endTransition = () => {
    // If the transition failed before the panels closed, the swap is still due.
    if (transition === 'closing') showStart();
    setTransition(null);
    busy.current = false;
  };

  const hasEntry = screen === 'start' && !starting && (email !== '' || problem !== null);
  const watchIdle = !transition && (hasEntry || (screen === 'finished' && sendFailed));

  return (
    <>
      <div className="backdrop" />
      <main
        className="app-shell"
        inert={transition !== null}
        data-covered={transition === 'closed' ? '' : undefined}
      >
        {screen === 'start' && (
          <StartScreen
            email={email}
            problem={problem}
            starting={starting}
            onEmailChange={(value) => {
              setEmail(value);
              setProblem(null);
            }}
            onProblem={setProblem}
            onStart={startGame}
          />
        )}
        {screen === 'game' && <GameScreen startedAt={game.startedAt} onEnd={endGame} />}
        {screen === 'finished' && (
          <FinishedScreen
            email={game.email}
            sendFailed={sendFailed}
            onRetry={() => sendVideo(video.current)}
            onNewGame={newGame}
          />
        )}
        {watchIdle && (
          <IdleGuard key={screen} onClear={screen === 'finished' ? newGame : showStart} />
        )}
      </main>
      {transition && (
        <LogoTransition
          onClosed={() => {
            showStart();
            setTransition('closed');
          }}
          onOpening={() => setTransition('opening')}
          onDone={endTransition}
        />
      )}
    </>
  );
}
