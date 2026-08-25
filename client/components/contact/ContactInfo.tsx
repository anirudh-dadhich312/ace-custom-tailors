"use client";

import {
  Mail,
  Phone,
  MapPin,
 

} from "lucide-react";

import {
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import { CONTACT_INFO } from "./contact-data";
import { useEffect, useState } from "react";
import { getContactInfo, type ContactInfo as CmsContactInfo } from "@/lib/strapi";

const iconMap = {
  mail: Mail,
  phone: Phone,
  map: MapPin,
};

// Platforms we can link, mapped to their CMS field + icon.
const SOCIAL_PLATFORMS = [
  { key: "linkedin", icon: FaLinkedinIn },
  { key: "twitter", icon: FaTwitter },
  { key: "instagram", icon: FaInstagram },
  { key: "facebook", icon: FaFacebookF },
] as const;

export default function ContactInfo() {
  const [contact, setContact] = useState<CmsContactInfo | null>(null);
  useEffect(() => {
    getContactInfo().then(setContact);
  }, []);
  const socials = SOCIAL_PLATFORMS.map((p) => ({
    ...p,
    href: (contact?.[p.key as keyof CmsContactInfo] as string) || "",
  })).filter((s) => s.href);

  // Merge CMS contact details over the static defaults.
  const cmsAddress = contact
    ? [contact.addressLine, contact.city, contact.state, contact.postalCode]
        .filter(Boolean)
        .join(", ")
    : "";
  const contactItems = CONTACT_INFO.map((item) => {
    if (item.icon === "mail")
      return { ...item, value: contact?.email || item.value };
    if (item.icon === "phone")
      return { ...item, value: contact?.phone || item.value };
    if (item.icon === "map")
      return { ...item, value: cmsAddress || item.value };
    return item;
  });

  return (
    <div className="w-full max-w-[500px] pt-2 sm:pt-4 lg:pt-5">
      {/* Heading */}
      <h2 className="font-roboto text-[24px] font-bold leading-[30px] text-[#171412] sm:text-[26px] sm:leading-[32px] lg:text-[28px] lg:leading-[34px]">
        Need more information ?
      </h2>

      <h3 className="font-roboto text-[24px] font-bold leading-[30px] text-[#171412] sm:text-[26px] sm:leading-[32px] lg:text-[28px] lg:leading-[34px]">
        Get in touch with us
      </h3>

      <p className="mt-3 max-w-full font-roboto text-[15px] leading-7 text-[#5E5E5E] sm:text-[16px] lg:mt-4 lg:text-[18px] lg:leading-[26px]">
        A connected set of services designed to turn strategy into scale
      </p>

      {/* Contact */}
      <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8 lg:mt-14 lg:space-y-9">
        {contactItems.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];

          return (
            <div
              key={item.title}
              className="flex items-center gap-3 sm:gap-4"
            >
              {/* Icon */}
              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#F5F2E9] sm:h-[58px] sm:w-[58px] lg:h-[62px] lg:w-[62px]">
                <Icon
                  size={22}
                  strokeWidth={1.8}
                  className="text-[#9A843A] sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                />
              </div>

              {/* Text */}
              <div>
                <h4 className="font-roboto text-[20px] font-semibold leading-none text-[#2C2C2C] sm:text-[22px] lg:text-[24px]">
                  {item.title}
                </h4>

                {item.icon === "mail" ? (
                  <a
                    href={`mailto:${item.value}`}
                    className="mt-1 block font-roboto text-[15px] leading-6 text-[#8D8D8D] transition-colors hover:text-[#9A843A] sm:text-[16px] lg:mt-[6px] lg:text-[18px] lg:leading-[22px]"
                  >
                    {item.value}
                  </a>
                ) : item.icon === "phone" ? (
                  <a
                    href={`tel:${item.value.replace(/[^\d+]/g, "")}`}
                    className="mt-1 block font-roboto text-[15px] leading-6 text-[#8D8D8D] transition-colors hover:text-[#9A843A] sm:text-[16px] lg:mt-[6px] lg:text-[18px] lg:leading-[22px]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 font-roboto text-[15px] leading-6 text-[#8D8D8D] sm:text-[16px] lg:mt-[6px] lg:text-[18px] lg:leading-[22px]">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Social — only shown when the CMS has at least one real link */}
      {socials.length > 0 && (
        <div className="mt-10 sm:mt-12 lg:mt-16">
          <h4 className="font-roboto text-[20px] font-semibold text-[#2C2C2C] sm:text-[22px] lg:text-[24px]">
            Follow Us On:
          </h4>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            {socials.map(({ key, href, icon: Icon }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={key}
                className="
                  flex
                  h-[44px]
                  w-[44px]
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#9A843A]
                  text-[#9A843A]
                  transition-all
                  duration-300
                  hover:bg-[#9A843A]
                  hover:text-white
                  sm:h-[48px]
                  sm:w-[48px]
                  lg:h-[50px]
                  lg:w-[50px]
                "
              >
                <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}