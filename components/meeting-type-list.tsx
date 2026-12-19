"use client";

import { useUser } from "@clerk/nextjs";
import { type Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { CalendarPlus, Keyboard, Link2, Plus, Video } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ReactDatePicker from "react-datepicker";

import { MeetingModal } from "@/components/modals/meeting-modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { getMeetingLink } from "@/lib/utils";

/** Accepts a full invite link, a "/meeting/<id>" path or a bare meeting code. */
export const getMeetingPath = (input: string) => {
  const value = input.trim();
  if (!value) return null;

  try {
    const url = new URL(value);
    const match = url.pathname.match(/\/meeting\/([^/?#]+)/);
    return match ? `/meeting/${match[1]}${url.search}` : null;
  } catch {
    // not an absolute URL
  }

  const pathMatch = value.match(/meeting\/([^/?#\s]+)/);
  if (pathMatch) return `/meeting/${pathMatch[1]}`;

  if (/^[\w-]+$/.test(value)) return `/meeting/${value}`;

  return null;
};

export const MeetingTypeList = () => {
  const router = useRouter();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [callDetails, setCallDetails] = useState<Call>();
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [code, setCode] = useState("");
  const [values, setValues] = useState({
    dateTime: new Date(),
    description: "",
  });

  const { user } = useUser();
  const streamClient = useStreamVideoClient();

  const createMeeting = async (mode: "instant" | "scheduled") => {
    if (!streamClient || !user?.id) return;

    if (mode === "scheduled" && !values.dateTime) {
      return toast({
        title: "Please select a date and time.",
        variant: "destructive",
      });
    }

    try {
      setIsLoading(true);

      const id = crypto.randomUUID();
      const call = streamClient.call("default", id);

      const startsAt =
        mode === "instant"
          ? new Date().toISOString()
          : values.dateTime.toISOString();
      const description =
        mode === "instant"
          ? "Instant meeting"
          : values.description.trim() || "Scheduled meeting";

      await call.getOrCreate({
        data: {
          starts_at: startsAt,
          custom: { description },
        },
      });

      if (mode === "instant") {
        router.push(`/meeting/${call.id}`);
        return;
      }

      setCallDetails(call);
      toast({ title: "Meeting scheduled." });
    } catch (error) {
      console.error("CREATE_MEETING: ", error);

      toast({
        title: "Failed to create meeting.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const joinMeeting = () => {
    const path = getMeetingPath(code);

    if (!path) {
      return toast({
        title: "Enter a valid meeting code or link.",
        variant: "destructive",
      });
    }

    router.push(path);
  };

  const closeSchedule = () => {
    setIsScheduleOpen(false);
    setCallDetails(undefined);
    setValues({ dateTime: new Date(), description: "" });
  };

  const isReady = !!streamClient && !!user?.id;
  const meetingLink = getMeetingLink(callDetails?.id ?? "");

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <DropdownMenu>
          <DropdownMenuTrigger
            className="btn-primary shrink-0 outline-none"
            disabled={!isReady || isLoading}
          >
            <Video className="size-5" />
            New meeting
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            className="w-72 rounded-xl border-line bg-white p-0 py-2 text-ink shadow-raised"
          >
            <DropdownMenuItem
              className="cursor-pointer gap-4 rounded-none px-4 py-3 text-[15px] focus:bg-surface-3"
              onClick={() => createMeeting("instant")}
            >
              <Plus className="size-5 text-ink-muted" />
              Start an instant meeting
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer gap-4 rounded-none px-4 py-3 text-[15px] focus:bg-surface-3"
              onClick={() => setIsScheduleOpen(true)}
            >
              <CalendarPlus className="size-5 text-ink-muted" />
              Schedule for later
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <form
          className="flex flex-1 items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            joinMeeting();
          }}
        >
          <label className="relative flex-1 sm:max-w-[280px]">
            <span className="sr-only">Enter a code or link</span>
            <Keyboard className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter a code or link"
              className="field h-11 pl-11"
            />
          </label>

          <button type="submit" className="btn-text" disabled={!code.trim()}>
            Join
          </button>
        </form>
      </div>

      {!callDetails ? (
        <MeetingModal
          isOpen={isScheduleOpen}
          onClose={closeSchedule}
          title="Schedule a meeting"
          description="Pick a time and share the link with your guests."
          buttonText="Schedule"
          handleClick={() => createMeeting("scheduled")}
          isLoading={isLoading}
        >
          <label className="flex flex-col gap-2 text-sm font-medium text-ink">
            Title or description
            <Textarea
              rows={3}
              placeholder="e.g. Weekly team sync"
              className="resize-none rounded-lg border-line text-[15px] focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0"
              value={values.description}
              onChange={(e) =>
                setValues({ ...values, description: e.target.value })
              }
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-ink">
            Date and time
            <ReactDatePicker
              selected={values.dateTime}
              onChange={(date) =>
                date && setValues({ ...values, dateTime: date })
              }
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              timeCaption="Time"
              minDate={new Date()}
              dateFormat="MMMM d, yyyy h:mm aa"
              className="field font-normal"
            />
          </label>
        </MeetingModal>
      ) : (
        <MeetingModal
          isOpen={isScheduleOpen}
          onClose={closeSchedule}
          title="Your meeting is ready"
          description="Share this link with the people you want to meet with. Save it so you can use it later, too."
          buttonText="Copy meeting link"
          buttonIcon={<Link2 className="size-4" />}
          handleClick={() => {
            navigator.clipboard.writeText(meetingLink);
            toast({ title: "Link copied to clipboard." });
          }}
          success
        >
          <div className="truncate rounded-lg bg-surface-3 px-4 py-3 text-sm text-ink">
            {meetingLink}
          </div>
        </MeetingModal>
      )}
    </>
  );
};
