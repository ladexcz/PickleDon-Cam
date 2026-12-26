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

## Settings

Court name, time limit, reset delay and idle reset are in `src/config.js`.
`maxPlayers` and `emailDomains` are not used by the current single-email screen.
To test the automatic stop quickly, set `timeLimitMinutes` to `0.2` (12 seconds).

## Test the errors

| Error          | How                                               |
| -------------- | ------------------------------------------------- |
| Invalid email  | Type a bad email, or `?error=email` (server says no) |
| Camera offline | `?error=camera`                                   |
| Sending failed | `?error=sending`                                  |

Combine with the court: `?court=4&error=camera`. Each fails once, then
"Try again" works. Change `FORCE_ERROR_TIMES` in the mock file to fail longer.

## Connect a real API

Replace the bodies of `startRecording()`, `stopRecording()` and `sendFootage()`
in `src/services/mockApi.js`. The expected inputs, results and error codes are
documented above each function.

- Enforce the time limit on the server too (`maxSeconds` is passed in). A tablet
  that sleeps, reloads or loses power can't stop the camera.
- Add request timeouts, so a lost connection shows an error instead of waiting.

## Tablet setup

1. Host the `dist` folder on an https address.
2. On the iPad, open it in Safari with its court, e.g. `/?court=4`.
3. Tap Share, then Add to Home Screen. Check that the address still has the court.
4. Open Pickledon from the new icon. It fills the screen.
5. In Settings, set Auto-Lock to Never. Turn on Guided Access to keep players
   in the app.
