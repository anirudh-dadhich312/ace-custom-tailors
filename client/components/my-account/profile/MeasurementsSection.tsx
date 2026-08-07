"use client";

import { useEffect, useState } from "react";
import { Ruler, Pencil } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

// Field keys match the suit-builder measurements so a saved profile can pre-fill
// custom orders later.
const FIELDS = [
  { key: "chest", label: "Chest", unit: "in" },
  { key: "waist", label: "Waist", unit: "in" },
  { key: "hips", label: "Hips", unit: "in" },
  { key: "shoulders", label: "Shoulders", unit: "in" },
  { key: "sleeveLength", label: "Sleeve Length", unit: "in" },
  { key: "inseam", label: "Inseam", unit: "in" },
  { key: "neck", label: "Neck", unit: "in" },
  { key: "height", label: "Height", unit: "in" },
  { key: "weight", label: "Weight", unit: "lbs" },
] as const;

type Key = (typeof FIELDS)[number]["key"];
type Measurements = Partial<Record<Key, string>>;

const MEASURE_KEY = "ace_measurements_v1";

export default function MeasurementsSection() {
  const { token } = useAuth();
  const [values, setValues] = useState<Measurements>({});
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [fieldError, setFieldError] = useState("");

  // Load from the server (user.measurements) with an offline cache fallback.
  useEffect(() => {
    let active = true;
    async function load() {
      const me = token ? await getMe(token) : null;
      const src =
        me && me.measurements && typeof me.measurements === "object"
          ? (me.measurements as Measurements)
          : null;
      if (src) {
        if (active) setValues(src);
        return;
      }
      try {
        const stored = localStorage.getItem(MEASURE_KEY);
        if (stored && active) setValues(JSON.parse(stored));
      } catch {
        /* ignore */
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [token]);

  const handleChange = (key: Key, value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setSaveError("");
    setFieldError("");

    // Values are optional, but any provided must be a positive number.
    for (const f of FIELDS) {
      const v = values[f.key];
      if (v && v.trim() && !(Number(v) > 0)) {
        setFieldError(`Enter a valid number for ${f.label}.`);
        return;
      }
    }

    setSaving(true);
    // Drop empty fields before saving.
    const clean: Measurements = {};
    for (const f of FIELDS) {
      const v = values[f.key];
      if (v && v.trim()) clean[f.key] = v.trim();
    }

    // updateMe returns null on failure (no throw), so check the result.
    if (token) {
      const result = await updateMe(token, { measurements: clean });
      if (!result) {
        setSaveError("Couldn't save your measurements. Please try again.");
        setSaving(false);
        return;
      }
    }
    try {
      localStorage.setItem(MEASURE_KEY, JSON.stringify(clean));
    } catch {
      /* ignore */
    }
    setSaving(false);
    setIsEditing(false);
  };

  const hasAny = FIELDS.some((f) => values[f.key]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between px-4 sm:px-6">
        <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E] sm:text-[22px] lg:text-[24px]">
          Saved Measurements
        </h2>
        <button
          type="button"
          onClick={() => {
            if (isEditing) {
              handleSave();
              return;
            }
            setIsEditing(true);
          }}
          disabled={saving}
          className="ml-auto flex shrink-0 items-center gap-1 text-[14px] font-medium text-[#222] disabled:opacity-60 sm:text-[15px]"
        >
          {isEditing ? (saving ? "Saving…" : "Save") : "Edit"}
          <Pencil size={13} className="text-[#9B8538]" />
        </button>
      </div>

      <section className="border border-[#DDDDDD] bg-white px-6 py-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
        {!isEditing ? (
          hasAny ? (
            <div className="flex items-start gap-3">
              <Ruler size={22} strokeWidth={1.7} className="mt-1 text-[#9B8538]" />
              <dl className="grid flex-1 grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
                {FIELDS.filter((f) => values[f.key]).map((f) => (
                  <div key={f.key} className="flex justify-between text-sm">
                    <dt className="text-[#8B8B8B]">{f.label}</dt>
                    <dd className="font-medium text-[#2B2B2B]">
                      {values[f.key]} {f.unit}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <p className="text-sm text-[#8B8B8B]">
              No measurements saved yet. Add them once and we&rsquo;ll use them
              for your custom orders and fittings.
            </p>
          )
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {FIELDS.map((f) => (
                <label
                  key={f.key}
                  className="text-sm font-medium text-[#363636]"
                >
                  {f.label} ({f.unit})
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    inputMode="decimal"
                    value={values[f.key] ?? ""}
                    onChange={(e) => handleChange(f.key, e.target.value)}
                    className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none focus:border-[#9B8538]"
                  />
                </label>
              ))}
            </div>
            {fieldError && <p className="text-sm text-red-600">{fieldError}</p>}
            {saveError && (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                {saveError}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
