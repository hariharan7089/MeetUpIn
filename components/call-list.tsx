"use client";

import { type Call, type CallRecording } from "@stream-io/video-react-sdk";
import { CalendarClock, History, PlaySquare } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useToast } from "@/components/ui/use-toast";
import { useGetCalls } from "@/hooks/use-get-calls";
import { getMeetingLink } from "@/lib/utils";

import { MeetingCard } from "./meeting-card";

type CallListType = {
  type: "ended" | "upcoming" | "recordings";
};

const META = {
  ended: { icon: History, empty: "No previous meetings yet." },
  upcoming: { icon: CalendarClock, empty: "No upcoming meetings scheduled." },
  recordings: { icon: PlaySquare, empty: "No recordings yet." },
} as const;

const formatDate = (value?: Date | string) =>
  value
    ? new Date(value).toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

export const CallList = ({ type }: CallListType) => {
  const router = useRouter();
  const { toast } = useToast();

  const [recordings, setRecordings] = useState<CallRecording[]>([]);
  const [isRecordingsLoading, setIsRecordingsLoading] = useState(type === "recordings");

  const { endedCalls, upcomingCalls, callRecordings, isLoading } =
    useGetCalls();

  useEffect(() => {
    const fetchRecordings = async () => {
      if (!callRecordings) return;

      try {
        const callData = await Promise.all(
          callRecordings.map((call) => call.queryRecordings())
        );

        setRecordings(
          callData
            .filter((call) => call.recordings.length > 0)
            .flatMap((call) => call.recordings)
        );
      } catch (error) {
        toast({ title: "Try again later." });
      } finally {
        setIsRecordingsLoading(false);
      }
    };

    if (type === "recordings") fetchRecordings();
  }, [type, callRecordings, toast]);

  const calls =
    type === "ended"
      ? endedCalls
      : type === "upcoming"
        ? upcomingCalls
        : recordings;

  const { icon, empty } = META[type];

  if (isLoading || (type === "recordings" && isRecordingsLoading && !!callRecordings)) {
    return (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[140px] animate-pulse rounded-2xl bg-surface-3" />
        ))}
      </div>
    );
  }

  if (!calls || calls.length === 0) {
    const Icon = icon;
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-surface-3 text-ink-muted">
          <Icon className="size-6" />
        </span>
        <p className="text-[15px] text-ink-muted">{empty}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      {calls.map((call: Call | CallRecording, i) => {
        const isRecording = type === "recordings";
        const rec = call as CallRecording;
        const c = call as Call;

        return (
          <MeetingCard
            key={isRecording ? rec.url || i : c.id}
            icon={icon}
            title={
              (isRecording
                ? rec.filename?.substring(0, 40)
                : c.state?.custom?.description?.substring(0, 60)) ||
              "Personal meeting"
            }
            date={formatDate(isRecording ? rec.start_time : c.state?.startsAt)}
            isPreviousMeeting={type === "ended"}
            isRecording={isRecording}
            buttonText={isRecording ? "Play" : "Start"}
            handleClick={
              isRecording
                ? () => window.open(rec.url, "_blank", "noopener,noreferrer")
                : () => router.push(`/meeting/${c.id}`)
            }
            link={
              isRecording
                ? rec.url
                : getMeetingLink(c.id)
            }
          />
        );
      })}
    </div>
  );
};
