import { Star } from "lucide-react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { getGoogleReviews } from "@/lib/google-reviews";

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
// curated fallback) and renders a Google-style reviews section + Review schema.
export default async function GoogleReviews() {
  const { reviews, rating, total, live } = await getGoogleReviews();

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
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            {/* Google "G" wordmark in brand colors */}
            <span className="text-2xl font-bold tracking-tight">
              <span style={{ color: "#4285F4" }}>G</span>
              <span style={{ color: "#EA4335" }}>o</span>
              <span style={{ color: "#FBBC04" }}>o</span>
              <span style={{ color: "#4285F4" }}>g</span>
              <span style={{ color: "#34A853" }}>l</span>
              <span style={{ color: "#EA4335" }}>e</span>
            </span>
            <span className="text-2xl font-semibold text-[#1A1A1A]">
              Reviews
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-[#1A1A1A]">
              {rating.toFixed(1)}
            </span>
            <div>
              <Stars rating={rating} />
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Based on {total}
                {live ? "" : "+"} reviews
              </p>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.slice(0, 6).map((r, i) => (
            <article
              key={`${r.author}-${i}`}
              className="flex flex-col rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9B8538] text-sm font-semibold text-white">
                    {r.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      {r.author}
                    </p>
                    {r.relativeTime && (
                      <p className="text-xs text-[#9B9B9B]">{r.relativeTime}</p>
                    )}
                  </div>
                </div>
                {/* Google glyph */}
                <span className="text-lg font-bold">
                  <span style={{ color: "#4285F4" }}>G</span>
                </span>
              </div>
              <div className="mt-3">
                <Stars rating={r.rating} />
              </div>
              <p className="mt-3 text-sm leading-6 text-[#555]">{r.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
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
