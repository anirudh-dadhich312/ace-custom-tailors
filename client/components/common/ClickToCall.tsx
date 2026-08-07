import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

// Site-wide click-to-call. Fixed bottom-left so it never overlaps the Tawk chat
// widget (bottom-right). Prominent on mobile (round tap target), expands to show
// the number on larger screens.
export default function ClickToCall() {
  const tel = BUSINESS_INFO.phone.replace(/[^\d+]/g, "");
  return (
    <a
      href={`tel:${tel}`}
      aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phone}`}
      className="group fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-[#9B8538] px-4 py-3 text-white shadow-lg ring-1 ring-black/10 transition-all hover:bg-[#85722d] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#9B8538] focus:ring-offset-2"
    >
      <Phone size={20} className="shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline">
        {BUSINESS_INFO.phone}
      </span>
    </a>
  );
}
