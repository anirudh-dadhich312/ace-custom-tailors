// Maps Google reviews (lib/google-reviews.ts) to the card shape the
// Testimonials / TestimonialCard carousel expects. Keeps the presentational
// component decoupled from the review source. Testimonials are Google-sourced
// now — the Strapi testimonial content-type has been removed.

import { FALLBACK_REVIEWS, type GoogleReview } from "./google-reviews";

export interface ReviewCard {
  id: string | number;
  review: string;
  name: string;
  location: string;
  image: string;
}

// Avatar images that exist in public/ — cycled across reviews (Google Places
// profile photos aren't always present and can't be hot-linked reliably).
const AVATARS = [
  "/images/testimonials/Ellipse 644.png",
  "/images/testimonials/Ellipse 645.png",
  "/images/testimonials/Ellipse 646.png",
  "/images/testimonials/Ellipse 647.png",
];

export function toReviewCards(reviews: GoogleReview[]): ReviewCard[] {
  return reviews.map((r, i) => ({
    id: i,
    review: r.text,
    name: r.author,
    // The card's secondary line shows the relative time ("a month ago") since
    // Google reviews don't carry a city; keeps the layout intact.
    location: r.relativeTime ?? "Verified Google review",
    image: AVATARS[i % AVATARS.length],
  }));
}

// Ready-to-render fallback cards (used when no server-fetched reviews are
// passed in), derived from the same curated set the homepage uses.
export const GOOGLE_REVIEW_CARDS: ReviewCard[] = toReviewCards(FALLBACK_REVIEWS);
