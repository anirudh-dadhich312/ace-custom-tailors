import Link from "next/link";
import { Container } from "@/components/common";
import { FOOTER_COLUMNS, PAYMENT_METHODS, SITE, SOCIAL_LINKS, STORE } from "@/constants";
import { NewsletterForm } from "./NewsletterForm";

const COLUMN_TITLE = "text-[11.5px] font-medium uppercase leading-4 tracking-[0.2em] text-gold-300";
const LINK_CLASS = "text-base leading-[26px] text-white/90 transition-colors hover:text-gold-300";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-ink pt-16 text-white lg:pt-20">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-[340fr_330fr_329fr_281fr] xl:gap-0">
          <div className="flex flex-col items-start gap-5 xl:pr-6">
            <Link href="/" className="flex items-center gap-3.5">
              <span
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 font-display text-[30px] font-semibold leading-none text-gold-300"
              >
                A
              </span>
              <span className="whitespace-nowrap font-display text-2xl font-semibold leading-8 min-[1440px]:text-[26px]">{SITE.name}</span>
            </Link>
            <p className="max-w-[290px] text-[15px] leading-6 text-white/85">
              Menswear, suits and tuxedos to buy or rent. Tailored in Louisville, Kentucky for over 25 years.
            </p>
            <ul className="flex gap-3.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    aria-label={social.name}
                    className="flex size-11 items-center justify-center rounded-full border border-white/25 text-xs font-medium tracking-[0.1em] transition-colors hover:border-gold-300 hover:text-gold-300"
                  >
                    {social.abbr}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-2">
              <p className={COLUMN_TITLE}>{column.title}</p>
              <ul className="mt-2 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={LINK_CLASS}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-2">
            <p className={COLUMN_TITLE}>Visit us</p>
            <address className="mt-2 flex flex-col gap-2 not-italic">
              {STORE.address.map((line) => (
                <span key={line} className="text-base leading-[26px] text-white/90">
                  {line}
                </span>
              ))}
              <span className="text-base leading-[26px] text-white/90">
                {STORE.hours.map((hours, index) => (
                  <span key={hours} className="whitespace-nowrap">
                    {index > 0 && " · "}
                    {hours}
                  </span>
                ))}
              </span>
              <a href={`tel:${STORE.phone}`} className={LINK_CLASS}>
                {STORE.phone}
              </a>
            </address>
            <p className={`${COLUMN_TITLE} mt-4`}>Newsletter</p>
            <NewsletterForm />
          </div>
        </div>

        {/* Decorative oversized wordmark */}
        <svg aria-hidden viewBox="0 0 1000 118" className="mt-16 block w-full select-none">
          {/* textLength pins the text to the viewBox width, so it always fits the container at any screen size */}
          <text
            x="0"
            y="100"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className="fill-white/[0.07] font-display text-[140px] font-semibold"
          >
            Ace custom Tailor
          </text>
        </svg>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 py-8 sm:flex-row sm:items-center sm:justify-between lg:mt-[72px]">
          <p className="text-sm text-white/85">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-2.5" aria-label="Accepted payment methods">
            {PAYMENT_METHODS.map((method) => (
              <li key={method} className="rounded-[2px] border border-white/25 px-2.5 py-2 text-[10px] font-medium uppercase leading-4 tracking-[0.12em] text-white/70">
                {method}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
