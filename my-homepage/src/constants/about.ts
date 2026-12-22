import type { Reason, Step } from "@/types";

export const STEPS: readonly Step[] = [
  { title: "Choose", description: "Pick a suit or tuxedo to buy, or reserve a rental for your date." },
  { title: "Book a fitting", description: "Visit our Bardstown Road store. Fittings are always free." },
  { title: "Pick up or delivery", description: "Collect in store, or have it sent to your door." },
  { title: "Wear", description: "Walk in confident. Rentals come back to us after the event." },
];

export const REASONS: readonly Reason[] = [
  {
    numeral: "i.",
    title: "Tailoring expertise",
    description: "Over 25 years of suits and alterations done in our own Louisville shop.",
  },
  {
    numeral: "ii.",
    title: "Free fitting",
    description: "Every purchase and rental includes a fitting, so the suit sits right.",
  },
  {
    numeral: "iii.",
    title: "Fast turnaround",
    description: "Alterations and rentals ready when you need them, often within a week.",
  },
  {
    numeral: "iv.",
    title: "A local store",
    description: "Walk in, try things on, talk to the people who will fit you.",
  },
];
