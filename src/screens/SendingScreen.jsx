import Screen from '../components/Screen.jsx';

export default function SendingScreen() {
  return (
    <Screen>
      <div
        role="progressbar"
        aria-label="Preparing your footage"
        className="disc animate-spin border-t-court [animation-duration:1.4s]"
      />
      <h1 role="status" className="font-display text-6xl leading-none font-extrabold">
        Preparing your footage...
      </h1>
    </Screen>
  );
}
