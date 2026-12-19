"use client";

import { CalendarClock, ChevronRight, Mic, MonitorUp, ShieldCheck, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MeetingTypeList } from "@/components/meeting-type-list";
import { avatarImages } from "@/constants";
import { useGetCalls } from "@/hooks/use-get-calls";

const HIGHLIGHTS = [
  { icon: Video, label: "HD video" },
  { icon: MonitorUp, label: "Screen share" },
  { icon: ShieldCheck, label: "Secure" },
];

const HeroIllustration = () => (
  <div className="relative mx-auto w-full max-w-[440px]">
    <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-primary-soft via-white to-[#E6F4F1]" aria-hidden />
    <div className="relative rounded-3xl bg-call-bg p-3 shadow-raised">
      <div className="grid grid-cols-2 gap-2">
        {avatarImages.slice(0, 4).map((src, i) => (
          <div
            key={src}
            className="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-call-panel"
          >
            <Image
              src={src}
              alt=""
              width={64}
              height={64}
              className="size-14 rounded-full object-cover ring-2 ring-white/10"
            />
            {i === 0 && (
              <span className="absolute inset-0 rounded-2xl ring-2 ring-[#8AB4F8]" aria-hidden />
            )}
            <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] text-white">
              <Mic className="size-3" />
              {["You", "Priya", "Alex", "Sam"][i]}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 pb-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-8 rounded-full bg-call-control" />
        ))}
        <span className="h-8 w-12 rounded-full bg-danger" />
      </div>
    </div>
  </div>
);

const HomePage = () => {
  const { upcomingCalls, isLoading } = useGetCalls();

  // soonest first
  const nextCalls = [...(upcomingCalls ?? [])]
    .sort(
      (a, b) =>
        (a.state.startsAt?.getTime() ?? 0) - (b.state.startsAt?.getTime() ?? 0)
    )
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-16">
      <section className="grid items-center gap-12 pt-4 lg:grid-cols-[1.1fr_1fr] lg:pt-10">
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-normal leading-tight tracking-tight text-ink sm:text-[44px] sm:leading-[52px]">
              Meet, talk and collaborate.
              <br className="max-sm:hidden" />{" "}
              <span className="text-gradient font-semibold">Free for everyone.</span>
            </h1>
            <p className="max-w-lg text-lg text-ink-muted">
              Start or schedule secure video meetings with anyone, anywhere. No
              time limits, no fees — every feature included.
            </p>
          </div>

          <MeetingTypeList />

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-muted">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-2">
                <Icon className="size-4 text-primary" />
                {label}
              </span>
            ))}
          </div>
        </div>

        <HeroIllustration />
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-ink">Upcoming meetings</h2>
          <Link href="/upcoming" className="btn-text h-9 px-3">
            View all <ChevronRight className="size-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="h-20 animate-pulse rounded-2xl bg-surface-3" />
        ) : nextCalls.length === 0 ? (
          <div className="flex items-center gap-4 rounded-2xl border border-dashed border-line px-6 py-5 text-sm text-ink-muted">
            <CalendarClock className="size-5 shrink-0" />
            No upcoming meetings. Use “New meeting → Schedule for later” to plan one.
          </div>
        ) : (
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
            {nextCalls.map((call) => (
              <li key={call.id}>
                <Link
                  href={`/meeting/${call.id}`}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-2"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Video className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink">
                      {call.state.custom?.description || "Meeting"}
                    </p>
                    <p className="text-sm text-ink-muted">
                      {call.state.startsAt?.toLocaleString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <ChevronRight className="size-5 text-ink-subtle" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default HomePage;
