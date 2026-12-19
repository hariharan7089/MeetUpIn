import Image from "next/image";

import { cn } from "@/lib/utils";

/*
 * MeetUpIn brand mark — an original design (© MeetUpIn, all rights reserved).
 * Source artwork: public/brand/logo-mark.svg
 */

type LogoProps = {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  size?: number;
  /** white wordmark for dark/coloured backgrounds */
  inverted?: boolean;
};

export const LogoMark = ({ size = 36, className }: { size?: number; className?: string }) => (
  <Image
    src="/brand/logo-mark.svg"
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    priority
    className={cn("shrink-0 drop-shadow-[0_4px_10px_rgba(26,115,232,0.35)]", className)}
  />
);

export const Logo = ({
  className,
  showText = true,
  textClassName,
  size = 36,
  inverted = false,
}: LogoProps) => (
  <span className={cn("flex items-center gap-2.5", className)}>
    <LogoMark size={size} />
    {showText && (
      <span
        className={cn(
          "text-[22px] font-semibold tracking-tight",
          inverted ? "text-white" : "text-ink",
          textClassName
        )}
      >
        MeetUp
        <span className={inverted ? "text-white/80" : "text-gradient"}>In</span>
      </span>
    )}
  </span>
);
