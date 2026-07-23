import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function AccountBanner() {
  return (
    <section className="overflow-hidden border border-[#E8E4DD] bg-white">
      <div className="grid items-center lg:grid-cols-[48%_52%]">
        {/* Left Content */}
        <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-12">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-3 text-[14px] text-[#555555]">
            <Link
              href="/"
              className="transition-colors hover:text-[#9B8538]"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <Link
              href="/my-account/profile"
              className="transition-colors hover:text-[#9B8538]"
            >
              My Account
            </Link>

            <ChevronRight size={15} />

            <span className="text-[#1A1A1A]">
              Profile
            </span>
          </nav>

          {/* Heading */}
          <h1 className="font-bebas text-[52px] uppercase leading-none text-[#1B1B1B]">
            My Profile
          </h1>

          {/* Subtitle */}
          <p className="mt-3 max-w-[420px] font-roboto text-[18px] leading-8 text-[#4F4F4F]">
            Manage your personal information and preferences.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative hidden h-[260px] lg:block">
          <Image
            src="/images/my-account/profile-banner.png"
            alt="Ace Custom Tailors"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}