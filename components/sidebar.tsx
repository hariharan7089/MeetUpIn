"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SIDEBAR_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

export const isActiveRoute = (pathname: string, route: string) =>
  route === "/"
    ? pathname === "/"
    : pathname === route || pathname.startsWith(`${route}/`);

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sticky left-0 top-0 flex h-screen w-[76px] shrink-0 flex-col bg-transparent pt-20 max-sm:hidden lg:w-[256px]">
      <nav className="flex flex-col gap-1 px-3">
        {SIDEBAR_LINKS.map(({ route, label, icon: Icon }) => {
          const isActive = isActiveRoute(pathname, route);

          return (
            <Link
              key={route}
              href={route}
              title={label}
              className={cn(
                "flex h-12 items-center gap-4 rounded-full px-4 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-3 max-lg:justify-center max-lg:px-0",
                isActive && "bg-primary-soft text-primary hover:bg-primary-soft"
              )}
            >
              <Icon className="size-5 shrink-0" strokeWidth={isActive ? 2.25 : 1.75} />
              <span className="max-lg:hidden">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
