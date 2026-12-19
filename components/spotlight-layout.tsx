"use client";

import {
  DefaultScreenShareOverlay,
  ParticipantView,
  ParticipantsAudio,
  type StreamVideoParticipant,
  hasScreenShare,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { PinOff } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type TileProps = {
  participant: StreamVideoParticipant;
  onSelect?: () => void;
  className?: string;
  title?: string;
};

/** A participant tile you can click to bring into the spotlight. */
const Tile = ({ participant, onSelect, className, title = "Click to pin" }: TileProps) => (
  <div
    role={onSelect ? "button" : undefined}
    tabIndex={onSelect ? 0 : undefined}
    title={onSelect ? title : undefined}
    onClick={(e: MouseEvent) => {
      // ignore clicks on the tile's own menu button
      if ((e.target as HTMLElement).closest("button")) return;
      onSelect?.();
    }}
    onKeyDown={(e) => {
      if (onSelect && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onSelect();
      }
    }}
    className={cn(
      "meet-tile relative overflow-hidden rounded-2xl",
      onSelect && "cursor-pointer outline-none transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#8AB4F8]",
      className
    )}
  >
    {/* audio is played once for everyone by <ParticipantsAudio /> */}
    <ParticipantView participant={participant} muteAudio />
  </div>
);

type SpotlightLayoutProps = {
  /** where the strip of other participants sits on wide screens */
  sidebar?: "left" | "right";
};

/**
 * Meet-style layout:
 *  - the other person (or whoever is talking / presenting) fills the stage
 *  - with two people, you appear as a small floating tile
 *  - with more people, everyone else sits in a strip (bottom on phones)
 *  - click any tile to pin it to the stage; click "Unpin" to go back to auto
 */
export const SpotlightLayout = ({ sidebar = "right" }: SpotlightLayoutProps) => {
  const { useParticipants, useRemoteParticipants } = useCallStateHooks();
  const participants = useParticipants();
  const remote = useRemoteParticipants();

  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [lastSpeakerId, setLastSpeakerId] = useState<string | null>(null);

  // follow the active remote speaker, but don't flip back to yourself when they pause
  const dominantRemoteId = remote.find((p) => p.isDominantSpeaker)?.sessionId;
  useEffect(() => {
    if (dominantRemoteId) setLastSpeakerId(dominantRemoteId);
  }, [dominantRemoteId]);

  const pinned = participants.find((p) => p.sessionId === pinnedId);

  // drop the pin when that person leaves
  useEffect(() => {
    if (pinnedId && !pinned) setPinnedId(null);
  }, [pinnedId, pinned]);

  const presenter = participants.find(hasScreenShare);
  const showScreen = !pinned && !!presenter;
  const lastSpeaker = remote.find((p) => p.sessionId === lastSpeakerId);
  const spotlight = pinned ?? lastSpeaker ?? remote[0] ?? participants[0];

  // everyone not on the main stage (the presenter stays in the strip so you see their face)
  const others = showScreen
    ? participants
    : participants.filter((p) => p.sessionId !== spotlight?.sessionId);

  const isPip = !showScreen && others.length === 1;
  const isStrip = others.length > 0 && !isPip;

  const togglePin = (p: StreamVideoParticipant) =>
    setPinnedId((current) => (current === p.sessionId ? null : p.sessionId));

  return (
    <div className="relative flex size-full min-h-0 gap-3 max-md:flex-col">
      <ParticipantsAudio participants={remote} />

      {/* main stage */}
      <div className="meet-spotlight relative min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#2D2E31]">
        {showScreen && presenter ? (
          presenter.isLocalParticipant ? (
            <DefaultScreenShareOverlay />
          ) : (
            <ParticipantView participant={presenter} trackType="screenShareTrack" muteAudio />
          )
        ) : (
          spotlight && <ParticipantView participant={spotlight} muteAudio />
        )}

        {pinned && (
          <button
            type="button"
            onClick={() => setPinnedId(null)}
            className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-black/70"
          >
            <PinOff className="size-3.5" />
            Unpin
          </button>
        )}
      </div>

      {/* two people: you (or the other person, if pinned) float in the corner */}
      {isPip && (
        <Tile
          participant={others[0]}
          onSelect={() => togglePin(others[0])}
          title="Click to swap"
          className="absolute bottom-3 right-3 z-20 aspect-[3/4] w-28 shadow-[0_12px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/15 sm:aspect-video sm:w-60"
        />
      )}

      {/* three or more people: strip of everyone else */}
      {isStrip && (
        <div
          className={cn(
            "flex shrink-0 gap-2 overflow-auto max-md:h-24 max-md:flex-row md:w-56 md:flex-col",
            sidebar === "left" && "md:order-first"
          )}
        >
          {others.map((p) => (
            <Tile
              key={p.sessionId}
              participant={p}
              onSelect={() => togglePin(p)}
              className="aspect-video shrink-0 max-md:h-full md:w-full"
            />
          ))}
        </div>
      )}
    </div>
  );
};
