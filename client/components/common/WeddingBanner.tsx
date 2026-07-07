import Link from "next/link";

interface WeddingBannerProps {
  title: string;
  description: string[];
  buttonText: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
  backgroundClassName?: string;
}

export default function WeddingBanner({
  title,
  description,
  buttonText,
  buttonHref,
  image,
  imageAlt,
  backgroundClassName = "bg-cream",
}: WeddingBannerProps) {
  return (
    <section className={backgroundClassName}>
      <div className="grid items-center gap-0 md:grid-cols-2">
        {/* Image */}
        <div
          className="h-[350px] w-full bg-cover bg-center md:h-[550px]"
          style={{ backgroundImage: `url(${image})` }}
          role="img"
          aria-label={imageAlt}
        />

        {/* Content */}
        <div className="px-6 py-12 md:px-12">
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl whitespace-pre-line">
            {title}
          </h2>

          {/* <p className="mt-4 max-w-md text-ink/70">
            {description}
          </p> */}
          <div className="mt-8 space-y-8">
            {description?.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[560px] font-roboto text-[20px] leading-[55px] text-black"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <Link
            href={buttonHref}
            className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
