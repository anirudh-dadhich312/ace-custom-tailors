import { Container, Eyebrow } from "@/components/common";
import { STEPS } from "@/constants";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 pt-16 lg:pt-32">
      <Container>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 text-[48px] leading-[0.95] tracking-[-0.01em] sm:text-[60px] lg:text-[72px]">
          <span className="block font-display font-semibold">Four steps,</span>
          <span className="block font-display font-medium italic text-gold-600">one thread</span>
        </h2>

        <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {/* Dashed thread running behind the numbered circles */}
          <span
            aria-hidden
            className="absolute left-7 right-[52px] top-7 hidden h-px bg-[repeating-linear-gradient(to_right,var(--color-gold-500)_0_4px,transparent_4px_10px)] lg:block"
          />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex flex-col items-start gap-[22px]">
              <span className="flex size-14 items-center justify-center rounded-full border-[1.5px] border-gold-500 bg-white font-display text-[30px] font-semibold leading-[34px] text-gold-600">
                {index + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[30px] font-semibold leading-[34px]">{step.title}</h3>
                <p className="text-sm leading-[22px] text-n-600">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
