"use client";

import { useUser } from "@clerk/nextjs";
import { useStreamVideoClient } from "@stream-io/video-react-sdk";
import { Copy, Hash, Link2, Type, Video } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Loader } from "@/components/loader";
import { PageHeader } from "@/components/page-header";
import { useToast } from "@/components/ui/use-toast";
import { useGetCallById } from "@/hooks/use-get-call-by-id";
import { getMeetingLink } from "@/lib/utils";
import { getDisplayName } from "@/providers/stream-client-provider";

const PersonalRoomPage = () => {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isLoaded } = useUser();
  const streamClient = useStreamVideoClient();
  const [isStarting, setIsStarting] = useState(false);

  const meetingId = user?.id;
  const { call } = useGetCallById(meetingId!);

  if (!isLoaded || !user?.id) return <Loader className="h-[60vh]" />;

  const displayName = getDisplayName(user);
  const meetingLink = getMeetingLink(meetingId!, true);

  const copy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    toast({ title: `${label} copied to clipboard.` });
  };

  const startRoom = async () => {
    if (!streamClient) return;

    try {
      setIsStarting(true);

      if (!call) {
        const newCall = streamClient.call("default", meetingId!);
        await newCall.getOrCreate({
          data: { starts_at: new Date().toISOString() },
        });
      }

      router.push(`/meeting/${meetingId}?personal=true`);
    } catch (error) {
      console.error(error);
      toast({ title: "Couldn't start your room.", variant: "destructive" });
      setIsStarting(false);
    }
  };

  const rows = [
    { icon: Type, label: "Topic", value: `${displayName}'s meeting room` },
    { icon: Hash, label: "Meeting ID", value: meetingId!, copyable: true },
    { icon: Link2, label: "Invite link", value: meetingLink, copyable: true },
  ];

  return (
    <section className="flex size-full flex-col gap-8">
      <PageHeader
        title="Personal room"
        description="Your always-available meeting space. Share the link once, use it forever."
      />

      <div className="max-w-3xl overflow-hidden rounded-2xl border border-line">
        <ul className="divide-y divide-line">
          {rows.map(({ icon: Icon, label, value, copyable }) => (
            <li key={label} className="flex items-center gap-4 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-3 text-ink-muted">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-ink-subtle">
                  {label}
                </p>
                <p className="truncate text-[15px] text-ink">{value}</p>
              </div>
              {copyable && (
                <button
                  type="button"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-muted hover:bg-surface-3"
                  onClick={() => copy(value, label)}
                  title={`Copy ${label.toLowerCase()}`}
                >
                  <Copy className="size-5" />
                </button>
              )}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 border-t border-line bg-surface-2 px-5 py-4">
          <button type="button" className="btn-primary" onClick={startRoom} disabled={isStarting}>
            <Video className="size-5" />
            {isStarting ? "Starting…" : "Start meeting"}
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => copy(meetingLink, "Invitation")}
          >
            <Copy className="size-4" />
            Copy invitation
          </button>
        </div>
      </div>
    </section>
  );
};

export default PersonalRoomPage;
