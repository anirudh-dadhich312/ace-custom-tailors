"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { Calendar, ChevronDown, Pencil } from "lucide-react";
import PhoneInputLib from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  altPhone: string;
  phone: string;
  dob: string;
  gender: string;
  preferredContact: string;
};

// Kept as an offline fallback if the backend is unreachable.
const PROFILE_KEY = "ace_profile_v1";

export default function PersonalInformation() {
  const { user, token } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: useMemo(
      () => ({
        firstName: user?.username || "",
        lastName: "",
        email: user?.email || "",
        altPhone: "",
        phone: "",
        dob: "",
        gender: "",
        preferredContact: "",
      }),
      [user]
    ),
  });

  // Load the profile from the server (cross-device); fall back to the last
  // locally-cached copy if the backend is unreachable.
  useEffect(() => {
    let active = true;
    const localFallback = () => {
      try {
        const stored = localStorage.getItem(PROFILE_KEY);
        return stored ? JSON.parse(stored) : {};
      } catch {
        return {};
      }
    };
    async function load() {
      const me = token ? await getMe(token) : null;
      const src = me ?? localFallback();
      if (!active) return;
      reset({
        firstName: src.firstName || user?.username || "",
        lastName: src.lastName || "",
        email: user?.email || src.email || "",
        altPhone: src.altPhone || "",
        phone: src.phone || "",
        dob: src.dateOfBirth || src.dob || "",
        gender: src.gender || "",
        preferredContact: src.preferredContact || "",
      });
    }
    load();
    return () => {
      active = false;
    };
  }, [user, token, reset]);

  const onSubmit = async (data: FormValues) => {
    setSaveError("");
    // Save to the server (cross-device) and cache locally as a fallback.
    if (token) {
      // Note: notification `preferences` are owned by PreferencesSection, so
      // we don't write that field here (avoids clobbering the toggles).
      // updateMe returns null on failure (it doesn't throw), so check the result.
      const result = await updateMe(token, {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        altPhone: data.altPhone || undefined,
        preferredContact: data.preferredContact || undefined,
        dateOfBirth: data.dob || undefined,
        gender: data.gender || undefined,
      });
      if (!result) {
        // Keep the form in edit mode so the user can retry; don't claim success.
        setSaveError("Couldn't save your changes. Please try again.");
        return;
      }
    }
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    setIsEditing(false);
  };

  const handleEditToggle = () => {
    if (isEditing) {
      void handleSubmit(onSubmit)();
      return;
    }

    setIsEditing(true);
  };

  return (
    <div>
      {/* Heading */}
<div className="mb-4 flex items-center justify-between px-4 sm:px-6">
  <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E] sm:text-[22px] lg:text-[24px]">
    Personal Information
  </h2>

  <button
    type="button"
    onClick={handleEditToggle}
    className="ml-auto flex items-center gap-1 text-[15px] font-medium text-[#222]"
  >
    {isEditing ? "Save" : saved ? "Saved ✓" : "Edit"}
    <Pencil
      size={13}
      className="text-[#9B8538]"
    />
  </button>
