"use client";

import { UserButton } from "@clerk/nextjs";
import {
  DeviceSettings,
  VideoPreview,
  useCall,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { Mic, MicOff, Video, VideoOff } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { Copyright } from "./copyright";
import { Logo } from "./logo";

type MeetingSetupProps = {
  setIsSetupComplete: (isSetupComplete: boolean) => void;
};

const PreviewToggle = ({
  on,
  onClick,
  onIcon: OnIcon,
  offIcon: OffIcon,
  label,
  missing,
}: {
  on: boolean;
  onClick: () => void;
  onIcon: typeof Mic;
  offIcon: typeof Mic;
  label: string;
  missing?: boolean;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={missing}
    title={missing ? `No ${label} found` : `${on ? "Turn off" : "Turn on"} ${label}`}
    aria-pressed={on}
    className={cn(
      "flex size-14 items-center justify-center rounded-full border backdrop-blur-md transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-60",
      on
        ? "border-white/40 bg-white/10 text-white hover:bg-white/20"
        : "border-transparent bg-[#EA4335] text-white hover:bg-[#D33B2F]"
    )}
  >
    {on ? <OnIcon className="size-6" /> : <OffIcon className="size-6" />}
  </button>
);

const DisabledPreview = () => (
  <div className="flex size-full items-center justify-center text-lg text-white/90">
    Camera is off
  </div>
);

export const MeetingSetup = ({ setIsSetupComplete }: MeetingSetupProps) => {
  const call = useCall();
  const { useCameraState, useMicrophoneState, useCallSession, useCallCustomData } =
    useCallStateHooks();
  const { optimisticIsMute: isCamOff } = useCameraState();
  const { optimisticIsMute: isMicOff } = useMicrophoneState();
  const session = useCallSession();
  const custom = useCallCustomData();
  const [isJoining, setIsJoining] = useState(false);
  const [missing, setMissing] = useState({ mic: false, cam: false });

  // Turn devices on by default, but only the ones that actually exist —
  // asking for a missing mic/camera makes the browser throw NotFoundError.
  useEffect(() => {
    if (!call) return;
    let cancelled = false;

    (async () => {
      let devices: MediaDeviceInfo[] = [];
      try {
        devices = await navigator.mediaDevices.enumerateDevices();
      } catch {
        // enumerateDevices unsupported: assume nothing is attached
      }
      if (cancelled) return;

      const hasMic = devices.some((d) => d.kind === "audioinput");
      const hasCam = devices.some((d) => d.kind === "videoinput");
      setMissing({ mic: !hasMic, cam: !hasCam });

      (hasCam ? call.camera.enable() : call.camera.disable()).catch(() => {});
      (hasMic ? call.microphone.enable() : call.microphone.disable()).catch(() => {});
    })();

    return () => {
      cancelled = true;
    };
  }, [call]);

  if (!call) return null;

  const othersCount = session?.participants?.length ?? 0;
  const title = (custom?.description as string | undefined) || "Meeting";

  const join = async () => {
    setIsJoining(true);
    try {
      await call.join();
      setIsSetupComplete(true);
    } catch (error) {
      console.error("JOIN_CALL: ", error);
      setIsJoining(false);
    }
  };

  return (
    <div className="app-surface flex min-h-screen w-full flex-col text-ink">
      <header className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/">
          <Logo size={32} />
        </Link>
        <UserButton />
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-10 px-4 pb-10 lg:flex-row lg:gap-16 lg:px-10">
        <div className="w-full max-w-[740px]">
          <div className="meet-preview relative overflow-hidden rounded-3xl bg-call-bg shadow-[0_24px_60px_-12px_rgba(26,115,232,0.35)] ring-1 ring-black/5">
            <VideoPreview DisabledVideoPreview={DisabledPreview} />

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-4 bg-gradient-to-t from-black/60 to-transparent pb-5 pt-10">
              <PreviewToggle
                on={!isMicOff}
                missing={missing.mic}
                onClick={() => call.microphone.toggle().catch(() => {})}
                onIcon={Mic}
                offIcon={MicOff}
                label="microphone"
              />
              <PreviewToggle
                on={!isCamOff}
                missing={missing.cam}
                onClick={() => call.camera.toggle().catch(() => {})}
                onIcon={Video}
                offIcon={VideoOff}
                label="camera"
              />
            </div>

            <div className="absolute right-3 top-3 text-white">
              <DeviceSettings />
            </div>
          </div>

          {(missing.mic || missing.cam) && (
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-ink-muted">
              <MicOff className="size-4 text-danger" />
              {missing.mic && missing.cam
                ? "No microphone or camera found — you can still join and listen."
                : missing.mic
                  ? "No microphone found — you'll join muted."
                  : "No camera found — you'll join with video off."}
            </p>
          )}
        </div>

        <div className="flex w-full max-w-[340px] flex-col items-center gap-6 rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-[0_8px_40px_-12px_rgba(60,64,67,0.25)] backdrop-blur-xl">
          <div className="space-y-2">
            <h1 className="text-[28px] font-semibold tracking-tight text-ink">Ready to join?</h1>
            <p className="line-clamp-2 text-sm text-ink-muted">{title}</p>
            <p className="inline-flex items-center gap-2 rounded-full bg-surface-3 px-3 py-1 text-xs font-medium text-ink-muted">
              <span className={cn("size-2 rounded-full", othersCount ? "bg-success" : "bg-ink-subtle")} />
              {othersCount === 0
                ? "No one else is here"
                : `${othersCount} ${othersCount === 1 ? "person is" : "people are"} in this call`}
            </p>
          </div>

          <button
            type="button"
            className="btn-primary h-12 w-full max-w-[220px] text-[15px]"
            onClick={join}
            disabled={isJoining}
          >
            {isJoining ? "Joining…" : "Join now"}
          </button>

          <Link href="/" className="btn-text">
            Back to home
          </Link>
        </div>
      </div>

      <footer className="pb-6 text-center">
        <Copyright />
      </footer>
    </div>
  );
};
