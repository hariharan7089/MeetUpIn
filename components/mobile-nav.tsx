"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SIDEBAR_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";
import { isActiveRoute } from "./sidebar";

export const MobileNav = () => {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger
        className="flex size-10 items-center justify-center rounded-full text-ink-muted hover:bg-surface-3 sm:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </SheetTrigger>

      <SheetContent side="left" className="w-[280px] border-none bg-white p-0">
        <SheetTitle className="sr-only">Navigation</SheetTitle>

        <div className="flex h-16 items-center px-5">
          <SheetClose asChild>
            <Link href="/">
              <Logo size={32} />
            </Link>
          </SheetClose>
        </div>

        <nav className="flex flex-col gap-1 px-3 pt-2">
          {SIDEBAR_LINKS.map(({ route, label, icon: Icon }) => {
            const isActive = isActiveRoute(pathname, route);

            return (
              <SheetClose key={route} asChild>
                <Link
                  href={route}
                  className={cn(
                    "flex h-12 items-center gap-4 rounded-full px-4 text-sm font-medium text-ink-muted hover:bg-surface-3",
                    isActive && "bg-primary-soft text-primary"
                  )}
                >
                  <Icon className="size-5" />
                  {label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
