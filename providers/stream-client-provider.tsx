"use client";

import { useUser } from "@clerk/nextjs";
import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useState, type PropsWithChildren } from "react";

import { tokenProvider } from "@/actions/stream.actions";
import { Loader } from "@/components/loader";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

type ClerkUser = NonNullable<ReturnType<typeof useUser>["user"]>;

/** A human-friendly name: full name → username → email name → "Guest". */
export const getDisplayName = (user: ClerkUser) =>
  user.fullName?.trim() ||
  user.username ||
  user.primaryEmailAddress?.emailAddress.split("@")[0] ||
  "Guest";

export const StreamClientProvider = ({ children }: PropsWithChildren) => {
  const [videoClient, setVideoClient] = useState<StreamVideoClient>();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;
    if (!apiKey) throw new Error("Stream api key missing.");

    const client = new StreamVideoClient({
      apiKey,
      user: {
        id: user.id,
        name: getDisplayName(user),
        image: user.imageUrl,
      },
      tokenProvider,
    });

    setVideoClient(client);

    return () => {
      client.disconnectUser().catch(() => {});
      setVideoClient(undefined);
    };
    // reconnect only when the signed-in account changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, isLoaded]);

  if (!videoClient) return <Loader />;

  return <StreamVideo client={videoClient}>{children}</StreamVideo>;
};
