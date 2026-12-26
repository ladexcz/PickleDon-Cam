# Pickledon

Self-service kiosk for recording pickleball games. Frontend only: the camera
and email are simulated in `src/services/mockApi.js`.

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the "Local" address, or the "Network" address on a tablet on the same
Wi-Fi. Add `?court=4` to set the court.

For the real kiosk, run `npm run build` and host the `dist` folder.

## Flow

Start > Game > Finished > logo transition > Start. The video is sent in the
background, and a page refresh during a game returns to the running game.

## Logo

Add your logo as `public/logo.png` (a transparent PNG works best). Until then
only the name shows. If the image is hard to see on green, a cream circle is
added behind it automatically.

## Settings

Court name, game limit, return delay and idle reset are in `src/config.js`.
To test the automatic stop quickly, set `gameLimitMinutes` to `0.2` (12 seconds).

## Test the errors

| Error          | How                                               |
| -------------- | ------------------------------------------------- |
| Invalid email  | Type a bad email, or `?error=email` (server says no) |
| Camera offline | `?error=camera`                                   |
| Sending failed | `?error=sending`                                  |

Combine with the court: `?court=4&error=camera`. Each fails once, then
"Try Again" works. Change `FORCE_ERROR_TIMES` in the mock file to fail longer.

## Connect a real API

Replace the bodies of `startRecording()`, `stopRecording()` and `sendFootage()`
in `src/services/mockApi.js`. The expected inputs, results and error codes are
documented above each function.

- Enforce the time limit on the server too (`maxSeconds` is passed in). A tablet
  that sleeps, reloads or loses power can't stop the camera.
- Let the server own sending and retries. The app shows a failure only while the
  Finished screen is open, and a refresh while sending can't pick it up again.
- Add request timeouts, so a lost connection shows an error instead of waiting.

## Tablet setup

1. Host the `dist` folder on an https address.
2. On the iPad, open it in Safari with its court, e.g. `/?court=4`.
3. Tap Share, then Add to Home Screen. Check that the address still has the court.
4. Open Pickledon from the new icon. It fills the screen.
5. In Settings, set Auto-Lock to Never. Turn on Guided Access to keep players
   in the app.
