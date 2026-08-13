import type { ComponentType } from "react";
import FaqAccordion from "../common/FaqAccordion";
import { alterationFaqs } from "@/lib/alterations-data";

const TypedFaqAccordion = FaqAccordion as ComponentType<{
  faqs: typeof alterationFaqs;
}>;

// Accepts CMS FAQs; falls back to the built-in alterations list when omitted.
export default function FAQ({
  faqs,
}: {
  faqs?: { q: string; a: string }[];
}) {
  return (
    <TypedFaqAccordion
      faqs={(faqs && faqs.length > 0 ? faqs : alterationFaqs) as typeof alterationFaqs}
    />
  );
}
