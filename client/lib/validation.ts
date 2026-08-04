// Shared request-body validation for the API routes.
//
// A required field must be a non-blank STRING. The previous `!body[k]` check
// wrongly accepted objects/arrays (`!{}` === false) and whitespace-only values,
// which then got String()-ified into "[object Object]" and persisted/emailed.

export function missingRequired<T extends string>(
  body: Record<string, unknown>,
  required: readonly T[],
): T[] {
  return required.filter((k) => {
    const v = body[k];
    return typeof v !== 'string' || v.trim() === '';
  });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message if the email is present but malformed, else null.
export function invalidEmail(value: unknown): string | null {
  if (typeof value !== 'string' || !EMAIL_RE.test(value.trim())) {
    return 'Please provide a valid email address.';
  }
  return null;
}
