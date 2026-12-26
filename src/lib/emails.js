const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

/** Returns one message (or null) per email, in the same order. */
export function validateEmails(emails) {
  const cleaned = emails.map((email) => email.trim().toLowerCase());

  return cleaned.map((email, index) => {
    if (!email) {
      return index === 0
        ? 'Enter your email so we can send your footage.'
        : 'Enter an email, or remove this player.';
    }
    if (!EMAIL_PATTERN.test(email)) {
      return 'Check this email. It should look like name@example.com.';
    }
    if (cleaned.indexOf(email) !== index) {
      return 'This email is already added.';
    }
    return null;
  });
}
