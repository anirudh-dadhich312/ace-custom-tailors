"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  MessageSquareText,
  BadgePercent,
  type LucideIcon,
} from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

// Offline fallback cache.
const PREFS_KEY = "ace_prefs_v1";

type Prefs = {
  emailNotifications: boolean;
  smsNotifications: boolean;
  promotions: boolean;
};

export default function PreferencesSection() {
  const { token } = useAuth();
  const [preferences, setPreferences] = useState<Prefs>({
    emailNotifications: true,
    smsNotifications: true,
    promotions: true,
  });
  const [prefError, setPrefError] = useState("");

  // Load preferences from the server; fall back to the local cache.
  useEffect(() => {
    let active = true;
    async function load() {
      const me = token ? await getMe(token) : null;
      const p = me?.preferences;
      if (p && typeof p === "object" && active) {
        setPreferences((prev) => ({
          emailNotifications: p.emailNotifications ?? prev.emailNotifications,
          smsNotifications: p.smsNotifications ?? prev.smsNotifications,
          promotions: p.promotions ?? prev.promotions,
        }));
        return;
      }
      try {
        const stored = localStorage.getItem(PREFS_KEY);
        if (stored && active)
          setPreferences((prev) => ({ ...prev, ...JSON.parse(stored) }));
      } catch {
        /* ignore */
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [token]);

  const toggle = async (key: keyof Prefs) => {
    setPrefError("");
    // Optimistic flip via functional update so rapid multi-key toggles don't
    // clobber each other. Capture the resulting prefs to persist.
    let nextPrefs: Prefs = preferences;
    setPreferences((prev) => {
      nextPrefs = { ...prev, [key]: !prev[key] };
      return nextPrefs;
    });
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(nextPrefs));
    } catch {
      /* ignore */
    }
    // Persist to the server; revert just THIS key on failure (functional update
    // preserves any other key the user flipped meanwhile). updateMe returns null
    // on failure (it doesn't throw), so check the result — a try/catch alone
    // would never fire and would silently show a failed save as successful.
    if (token) {
      const res = await updateMe(token, { preferences: nextPrefs });
      if (!res) {
        setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
        setPrefError("Couldn't update your preference. Please try again.");
      }
    }
  };

  return (
    <div>
      {/* Heading */}
      <h2 className="mb-3 px-4 font-roboto text-[20px] font-medium text-[#1F1F1F] sm:px-6 sm:text-[22px] lg:text-[24px]">
        Preferences
      </h2>

      {/* Card */}
      <section className="border border-[#DDDDDD] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <PreferenceItem
            icon={Mail}
            title="Email Notification"
            description="Receive updates about your orders and offers."
            enabled={preferences.emailNotifications}
            onToggle={() => toggle("emailNotifications")}
          />

          <PreferenceItem
            icon={MessageSquareText}
            title="SMS Notifications"
            description="Receive SMS about your orders and updates."
            enabled={preferences.smsNotifications}
            onToggle={() => toggle("smsNotifications")}
          />

          <PreferenceItem
            icon={BadgePercent}
            title="Offers & Promotions"
            description="Receive exclusive offers and promotions."
            enabled={preferences.promotions}
            onToggle={() => toggle("promotions")}
          />
        </div>
        {prefError && (
          <p className="px-5 py-3 text-sm text-red-600 sm:px-6">{prefError}</p>
        )}
      </section>
    </div>
  );
}

type PreferenceItemProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
};

function PreferenceItem({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
}: PreferenceItemProps) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        border-b
        border-[#E7E7E7]
        px-5
        py-5
        last:border-b-0

        sm:px-6
        lg:border-b-0
        lg:border-r
        lg:last:border-r-0
        lg:px-7
      "
    >
      {/* Icon */}
      <div
        className="
          flex
          h-[48px]
          w-[48px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#F2EEDC]

          md:h-[55px]
          md:w-[55px]
        "
      >
        <Icon
          size={24}
          strokeWidth={1.8}
          className="text-[#9B8538] md:h-7 md:w-7"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between  h-full">
        <h3 className="font-roboto text-[15px] font-medium text-[#2B2B2B] md:text-[16px]">
          {title}
        </h3>

        <p className="mt-1 text-[12px] leading-[18px] text-[#9B9B9B] md:text-[13px]">
          {description}
        </p>

        <div className="mt-3">
          <ToggleSwitch enabled={enabled} onChange={onToggle} />
        </div>
      </div>
    </div>
  );
}
