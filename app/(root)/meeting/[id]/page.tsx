"use client";

import { useUser } from "@clerk/nextjs";
import { StreamCall, StreamTheme } from "@stream-io/video-react-sdk";
import { VideoOff } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { Copyright } from "@/components/copyright";
import { Loader } from "@/components/loader";
import { Logo } from "@/components/logo";
import { MeetingRoom } from "@/components/meeting-room";
import { MeetingSetup } from "@/components/meeting-setup";
import { useGetCallById } from "@/hooks/use-get-call-by-id";

const MeetingNotFound = () => (
  <main className="app-surface flex min-h-screen flex-col">
    <header className="flex h-16 items-center px-6">
      <Link href="/">
        <Logo size={32} />
      </Link>
    </header>
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-surface-3 text-ink-muted">
        <VideoOff className="size-7" />
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl font-normal text-ink">Check your meeting code</h1>
        <p className="max-w-md text-ink-muted">
          Make sure you entered the correct meeting code or link, or ask the
          organizer to send it again.
        </p>
      </div>
      <Link href="/" className="btn-primary">
        Return to home screen
      </Link>
    </div>
    <footer className="pb-6 text-center">
      <Copyright />
    </footer>
  </main>
);

const MeetingIdPage = () => {
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const { isLoaded } = useUser();

  const { id } = useParams<{ id: string }>();
  const { call, isCallLoading } = useGetCallById(id || "default-id");

  if (!isLoaded || isCallLoading) return <Loader />;

  if (!id || !call) return <MeetingNotFound />;

  return (
    <main className="h-screen w-full">
      <StreamCall call={call}>
        <StreamTheme className="h-full">
          {!isSetupComplete ? (
            <MeetingSetup setIsSetupComplete={setIsSetupComplete} />
          ) : (
            <MeetingRoom />
          )}
        </StreamTheme>
      </StreamCall>
    </main>
  );
};

export default MeetingIdPage;
