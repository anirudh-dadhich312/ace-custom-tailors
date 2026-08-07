"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

// The page the password-reset email links to: /reset-password?code=<token>.
// Submits the new password + code to Strapi's reset endpoint.
function ResetPasswordInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const code = searchParams.get("code") ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    if (!code) {
      setStatus("error");
      setMessage(
        "This reset link is invalid or has expired. Please request a new one.",
      );
      return;
    }
    if (password.length < 6) {
      setStatus("error");
      setMessage("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${STRAPI_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          password,
          passwordConfirmation: confirm,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data?.error?.message ||
            "Could not reset your password. The link may have expired.",
        );
      }
      setStatus("done");
      // Send them to sign-in after a moment.
      setTimeout(() => router.push("/sign-in"), 2500);
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  }

  const inputWrap = "relative mt-2";
  const input =
    "h-12 w-full rounded-md border px-4 pr-11 outline-none focus:border-black";

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center">
          <h1 className="font-serif text-4xl">Reset Password</h1>
          <p className="mt-3 text-[#454343]">
            Choose a new password for your account.
          </p>
        </div>

        {status === "done" ? (
          <div className="mt-8 rounded-md bg-green-50 px-5 py-6 text-center text-green-700">
            <p className="font-medium">Password updated</p>
            <p className="mt-2 text-sm">
              You can now sign in with your new password. Redirecting…
            </p>
            <Link
              href="/sign-in"
              className="mt-5 inline-block text-sm font-semibold text-[#867739] hover:underline"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label className="font-medium text-[#2C2C2C]">New Password</label>
              <div className={inputWrap}>
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className={input}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="font-medium text-[#2C2C2C]">
                Confirm Password
              </label>
              <div className={inputWrap}>
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter your new password"
                  className={input}
                />
              </div>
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
              {status === "sending" ? "Updating…" : "Update Password"}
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordInner />
    </Suspense>
  );
}
