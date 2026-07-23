interface SidebarItemProps {
  number: number;
  title: string;
  active?: boolean;
  onClick?: () => void;
}

export default function SidebarItem({
  number,
  title,
  active = false,
  onClick,
}: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex
        h-[58px]
        w-full
        items-center
        gap-3
        border-b
        border-[#D6D2C5]
        px-5
        transition-colors
        ${
          active
            ? "bg-[#8D7A2B] text-white"
            : "bg-[#F5F2E8] text-[#171717] hover:bg-[#EEE9D9]"
        }
      `}
    >
      <div
        className={`
          flex
          h-7
          w-7
          items-center
          justify-center
          rounded-full
          text-[13px]
          font-semibold
          ${
            active
              ? "bg-white text-[#8D7A2B]"
              : "bg-[#E7E4DC] text-[#171717]"
          }
        `}
      >
        {String(number).padStart(2, "0")}
      </div>

      <span className="font-roboto text-[15px] font-medium">
        {title}
      </span>
    </button>
  );
}