import { CheckCircle2, Loader2 } from "lucide-react";
import type { PropsWithChildren, ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type MeetingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  className?: string;
  handleClick?: () => void;
  buttonText?: string;
  buttonIcon?: ReactNode;
  isLoading?: boolean;
  success?: boolean;
};

export const MeetingModal = ({
  isOpen,
  onClose,
  title,
  description,
  className,
  children,
  handleClick,
  buttonText,
  buttonIcon,
  isLoading = false,
  success = false,
}: PropsWithChildren<MeetingModalProps>) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isLoading) onClose();
      }}
    >
      <DialogContent className="flex w-[calc(100%-2rem)] max-w-[480px] flex-col gap-6 rounded-3xl border-none bg-white p-6 text-ink shadow-raised sm:rounded-3xl sm:p-8">
        <div className="flex flex-col gap-2">
          {success && (
            <CheckCircle2 className="mb-2 size-10 text-success" strokeWidth={1.75} />
          )}

          <DialogTitle className={cn("text-2xl font-normal leading-8", className)}>
            {title}
          </DialogTitle>

          <DialogDescription
            className={cn("text-sm text-ink-muted", !description && "sr-only")}
          >
            {description || title}
          </DialogDescription>
        </div>

        {children}

        <div className="flex justify-end gap-2">
          <button type="button" className="btn-text" onClick={onClose} disabled={isLoading}>
            {success ? "Done" : "Cancel"}
          </button>
          <button
            type="button"
            className="btn-primary h-10"
            onClick={handleClick}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="size-4 animate-spin" /> : buttonIcon}
            {buttonText || "Continue"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
