import type { FittingRequest } from "@/types";

/**
 * Single integration point for fitting requests.
 *
 * This project is frontend-only, so nothing is sent anywhere yet: the request is accepted
 * locally and the form shows its confirmation. Replace the body with a real call
 * (form service, email API, CRM) before launch, otherwise customers' requests are discarded.
 */
export async function submitFittingRequest(request: FittingRequest): Promise<void> {
  void request;
}
