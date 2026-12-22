"use client";

import { useState, type FormEvent } from "react";
import { FITTING_SERVICES, FITTING_TIMES } from "@/constants";
import { submitFittingRequest } from "@/services/fitting";
import type { FittingRequest } from "@/types";
import { cn } from "@/utils";

const LABEL_CLASS = "text-[10px] font-medium uppercase leading-4 tracking-[0.16em] text-n-600";
const FIELD_CLASS =
  "h-[46px] w-full rounded-[4px] border border-n-300 bg-white px-4 text-sm text-ink placeholder:text-n-400 focus:border-gold-600 focus:outline-none";

type Status = "idle" | "submitting" | "done";

export function FittingForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const request: FittingRequest = {
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      date: String(data.get("date") ?? ""),
      time: String(data.get("time") ?? ""),
    };

    setStatus("submitting");
    await submitFittingRequest(request);
    setStatus("done");
  };

  return (
    <div className="w-full rounded-md bg-white p-6 shadow-[0_24px_60px_rgba(18,18,18,0.2)] sm:p-9 xl:max-w-[540px]">
      <div className="flex items-center justify-between">
        <p className="text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-600">Fitting slip</p>
        <p className="text-[11px] font-medium uppercase leading-4 tracking-[0.16em] text-n-600">No. 0001</p>
      </div>

      {status === "done" ? (
        <div role="status" className="mt-10 flex flex-col items-start gap-3 pb-6">
          <p className="font-display text-4xl font-semibold leading-none">Thank you.</p>
          <p className="text-sm leading-[22px] text-n-600">
            We have your request and will confirm your fitting time shortly.
          </p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-2 text-sm font-semibold text-gold-600 underline underline-offset-4">
            Book another fitting
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-[18px] flex flex-col gap-[18px]">
          <div className="grid gap-[14px] sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fitting-name" className={LABEL_CLASS}>Name</label>
              <input id="fitting-name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={FIELD_CLASS} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fitting-phone" className={LABEL_CLASS}>Phone</label>
              <input id="fitting-phone" name="phone" type="tel" autoComplete="tel" required placeholder="502-000-0000" className={FIELD_CLASS} />
            </div>
          </div>

          <fieldset className="flex flex-col gap-1.5">
            <legend className={cn(LABEL_CLASS, "mb-1.5")}>Service</legend>
            <div className="flex flex-wrap gap-2.5">
              {FITTING_SERVICES.map((service, index) => (
                <label key={service} className="cursor-pointer">
                  <input type="radio" name="service" value={service} defaultChecked={index === 0} className="peer sr-only" />
                  <span className="flex h-[38px] items-center rounded-full border border-n-300 px-[18px] text-[13px] font-medium transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-500">
                    {service}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-[14px] sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fitting-date" className={LABEL_CLASS}>Preferred date</label>
              <input id="fitting-date" name="date" type="date" required className={cn(FIELD_CLASS, "[&:invalid]:text-n-400")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fitting-time" className={LABEL_CLASS}>Time</label>
              <select id="fitting-time" name="time" defaultValue={FITTING_TIMES[0]} className={FIELD_CLASS}>
                {FITTING_TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-1 h-[54px] self-start rounded-full bg-ink px-[34px] text-[12.5px] font-semibold uppercase leading-4 tracking-[0.1em] text-white transition-colors hover:bg-gold-700 disabled:opacity-60"
          >
            Book my fitting →
          </button>
        </form>
      )}
    </div>
  );
}
