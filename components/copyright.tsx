import { cn } from "@/lib/utils";

export const Copyright = ({ className }: { className?: string }) => (
  <p className={cn("text-xs text-ink-subtle", className)}>
    © {new Date().getFullYear()} MeetUpIn. All rights reserved.
  </p>
);
