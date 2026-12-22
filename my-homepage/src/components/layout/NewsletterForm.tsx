"use client";

import { useState, type FormEvent } from "react";
import { subscribeToNewsletter } from "@/services/newsletter";

export function NewsletterForm() {
  const [joined, setJoined] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");
    await subscribeToNewsletter(email);
    setJoined(true);
  };

  if (joined) {
    return (
      <p role="status" className="text-[15px] leading-6 text-white/85">
        Thanks for joining. You are on the list.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email"
        className="h-[46px] w-0 min-w-0 flex-1 rounded-full border border-white/25 bg-white/10 px-[18px] text-[15px] text-white placeholder:text-white/50 focus:border-gold-300 focus:outline-none sm:w-[140px] sm:flex-none"
      />
      <button
        type="submit"
        className="h-[54px] shrink-0 rounded-full bg-gold-600 px-8 text-[13px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-gold-500"
      >
        Join
      </button>
    </form>
  );
}
