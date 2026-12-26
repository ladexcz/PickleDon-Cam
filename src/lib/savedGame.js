import { config } from '../config.js';

/** Remembers the running game on this iPad, so a page refresh returns to it. */
const KEY = 'pickledon.game';

export function loadGame() {
  try {
    const game = JSON.parse(localStorage.getItem(KEY));
    const valid =
      game?.court === config.courtName &&
      typeof game.recordingId === 'string' &&
      typeof game.email === 'string' &&
      Number.isFinite(game.startedAt);
    return valid ? game : null;
  } catch {
    return null;
  }
}

export function saveGame(game) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...game, court: config.courtName }));
  } catch {
    // Storage is full or blocked. The game still runs, it just can't survive a refresh.
  }
}

/** Only clears the given recording, never a newer game. */
export function clearGame(recordingId) {
  try {
    if (loadGame()?.recordingId === recordingId) localStorage.removeItem(KEY);
  } catch {
    // Nothing was saved.
  }
}
