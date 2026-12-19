import { SignedIn, UserButton } from "@clerk/nextjs";
import Link from "next/link";

import { Clock } from "./clock";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export const Navbar = () => {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-white/60 bg-white/60 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-2">
        <MobileNav />

        <Link href="/" aria-label="MeetUpIn home">
          <Logo size={34} />
        </Link>
      </div>

      <div className="flex items-center gap-5">
        <Clock className="hidden text-[15px] text-ink-muted md:inline" />

        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
};
