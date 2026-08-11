"use client";

import { useState } from "react";
import Link from "next/link";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setMessage("");
    try {
      // Strapi users-permissions reset flow. Returns 200 even if the email is
      // unknown (to avoid leaking which emails exist), so we always show the
      // same confirmation.
      const res = await fetch(`${STRAPI_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      // Strapi returns 500 when no email provider is configured (the reset
      // email can't be sent). Rather than show a raw "Internal Server Error",
      // tell the user to contact us — the flow works once email is set up.
      if (res.status >= 500) {
        setStatus("error");
        setMessage(
          "Password reset by email isn't available yet. Please contact us and we'll help you reset your password.",
        );
        return;
      }
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json?.error?.message || "Request failed.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or contact us.",
      );
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center">
          <h1 className="font-serif text-4xl">Forgot Password</h1>
          <p className="mt-3 text-[#454343]">
            Enter your email and we&rsquo;ll send you a link to reset your
            password.
          </p>
        </div>

        {status === "sent" ? (
          <div className="mt-8 rounded-md bg-green-50 px-5 py-6 text-center text-green-700">
            <p className="font-medium">Check your email</p>
            <p className="mt-2 text-sm">
              If an account exists for <strong>{email}</strong>, you&rsquo;ll
              receive a reset link shortly. It can take a few minutes — remember
              to check your spam folder.
            </p>
            <p className="mt-3 text-xs text-green-800/80">
              Didn&rsquo;t get it? Email{" "}
              <a
                href="mailto:acecustomtailors@yahoo.com"
                className="font-semibold underline"
              >
                acecustomtailors@yahoo.com
              </a>{" "}
              or call us and we&rsquo;ll reset it for you.
            </p>
            <Link
              href="/sign-in"
              className="mt-5 inline-block text-sm font-semibold text-[#867739] hover:underline"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="reset-email"
                className="font-medium text-[#2C2C2C]"
              >
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="mt-2 h-12 w-full rounded-md border px-4 outline-none focus:border-black"
              />
            </div>

            {status === "error" && (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="h-12 w-full rounded-md bg-black font-bold text-white transition hover:bg-neutral-800 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send Reset Link"}
            </button>

            <p className="text-center text-sm">
              <Link href="/sign-in" className="text-[#867739] hover:underline">
                Back to Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
