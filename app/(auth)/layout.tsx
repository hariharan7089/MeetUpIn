import { CalendarClock, Check, MonitorUp, ShieldCheck, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PropsWithChildren } from "react";

import { AuthSwitch } from "@/components/auth-switch";
import { Copyright } from "@/components/copyright";
import { Logo } from "@/components/logo";
import { avatarImages } from "@/constants";

const FEATURES = [
  { icon: Video, label: "HD video" },
  { icon: MonitorUp, label: "Screen share" },
  { icon: CalendarClock, label: "Scheduling" },
  { icon: ShieldCheck, label: "Secure" },
];

const NAMES = ["Priya", "Alex", "Sam", "You"];

/** Decorative preview of a live call, built from CSS (no external images). */
const CallPreview = () => (
  <div className="relative mx-auto w-full max-w-[400px] [@media(max-height:680px)]:hidden" aria-hidden>
    {/* main window */}
    <div className="animate-float rounded-[28px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90">
          <span className="size-1.5 animate-pulse rounded-full bg-[#F87171]" />
          Live · Design sync
        </span>
        <span className="text-[11px] tabular-nums text-white/50">24:18</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {avatarImages.slice(0, 4).map((src, i) => (
          <div
            key={src}
            className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02]"
          >
            <Image
              src={src}
              alt=""
              width={56}
              height={56}
              className="size-10 rounded-full object-cover ring-2 ring-white/20"
            />
            {i === 0 && (
              <span className="absolute inset-0 rounded-2xl ring-2 ring-[#67E8F9]/80 shadow-[inset_0_0_24px_rgba(103,232,249,0.25)]" />
            )}
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur">
              {NAMES[i]}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        <span className="size-8 rounded-full bg-white/10" />
        <span className="size-8 rounded-full bg-white/10" />
        <span className="size-8 rounded-full bg-[#A8C7FA]/80" />
        <span className="h-8 w-11 rounded-full bg-[#EA4335]" />
      </div>
    </div>

    {/* floating reactions */}
    <span className="absolute -right-2 bottom-24 animate-rise-fade text-2xl">🎉</span>
    <span className="absolute -right-6 bottom-16 animate-rise-fade text-2xl [animation-delay:1.3s]">👍</span>
    <span className="absolute right-4 bottom-10 animate-rise-fade text-2xl [animation-delay:2.6s]">❤️</span>

    {/* floating toast */}
    <div className="absolute -bottom-6 -left-4 flex animate-float items-center gap-3 rounded-2xl border border-white/10 bg-[#0F172A]/80 px-4 py-3 shadow-2xl backdrop-blur-xl [animation-delay:1.5s] xl:-left-10">
      <span className="flex size-8 items-center justify-center rounded-full bg-[#34D399]/20 text-[#34D399]">
        <Check className="size-4" />
      </span>
      <div className="leading-tight">
        <p className="text-xs font-medium text-white">Meeting scheduled</p>
        <p className="text-[11px] text-white/50">Tomorrow · 10:00 AM</p>
      </div>
    </div>
  </div>
);

const AuthLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className="flex min-h-screen w-full bg-white">
      {/* Brand side */}
      <section className="relative hidden w-1/2 max-w-[720px] overflow-hidden bg-[#070B1A] p-10 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col xl:px-14">
        {/* aurora */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 size-[30rem] animate-aurora rounded-full bg-[#7C5CFF]/40 blur-[100px]" />
          <div className="absolute -right-24 top-1/3 size-[26rem] animate-aurora rounded-full bg-[#1A73E8]/40 blur-[100px] [animation-delay:-6s]" />
          <div className="absolute -bottom-40 left-1/4 size-[28rem] animate-aurora rounded-full bg-[#06B6D4]/30 blur-[110px] [animation-delay:-12s]" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        </div>

        <Link href="/" className="relative w-fit">
          <Logo size={38} inverted />
        </Link>

        <div className="relative flex min-h-0 flex-1 flex-col justify-center gap-8 py-6">
          <div className="max-w-lg space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
              <span className="size-1.5 rounded-full bg-[#34D399]" />
              Free forever · No credit card
            </span>
            <h1 className="text-[36px] font-semibold leading-[1.1] tracking-tight xl:text-[44px]">
              Meetings that feel{" "}
              <span className="bg-gradient-to-r from-[#A5B4FC] via-[#67E8F9] to-[#5EEAD4] bg-clip-text text-transparent">
                effortless.
              </span>
            </h1>
            <p className="text-base text-white/65 xl:text-lg">
              HD video, screen sharing, recordings and scheduling — every
              feature included, for everyone.
            </p>
          </div>

          <CallPreview />
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5">
                <Icon className="size-4 text-[#67E8F9]" />
                {label}
              </li>
            ))}
          </ul>
          <Copyright className="text-white/45" />
        </div>
      </section>

      {/* Form side */}
      <section className="relative flex flex-1 flex-col">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(600px_220px_at_70%_0%,rgba(26,115,232,0.10),transparent)] lg:hidden"
        />

        <header className="relative flex h-20 items-center justify-between px-6 sm:px-10">
          <Link href="/" className="lg:invisible">
            <Logo size={32} />
          </Link>
          <AuthSwitch />
        </header>

        <div className="relative flex flex-1 items-center justify-center px-6 pb-10 sm:px-10">
          <div className="w-full max-w-[400px] animate-fade-up">{children}</div>
        </div>

        <footer className="relative space-y-1 px-6 pb-6 text-center text-xs text-ink-muted">
          <p>Free for everyone · Unlimited meetings · No credit card required</p>
          <Copyright className="lg:hidden" />
        </footer>
      </section>
    </main>
  );
};

export default AuthLayout;
