import { SITE } from "@/constants";

export function AnnouncementBar() {
  return (
    <div className="flex min-h-12 items-center justify-center bg-ink px-4 py-3 lg:h-16">
      <p className="text-center text-[10px] font-semibold uppercase leading-4 tracking-[0.16em] text-white/90 sm:text-xs lg:text-base">
        {SITE.announcement}
      </p>
    </div>
  );
}
