import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Terms and Conditions for Customers | Ace Custom Tailors" },
  description:
    "Terms and conditions for Ace Custom Tailors in Louisville KY, covering orders, fittings, alterations, payments, cancellations and use of our website services.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/terms",
  },
};

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "1. Acceptance of Terms",
    body: [
      "By accessing or using the Ace Custom Tailors website and services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the site.",
    ],
  },
  {
    heading: "2. Products & Services",
    body: [
      "Ace Custom Tailors provides bespoke and made-to-measure tailoring, alterations, and related services. Product descriptions, pricing, and availability are subject to change without notice.",
      "Because custom garments are made to your specifications, measurements and selections you provide are your responsibility. We will confirm details before production begins.",
    ],
  },
  {
    heading: "3. Orders & Payment",
    body: [
      "Placing an order constitutes an offer to purchase. We reserve the right to accept or decline any order. Payment terms, deposits, and balances will be communicated at the time of order.",
    ],
  },
  {
    heading: "4. Fittings, Alterations & Delivery",
    body: [
      "Estimated timelines are provided in good faith but are not guaranteed. Fittings may be required to ensure a proper fit. Complimentary alterations, where offered, are subject to the terms discussed at consultation.",
    ],
  },
  {
    heading: "5. Returns & Refunds",
    body: [
      "Custom and made-to-measure garments are produced specifically for you and are generally non-returnable except in the case of a defect or error on our part. Please contact us to discuss any concerns with your order.",
    ],
  },
  {
    heading: "6. Intellectual Property",
    body: [
      "All content on this website — including text, images, logos, and designs — is the property of Ace Custom Tailors or its licensors and may not be reproduced without permission.",
    ],
  },
  {
    heading: "7. Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, Ace Custom Tailors shall not be liable for any indirect or consequential damages arising from the use of our website or services.",
    ],
  },
  {
    heading: "8. Contact",
    body: [
      "Questions about these Terms may be directed to us via our Contact page or by visiting our Louisville, KY location.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="container-site mx-auto max-w-3xl px-4 py-14 lg:py-20">
        <h1 className="font-bebas text-4xl font-bold text-ink sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-ink/50">Last updated: July 2026</p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-lg font-semibold text-ink">
                {s.heading}
              </h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-2 text-sm leading-relaxed text-ink/70">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-12 rounded-lg bg-cream/50 p-4 text-xs text-ink/50">
          This page is a general template provided for the website. Please have
          it reviewed by qualified counsel to ensure it reflects your specific
          business practices and complies with applicable laws.
        </p>
      </div>
    </div>
  );
}
