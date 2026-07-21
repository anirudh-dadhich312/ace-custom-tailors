type Props = {
  enabled: boolean;
  onChange: () => void;
};

export default function ToggleSwitch({
  enabled,
  onChange,
}: Props) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`
        relative
        h-[18px]
        w-[42px]
        rounded-full
        transition-all
        ${enabled ? "bg-[#9B8538]" : "bg-[#CFCFCF]"}
      `}
    >
      <span
        className={`
          absolute
          top-[2px]
          h-[14px]
          w-[14px]
          rounded-full
          bg-white
          transition-all
          ${enabled ? "left-[24px]" : "left-[2px]"}
        `}
      />
    </button>
  );
}