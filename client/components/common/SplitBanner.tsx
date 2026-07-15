import Link from "next/link";

interface SplitBannerProps {
  backgroundImage: string;
  mobileHeight?: string;
  desktopHeight?: string;

  title: React.ReactNode;
  paragraphs: string[];

  buttonLabel?: string;
  buttonHref?: string;

  contentPosition?: "left" | "right";
}

export default function SplitBanner({
  backgroundImage,
  mobileHeight = "h-[260px]",
  desktopHeight = "h-[500px]",
  title,
  paragraphs,
  buttonLabel,
  buttonHref,
  contentPosition = "right",
}: SplitBannerProps) {
  return (
    <>
      {/* Mobile */}
      <div className="lg:hidden overflow-hidden">
        <div
          className={`${mobileHeight} bg-cover bg-center`}
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        />

        <div className="bg-white px-6 py-8">
          <div>{title}</div>

          <div className="mt-6 space-y-6">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="font-roboto text-lg font-medium leading-8 text-black"
              >
                {text}
              </p>
            ))}
          </div>

          {buttonLabel && buttonHref && (
            <Link
              href={buttonHref}
              className="mt-8 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white"
            >
              {buttonLabel}
            </Link>
          )}
        </div>
      </div>

      {/* Desktop */}
      <div
        className={`relative hidden ${desktopHeight} overflow-hidden bg-cover bg-top bg-no-repeat lg:block`}
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div
          className={`flex h-full w-[52%] items-center px-20 ${
            contentPosition === "right" ? "ml-auto" : "mr-auto"
          }`}
        >
          <div>
            {title}

            <div className="mt-12 space-y-10">
              {paragraphs.map((text, index) => (
                <p
                  key={index}
                  className="max-w-[640px] font-roboto text-[20px] font-medium leading-[40px] text-black"
                >
                  {text}
                </p>
              ))}
            </div>

            {buttonLabel && buttonHref && (
              <Link
                href={buttonHref}
                className="mt-10 inline-flex rounded-btn bg-gold px-7 py-3 text-sm font-semibold text-white"
              >
                {buttonLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}