"use client";

import {
  OwnCapability,
  defaultReactions,
  useCall,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import {
  Check,
  ChevronUp,
  CircleDot,
  Copy,
  LayoutGrid,
  Mic,
  MicOff,
  MonitorUp,
  MoreVertical,
  PhoneOff,
  Smile,
  SwitchCamera,
  Video,
  VideoOff,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";

export type CallLayoutType = "grid" | "speaker-left" | "speaker-right";

export const LAYOUTS: { value: CallLayoutType; label: string }[] = [
  { value: "speaker-left", label: "Spotlight · sidebar right" },
  { value: "speaker-right", label: "Spotlight · sidebar left" },
  { value: "grid", label: "Tiled" },
];

const EMOJI: Record<string, string> = {
  ":like:": "👍",
  ":dislike:": "👎",
  ":heart:": "❤️",
  ":smile:": "😄",
  ":fireworks:": "🎉",
  ":raise-hand:": "✋",
};

const menuClass =
  "rounded-2xl border border-white/10 bg-[#2D2E31]/95 p-1.5 text-[#E8EAED] shadow-2xl backdrop-blur-xl";
const menuItemClass =
  "cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-sm focus:bg-white/10 focus:text-white";

type DockButtonProps = ComponentProps<"button"> & {
  tone?: "default" | "off" | "active";
  label: string;
};

export const DockButton = ({ tone = "default", label, className, children, ...props }: DockButtonProps) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    className={cn(
      "relative flex size-11 shrink-0 items-center justify-center rounded-full transition-all sm:size-12 duration-200 active:scale-95 disabled:opacity-40",
      tone === "default" && "bg-white/10 text-white hover:bg-white/20",
      tone === "off" && "bg-[#EA4335] text-white hover:bg-[#D33B2F]",
      tone === "active" && "bg-[#A8C7FA] text-[#062E6F] hover:bg-[#BFD5FB]",
      className
    )}
    {...props}
  >
    {children}
  </button>
);

const DeviceMenu = ({
  devices,
  selected,
  onSelect,
  label,
}: {
  devices: MediaDeviceInfo[];
  selected?: string;
  onSelect: (id: string) => void;
  label: string;
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger
      className="-ml-1 flex h-12 w-7 items-center justify-center rounded-r-full text-white/80 outline-none hover:text-white max-sm:hidden"
      aria-label={`Choose ${label.toLowerCase()}`}
    >
      <ChevronUp className="size-4" />
    </DropdownMenuTrigger>
    <DropdownMenuContent side="top" sideOffset={12} className={cn(menuClass, "w-72")}>
      <DropdownMenuLabel className="px-3 text-xs font-medium uppercase tracking-wide text-white/50">
        {label}
      </DropdownMenuLabel>
      {devices.length === 0 ? (
        <p className="px-3 py-2 text-sm text-white/60">No {label.toLowerCase()} found</p>
      ) : (
        devices.map((d, i) => (
          <DropdownMenuItem key={d.deviceId || i} className={menuItemClass} onClick={() => onSelect(d.deviceId)}>
            <Check className={cn("size-4 shrink-0 text-[#A8C7FA]", selected !== d.deviceId && "invisible")} />
            <span className="truncate">{d.label || `${label} ${i + 1}`}</span>
          </DropdownMenuItem>
        ))
      )}
    </DropdownMenuContent>
  </DropdownMenu>
);

const Group = ({ children, off }: { children: ReactNode; off?: boolean }) => (
  <div className={cn("flex items-center rounded-full transition-colors sm:pr-1", off ? "sm:bg-[#EA4335]/15" : "sm:bg-white/5")}>
    {children}
  </div>
);

type CallControlsBarProps = {
  layout: CallLayoutType;
  onLayoutChange: (layout: CallLayoutType) => void;
  inviteLink: string;
  isPersonalRoom: boolean;
};

export const CallControlsBar = ({ layout, onLayoutChange, inviteLink, isPersonalRoom }: CallControlsBarProps) => {
  const call = useCall();
  const router = useRouter();
  const { toast } = useToast();
  const {
    useMicrophoneState,
    useCameraState,
    useScreenShareState,
    useIsCallRecordingInProgress,
    useHasPermissions,
    useLocalParticipant,
  } = useCallStateHooks();

  const mic = useMicrophoneState();
  const cam = useCameraState();
  const screen = useScreenShareState();
  const isRecording = useIsCallRecordingInProgress();
  const canRecord = useHasPermissions(OwnCapability.START_RECORD_CALL, OwnCapability.STOP_RECORD_CALL);
  const canShare = useHasPermissions(OwnCapability.SCREENSHARE);
  const localParticipant = useLocalParticipant();

  if (!call) return null;

  const isOwner = !!localParticipant && localParticipant.userId === call.state.createdBy?.id;
  const isMicOff = mic.optimisticIsMute;
  const isCamOff = cam.optimisticIsMute;
  const isSharing = !screen.optimisticIsMute;
  // phones (iOS / Android browsers) can't share their screen
  const canPresentHere = typeof navigator !== "undefined" && !!navigator.mediaDevices?.getDisplayMedia;

  const run = async (action: () => Promise<unknown>, failMessage: string) => {
    try {
      await action();
    } catch (error) {
      const name = (error as Error)?.name;
      toast({
        title:
          name === "NotFoundError"
            ? `${failMessage}: no device found. Plug one in and try again.`
            : name === "NotAllowedError"
              ? `${failMessage}: permission blocked. Allow it in your browser's site settings.`
              : `${failMessage}.`,
        variant: "destructive",
      });
    }
  };

  const leave = async () => {
    await call.leave().catch(() => {});
    router.push("/");
  };

  const endForAll = async () => {
    await call.endCall().catch(() => {});
    router.push("/");
  };

  return (
    <div className="flex items-center gap-1.5 sm:gap-3">
      <Group off={isMicOff}>
        <DockButton
          tone={isMicOff ? "off" : "default"}
          label={isMicOff ? "Turn on microphone" : "Turn off microphone"}
          onClick={() => run(() => call.microphone.toggle(), "Couldn't turn on microphone")}
        >
          {isMicOff ? <MicOff className="size-5" /> : <Mic className="size-5" />}
        </DockButton>
        <DeviceMenu
          label="Microphone"
          devices={mic.devices}
          selected={mic.selectedDevice}
          onSelect={(id) => run(() => call.microphone.select(id), "Couldn't switch microphone")}
        />
      </Group>

      <Group off={isCamOff}>
        <DockButton
          tone={isCamOff ? "off" : "default"}
          label={isCamOff ? "Turn on camera" : "Turn off camera"}
          onClick={() => run(() => call.camera.toggle(), "Couldn't turn on camera")}
        >
          {isCamOff ? <VideoOff className="size-5" /> : <Video className="size-5" />}
        </DockButton>
        <DeviceMenu
          label="Camera"
          devices={cam.devices}
          selected={cam.selectedDevice}
          onSelect={(id) => run(() => call.camera.select(id), "Couldn't switch camera")}
        />
      </Group>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <DockButton label="Send a reaction" className="max-sm:hidden">
            <Smile className="size-5" />
          </DockButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" sideOffset={12} className={cn(menuClass, "flex gap-1 rounded-full p-1.5")}>
          {defaultReactions.map((reaction) => (
            <DropdownMenuItem
              key={reaction.emoji_code}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full p-0 text-2xl transition-transform hover:scale-125 focus:bg-white/10"
              onClick={() => call.sendReaction(reaction).catch(() => {})}
            >
              {EMOJI[reaction.emoji_code ?? ""] ?? "👍"}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {canShare && canPresentHere && (
        <DockButton
          tone={isSharing ? "active" : "default"}
          label={isSharing ? "Stop presenting" : "Present now"}
          className="max-sm:hidden"
          onClick={() => run(() => call.screenShare.toggle(), "Couldn't share your screen")}
        >
          <MonitorUp className="size-5" />
        </DockButton>
      )}

      {canRecord && (
        <DockButton
          tone={isRecording ? "off" : "default"}
          label={isRecording ? "Stop recording" : "Start recording"}
          className="max-md:hidden"
          onClick={() =>
            run(
              () => (isRecording ? call.stopRecording() : call.startRecording()),
              isRecording ? "Couldn't stop recording" : "Couldn't start recording"
            )
          }
        >
          <CircleDot className={cn("size-5", isRecording && "animate-pulse")} />
        </DockButton>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <DockButton label="More options">
            <MoreVertical className="size-5" />
          </DockButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" sideOffset={12} className={cn(menuClass, "w-64")}>
          <DropdownMenuLabel className="flex items-center gap-2 px-3 text-xs font-medium uppercase tracking-wide text-white/50">
            <LayoutGrid className="size-3.5" /> Layout
          </DropdownMenuLabel>
          {LAYOUTS.map((item) => (
            <DropdownMenuItem key={item.value} className={menuItemClass} onClick={() => onLayoutChange(item.value)}>
              <Check className={cn("size-4 text-[#A8C7FA]", layout !== item.value && "invisible")} />
              {item.label}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="my-1.5 bg-white/10" />
          <DropdownMenuItem
            className={menuItemClass}
            onClick={() => {
              navigator.clipboard.writeText(inviteLink);
              toast({ title: "Meeting link copied." });
            }}
          >
            <Copy className="size-4" /> Copy meeting link
          </DropdownMenuItem>
          {canShare && canPresentHere && (
            <DropdownMenuItem
              className={cn(menuItemClass, "sm:hidden")}
              onClick={() => run(() => call.screenShare.toggle(), "Couldn't share your screen")}
            >
              <MonitorUp className="size-4" /> {isSharing ? "Stop presenting" : "Present now"}
            </DropdownMenuItem>
          )}
          {cam.devices.length > 1 && (
            <DropdownMenuItem
              className={cn(menuItemClass, "sm:hidden")}
              onClick={() => run(() => call.camera.flip(), "Couldn't switch camera")}
            >
              <SwitchCamera className="size-4" /> Switch camera
            </DropdownMenuItem>
          )}

          {/* reactions live here on phones (no room in the dock) */}
          <div className="sm:hidden">
            <DropdownMenuSeparator className="my-1.5 bg-white/10" />
            <div className="flex justify-between px-1 py-1">
              {defaultReactions.map((reaction) => (
                <DropdownMenuItem
                  key={reaction.emoji_code}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full p-0 text-xl focus:bg-white/10"
                  onClick={() => call.sendReaction(reaction).catch(() => {})}
                >
                  {EMOJI[reaction.emoji_code ?? ""] ?? "👍"}
                </DropdownMenuItem>
              ))}
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {isOwner && !isPersonalRoom ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              title="Leave call"
              className="flex h-11 items-center gap-1.5 rounded-full bg-[#EA4335] px-4 sm:h-12 sm:px-5 text-white transition-colors hover:bg-[#D33B2F] active:scale-95"
            >
              <PhoneOff className="size-5" />
              <ChevronUp className="size-4 opacity-80" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" sideOffset={12} align="end" className={cn(menuClass, "w-60")}>
            <DropdownMenuItem className={menuItemClass} onClick={leave}>
              <PhoneOff className="size-4" /> Leave call
            </DropdownMenuItem>
            <DropdownMenuItem className={cn(menuItemClass, "text-[#F28B82] focus:text-[#F28B82]")} onClick={endForAll}>
              <PhoneOff className="size-4" /> End call for everyone
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <button
          type="button"
          title="Leave call"
          onClick={leave}
          className="flex h-11 items-center rounded-full bg-[#EA4335] px-5 sm:h-12 sm:px-6 text-white transition-colors hover:bg-[#D33B2F] active:scale-95"
        >
          <PhoneOff className="size-5" />
        </button>
      )}
    </div>
  );
};
