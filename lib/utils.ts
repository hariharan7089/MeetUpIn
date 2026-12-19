import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Base URL for shareable links. In the browser this is always the address the
 * app is actually served from, so links can't point at the wrong site even if
 * NEXT_PUBLIC_BASE_URL is misconfigured. The env var is only a server fallback.
 */
export const getBaseUrl = () =>
  typeof window !== "undefined"
    ? window.location.origin
    : (process.env.NEXT_PUBLIC_BASE_URL ?? "").replace(/\/+$/, "");

export const getMeetingLink = (id: string, personal = false) =>
  `${getBaseUrl()}/meeting/${id}${personal ? "?personal=true" : ""}`;
