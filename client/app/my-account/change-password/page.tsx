"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/layout/page";
import AccountSidebar from "@/components/my-account/AccountSidebar";
import { useAuth } from "@/context/AuthContext";
import { SlidersHorizontal, X, Eye, EyeOff } from "lucide-react";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

export default function ChangePasswordPage() {
  const { user, token, isAuthenticated, hydrated } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [show, setShow] = useState({
    current: false,
    next: false,
    confirm: false,
  });

  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/sign-in");
  }, [hydrated, isAuthenticated, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (next.length < 6) {
      setStatus("error");
      setMessage("New password must be at least 6 characters.");
      return;
    }
    if (next !== confirm) {
      setStatus("error");
      setMessage("New passwords do not match.");
      return;
    }
    setStatus("saving");
    try {
      const res = await fetch(`${STRAPI_URL}/api/auth/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          currentPassword: current,
          password: next,
          passwordConfirmation: confirm,
        }),
      });
      // Guard the parse (matches the other auth handlers): a non-JSON body — a
      // 502/HTML error page, a cold-start gateway timeout, an empty 204 — must
      // not throw a SyntaxError before the status check and mask the real error.
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          (json as any)?.error?.message || "Could not change password.",
        );
      }
      setStatus("success");
      setMessage("Password updated successfully.");
      setCurrent("");
      setNext("");
      setConfirm("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputCls =
    "mt-1 w-full rounded-md border border-neutral-300 px-4 py-2.5 pr-11 text-sm outline-none focus:border-[#9B8538]";

  const toggleBtn = (field: "current" | "next" | "confirm") => (
    <button
      type="button"
      onClick={() => setShow((s) => ({ ...s, [field]: !s[field] }))}
      aria-label={show[field] ? "Hide password" : "Show password"}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
    >
      {show[field] ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  return (
    <main className="bg-[#F8F8F8] py-10">
      <PageShell>
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-md border bg-white px-4 py-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            My Account
          </button>
        </div>

        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />
            <div className="fixed left-0 top-0 z-50 h-full w-[300px] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="text-lg font-semibold">My Account</h2>
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X />
                </button>
              </div>
              <div className="p-5">
                <AccountSidebar />
              </div>
            </div>
          </>
        )}

        <div className="mt-2 flex flex-col gap-6 lg:flex-row">
          <aside className="hidden w-[250px] shrink-0 lg:block">
            <AccountSidebar />
          </aside>

          <div className="flex-1">
            <div className="max-w-xl border border-[#E6E6E6] bg-white p-6">
              <h1 className="font-roboto text-[24px] font-medium text-[#1E1E1E]">
                Change Password
              </h1>

              <form onSubmit={onSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={show.current ? "text" : "password"}
                      required
                      value={current}
                      onChange={(e) => setCurrent(e.target.value)}
                      className={inputCls}
                    />
                    {toggleBtn("current")}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={show.next ? "text" : "password"}
                      required
                      value={next}
                      onChange={(e) => setNext(e.target.value)}
                      className={inputCls}
                    />
                    {toggleBtn("next")}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={show.confirm ? "text" : "password"}
                      required
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      className={inputCls}
                    />
                    {toggleBtn("confirm")}
                  </div>
                </div>

                {message && (
                  <p
                    className={`rounded-md px-4 py-3 text-sm ${
                      status === "success"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "saving"}
                  className="rounded-md bg-[#8A7A2A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#76671F] disabled:opacity-60"
                >
                  {status === "saving" ? "Updating…" : "Update Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </PageShell>
    </main>
  );
}
