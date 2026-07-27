"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  MessageSquareText,
  BadgePercent,
  type LucideIcon,
} from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

const PREFS_KEY = "ace_prefs_v1";

export default function PreferencesSection() {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: true,
    promotions: true,
  });

  // Load saved preferences.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(PREFS_KEY);
      if (stored) setPreferences((p) => ({ ...p, ...JSON.parse(stored) }));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => {
      const nextPrefs = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(nextPrefs));
      } catch {
        /* ignore */
      }
      return nextPrefs;
    });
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
