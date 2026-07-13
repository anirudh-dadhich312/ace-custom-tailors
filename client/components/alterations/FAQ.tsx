import type { ComponentType } from "react";
import FaqAccordion from "../common/FaqAccordion";
import { alterationFaqs } from "@/lib/alterations-data";

const TypedFaqAccordion = FaqAccordion as ComponentType<{
  faqs: typeof alterationFaqs;
}>;

export default function FAQ() {
  return <TypedFaqAccordion faqs={alterationFaqs} />;
}