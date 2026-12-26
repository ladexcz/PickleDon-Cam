const settings = {
  courtName: 'Court 1', // used when the URL has no ?court=
  timeLimitMinutes: 60,
  maxPlayers: 4,
  resetDelaySeconds: 15,
  countdownSeconds: 3,
  idleSeconds: 60, // quiet time before "Still there?" appears
  idleWarningSeconds: 15, // then the emails are cleared
  emailDomains: ['gmail.com', 'yahoo.com', 'icloud.com'], // quick buttons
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
  timeLimitSeconds: Math.round(settings.timeLimitMinutes * 60),
};
