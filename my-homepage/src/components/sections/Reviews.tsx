import { Container, Eyebrow } from "@/components/common";
import { ButtonLink, Stars } from "@/components/ui";
import { FEATURED_REVIEW, GOOGLE_RATING } from "@/constants";

export function Reviews() {
  const { quote, author, initials, meta, rating } = FEATURED_REVIEW;

  return (
    <section id="reviews" className="scroll-mt-24 bg-gold-50 py-16 lg:py-[120px]">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20">
        <figure className="flex min-w-0 flex-1 flex-col items-start gap-6">
          <Eyebrow>Reviews</Eyebrow>
          <span aria-hidden className="font-display text-[100px] font-semibold leading-[64px] tracking-[-0.02em] text-gold-300 lg:text-[140px] lg:leading-[90px]">
            “
          </span>
          <blockquote className="font-display text-[28px] font-medium italic leading-9 sm:text-[34px] sm:leading-[44px] lg:text-[42px] lg:leading-[52px]">
            {quote}
          </blockquote>
          <figcaption className="flex flex-wrap items-center gap-4">
            <span className="flex size-[52px] items-center justify-center rounded-full bg-gold-600 text-[13px] font-medium uppercase leading-4 tracking-[0.16em] text-white">
              {initials}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-display text-2xl font-semibold leading-7">{author}</span>
              <span className="text-[13px] leading-[22px] text-n-600">{meta}</span>
            </span>
            <Stars rating={rating} className="text-base leading-[22px] text-gold-500" />
          </figcaption>
        </figure>

        <aside className="flex w-full shrink-0 flex-col items-start gap-3.5 rounded-md border border-n-200 bg-white p-8 sm:max-w-[340px]">
          <p className="text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-600">Google rating</p>
          <p className="font-display text-[72px] font-semibold leading-[76px]">{GOOGLE_RATING.score}</p>
          <Stars rating={GOOGLE_RATING.rating} className="text-xl leading-[22px] text-gold-500" />
          <p className="text-sm leading-[22px] text-n-600">{GOOGLE_RATING.basedOn}</p>
          <ButtonLink href={GOOGLE_RATING.url} variant="inkOutline">
            Read on Google
          </ButtonLink>
        </aside>
      </Container>
    </section>
  );
}
