const interestedEmails = new Set<string>();

export type WaitlistResult =
  | { ok: true; email: string; alreadyRegistered: boolean }
  | { ok: false; error: "invalid_email" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function registerSampleInterest(emailInput: string): WaitlistResult {
  const email = emailInput.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "invalid_email" };
  }

  const alreadyRegistered = interestedEmails.has(email);
  interestedEmails.add(email);
  return { ok: true, email, alreadyRegistered };
}

/** Test helper. Production code does not reset the list. */
export function clearSampleInterestForTests(): void {
  interestedEmails.clear();
}
