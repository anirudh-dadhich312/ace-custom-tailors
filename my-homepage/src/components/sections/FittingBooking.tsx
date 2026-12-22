import { Container, Eyebrow } from "@/components/common";
import { STORE } from "@/constants";
import { FittingForm } from "./FittingForm";

const DETAIL_LABEL = "text-[11px] font-medium uppercase leading-4 tracking-[0.16em] text-gold-600";

export function FittingBooking() {
  return (
    <section id="fitting" className="scroll-mt-24 bg-gold-100 py-16 lg:py-28">
      <Container className="flex flex-col gap-12 xl:flex-row xl:items-center xl:gap-24">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-7">
          <Eyebrow>Book a fitting</Eyebrow>
          <h2 className="font-display text-[56px] font-semibold leading-[0.95] tracking-[-0.01em] sm:text-[72px] lg:text-[84px]">
            Let us get
            <br />
            the <span className="font-medium italic text-gold-600">fit</span> right
          </h2>
          <p className="max-w-[440px] text-base leading-[26px] text-n-700">
            Rentals, wedding suits, alterations or a quick consultation. Choose a time, we will measure you up.
          </p>
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="flex flex-col gap-1.5">
              <p className={DETAIL_LABEL}>Visit</p>
              <address className="text-[15px] not-italic leading-6">
                {STORE.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className={DETAIL_LABEL}>Hours</p>
              <p className="text-[15px] leading-6">
                {STORE.hours.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
            </div>
          </div>
        </div>

        <FittingForm />
      </Container>
    </section>
  );
}
