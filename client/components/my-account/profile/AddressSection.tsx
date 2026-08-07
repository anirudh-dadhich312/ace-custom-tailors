"use client";

import { useEffect, useState } from "react";
import { MapPin, Pencil, Plus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

type Address = {
  name: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
};

const emptyAddress: Address = {
  name: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  phone: "",
};

// Offline fallback cache.
const ADDRESS_KEY = "ace_address_v1";

export default function AddressSection() {
  const { token } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [fieldError, setFieldError] = useState("");

  // Load the saved address from the server (first entry of the addresses
  // array); fall back to the local cache when offline.
  useEffect(() => {
    let active = true;
    async function load() {
      const me = token ? await getMe(token) : null;
      const first =
        Array.isArray(me?.addresses) && me!.addresses.length > 0
          ? me!.addresses[0]
          : null;
      if (first) {
        if (active) setAddress({ ...emptyAddress, ...first });
        return;
      }
      try {
        const stored = localStorage.getItem(ADDRESS_KEY);
        if (stored && active) setAddress({ ...emptyAddress, ...JSON.parse(stored) });
      } catch {
        /* ignore */
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [token]);

  const handleChange = (field: keyof Address, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaveError("");
    setFieldError("");

    // Minimal required-field validation.
    if (!address.name.trim() || !address.line1.trim() || !address.city.trim() || !address.postalCode.trim()) {
      setFieldError("Please fill in name, address line 1, city and postal code.");
      return;
    }
    if (address.phone && !/^\+?[0-9]{7,15}$/.test(address.phone)) {
      setFieldError("Enter a valid phone number (digits only).");
      return;
    }

    setSaving(true);
    // Persist as the first (primary) address on the user; cache locally too.
    // updateMe returns null on failure (no throw), so check the result.
    if (token) {
      const result = await updateMe(token, { addresses: [address] });
      if (!result) {
        setSaveError("Couldn't save your address. Please try again.");
        setSaving(false);
        return;
      }
    }
    try {
      localStorage.setItem(ADDRESS_KEY, JSON.stringify(address));
    } catch {
      /* ignore */
    }
    setSaving(false);
    setIsEditing(false);
    setShowNewAddressForm(false);
  };

  return (
    <div>
    <div className="mb-4 flex items-center justify-between px-4 sm:px-6">
  <h2 className="font-roboto text-[20px] font-medium text-[#1E1E1E] sm:text-[22px] lg:text-[24px]">
    {showNewAddressForm ? "Add New Address" : "Default Address"}
  </h2>

  <button
    type="button"
    onClick={() => {
      if (isEditing || showNewAddressForm) {
        handleSave();
        return;
      }
      setIsEditing(true);
    }}
    disabled={saving}
    className="ml-auto flex shrink-0 items-center gap-1 text-[14px] font-medium text-[#222] disabled:opacity-60 sm:text-[15px]"
  >
    {isEditing || showNewAddressForm ? (saving ? "Saving…" : "Save") : "Edit"}
    <Pencil
      size={13}
      className="text-[#9B8538]"
    />
  </button>
</div>

      <section className="border border-[#DDDDDD] bg-white px-6 py-5 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
        {!showNewAddressForm && !isEditing ? (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3">
              <MapPin
                size={22}
                strokeWidth={1.7}
                className="mt-1 text-[#9B8538]"
              />

              <div>
                <h3 className="font-roboto text-[22px] font-medium text-[#2B2B2B]">
                  {address.name}
                </h3>

                <div className="mt-1 space-y-[2px] text-[14px] leading-6 text-[#8B8B8B]">
                  <p>{address.line1}</p>
                  <p>{address.line2}</p>
                  <p>
                    {address.city}, {address.state} - {address.postalCode}
                  </p>
                  <p>{address.country}</p>
                  <p>{address.phone}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowNewAddressForm(true);
                setIsEditing(true);
              }}
              className="flex h-[38px] items-center gap-2 border border-[#9B8538] px-5 text-[14px] font-medium text-[#9B8538] transition hover:bg-[#9B8538] hover:text-white"
            >
              <Plus size={15} />
              Add new address
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-[#363636]">
                Full name
                <input
                  value={address.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636]">
                Phone number
                <input
                  value={address.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636] md:col-span-2">
                Address line 1
                <input
                  value={address.line1}
                  onChange={(e) => handleChange("line1", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636] md:col-span-2">
                Address line 2
                <input
                  value={address.line2}
                  onChange={(e) => handleChange("line2", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636]">
                City
                <input
                  value={address.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636]">
                State
                <input
                  value={address.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636]">
                Postal code
                <input
                  value={address.postalCode}
                  onChange={(e) => handleChange("postalCode", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>

              <label className="text-sm font-medium text-[#363636]">
                Country
                <input
                  value={address.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                  className="mt-2 h-[42px] w-full border border-[#DDDDDD] px-3 text-sm outline-none"
                />
              </label>
            </div>
            {fieldError && (
              <p className="text-sm text-red-600">{fieldError}</p>
            )}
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