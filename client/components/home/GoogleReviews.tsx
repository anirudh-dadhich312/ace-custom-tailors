import { Star } from "lucide-react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { getGoogleReviews } from "@/lib/google-reviews";
import ReviewsCarousel, { type CarouselReview } from "./ReviewsCarousel";

// Fallback avatars for reviews without a Google profile photo (cycled).
const FALLBACK_AVATARS = [
  "/images/testimonials/Ellipse 644.png",
  "/images/testimonials/Ellipse 645.png",
  "/images/testimonials/Ellipse 646.png",
  "/images/testimonials/Ellipse 647.png",
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={16}
          className={
            i <= Math.round(rating)
              ? "fill-[#FBBC04] text-[#FBBC04]"
              : "text-neutral-300"
          }
        />
      ))}
    </div>
  );
}

// Server component: fetches reviews (live Google Places when configured, else a
// curated fallback), renders them in the Testimonials carousel design with a
// Google-branded header + aggregate rating, and emits Review schema for SEO.
export default async function GoogleReviews() {
  const { reviews, rating, total, live } = await getGoogleReviews();

  const carouselReviews: CarouselReview[] = reviews.map((r, i) => ({
    review: r.text,
    name: r.author,
    location: r.relativeTime || "Google Review",
    image: r.profilePhoto || FALLBACK_AVATARS[i % FALLBACK_AVATARS.length],
  }));

  return (
    <section className="bg-white py-16 lg:py-20">
      <SchemaMarkup
        type="reviews"
        reviews={reviews.map((r) => ({
          author: r.author,
          rating: r.rating,
          text: r.text,
        }))}
        ratingValue={rating}
        reviewCount={total}
      />

      <div className="container-site">
        {/* Header — Google branding + aggregate rating */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex flex-col items-center">
            <p className="font-roboto text-[20px] font-medium uppercase text-gold">
              Testimonials
            </p>
            <span className="mt-3 h-[2px] w-[90px] rounded-full bg-gold" />
          </div>

          <h2 className="font-bebas text-3xl font-medium uppercase tracking-normal text-[#191612] lg:text-[36px] lg:leading-[55px]">
            Our Happy Customer&apos;s Lovable Words
          </h2>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-lg font-bold tracking-tight">
              <span style={{ color: "#4285F4" }}>G</span>
              <span style={{ color: "#EA4335" }}>o</span>
              <span style={{ color: "#FBBC04" }}>o</span>
              <span style={{ color: "#4285F4" }}>g</span>
              <span style={{ color: "#34A853" }}>l</span>
              <span style={{ color: "#EA4335" }}>e</span>
            </span>
            <span className="text-lg font-bold text-[#1A1A1A]">
              {rating.toFixed(1)}
            </span>
            <Stars rating={rating} />
            <span className="text-xs text-[#6B6B6B]">
              Based on {total}
              {live ? "" : "+"} reviews
            </span>
          </div>
        </div>

        {/* Reviews in the Testimonials carousel design */}
        <ReviewsCarousel reviews={carouselReviews} />

        <div className="mt-12 text-center">
          <a
            href="https://www.google.com/search?q=Ace+Custom+Tailors+Louisville+KY+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition-colors hover:border-[#9B8538] hover:text-[#9B8538]"
          >
            Read more reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
