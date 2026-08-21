import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy and Data Protection | Ace Custom Tailors" },
  description:
    "The privacy policy of Ace Custom Tailors in Louisville KY explains what personal information we collect, how it is used, stored and protected, and your rights.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/privacy-policy",
  },
};

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "1. Information We Collect",
    body: [
      "We collect information you provide directly — such as your name, email, phone number, measurements, and order details — when you book an appointment, place an order, create an account, or contact us.",
      "We may also collect limited technical information (such as browser type and pages visited) to help us improve the website.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    body: [
      "We use your information to process orders and appointments, provide tailoring services, respond to enquiries, and communicate updates about your order. With your consent, we may send occasional promotional messages.",
    ],
  },
  {
    heading: "3. Sharing of Information",
    body: [
      "We do not sell your personal information. We may share it with trusted service providers (for example, payment processors or delivery partners) only as needed to provide our services, and as required by law.",
    ],
  },
  {
    heading: "4. Data Retention & Security",
    body: [
      "We retain your information for as long as necessary to provide our services and meet legal obligations. We take reasonable measures to protect your information, though no method of transmission over the internet is completely secure.",
    ],
  },
  {
    heading: "5. Your Choices",
    body: [
      "You may request access to, correction of, or deletion of your personal information, and you can opt out of marketing communications at any time. Contact us to make a request.",
    ],
  },
  {
    heading: "6. Cookies",
    body: [
      "Our website may use cookies and similar technologies to remember your preferences and improve your experience. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "7. Contact",
    body: [
      "For questions about this Privacy Policy or your personal information, please reach us via our Contact page or at our Louisville, KY location.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="container-site mx-auto max-w-3xl px-4 py-14 lg:py-20">
        <h1 className="font-bebas text-4xl font-bold text-ink sm:text-5xl">
          Privacy Policy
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
          data practices and complies with applicable privacy laws.
        </p>
      </div>
    </div>
  );
}