</div>

      {/* Card */}
      <section className="border border-[#E6E6E6] bg-white px-4 py-5 sm:px-6 sm:py-6">
        {" "}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-16">
            {" "}   
            <Input
              label="First Name*"
              placeholder="First name"
              register={register("firstName", {
                required: "First name is required",
              })}
              error={errors.firstName?.message}
              disabled={!isEditing}
            />
            {/* Last name is optional — a required last name previously blocked
                the whole form (incl. saving the phone) for single-name users. */}
            <Input
              label="Last Name"
              placeholder="Enter last name"
              register={register("lastName")}
              error={errors.lastName?.message}
              disabled={!isEditing}
            />
            {/* Email is shown for reference but not editable here (changing it
                needs re-verification) — not required so it can't block save. */}
            <Input
              label="Email Address"
              type="email"
              placeholder="acecustomtailors@yahoo.com"
              register={register("email")}
              error={errors.email?.message}
              disabled
            />
            <PhoneInput
              label="Alternative Phone (Optional)"
              placeholder="+1 (502) 555-0123"
              value={watch("altPhone") ?? ""}
              onChange={(v: string) =>
                setValue("altPhone", v, { shouldDirty: true })
              }
              disabled={!isEditing}
            />
            <PhoneInput
              label="Phone Number"
              placeholder="+1 (502) 555-0123"
              value={watch("phone") ?? ""}
              onChange={(v: string) =>
                setValue("phone", v, { shouldDirty: true })
              }
              disabled={!isEditing}
            />
            <SelectInput
              label="Gender"
              placeholder="Select Gender"
              register={register("gender")}
              options={["Male", "Female", "Other"]}
              disabled={!isEditing}
            />
            <DateInput
              label="Date of Birth"
              placeholder="DD/MM/YYYY"
              register={register("dob")}
              disabled={!isEditing}
            />
            <SelectInput
              label="Preferred Contact"
              placeholder="Select Contact"
              register={register("preferredContact")}
              options={["Email", "Phone"]}
              disabled={!isEditing}
            />
          </div>
          {saveError && (
            <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
              {saveError}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

type InputProps = {
  label: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  type?: string;
  disabled?: boolean;
  error?: string;
};

function Input({
  label,
  placeholder,
  register,
  type = "text",
  disabled = false,
  error,
}: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold text-[#363636] sm:text-[14px] lg:text-[15px]">
        {label}
      </label>

      <input
        {...register}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={error ? "true" : "false"}
        className={`
h-[42px]
w-full
border
px-3
text-[13px]
text-[#555]
outline-none
placeholder:text-[#B4B4B4]
disabled:cursor-not-allowed
disabled:bg-[#F7F7F7]
sm:h-[44px]
sm:text-[14px]
${error ? "border-red-500" : "border-[#DDDDDD]"}
`}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
type PhoneInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

function PhoneInput({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
}: PhoneInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold text-[#363636] sm:text-[14px] lg:text-[15px]">
        {label}
      </label>

      <PhoneInputLib
        country="us"
        enableSearch
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        searchPlaceholder="Search country..."

        inputStyle={{
          width: "100%",
          height: "44px",
          border: "1px solid #DDDDDD",
          borderRadius: "0px",
          fontSize: "14px",
          color: "#555",
          paddingLeft: "52px",
        }}

        buttonStyle={{
          border: "1px solid #DDDDDD",
          borderRight: "1px solid #E5E5E5",
          background: "#fff",
        }}

        dropdownStyle={{
          maxHeight: "300px",
          width: "320px",
        }}

        containerStyle={{
          width: "100%",
        }}
      />
    </div>
  );
}



type DateInputProps = {
  label: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  disabled?: boolean;
};

function DateInput({
  label,
  placeholder,
  register,
  disabled = false,
}: DateInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold text-[#363636] sm:text-[14px] lg:text-[15px]">
        {label}
      </label>

      <div className="relative">
        <Calendar
          size={16}
          strokeWidth={1.8}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A6A6]"
        />

        <input
          {...register}
          type="date"
          disabled={disabled}
          className="
            h-[42px]
            w-full
            border
            border-[#DDDDDD]
            bg-white
            pl-10
            pr-3
            text-[13px]
            text-[#555555]
            outline-none
            transition-colors
            focus:border-[#9B8538]
            sm:h-[44px]
            sm:text-[14px]
          "
        />
      </div>
    </div>
  );
}
type SelectInputProps = {
  label: string;
  placeholder: string;
  register: UseFormRegisterReturn;
  options: string[];
  disabled?: boolean;
};

function SelectInput({
  label,
  placeholder,
  register,
  options,
  disabled = false,
}: SelectInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold text-[#363636] sm:text-[14px] lg:text-[15px]">
        {label}
      </label>

      <div className="relative">
        <select
          defaultValue=""
          {...register}
          disabled={disabled}
          className="
h-[42px]
w-full
appearance-none
border
border-[#DDDDDD]
bg-white
px-3
text-[13px]
text-[#555]
outline-none
sm:h-[44px]
sm:text-[14px]
"
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#777]"
        />
      </div>
    </div>
  );
}
