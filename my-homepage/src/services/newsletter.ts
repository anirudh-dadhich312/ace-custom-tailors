/**
 * Single integration point for newsletter sign-ups.
 *
 * This project is frontend-only, so the address is accepted locally and discarded.
 * Connect a real provider (Mailchimp, Klaviyo, etc.) here before launch.
 */
export async function subscribeToNewsletter(email: string): Promise<void> {
  void email;
}
