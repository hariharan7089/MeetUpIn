"use client";

import {
  CallParticipantsList,
  CallingState,
  PaginatedGridLayout,
  useCall,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { Info, Users } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { useToast } from "@/components/ui/use-toast";
import { cn, getMeetingLink } from "@/lib/utils";

import { type CallLayoutType, CallControlsBar, DockButton } from "./call-controls";
import { useNow } from "./clock";
import { Loader } from "./loader";
import { SpotlightLayout } from "./spotlight-layout";

const CallLayout = ({ layout }: { layout: CallLayoutType }) => {
  switch (layout) {
    case "grid":
      return <PaginatedGridLayout />;
    case "speaker-right":
      return <SpotlightLayout sidebar="left" />;
    default:
      return <SpotlightLayout sidebar="right" />;
  }
};

export const MeetingRoom = () => {
  const call = useCall();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const now = useNow();
  const [showParticipants, setShowParticipants] = useState(false);
  const [layout, setLayout] = useState<CallLayoutType>("speaker-left");

  const { useCallCallingState, useParticipantCount, useCallCustomData, useIsCallRecordingInProgress } =
    useCallStateHooks();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const custom = useCallCustomData();
  const isRecording = useIsCallRecordingInProgress();

  const isPersonalRoom = !!searchParams.get("personal");

  if (callingState !== CallingState.JOINED) return <Loader dark />;

  const title = (custom?.description as string | undefined) || "Meeting";
  const inviteLink = getMeetingLink(call?.id ?? "", isPersonalRoom);

  return (
    <div className="call-surface relative flex h-[100dvh] w-full flex-col overflow-hidden text-white">
      {/* top bar */}
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 px-4 pr-16 sm:h-14 sm:px-6 lg:pr-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="truncate text-[15px] font-medium text-white/95">{title}</span>
          {isRecording && (
            <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#EA4335]/20 px-2.5 py-1 text-xs font-medium text-[#F28B82]">
              <span className="size-2 animate-pulse rounded-full bg-[#EA4335]" />
              REC
            </span>
          )}
        </div>
        {now && (
          <span className="shrink-0 text-sm tabular-nums text-white/70 max-lg:hidden">
            {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
          </span>
        )}
      </div>

      {/* stage */}
      <div className="flex min-h-0 flex-1 gap-3 px-2 sm:px-4">
        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex size-full min-h-0 max-w-[1400px] flex-col justify-center">
            <CallLayout layout={layout} />
          </div>
        </div>

        <div
          className={cn("hidden h-full pb-1", {
            "show-block max-md:fixed max-md:inset-x-2 max-md:bottom-20 max-md:top-14 max-md:z-40 max-md:max-w-none":
              showParticipants,
          })}
        >
          <CallParticipantsList onClose={() => setShowParticipants(false)} />
        </div>
      </div>

      {/* dock */}
      <div className="flex h-20 shrink-0 items-center justify-between gap-3 px-2 pb-[env(safe-area-inset-bottom)] sm:h-24 sm:px-6">
        <div className="hidden flex-1 lg:block" />

        <div className="mx-auto flex max-w-full items-center rounded-full border border-white/10 bg-white/[0.06] p-1.5 sm:p-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <CallControlsBar
            layout={layout}
            onLayoutChange={setLayout}
            inviteLink={inviteLink}
            isPersonalRoom={isPersonalRoom}
          />
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 max-lg:hidden">
          <DockButton
            label="Copy meeting details"
            className="bg-transparent hover:bg-white/10"
            onClick={() => {
              navigator.clipboard.writeText(inviteLink);
              toast({ title: "Meeting link copied." });
            }}
          >
            <Info className="size-5" />
          </DockButton>
          <DockButton
            label="Show everyone"
            tone={showParticipants ? "active" : "default"}
            className={cn(!showParticipants && "bg-transparent hover:bg-white/10")}
            onClick={() => setShowParticipants((prev) => !prev)}
          >
            <Users className="size-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A8C7FA] px-1 text-[11px] font-semibold text-[#062E6F]">
              {participantCount}
            </span>
          </DockButton>
        </div>
      </div>

      {/* participants toggle on small screens */}
      <DockButton
        label="Show everyone"
        className="absolute right-2 top-0.5 bg-transparent sm:top-1 lg:hidden"
        onClick={() => setShowParticipants((prev) => !prev)}
      >
        <Users className="size-5" />
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A8C7FA] px-1 text-[11px] font-semibold text-[#062E6F]">
          {participantCount}
        </span>
      </DockButton>
    </div>
  );
};
