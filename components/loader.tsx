import { cn } from "@/lib/utils";

export const Loader = ({ className, dark = false }: { className?: string; dark?: boolean }) => {
  return (
    <div
      className={cn(
        "flex-center h-screen w-full",
        dark ? "bg-call-bg" : "bg-white",
        className
      )}
      role="status"
      aria-label="Loading"
    >
      <span
        className={cn(
          "size-10 animate-spin rounded-full border-4 border-t-primary",
          dark ? "border-white/15 border-t-[#8AB4F8]" : "border-primary-soft"
        )}
      />
    </div>
  );
};
