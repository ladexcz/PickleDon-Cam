const settings = {
  courtName: 'Court 1', // used when the URL has no ?court=
  gameLimitMinutes: 20,
  returnDelaySeconds: 15, // Finished screen, before returning to Start
  idleSeconds: 60, // quiet time before "Still there?" appears
  idleWarningSeconds: 15, // then the typed email is cleared
};

// ?court=4 -> "Court 4"    ?court=Center%20Court -> "Center Court"
function courtFromUrl() {
  const value = new URLSearchParams(window.location.search).get('court')?.trim().slice(0, 24);
  if (!value) return null;
  return /^\d+$/.test(value) ? `Court ${value}` : value;
}

export const config = {
  ...settings,
  courtName: courtFromUrl() ?? settings.courtName,
  gameLimitSeconds: Math.round(settings.gameLimitMinutes * 60),
};
