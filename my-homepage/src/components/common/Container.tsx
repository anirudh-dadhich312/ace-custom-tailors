import type { ReactNode } from "react";
import { cn } from "@/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Page-width wrapper matching the 1440px Figma frame with 80px side padding on desktop. */
export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20", className)}>{children}</div>;
}
