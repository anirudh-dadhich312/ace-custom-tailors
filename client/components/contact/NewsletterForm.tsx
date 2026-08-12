"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

// Newsletter subscribe form (contact page "Subscribe for New Update" section).
// Previously a dead <form> with no handler. Submits to the working /api/contact
// endpoint as a "Newsletter" lead — the same path the site footer's newsletter
// uses — so subscribers land in Strapi + trigger the admin notification.
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          email,
          serviceInterest: "Newsletter",
          message: "Newsletter subscription from the contact page.",
          source: "newsletter-contact",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Could not subscribe.");
      }
      setStatus("done");
      setMessage("You're subscribed! Thanks for joining our list.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <div className="w-full max-w-[540px] lg:w-[537px]">
      <form
        onSubmit={onSubmit}
        className="flex overflow-hidden rounded-[4px] lg:h-[67px]"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Your Email Address"
          aria-label="Email address for newsletter"
          className="h-[56px] flex-1 border border-r-0 border-[#483B3B] bg-white px-5 font-roboto text-[14px] text-[#222] outline-none placeholder:text-[#A8A8A8] sm:h-[60px] sm:px-6 sm:text-[15px] lg:h-full"
        />

        <button
          type="submit"
          disabled={status === "sending"}
          aria-label="Subscribe to newsletter"
          className="flex h-[56px] w-[56px] items-center justify-center bg-[#867739] text-white transition-colors hover:bg-[#8A7936] disabled:opacity-60 sm:h-[60px] sm:w-[60px] lg:h-full lg:w-[59px]"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>

      {status === "done" && (
        <p className="mt-3 text-sm font-medium text-green-700">{message}</p>
      )}
      {status === "error" && (
        <p className="mt-3 text-sm font-medium text-red-600">{message}</p>
      )}
    </div>
  );
}
