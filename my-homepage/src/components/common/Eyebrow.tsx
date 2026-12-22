import { cn } from "@/utils";

interface EyebrowProps {
  children: string;
  className?: string;
}

/** Small uppercase section label with a leading gold dash. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn("flex items-center gap-3 text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-600", className)}>
      <span aria-hidden className="h-px w-7 bg-gold-600" />
      {children}
    </p>
  );
}
