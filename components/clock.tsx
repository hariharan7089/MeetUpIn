"use client";

import { useEffect, useState } from "react";

export const useNow = (intervalMs = 15_000) => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
};

export const Clock = ({ className }: { className?: string }) => {
  const now = useNow();
  if (!now) return null;

  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const date = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <span className={className}>
      {time} • {date}
    </span>
  );
};
