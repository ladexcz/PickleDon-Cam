/**
 * Mock API. Replace the bodies of the three functions with real requests and
 * keep their inputs, return values and error codes. Nothing else has to change.
 *
 * ---- TRIGGER AN ERROR ----------------------------------------------------
 * Set FORCE_ERROR below, or add it to the URL without touching the code:
 *   ?error=camera    camera is offline when recording starts
 *   ?error=sending   the footage fails to send
 *   ?error=email     the server rejects the first player's email
 *
 * It fails FORCE_ERROR_TIMES times, then works, so you can check "Try again".
 * Use Infinity to fail every time. Reload the page to start the count again.
 */
const FORCE_ERROR = null; // null | 'camera' | 'sending' | 'email'
const FORCE_ERROR_TIMES = 1;

const activeError = new URLSearchParams(window.location.search).get('error') ?? FORCE_ERROR;
let failuresLeft = FORCE_ERROR_TIMES;

function shouldFail(name) {
  if (activeError !== name || failuresLeft <= 0) return false;
  failuresLeft -= 1;
  return true;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function apiError(code, details = {}) {
  return Object.assign(new Error(code), { code, ...details });
}

/**
 * @param {{ court: string, emails: string[], maxSeconds: number }} request
 * @returns {Promise<{ recordingId: string }>}
 * @throws code 'INVALID_EMAIL' (with `email`): shown beside that player's field
 * @throws any other code: shown as "camera offline"
 */
export async function startRecording({ court, emails, maxSeconds }) {
  await wait(700);
  if (shouldFail('email')) throw apiError('INVALID_EMAIL', { email: emails[0] });
  if (shouldFail('camera')) throw apiError('CAMERA_OFFLINE');
  console.info('[mock] startRecording', { court, players: emails.length, maxSeconds });
  return { recordingId: `rec_${Date.now()}` };
}

/**
 * @param {{ recordingId: string }} request
 * @returns {Promise<{ footageId: string }>}
 */
export async function stopRecording({ recordingId }) {
  await wait(800);
  console.info('[mock] stopRecording', { recordingId });
  return { footageId: `footage_${recordingId}` };
}

/**
 * @param {{ footageId: string, emails: string[] }} request
 * @returns {Promise<void>}
 */
export async function sendFootage({ footageId, emails }) {
  await wait(2200);
  if (shouldFail('sending')) throw apiError('SEND_FAILED');
  console.info('[mock] sendFootage', { footageId, players: emails.length });
}
