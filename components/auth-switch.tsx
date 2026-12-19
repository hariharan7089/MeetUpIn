"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** "New here? Create an account" / "Have an account? Sign in" link for the auth header. */
export const AuthSwitch = () => {
  const pathname = usePathname();
  const isSignUp = pathname.startsWith("/sign-up");

  return (
    <p className="text-sm text-ink-muted">
      <span className="max-sm:hidden">{isSignUp ? "Already have an account?" : "New to MeetUpIn?"} </span>
      <Link
        href={isSignUp ? "/sign-in" : "/sign-up"}
        className="ml-1 inline-flex h-9 items-center rounded-full border border-line bg-white px-4 font-medium text-ink transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
      >
        {isSignUp ? "Sign in" : "Create account"}
      </Link>
    </p>
  );
};
