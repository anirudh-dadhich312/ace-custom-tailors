"use client";

import { useRef, useState } from "react";
import { Upload, X, ImageIcon } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

// "Send your suit as reference" — lets a customer attach a photo of a garment
// they want replicated for a made-to-measure order.
export default function SuitReferenceForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const input =
    "h-12 w-full rounded-md border border-neutral-300 px-4 text-sm outline-none focus:border-[#9B8538]";

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) {
      setPreview(null);
      setFileName(null);
      return;
    }
    setFileName(f.name);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }

  function clearFile() {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileName(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch("/api/suit-reference", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Could not submit your request.");
      }
      setStatus("success");
      setFeedback(json.message || "Thanks! We'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
      clearFile();
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  }

  return (
    <section className="bg-[#F7F7F7] py-16 lg:py-20">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-roboto text-sm font-semibold uppercase tracking-widest text-[#9B8538]">
            Made to Measure
          </p>
          <h2 className="mt-2 font-bebas text-3xl uppercase leading-none text-[#1A1A1A] sm:text-4xl">
            Send Your Suit as a Reference
          </h2>
          <p className="mt-4 font-roboto text-[15px] leading-7 text-[#6B6B6B]">
            Love a suit you already own or have seen? Upload a photo and our
            tailors will recreate the look, tailored to your exact measurements.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#2C2C2C]">
                Full Name*
              </label>
              <input name="name" required placeholder="Your name" className={input} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#2C2C2C]">
                Email*
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className={input}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-[#2C2C2C]">
                Phone
              </label>
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                maxLength={20}
                placeholder="Phone number"
                className={input}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-[#2C2C2C]">
                Notes
              </label>
              <textarea
                name="message"
                rows={3}
                placeholder="Tell us what you like about this suit — fit, fabric, occasion…"
                className="w-full rounded-md border border-neutral-300 p-3 text-sm outline-none focus:border-[#9B8538]"
              />
            </div>
          </div>

          {/* Photo upload */}
          <div className="mt-5">
            <label className="mb-1.5 block text-sm font-medium text-[#2C2C2C]">
              Reference Photo
            </label>
            {preview ? (
              <div className="relative inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Reference preview"
                  className="h-40 w-40 rounded-lg border border-neutral-200 object-cover"
                />
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove photo"
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1A1A1A] text-white"
                >
                  <X size={14} />
                </button>
                <p className="mt-2 max-w-[160px] truncate text-xs text-neutral-500">
                  {fileName}
                </p>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-neutral-300 px-6 py-8 text-center transition-colors hover:border-[#9B8538]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9B8538]/10">
                  <ImageIcon size={22} className="text-[#9B8538]" />
                </div>
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#9B8538]">
                  <Upload size={15} /> Upload a photo
                </span>
                <span className="text-xs text-neutral-400">
                  JPG, PNG or WebP · up to 8 MB
                </span>
                <input
                  ref={fileRef}
                  type="file"
                  name="referenceImage"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={onFileChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {status === "success" && (
            <p className="mt-4 rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">
              {feedback}
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 h-12 w-full rounded-md bg-[#9B8538] text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#85722d] disabled:opacity-60"
          >
            {status === "submitting" ? "Submitting…" : "Send My Reference"}
          </button>
        </form>
      </div>
    </section>
  );
}
