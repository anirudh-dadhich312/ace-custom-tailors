import type { FaqItem } from "@/types";

// Only the first answer comes from the design; the others are drafted from copy used elsewhere on the site. Confirm with the shop.
export const FAQS: readonly FaqItem[] = [
  {
    question: "How does renting work?",
    answer:
      "Choose your event date, pick a package and your size, and we reserve it. You collect in store or get it delivered, and return it after the event. A refundable deposit is held while you have it.",
  },
  {
    question: "Is the fitting really free?",
    answer: "Yes. Every purchase and rental includes a fitting, and fittings are always free.",
  },
  {
    question: "Can I pick up in store?",
    answer: "Yes. Collect in store at 3042 Bardstown Rd, or have your order sent to your door.",
  },
  {
    question: "What if it does not fit?",
    answer: "Our tailors fit every suit in store and adjust it until it sits right, so you can walk out confident.",
  },
  {
    question: "Do I need an appointment?",
    answer: "Walk-ins are welcome. Booking a fitting time just means we can give you our full attention.",
  },
];
