"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getMe } from "@/lib/strapi";

// Same keys as MeasurementsSection so a saved profile renders consistently
// across the profile page and this dashboard summary.
const FIELDS = [
  { key: "chest", label: "Chest", unit: "in" },
  { key: "waist", label: "Waist", unit: "in" },
  { key: "shoulders", label: "Shoulder", unit: "in" },
  { key: "sleeveLength", label: "Sleeve Length", unit: "in" },
  { key: "neck", label: "Neck", unit: "in" },
  { key: "hips", label: "Hip", unit: "in" },
  { key: "inseam", label: "Inseam", unit: "in" },
] as const;

type Key = (typeof FIELDS)[number]["key"];
type Measurements = Partial<Record<Key, string>>;

// TODO: remove once this page is gated behind real auth again — only shown
// when there's no logged-in session, so the design can be reviewed while
// /my-account is public for testing.
const DUMMY_MEASUREMENTS: Measurements = {
  chest: "40",
  waist: "34",
  shoulders: "18",
  sleeveLength: "25",
  neck: "15.5",
  hips: "34",
  inseam: "25",
};
const DUMMY_UPDATED_AT = "12 Aug 2026";

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export default function MeasurementsSummary() {
  const { token } = useAuth();
  const [values, setValues] = useState<Measurements>({});
  const [updatedAt, setUpdatedAt] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    getMe(token).then((me) => {
      if (!active || !me) return;
      if (me.measurements && typeof me.measurements === "object") {
        setValues(me.measurements as Measurements);
      }
      const raw = (me as unknown as { updatedAt?: string })?.updatedAt;
      if (raw) setUpdatedAt(formatDate(raw));
    });
    return () => {
      active = false;
    };
  }, [token]);

  const isGuest = !token;
  const displayValues = isGuest ? DUMMY_MEASUREMENTS : values;
  const displayUpdatedAt = isGuest ? DUMMY_UPDATED_AT : updatedAt;

  const saved = FIELDS.filter((f) => displayValues[f.key]);
  const half = Math.ceil(saved.length / 2);
  const columns = [saved.slice(0, half), saved.slice(half)];

  return (
    <div className="flex-1 border border-[#E6E6E6] bg-white p-6">
      <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E]">
        Measurements Summary
      </h2>

      {saved.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-10 text-center">
          <p className="text-sm text-neutral-500">
            No measurements saved yet. Add them once and we&rsquo;ll use them for your
            custom orders and fittings.
          </p>
          <Link
            href="/my-account/profile#measurements"
            className="mt-4 border border-[#9B8538] px-5 py-2 text-sm font-medium text-[#9B8538] transition hover:bg-[#9B8538] hover:text-white"
          >
            Add Measurements
          </Link>
        </div>
      ) : (
        <div className="mt-5 flex items-start gap-6">
          {/* Placeholder illustration — swap for a real jacket diagram asset. */}
          <div className="relative hidden h-[110px] w-[90px] shrink-0 overflow-hidden rounded  sm:block">
            <Image src="/images/measurement.png" alt="" fill className="object-contain" />
          </div>

          <div className="grid flex-1 grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {columns.map((col, i) => (
              <dl key={i} className="space-y-3">
                {col.map((f) => (
                  <div key={f.key} className="flex justify-between text-sm">
                    <dt className="text-[#8B8B8B]">{f.label}</dt>
                    <dd className="font-medium text-[#2B2B2B]">
                      {displayValues[f.key]}
                      {f.unit === "in" ? "″" : ` ${f.unit}`}
                    </dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </div>
      )}

      {saved.length > 0 && displayUpdatedAt && (
        <p className="mt-5 text-xs text-[#9B9B9B]">Last update : {displayUpdatedAt}</p>
      )}
    </div>
  );
}
