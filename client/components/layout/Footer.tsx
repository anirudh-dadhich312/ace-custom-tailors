"use client"
import { useEffect, useState } from "react";
import Link from "next/link";
import { QUICK_LINKS, SERVICE_LINKS } from "@/lib/navigation";
import { BUSINESS_INFO } from "@/lib/constants";
import { useForm } from "react-hook-form";
import { ArrowRight } from "lucide-react";
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  ClockIcon,
} from "@/components/ui/icons";
import {
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import Image from "next/image";
import { getContactInfo, type ContactInfo } from "@/lib/strapi";

const TRUST = [
  { title: "Free Shipping", sub: "On US orders over $200" },
  { title: "30 Days Return", sub: "Easy exchanges" },
  { title: "Secure Payment", sub: "100% protected" },
  { title: "24/7 Support", sub: "We're here to help" },
];
// Social platforms; hrefs are filled from the contact-info CMS single-type at
// runtime and only rendered when a real URL exists.
const SOCIAL_PLATFORMS = [
  { key: "linkedin", icon: FaLinkedinIn },
  { key: "twitter", icon: FaTwitter },
  { key: "instagram", icon: FaInstagram },
  { key: "facebook", icon: FaFacebookF },
] as const;
export default function Footer() {
  const year = new Date().getFullYear();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
    },
  });
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [contact, setContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    getContactInfo().then(setContact);
  }, []);

  // Resolve each platform to its CMS URL (only render ones that have a link).
  const socials = SOCIAL_PLATFORMS.map((p) => ({
    ...p,
    href: (contact?.[p.key as keyof ContactInfo] as string) || "",
  })).filter((s) => s.href);

  // Contact details: prefer CMS, fall back to the static BUSINESS_INFO.
  const cmsAddress = contact
    ? [contact.addressLine, contact.city, contact.state, contact.postalCode]
        .filter(Boolean)
        .join(", ")
    : "";
  const address = cmsAddress || BUSINESS_INFO.address;
  const email = contact?.email || BUSINESS_INFO.email;
  const phone = contact?.phone || BUSINESS_INFO.phone;
  const hours = contact?.hours || BUSINESS_INFO.hours;

  const onSubmit = async (data: any) => {
    setSubscribing(true);
    setSubscribeError("");
    try {
      // Record the subscription as a lead via the contact endpoint.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email: data.email,
          serviceInterest: "Newsletter",
          message: "Newsletter subscription from footer.",
        }),
      });
      if (!res.ok) throw new Error("subscribe failed");
      setSubscribed(true);
      reset();
    } catch {
      setSubscribeError("Couldn't subscribe right now. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };
  return (
    <footer className="bg-ink text-slate-300">
      {/* Trust badges strip */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <div className="flex justify-center sm:justify-start">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Ace Custom Tailors"
                width={180}
                height={60}
                // className="h-14 w-auto"
                className="w-28 lg:w-32 h-auto"
              />
            </Link>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            {BUSINESS_INFO.tagline}
          </p>
          <div className="mt-6">
            {/* <h4 className="mb-3 text-sm font-semibold uppercase text-gold">
              ACE CUSTOM TAILORS
            </h4> */}

            {socials.length > 0 && (
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, href, key }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#8E7B2D] transition hover:bg-gold hover:text-white"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-slate-400 transition-colors hover:text-gold-bright"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
            Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-slate-400 transition-colors hover:text-gold-bright"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
              Subscribe Our Newsletter
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Stay up to date on the latest news, promotions, and events.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-5">
              <div className="flex overflow-hidden">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  aria-label="Email address for newsletter"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email",
                    },
                  })}
                  className="h-11 flex-1 bg-white px-4 text-sm text-black outline-none"
                />

                <button
                  type="submit"
                  disabled={subscribing}
                  aria-label="Subscribe to newsletter"
                  className="flex h-11 w-14 items-center justify-center bg-gold text-white transition hover:bg-gold-dark disabled:opacity-60"
                >
                  <ArrowRight size={18} />
                </button>
              </div>

              {errors.email && (
                <p className="mt-2 text-xs text-red-400">
                  {String(errors.email.message)}
                </p>
              )}
              {subscribed && (
                <p className="mt-2 text-xs text-green-400">
                  Thanks for subscribing! We&rsquo;ll be in touch.
                </p>
              )}
              {subscribeError && (
                <p className="mt-2 text-xs text-red-400">{subscribeError}</p>
              )}
            </form>
          </div>
          <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
            Visit Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <span>{address}</span>
            </li>
            <li className="flex items-start gap-2">
              <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <a href={`mailto:${email}`} className="hover:text-gold-bright">
                {email}
              </a>
            </li>
            {phone && (
              <li className="flex items-start gap-2">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="hover:text-gold-bright"
                >
                  {phone}
                </a>
              </li>
            )}
            <li className="flex items-start gap-2">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
              <span>{hours}</span>
            </li>
          </ul>
        </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row lg:px-8">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-gold-bright">
              About
            </Link>
            <Link href="/contact" className="hover:text-gold-bright">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
