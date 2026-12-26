const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

/** Returns a message to show, or null when the email looks fine. */
export function validateEmail(email) {
  if (!email.trim()) return 'Please type your email so we can send your video.';
  if (!EMAIL_PATTERN.test(email.trim())) {
    return "That email doesn't look right. It should be like name@example.com.";
  }
  return null;
}
