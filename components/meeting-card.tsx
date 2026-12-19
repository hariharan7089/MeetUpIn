"use client";

import { Copy, type LucideIcon, Play, Video } from "lucide-react";
import Image from "next/image";

import { useToast } from "@/components/ui/use-toast";
import { avatarImages } from "@/constants";

type MeetingCardProps = {
  title: string;
  date: string;
  icon: LucideIcon;
  isPreviousMeeting?: boolean;
  isRecording?: boolean;
  buttonText?: string;
  handleClick: () => void;
  link: string;
};

export const MeetingCard = ({
  icon: Icon,
  title,
  date,
  isPreviousMeeting,
  isRecording,
  handleClick,
  link,
  buttonText,
}: MeetingCardProps) => {
  const { toast } = useToast();

  return (
    <article className="flex w-full flex-col justify-between gap-6 rounded-2xl border border-white/70 bg-white/80 p-5 shadow-[0_2px_12px_-4px_rgba(60,64,67,0.15)] backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(26,115,232,0.25)]">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="truncate text-base font-medium text-ink">{title}</h3>
          <p className="text-sm text-ink-muted">{date}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex -space-x-2 max-sm:hidden">
          {avatarImages.slice(0, 4).map((img) => (
            <Image
              key={img}
              src={img}
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full object-cover ring-2 ring-white"
            />
          ))}
          <span className="flex size-8 items-center justify-center rounded-full bg-surface-3 text-xs font-medium text-ink-muted ring-2 ring-white">
            +5
          </span>
        </div>

        {!isPreviousMeeting && (
          <div className="flex gap-2">
            <button
              type="button"
              className="btn-text h-9 px-3"
              onClick={() => {
                navigator.clipboard.writeText(link);
                toast({ title: "Link copied to clipboard." });
              }}
            >
              <Copy className="size-4" />
              Copy link
            </button>
            <button type="button" onClick={handleClick} className="btn-primary h-9 px-5">
              {isRecording ? <Play className="size-4" /> : <Video className="size-4" />}
              {buttonText}
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
