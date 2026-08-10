// Server wrapper: fetches Google reviews (live when GOOGLE_PLACES_API_KEY +
// GOOGLE_PLACE_ID are set, else the curated fallback) and renders the existing
// Testimonials carousel with them. Used by the sub-pages that previously read
// testimonials from Strapi, so all review surfaces share one Google source.

import { getGoogleReviews } from "@/lib/google-reviews";
import { toReviewCards } from "@/lib/review-cards";
import Testimonials from "./Testimonials";

export default async function GoogleTestimonials({
  sectionClassName = "",
}: {
  sectionClassName?: string;
}) {
  const { reviews } = await getGoogleReviews();
  return (
    <Testimonials
      sectionClassName={sectionClassName}
      reviews={toReviewCards(reviews)}
    />
  );
}
